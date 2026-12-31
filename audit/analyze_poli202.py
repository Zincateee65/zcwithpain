# -*- coding: utf-8 -*-
"""Dump legacy POLI202 bank, screen duplicates (Old vs PDF & Internal Old), and run automated QA."""
import json
import math
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(OUT_DIR)
PDF_JSON = os.path.join(OUT_DIR, "poli202_pdf_parsed.json")
LEGACY_DUMP = os.path.join(OUT_DIR, "legacy_bank_dump.json")
DUP_OUT = os.path.join(OUT_DIR, "dup_candidates.json")
QA_OUT = os.path.join(OUT_DIR, "legacy_auto_qa.json")

STOP = set(
    "của và là trong các một về có được theo cho với không để từ khi ở tại những cái nào sau đây dưới "
    "chọn phương án đáp đúng nhất sai hồ chí minh tư tưởng chủ tịch câu hỏi điền vào chỗ trống dấu ba chấm "
    "lựa hãy xác định quan điểm nhận định khẳng định nêu".split()
)

GIVEAWAY_RE = re.compile(
    r"(?:tất\s+cả\s+(?:các\s+)?(?:đáp\s+án|phương\s+án|ý|câu|nội\s+dung)"
    r"|cả\s*[a-d]\s*[,và&]+\s*[a-d]"
    r"|cả\s*(?:ba|3|bốn|4|hai|2)\s*(?:phương\s+án|đáp\s+án|ý|câu)"
    r"|đều\s*(?:đúng|sai)"
    r"|(?:phương\s+án|đáp\s+án)\s+(?:trên|dưới))",
    re.IGNORECASE,
)

OPT_LETTER_IN_EXP_RE = re.compile(
    r"(?:phương\s+án|đáp\s+án|lựa\s+chọn)\s+[ABCD](?![\wÀ-ỹ])", re.UNICODE
)

EXTREME_PHRASES = [
    "tách rời hoàn toàn",
    "xóa bỏ toàn bộ",
    "thay thế hoàn toàn",
    "không bao giờ",
    "vô điều kiện",
    "luôn luôn",
    "hoàn toàn",
    "tuyệt đối",
    "duy nhất",
    "mọi lúc",
    "chỉ có",
    "chỉ là",
    "mọi",
]
EXTREME_RES = [
    (p, re.compile(r"(?<![\wÀ-ỹ])" + re.escape(p) + r"(?![\wÀ-ỹ])", re.IGNORECASE | re.UNICODE))
    for p in EXTREME_PHRASES
]

NEG_DOUBLE_RE = re.compile(
    r"(?:không\s+phải\s+là\s+không|không\s+thể\s+không|chẳng\s+phải\s+không|không\s+bao\s+giờ\s+không)",
    re.IGNORECASE,
)

TRUE_FALSE_RE = re.compile(r"(?:đúng\s+hay\s+sai|nhận\s+định\s+sau\s+đúng\s+hay\s+sai)", re.IGNORECASE)

QUOTE_RE = re.compile(r"[“\"]([^”\"]{18,})[”\"]")
YEAR_RE = re.compile(r"\b(18\d\d|19\d\d|20\d\d)\b")
WORK_TITLE_NAMES = [
    "đường kách mệnh",
    "đường cách mệnh",
    "bản án chế độ thực dân pháp",
    "sửa đổi lối làm việc",
    "nâng cao đạo đức cách mạng",
    "di chúc",
    "tuyên ngôn độc lập",
    "cương lĩnh chính trị đầu tiên",
    "chánh cương vắn tắt",
    "sách lược vắn tắt",
    "thường thức chính trị",
    "đời sống mới",
    "lời kêu gọi toàn quốc kháng chiến",
    "nhật ký trong tù",
    "thư gửi đồng bào nam bộ",
    "thư gửi thanh niên",
    "vấn đề dân cày",
    "dân vận",
]


def norm(s):
    s = str(s or "").lower()
    s = re.sub(r"[“”\"'‘’.,;:!?()\[\]\-–—/…`*_]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def word_tokens(s):
    ws = [w for w in norm(s).split() if w not in STOP and len(w) > 1]
    bigrams = [f"{ws[i]}_{ws[i+1]}" for i in range(len(ws) - 1)]
    return ws + bigrams


def char_ngrams(s, n=3):
    t = norm(s)
    return [t[i : i + n] for i in range(max(0, len(t) - n + 1))]


def build_tfidf(docs):
    df = Counter()
    for d in docs:
        for t in set(d):
            df[t] += 1
    N = len(docs)
    vecs = []
    for d in docs:
        c = Counter(d)
        v = {t: cnt * math.log((N + 1) / (df[t] + 1)) for t, cnt in c.items()}
        mag = math.sqrt(sum(x * x for x in v.values())) or 1.0
        vecs.append({t: x / mag for t, x in v.items()})
    return vecs


def cosine(v1, v2):
    if len(v1) > len(v2):
        v1, v2 = v2, v1
    return sum(val * v2.get(k, 0.0) for k, val in v1.items())


def jaccard(a, b):
    sa = set(w for w in norm(a).split() if w not in STOP and len(w) > 1)
    sb = set(w for w in norm(b).split() if w not in STOP and len(w) > 1)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / len(sa | sb)


def extract_quotes(s):
    return [norm(m) for m in QUOTE_RE.findall(str(s or "")) if len(norm(m)) >= 15]


def quote_overlap(q1_list, q2_list):
    for a in q1_list:
        sa = set(a.split())
        if len(sa) < 4:
            continue
        for b in q2_list:
            sb = set(b.split())
            if len(sb) < 4:
                continue
            ov = len(sa & sb) / min(len(sa), len(sb))
            if ov >= 0.72:
                return round(ov, 3)
    return 0.0


def main():
    # 1. Dump legacy bank via node vm
    node_code = r"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {} }; vm.createContext(ctx);
const files = [
  'chuong1.js','chuong2.js','chuong3.js','chuong4.js','chuong5.js','chuong6.js',
  'chum_ngu_lieu.js','chum_ngu_lieu_mo_rong_1.js','chum_ngu_lieu_mo_rong_2.js',
  'chum_ngu_lieu_mo_rong_3.js','chum_ngu_lieu_mo_rong_4.js','chum_ngu_lieu_mo_rong_5.js','chum_ngu_lieu_mo_rong_6.js'
];
const meta = {};
for (const f of files) {
  const before = (ctx.window.QUIZ_DATA && Array.isArray(ctx.window.QUIZ_DATA.tthcm)) ? ctx.window.QUIZ_DATA.tthcm.length : 0;
  vm.runInContext(fs.readFileSync(path.join('data/tthcm', f), 'utf8'), ctx, { filename: f });
  const after = ctx.window.QUIZ_DATA.tthcm.length;
  for (let i = before; i < after; i++) {
    ctx.window.QUIZ_DATA.tthcm[i]._file = f;
  }
  meta[f] = after - before;
}
process.stdout.write(JSON.stringify({ meta, items: ctx.window.QUIZ_DATA.tthcm }));
"""
    raw = subprocess.check_output(["node", "-e", node_code], cwd=ROOT_DIR)
    dump = json.loads(raw.decode("utf-8"))
    with open(LEGACY_DUMP, "w", encoding="utf-8") as f:
        json.dump(dump, f, ensure_ascii=False, indent=2)

    with open(PDF_JSON, "r", encoding="utf-8") as f:
        pdf_data = json.load(f)
    pdf_qs = pdf_data["questions"]

    leg_mcqs = [x for x in dump["items"] if x.get("type") == "mcq"]
    leg_clusters = [x for x in dump["items"] if x.get("type") == "passage_cluster"]
    print(f"PDF={len(pdf_qs)}, Legacy MCQ={len(leg_mcqs)}, Clusters={len(leg_clusters)}")

    # 2. Multi-channel duplicate screening
    all_stem_words = [word_tokens(q["question"]) for q in pdf_qs] + [word_tokens(q["question"]) for q in leg_mcqs]
    all_stem_chars = [char_ngrams(q["question"], 3) for q in pdf_qs] + [char_ngrams(q["question"], 3) for q in leg_mcqs]
    all_sa_words = [
        word_tokens(q["question"] + " " + q["options"][q["answer"]]) for q in pdf_qs
    ] + [
        word_tokens(q["question"] + " " + q["options"][q["answer"]]) for q in leg_mcqs
    ]
    all_quotes = [extract_quotes(q["question"]) for q in pdf_qs] + [extract_quotes(q["question"]) for q in leg_mcqs]

    v_stem_w = build_tfidf(all_stem_words)
    v_stem_c = build_tfidf(all_stem_chars)
    v_sa_w = build_tfidf(all_sa_words)
    np = len(pdf_qs)

    old_vs_pdf = []
    for i, lq in enumerate(leg_mcqs):
        li = np + i
        cands = []
        for j, pq in enumerate(pdf_qs):
            sw = cosine(v_stem_w[li], v_stem_w[j])
            sc = cosine(v_stem_c[li], v_stem_c[j])
            sa = cosine(v_sa_w[li], v_sa_w[j])
            sj = jaccard(lq["question"], pq["question"])
            aj = jaccard(lq["options"][lq["answer"]], pq["options"][pq["answer"]])
            qo = quote_overlap(all_quotes[li], all_quotes[j])
            # Multi-channel trigger
            if sw >= 0.30 or sa >= 0.35 or sc >= 0.48 or sj >= 0.38 or qo >= 0.72:
                score = max(sw, sa, sc * 0.85, qo)
                cands.append(
                    {
                        "pdf_id": pq["pdf_id"],
                        "pdf_ch": pq["chapter"],
                        "pdf_page": pq["page"],
                        "stem_w": round(sw, 3),
                        "stem_c": round(sc, 3),
                        "sa_w": round(sa, 3),
                        "stem_jac": round(sj, 3),
                        "ans_jac": round(aj, 3),
                        "quote_ov": qo,
                        "score": round(score, 3),
                        "pdf_q": pq["question"],
                        "pdf_ans": pq["options"][pq["answer"]],
                    }
                )
        cands.sort(key=lambda x: (-x["quote_ov"], -x["sa_w"], -x["stem_w"]))
        if cands:
            old_vs_pdf.append(
                {
                    "leg_id": lq["id"],
                    "leg_ch": int(lq["topic"][-1]),
                    "leg_sub": lq["sub"],
                    "leg_source": lq.get("source"),
                    "leg_level": lq.get("level"),
                    "leg_q": lq["question"],
                    "leg_ans": lq["options"][lq["answer"]],
                    "top_matches": cands[:3],
                }
            )
    old_vs_pdf.sort(key=lambda x: (-x["top_matches"][0]["score"], x["leg_id"]))

    # Internal legacy duplicates
    internal_dups = []
    for i in range(len(leg_mcqs)):
        for j in range(i + 1, len(leg_mcqs)):
            li, lj = np + i, np + j
            sw = cosine(v_stem_w[li], v_stem_w[lj])
            sc = cosine(v_stem_c[li], v_stem_c[lj])
            sa = cosine(v_sa_w[li], v_sa_w[lj])
            sj = jaccard(leg_mcqs[i]["question"], leg_mcqs[j]["question"])
            aj = jaccard(
                leg_mcqs[i]["options"][leg_mcqs[i]["answer"]],
                leg_mcqs[j]["options"][leg_mcqs[j]["answer"]],
            )
            qo = quote_overlap(all_quotes[li], all_quotes[lj])
            if sw >= 0.42 or sa >= 0.46 or sc >= 0.62 or sj >= 0.50 or qo >= 0.78:
                internal_dups.append(
                    {
                        "id1": leg_mcqs[i]["id"],
                        "id2": leg_mcqs[j]["id"],
                        "ch1": leg_mcqs[i]["topic"],
                        "ch2": leg_mcqs[j]["topic"],
                        "src1": leg_mcqs[i].get("source"),
                        "src2": leg_mcqs[j].get("source"),
                        "stem_w": round(sw, 3),
                        "stem_c": round(sc, 3),
                        "sa_w": round(sa, 3),
                        "stem_jac": round(sj, 3),
                        "ans_jac": round(aj, 3),
                        "quote_ov": qo,
                        "q1": leg_mcqs[i]["question"],
                        "a1": leg_mcqs[i]["options"][leg_mcqs[i]["answer"]],
                        "q2": leg_mcqs[j]["question"],
                        "a2": leg_mcqs[j]["options"][leg_mcqs[j]["answer"]],
                    }
                )
    internal_dups.sort(key=lambda x: (-max(x["sa_w"], x["stem_w"], x["quote_ov"]), x["id1"], x["id2"]))

    with open(DUP_OUT, "w", encoding="utf-8") as f:
        json.dump(
            {
                "old_vs_pdf_count": len(old_vs_pdf),
                "internal_dups_count": len(internal_dups),
                "old_vs_pdf": old_vs_pdf,
                "internal_dups": internal_dups,
            },
            f,
            ensure_ascii=False,
            indent=2,
        )

    # 3. Automated QA on 438 legacy MCQs
    mcq_flags = []
    for q in leg_mcqs:
        flags = []
        stem = q.get("question", "")
        opts = q.get("options", [])
        ans = q.get("answer")
        exp = q.get("explanation", "")
        if len(opts) != 4:
            flags.append({"cat": "integrity", "msg": f"Số phương án != 4 ({len(opts)})"})
        if not isinstance(ans, int) or ans < 0 or ans > 3:
            flags.append({"cat": "integrity", "msg": f"Chỉ số đáp án lỗi ({ans})"})
        if TRUE_FALSE_RE.search(stem):
            flags.append({"cat": "structure", "msg": "Có dấu hiệu câu Đúng/Sai"})
        if NEG_DOUBLE_RE.search(stem):
            flags.append({"cat": "technique", "msg": "Câu dẫn có phủ định kép"})
        for idx_o, o in enumerate(opts):
            if GIVEAWAY_RE.search(o):
                flags.append({"cat": "shuffle", "msg": f"Phương án {chr(65+idx_o)} phụ thuộc vị trí/giveaway: {o}"})
        if OPT_LETTER_IN_EXP_RE.search(exp):
            flags.append({"cat": "shuffle", "msg": f"Giải thích nhắc trực tiếp chữ cái A/B/C/D: {OPT_LETTER_IN_EXP_RE.findall(exp)}"})
        lens = [len(o.strip()) for o in opts]
        if lens and min(lens) > 0:
            ratio = max(lens) / min(lens)
            ans_len = lens[ans] if isinstance(ans, int) and 0 <= ans < len(lens) else 0
            other_avg = sum(l for i, l in enumerate(lens) if i != ans) / max(1, len(lens) - 1)
            if ratio > 1.65:
                flags.append({"cat": "length_skew", "msg": f"Lệch độ dài max/min={ratio:.2f} (lens={lens}, ans_idx={ans})"})
            elif other_avg > 0 and ans_len / other_avg > 1.55 and ans_len - other_avg >= 20:
                flags.append({"cat": "length_skew", "msg": f"Đáp án đúng dài hơn TB 3 nhiễu {(ans_len/other_avg):.2f}x ({ans_len} vs {other_avg:.1f} ký tự)"})
        # Unbalanced extreme words on distractors
        corr_ext = [p for p, r in EXTREME_RES if r.search(opts[ans])] if isinstance(ans, int) and 0 <= ans < len(opts) else []
        dist_ext = []
        for idx_o, o in enumerate(opts):
            if idx_o == ans:
                continue
            hits = [p for p, r in EXTREME_RES if r.search(o)]
            if hits:
                dist_ext.append(f"{chr(65+idx_o)}:{hits}")
        if dist_ext and not corr_ext and any(":" in d and len(d.split(",")) >= 2 for d in dist_ext):
            flags.append({"cat": "extreme_words", "msg": f"Phương án sai chứa >=2 từ cực đoan không cân bằng: {dist_ext}"})
        elif dist_ext and not corr_ext and any("luôn luôn" in d or "không bao giờ" in d or "tuyệt đối" in d or "duy nhất" in d for d in dist_ext):
            flags.append({"cat": "extreme_words", "msg": f"Phương án sai chứa từ tuyệt đối hóa (nhẹ): {dist_ext}"})
        # Duplicate options
        norm_opts = [norm(o) for o in opts]
        if len(set(norm_opts)) < len(norm_opts):
            flags.append({"cat": "integrity", "msg": "Có phương án trùng lặp"})
        # Missing/short explanation
        if len(exp.strip()) < 40:
            flags.append({"cat": "integrity", "msg": f"Giải thích ngắn ({len(exp.strip())} ký tự)"})
        if re.search(r"  +", stem + " " + " ".join(opts)):
            flags.append({"cat": "integrity", "msg": "Khoảng trắng kép"})
        # Typos / common glitches
        if re.search(r"\b(của của|và và|là là|được được|trong trong)\b", stem + " " + " ".join(opts), re.I):
            flags.append({"cat": "integrity", "msg": "Lặp từ liên tiếp"})
        if flags:
            mcq_flags.append({"id": q["id"], "topic": q["topic"], "source": q.get("source"), "flags": flags})

    # 4. Automated QA on 72 passage clusters (288 questions)
    cl_issues = []
    cl_topic_cnt = Counter()
    cl_sub_cnt = Counter()
    cl_role_cnt = Counter()
    cl_urls = set()
    cl_passages = set()
    for cl in leg_clusters:
        cl_topic_cnt[cl["topic"]] += 1
        p = cl.get("passage", "")
        issues = []
        if cl.get("sourceUrl") in cl_urls:
            issues.append("Trùng sourceUrl")
        cl_urls.add(cl.get("sourceUrl"))
        p_clean = norm(re.sub(r"\(\d+\)\s*", " ", p))
        if p_clean in cl_passages:
            issues.append("Trùng passage")
        cl_passages.add(p_clean)
        clause_nums = [int(x) for x in re.findall(r"\((\d+)\)\s*", p)]
        if clause_nums != list(range(1, len(clause_nums) + 1)):
            issues.append(f"Đánh số câu không liên tục: {clause_nums}")
        if len(cl.get("questions", [])) != 4:
            issues.append(f"Số câu con != 4 ({len(cl.get('questions', []))})")
        for q in cl.get("questions", []):
            cl_sub_cnt[f"{q['topic']}/{q['sub']}"] += 1
            cl_role_cnt[q.get("clusterRole", "")] += 1
            exp = q.get("explanation", "")
            opts = q.get("options", [])
            if OPT_LETTER_IN_EXP_RE.search(exp):
                issues.append(f"{q['id']}: Giải thích nhắc A/B/C/D")
            if any(GIVEAWAY_RE.search(o) for o in opts):
                issues.append(f"{q['id']}: Giveaway option")
            lens = [len(o.strip()) for o in opts]
            if lens and max(lens) / max(1, min(lens)) > 1.25:
                issues.append(f"{q['id']}: Lệch độ dài >1.25 ({lens})")
            for c in q.get("evidenceClauses", []):
                if c < 1 or c > len(clause_nums):
                    issues.append(f"{q['id']}: evidenceClause {c} ngoài phạm vi")
            # Check year/quote consistency hints or double-negative
            if NEG_DOUBLE_RE.search(q.get("question", "")):
                issues.append(f"{q['id']}: Phủ định kép")
        if issues:
            cl_issues.append({"id": cl["id"], "title": cl.get("title"), "issues": issues})

    # Topic/sub breakdown of legacy MCQs
    leg_by_ch = Counter(q["topic"] for q in leg_mcqs)
    leg_by_ch_src = defaultdict(Counter)
    leg_by_ch_sub = defaultdict(Counter)
    for q in leg_mcqs:
        leg_by_ch_src[q["topic"]][q.get("source")] += 1
        leg_by_ch_sub[q["topic"]][q.get("sub")] += 1

    # Summary of flags
    flag_cat_counts = Counter()
    for item in mcq_flags:
        for fl in item["flags"]:
            flag_cat_counts[fl["cat"]] += 1

    with open(QA_OUT, "w", encoding="utf-8") as f:
        json.dump(
            {
                "legacy_file_counts": dump["meta"],
                "legacy_mcq_total": len(leg_mcqs),
                "legacy_cluster_total": len(leg_clusters),
                "legacy_by_ch": dict(leg_by_ch),
                "legacy_by_ch_src": {k: dict(v) for k, v in leg_by_ch_src.items()},
                "legacy_by_ch_sub": {k: dict(v) for k, v in leg_by_ch_sub.items()},
                "mcq_flagged_count": len(mcq_flags),
                "mcq_flag_cat_counts": dict(flag_cat_counts),
                "mcq_flags": mcq_flags,
                "cluster_topic_counts": dict(cl_topic_cnt),
                "cluster_sub_counts": dict(cl_sub_cnt),
                "cluster_role_counts": dict(cl_role_cnt),
                "cluster_issues_count": len(cl_issues),
                "cluster_issues": cl_issues,
            },
            f,
            ensure_ascii=False,
            indent=2,
        )

    print("DUP CANDIDATES: Old vs PDF =", len(old_vs_pdf), "| Internal Legacy =", len(internal_dups))
    print("MCQ FLAGGED:", len(mcq_flags), "cats:", dict(flag_cat_counts))
    print("CLUSTER ISSUES:", len(cl_issues))
    print("CLUSTER TOPIC DIST:", dict(cl_topic_cnt))


if __name__ == "__main__":
    main()

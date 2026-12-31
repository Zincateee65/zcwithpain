# -*- coding: utf-8 -*-
"""
Automated Deep Audit Script for POLI202 Existing Passage Clusters (53 clusters, 212 sub-questions).
Reads data/tthcm/*.js via Node (read-only) and dumps audit/existing_clusters_dump.json,
then computes per-question, per-cluster, and bank-wide metrics into audit/existing_clusters_audit.json.
"""
import json
import os
import re
import subprocess
import unicodedata
from collections import Counter, defaultdict

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIT_DIR = os.path.join(ROOT, "audit")
DUMP_PATH = os.path.join(AUDIT_DIR, "existing_clusters_dump.json")
OUT_PATH = os.path.join(AUDIT_DIR, "existing_clusters_audit.json")

NODE_DUMP_JS = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const dataDir = path.join(process.cwd(), 'data', 'tthcm');
const mcqFiles = ['chuong1.js','chuong2.js','chuong3.js','chuong4.js','chuong5.js','chuong6.js'];
const clusterFiles = [
  'chum_ngu_lieu.js',
  'chum_ngu_lieu_mo_rong_1.js',
  'chum_ngu_lieu_mo_rong_2.js',
  'chum_ngu_lieu_mo_rong_3.js',
  'chum_ngu_lieu_mo_rong_4.js',
  'chum_ngu_lieu_mo_rong_5.js',
  'chum_ngu_lieu_mo_rong_6.js'
];
const ctx = { window: {} };
vm.createContext(ctx);
const mcqs = [];
const clusters = [];
const fileMap = {};
for (const f of mcqFiles) {
  const before = (ctx.window.QUIZ_DATA?.tthcm || []).length;
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), ctx, { filename: f });
  const arr = ctx.window.QUIZ_DATA.tthcm.slice(before);
  for (const x of arr) mcqs.push(x);
}
for (const f of clusterFiles) {
  const before = (ctx.window.QUIZ_DATA?.tthcm || []).length;
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), ctx, { filename: f });
  const arr = ctx.window.QUIZ_DATA.tthcm.slice(before);
  for (const x of arr) {
    fileMap[x.id] = f;
    clusters.push({ ...x, _file: f });
  }
}
fs.writeFileSync(path.join(process.cwd(), 'audit', 'existing_clusters_dump.json'), JSON.stringify({ mcqs, clusters }, null, 2), 'utf8');
console.log(JSON.stringify({ mcqCount: mcqs.length, clusterCount: clusters.length }));
"""

HEDGE_WORDS = [
    "cơ bản", "từng bước", "gắn liền với", "có chọn lọc",
    "đồng bộ", "hài hòa", "biện chứng", "thống nhất", "hữu cơ"
]

FORMULAIC_STEM_PATTERNS = [
    ("phản ánh trực tiếp", r"phản ánh trực tiếp"),
    ("vận dụng trực tiếp", r"vận dụng trực tiếp"),
    ("đánh tráo bản chất", r"đánh tráo bản chất"),
    ("trục quan hệ biện chứng", r"trục quan hệ biện chứng"),
    ("mạch logic toàn đoạn", r"mạch logic toàn đoạn"),
    ("điểm phát triển sáng tạo", r"điểm phát triển sáng tạo"),
    ("đề cập đến nội dung nào", r"đề cập đến nội dung nào"),
    ("ý nghĩa của đoạn trích", r"ý nghĩa của đoạn trích"),
    ("phản ánh", r"\bphản ánh\b"),
    ("vận dụng", r"\bvận dụng\b"),
]

GIVEAWAY_RE = re.compile(
    r"(?:tất\s+cả\s+(?:các\s+)?(?:đáp\s+án|phương\s+án|ý|câu|nội\s+dung)\s*(?:trên|dưới)"
    r"|cả\s*[a-d]\s*[,và&]+\s*[a-d]"
    r"|cả\s*(?:ba|3|bốn|4)\s*(?:phương\s+án|đáp\s+án|ý|câu)"
    r"|a\s*,\s*b\s*đúng|đều\s*(?:đúng|sai)\s*[.!?]?\s*$)",
    re.IGNORECASE
)

EXTREME_WORDS = [
    "luôn luôn", "chỉ có", "hoàn toàn không", "mọi", "duy nhất",
    "tuyệt đối", "không bao giờ", "vô điều kiện", "tách rời hoàn toàn"
]

OPT_LETTER_EXP_RE = re.compile(r"(?:phương\s+án|đáp\s+án|lựa\s+chọn)\s+[ABCD](?![A-Za-zÀ-ỹ0-9_])")
TEMPLATE_EXP_RE = re.compile(r"(?:Cả bốn phương án đều|Ba phương án (?:còn lại|nhiễu) (?:lệch|sai))", re.IGNORECASE)

THEME_RULES = [
    ("NQ 57 / Chuyển đổi số & KH-CN", re.compile(r"nghị quyết\s*(?:số\s*)?57|chuyển đổi số|khởi nghiệp sáng tạo|cmcn\s*4\.0|khoa học\s*[–-]\s*công nghệ|kinh tế dữ liệu", re.I)),
    ("NQ 68 / Kinh tế tư nhân", re.compile(r"nghị quyết\s*(?:số\s*)?68|kinh tế tư nhân", re.I)),
    ("Kỷ nguyên vươn mình / Mục tiêu 2030-2045", re.compile(r"kỷ nguyên vươn mình|tăng trưởng xanh|đổi mới mô hình tăng trưởng", re.I)),
    ("Bảo vệ nền tảng tư tưởng & Đại hội XIII-XIV", re.compile(r"bảo vệ nền tảng tư tưởng|đại hội\s*(?:xiii|xiv)|bốn kiên định|tính đảng,\s*tính khoa học", re.I)),
    ("Nhà Rồng 1911 / Hành trình cứu nước & Tua 1920", re.compile(r"nhà rồng|1911|đại hội tua|nguyễn tất thành|luận cương của lênin|thành lập đảng năm 1930", re.I)),
    ("Pác Bó 1941 / Toàn quốc kháng chiến / Biểu tượng", re.compile(r"pác bó|1941|lời kêu gọi toàn quốc kháng chiến|nhà văn hóa lớn|hai chặng đường lịch sử", re.I)),
    ("Văn hóa soi đường / NQ 80 / Công nghiệp VH / STEM / AI", re.compile(r"văn hóa soi đường|văn hóa|nghị quyết 80|công nghiệp văn hóa|stem|điện ảnh|chân,\s*thiện,\s*mỹ|phật giáo", re.I)),
    ("Đạo đức cách mạng / Xây và chống / Nêu gương", re.compile(r"đạo đức cách mạng|nêu gương|xây.*chống|chủ nghĩa cá nhân", re.I)),
]


def norm_tokens(text):
    s = unicodedata.normalize("NFC", str(text or "")).lower()
    s = re.sub(r"[“”\"‘’'`*_.,;:!?()\[\]{}\-–—/\\…]", " ", s)
    return [t for t in s.split() if t]


def word_count(text):
    s = str(text or "").strip()
    return len(s.split()) if s else 0


def ngrams(tokens, n):
    return set(tuple(tokens[i:i + n]) for i in range(max(0, len(tokens) - n + 1)))


def main():
    os.makedirs(AUDIT_DIR, exist_ok=True)
    res = subprocess.run(["node", "-e", NODE_DUMP_JS], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    if res.returncode != 0:
        raise RuntimeError(f"Node dump failed: {res.stderr}")
    print("Node dump:", res.stdout.strip())

    with open(DUMP_PATH, "r", encoding="utf-8") as f:
        dump = json.load(f)

    clusters = dump["clusters"]
    mcqs = dump["mcqs"]

    # Summary stats
    total_qs = 0
    all_opt_words = []
    all_opt_chars = []
    q_gt16 = 0
    q_gt20 = 0
    q_gt25 = 0
    q_w_ratio_gt15 = 0
    q_c_ratio_gt15 = 0
    q_corr_long_word_tie = 0
    q_corr_long_word_strict = 0
    q_corr_long_char_tie = 0
    q_corr_long_char_strict = 0
    q_shared_prefix3 = 0
    q_hedge_cue = 0
    q_ctrl_f = 0
    q_template_exp = 0
    q_giveaway = 0
    q_extreme_unbal = 0
    q_opt_letter_exp = 0
    q_intra_leak = 0

    stem_formula_counts = Counter()
    domains = Counter()
    topics = Counter()
    subs = Counter()
    roles = Counter()
    cogs = Counter()
    ans_dist = Counter()
    theme_clusters = defaultdict(list)

    cluster_reports = []

    for cl in clusters:
        cid = cl["id"]
        topics[cl["topic"]] += 1
        url = cl.get("sourceUrl", "")
        if url:
            m = re.match(r"https?://([^/]+)", url)
            domains[m.group(1) if m else "OTHER"] += 1
        else:
            domains["NONE"] += 1

        title_str = cl.get("title", "")
        matched_themes = []
        for tname, pat in THEME_RULES:
            if pat.search(title_str):
                matched_themes.append(tname)
                theme_clusters[tname].append(cid)
        if not matched_themes:
            matched_themes.append("Khác")
            theme_clusters["Khác"].append(cid)

        passage_toks = norm_tokens(re.sub(r"\(\d+\)", " ", cl.get("passage", "")))
        p_3grams = ngrams(passage_toks, 3)
        p_4grams = ngrams(passage_toks, 4)

        qs = cl.get("questions", [])
        # Precompute normalized 4-grams of each correct answer for intra-cluster leakage check
        corr_3grams = []
        stem_3grams = []
        for q in qs:
            ans = q["answer"]
            corr_3grams.append(ngrams(norm_tokens(q["options"][ans]), 4))
            stem_3grams.append(ngrams(norm_tokens(q["question"]), 4))

        q_reports = []
        cl_flags = set()
        for qi, q in enumerate(qs):
            total_qs += 1
            subs[f"{q['topic']}/{q['sub']}"] += 1
            roles[q.get("clusterRole", "none")] += 1
            cogs[q.get("cognitiveLevel", "none")] += 1
            ans = q["answer"]
            ans_dist[ans] += 1

            opts = q["options"]
            w_lens = [word_count(o) for o in opts]
            c_lens = [len(o.strip()) for o in opts]
            all_opt_words.extend(w_lens)
            all_opt_chars.extend(c_lens)

            w_min, w_max = min(w_lens), max(w_lens)
            c_min, c_max = min(c_lens), max(c_lens)
            w_ratio = round(w_max / w_min, 2) if w_min else 99.0
            c_ratio = round(c_max / c_min, 2) if c_min else 99.0

            gt16 = sum(1 for w in w_lens if w > 16)
            if w_max > 16:
                q_gt16 += 1
                cl_flags.add("opt>16w")
            if w_max > 20:
                q_gt20 += 1
            if w_max > 25:
                q_gt25 += 1
            if w_ratio > 1.5:
                q_w_ratio_gt15 += 1
                cl_flags.add("w_ratio>1.5")
            if c_ratio > 1.5:
                q_c_ratio_gt15 += 1

            corr_lw_tie = (w_lens[ans] == w_max)
            corr_lw_strict = (w_lens[ans] == w_max and w_lens.count(w_max) == 1)
            corr_lc_tie = (c_lens[ans] == c_max)
            corr_lc_strict = (c_lens[ans] == c_max and c_lens.count(c_max) == 1)
            if corr_lw_tie:
                q_corr_long_word_tie += 1
            if corr_lw_strict:
                q_corr_long_word_strict += 1
            if corr_lc_tie:
                q_corr_long_char_tie += 1
                cl_flags.add("corr_longest")
            if corr_lc_strict:
                q_corr_long_char_strict += 1

            # Shared leading prefix across all 4 options
            tok_lists = [o.strip().lower().split() for o in opts]
            sp = 0
            min_len_tok = min(len(t) for t in tok_lists)
            while sp < min_len_tok and all(t[sp] == tok_lists[0][sp] for t in tok_lists):
                sp += 1
            if sp >= 3:
                q_shared_prefix3 += 1
                cl_flags.add("shared_prefix")

            # Hedge cue exclusively in correct answer
            corr_low = opts[ans].lower()
            dist_low = [opts[i].lower() for i in range(4) if i != ans]
            hedge_hits = []
            for hw in HEDGE_WORDS:
                if hw in corr_low and not any(hw in dl for dl in dist_low):
                    hedge_hits.append(hw)
            if hedge_hits:
                q_hedge_cue += 1
                cl_flags.add("hedge_cue")

            # Ctrl+F trigram/4-gram overlap with passage
            opt_3 = [ngrams(norm_tokens(o), 3) for o in opts]
            opt_4 = [ngrams(norm_tokens(o), 4) for o in opts]
            corr_o3 = len(opt_3[ans] & p_3grams) / max(len(opt_3[ans]), 1)
            dist_o3 = sum(len(opt_3[i] & p_3grams) / max(len(opt_3[i]), 1) for i in range(4) if i != ans) / 3.0
            corr_o4_cnt = len(opt_4[ans] & p_4grams)
            dist_o4_avg = sum(len(opt_4[i] & p_4grams) for i in range(4) if i != ans) / 3.0
            is_ctrl_f = (corr_o3 >= 0.25 and corr_o3 - dist_o3 >= 0.15) or (corr_o4_cnt >= 3 and corr_o4_cnt - dist_o4_avg >= 2.0)
            if is_ctrl_f:
                q_ctrl_f += 1
                cl_flags.add("ctrl_f")

            # Formulaic stem check
            stem = q.get("question", "")
            stem_low = stem.lower()
            matched_formulas = []
            for label, pat in FORMULAIC_STEM_PATTERNS:
                if re.search(pat, stem_low):
                    if label in ("phản ánh", "vận dụng") and (
                        (label == "phản ánh" and "phản ánh trực tiếp" in matched_formulas) or
                        (label == "vận dụng" and "vận dụng trực tiếp" in matched_formulas)
                    ):
                        continue
                    matched_formulas.append(label)
                    stem_formula_counts[label] += 1
            if matched_formulas:
                cl_flags.add("formulaic_stem")

            # Giveaway & extreme words
            gv = [i for i, o in enumerate(opts) if GIVEAWAY_RE.search(o)]
            if gv:
                q_giveaway += 1
                cl_flags.add("giveaway")

            ext_dist_hits = []
            for i, o in enumerate(opts):
                if i == ans:
                    continue
                ol = o.lower()
                for ew in EXTREME_WORDS:
                    if re.search(rf"(?<![a-zà-ỹ0-9]){re.escape(ew)}(?![a-zà-ỹ0-9])", ol):
                        if not re.search(rf"(?<![a-zà-ỹ0-9]){re.escape(ew)}(?![a-zà-ỹ0-9])", corr_low):
                            ext_dist_hits.append((i, ew))
            if ext_dist_hits:
                q_extreme_unbal += 1
                cl_flags.add("extreme_unbal")

            # Intra-cluster leakage (4-gram shared between qi stem/correct and qj correct)
            leak_with = []
            my_c4 = corr_3grams[qi]
            for qj in range(len(qs)):
                if qj == qi:
                    continue
                shared_sc = stem_3grams[qi] & corr_3grams[qj]
                # Filter out super generic academic 4-grams
                generic = {
                    ("trong", "tư", "tưởng", "hồ"), ("tư", "tưởng", "hồ", "chí"), ("hồ", "chí", "minh"),
                    ("của", "chủ", "tịch", "hồ"), ("chủ", "tịch", "hồ", "chí"), ("độc", "lập", "dân", "tộc"),
                    ("chủ", "nghĩa", "xã", "hội"), ("giáo", "trình", "tư", "tưởng"), ("chủ", "nghĩa", "mác", "lênin"),
                    ("đại", "đoàn", "kết", "toàn"), ("đoàn", "kết", "toàn", "dân"), ("toàn", "dân", "tộc", "việt"),
                    ("khoa", "học", "công", "nghệ"), ("kinh", "tế", "tư", "nhân"), ("nền", "tảng", "tư", "tưởng"),
                    ("phát", "triển", "đất", "nước"), ("chuyển", "đổi", "số", "quốc"), ("phát", "triển", "bền", "vững"),
                    ("cán", "bộ", "đảng", "viên"), ("trong", "giai", "đoạn", "mới"), ("kỷ", "nguyên", "vươn", "mình"),
                    ("văn", "hóa", "soi", "đường"), ("soi", "đường", "cho", "quốc"), ("đường", "cho", "quốc", "dân"),
                    ("cho", "quốc", "dân", "đi")
                }
                meaningful = {g for g in shared_sc if g not in generic and len(set(g)) >= 3}
                if len(meaningful) >= 2:
                    leak_with.append(f"Q{qj+1}")
            if leak_with:
                q_intra_leak += 1
                cl_flags.add("intra_leak")

            # Explanation check
            exp = q.get("explanation", "")
            is_tpl_exp = bool(TEMPLATE_EXP_RE.search(exp))
            if is_tpl_exp:
                q_template_exp += 1
                cl_flags.add("tpl_exp")
            has_letter_exp = bool(OPT_LETTER_EXP_RE.search(exp))
            if has_letter_exp:
                q_opt_letter_exp += 1

            q_reports.append({
                "id": q["id"],
                "role": q.get("clusterRole", ""),
                "topic": q["topic"],
                "sub": q["sub"],
                "difficulty": q["difficulty"],
                "cognitiveLevel": q.get("cognitiveLevel", ""),
                "answer": ans,
                "w_lens": w_lens,
                "w_min": w_min,
                "w_max": w_max,
                "w_ratio": w_ratio,
                "c_lens": c_lens,
                "c_ratio": c_ratio,
                "opts_gt16": gt16,
                "corr_lw_tie": corr_lw_tie,
                "corr_lw_strict": corr_lw_strict,
                "corr_lc_tie": corr_lc_tie,
                "corr_lc_strict": corr_lc_strict,
                "shared_prefix": sp,
                "hedge_hits": hedge_hits,
                "ctrl_f_corr_o3": round(corr_o3, 3),
                "ctrl_f_dist_o3": round(dist_o3, 3),
                "ctrl_f_corr_o4_cnt": corr_o4_cnt,
                "is_ctrl_f": is_ctrl_f,
                "formulaic_stem": matched_formulas,
                "giveaway": gv,
                "extreme_unbal": ext_dist_hits,
                "intra_leak": leak_with,
                "exp_len": len(exp),
                "exp_words": word_count(exp),
                "is_tpl_exp": is_tpl_exp,
                "has_letter_exp": has_letter_exp
            })

        cluster_reports.append({
            "id": cid,
            "file": cl["_file"],
            "topic": cl["topic"],
            "topics": cl.get("topics", [cl["topic"]]),
            "title": title_str,
            "sourceOrg": cl.get("sourceOrg", ""),
            "sourceDate": cl.get("sourceDate", ""),
            "sourceUrl": url,
            "passage_words": word_count(cl.get("passage", "")),
            "clause_count": len(re.findall(r"\(\d+\)", cl.get("passage", ""))),
            "themes": matched_themes,
            "flags": sorted(cl_flags),
            "questions": q_reports
        })

    # Determine [THAY THẾ] vs [NÂNG CẤP] recommendations for redundancy balance
    # Keep bank lean & non-redundant while preserving best distinct sources.
    # Propose 13 clusters as [THAY THẾ] (heavily overlapping NQ57/CĐS, NQ68, BVNT, VH soi đường, Nhà Rồng/Pác Bó)
    # and 40 as [NÂNG CẤP] (0 [GIỮ NGUYÊN] due to 100% violating 6-16 word limit).
    replace_map = {
        "POLI202-CL17": "Trùng chủ đề Dự thảo Văn kiện Đại hội XIV / đường lối đổi mới với CL15, CL18, CL19 (nên thay bằng tình huống Ch1 về vận dụng phương pháp luận hoặc nhận thức qua các kỳ Đại hội VII–XI).",
        "POLI202-CL20": "Trùng chủ đề bảo vệ nền tảng tư tưởng trên mạng xã hội với CL13, CL14, CL22 (nên thay bằng Mini-case sinh viên phản bác thông tin sai lệch trên mạng).",
        "POLI202-CL22": "Trùng chủ đề bảo vệ nền tảng tư tưởng & lý luận – thực tiễn với CL13, CL14, CL21 (nên thay bằng cặp ngữ liệu đối chiếu lý luận – thực tiễn).",
        "POLI202-CL28": "Trùng mốc Bến cảng Nhà Rồng 5/6/1911 với CL23, CL24 (nên thay bằng thư/bài báo nguyên văn của Hồ Chí Minh giai đoạn 1919–1925 từ giáo trình).",
        "POLI202-CL30": "Ngữ liệu gián tiếp qua tư liệu điện ảnh, trùng giai đoạn 1911–1945 với CL24, CL29, CL31 (nên thay bằng ngữ liệu gốc thời kỳ 1945–1969).",
        "POLI202-CL32": "Trùng mốc Pác Bó 1941 với CL29 (nên thay bằng ngữ liệu về cơ sở thực tiễn Việt Nam cuối TK XIX – đầu TK XX đang rất mỏng).",
        "POLI202-CL37": "Trùng nặng chuỗi NQ 57 / chuyển đổi số với CL03, CL36, CL38, CL40, CL43, CL44 (nên thay bằng ngữ liệu về độc lập dân tộc / CM GPDT).",
        "POLI202-CL40": "Trùng nặng NQ 57 với CL03, CL36, CL43, CL44 (nên thay bằng Mini-case về thời kỳ quá độ lên CNXH ở Việt Nam).",
        "POLI202-CL41": "Trùng chủ đề KH-CN trong kỷ nguyên vươn mình với CL02, CL03, CL33, CL34 (nên thay bằng cặp ngữ liệu đối chiếu quan điểm ĐLDT gắn CNXH).",
        "POLI202-CL42": "Trùng NQ 68 / kinh tế tư nhân với CL04, CL39 (nên thay bằng ngữ liệu về động lực nội sinh / chống lực cản của CNXH).",
        "POLI202-CL43": "Trùng NQ 57 với CL03, CL36, CL44 (nên thay bằng trích đoạn lịch sử về xây dựng CNXH ở miền Bắc / Di chúc).",
        "POLI202-CL44": "Trùng NQ 57 với CL03, CL36 (nên thay bằng Mini-case phân biệt đặc trưng kinh tế – xã hội – văn hóa của CNXH).",
        "POLI202-CL67": "Trùng trực tiếp mô-típ “Văn hóa soi đường” với CL62, CL64, CL70 (nên thay bằng ngữ liệu đời thường của Hồ Chí Minh về đạo đức công vụ / nêu gương).",
    }

    for cr in cluster_reports:
        if cr["id"] in replace_map:
            cr["verdict"] = "THAY THẾ"
            cr["verdict_reason"] = replace_map[cr["id"]]
        else:
            cr["verdict"] = "NÂNG CẤP"
            cr["verdict_reason"] = "Ngữ liệu chính thống có giá trị riêng, nhưng toàn bộ 4 câu vượt chuẩn 6–16 từ (do rule cũ >=55 ký tự) và lặp khuôn câu dẫn/giải thích."

    all_opt_words_sorted = sorted(all_opt_words)
    n_opts = len(all_opt_words_sorted)
    summary = {
        "total_mcqs_untouched": len(mcqs),
        "total_clusters": len(clusters),
        "total_cluster_questions": total_qs,
        "verdict_counts": dict(Counter(c["verdict"] for c in cluster_reports)),
        "topics": dict(topics),
        "subs": dict(sorted(subs.items())),
        "domains": dict(domains),
        "roles": dict(roles),
        "cognitive_levels": dict(cogs),
        "answer_distribution": {str(k): v for k, v in sorted(ans_dist.items())},
        "option_words": {
            "min": all_opt_words_sorted[0],
            "median": all_opt_words_sorted[n_opts // 2],
            "mean": round(sum(all_opt_words_sorted) / n_opts, 2),
            "max": all_opt_words_sorted[-1],
        },
        "question_flaws": {
            "has_opt_gt16_words": q_gt16,
            "has_opt_gt20_words": q_gt20,
            "has_opt_gt25_words": q_gt25,
            "word_ratio_gt15": q_w_ratio_gt15,
            "char_ratio_gt15": q_c_ratio_gt15,
            "correct_longest_word_tie": q_corr_long_word_tie,
            "correct_longest_word_strict": q_corr_long_word_strict,
            "correct_longest_char_tie": q_corr_long_char_tie,
            "correct_longest_char_strict": q_corr_long_char_strict,
            "correct_longest_char_tie_pct": round(q_corr_long_char_tie * 100.0 / total_qs, 1),
            "shared_prefix_ge3": q_shared_prefix3,
            "hedge_cue_correct_only": q_hedge_cue,
            "ctrl_f_overlap": q_ctrl_f,
            "template_explanation": q_template_exp,
            "giveaway_options": q_giveaway,
            "extreme_word_unbalanced": q_extreme_unbal,
            "opt_letter_in_explanation": q_opt_letter_exp,
            "intra_cluster_leak": q_intra_leak,
        },
        "formulaic_stem_counts": dict(stem_formula_counts.most_common()),
        "theme_clusters": {k: v for k, v in theme_clusters.items()},
    }

    out = {"summary": summary, "clusters": cluster_reports}
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

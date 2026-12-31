# -*- coding: utf-8 -*-
"""
Hard automated validator for:
  1. audit/draft_12_new_clusters.json (12 new clusters, 48 sub-questions)
  2. audit/sample_6_upgrades.json (6 upgraded sample clusters, 24 sub-questions)
Checks every strict constraint from the Phase 1 plan and reports exact errors/warnings.
"""
import json
import os
import re
import unicodedata
from collections import Counter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIT_DIR = os.path.join(ROOT, "audit")

GIVEAWAY_RE = re.compile(
    r"(?:tất\s+cả\s+(?:các\s+)?(?:đáp\s+án|phương\s+án|ý|câu|nội\s+dung)\s*(?:trên|dưới)"
    r"|cả\s*[a-d]\s*[,và&]+\s*[a-d]"
    r"|cả\s*(?:ba|3|bốn|4)\s*(?:phương\s+án|đáp\s+án|ý|câu)"
    r"|a\s*,\s*b\s*đúng|đều\s*(?:đúng|sai)\s*[.!?]?\s*$)",
    re.IGNORECASE,
)
OPT_LETTER_EXP_RE = re.compile(r"(?:phương\s+án|đáp\s+án|lựa\s+chọn)\s+[ABCD](?![A-Za-zÀ-ỹ0-9_])")
EXTREME_WORDS = ["luôn luôn", "chỉ có", "hoàn toàn không", "vô điều kiện", "không bao giờ"]


def word_count(s):
    return len(str(s or "").strip().split())


def norm_word_set(s):
    t = unicodedata.normalize("NFC", str(s or "")).lower()
    t = re.sub(r"[“”\"‘’'`*_.,;:!?()\[\]{}\-–—/\\…]", " ", t)
    return set(w for w in t.split() if len(w) > 1)


def jaccard(a, b):
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def validate_set(clusters, label, existing_ids, existing_qsets=None, check_ans_balance=True, max_corr_longest_pct=30.0):
    errors = []
    warnings = []
    ans_dist = Counter()
    cog_dist = Counter()
    corr_long_char_tie = 0
    corr_long_word_tie = 0
    all_w_lens = []
    seen_ids = set()
    total_q = 0

    for cl in clusters:
        cid = cl["id"]
        if label == "NEW_12" and cid in existing_ids:
            errors.append(f"{cid}: collides with existing cluster ID")
        if cid in seen_ids:
            errors.append(f"{cid}: duplicate cluster ID in {label}")
        seen_ids.add(cid)

        qs = cl.get("questions", [])
        if len(qs) != 4:
            errors.append(f"{cid}: expected 4 questions, got {len(qs)}")
            continue

        cogs = [q["cognitiveLevel"] for q in qs]
        expected_cogs = ["thong-hieu", "van-dung", "van-dung", "van-dung-cao"]
        if cogs != expected_cogs:
            errors.append(f"{cid}: cognitive progression {cogs} != {expected_cogs}")

        for q in qs:
            total_q += 1
            qid = q["id"]
            if label == "NEW_12" and qid in existing_ids:
                errors.append(f"{qid}: collides with existing question ID")
            ans = q["answer"]
            ans_dist[ans] += 1
            cog_dist[q["cognitiveLevel"]] += 1
            opts = q["options"]
            if len(opts) != 4:
                errors.append(f"{qid}: must have 4 options")
                continue

            w_lens = [word_count(o) for o in opts]
            c_lens = [len(o.strip()) for o in opts]
            all_w_lens.extend(w_lens)

            for oi, (o, w) in enumerate(zip(opts, w_lens)):
                if w < 6 or w > 16:
                    errors.append(f"{qid} opt[{oi}]: {w} words outside [6, 16]: '{o}'")
                if GIVEAWAY_RE.search(o):
                    errors.append(f"{qid} opt[{oi}]: giveaway phrase '{o}'")
                if oi != ans:
                    for ew in EXTREME_WORDS:
                        if ew in o.lower() and ew not in opts[ans].lower():
                            errors.append(f"{qid} opt[{oi}]: forbidden extreme '{ew}' in distractor")

            w_ratio = max(w_lens) / min(w_lens)
            c_ratio = max(c_lens) / min(c_lens)
            if w_ratio > 1.5:
                errors.append(f"{qid}: word ratio {w_ratio:.2f} > 1.5 ({w_lens})")
            if c_ratio > 1.5:
                errors.append(f"{qid}: char ratio {c_ratio:.2f} > 1.5 ({c_lens})")

            if c_lens[ans] == max(c_lens):
                corr_long_char_tie += 1
            if w_lens[ans] == max(w_lens):
                corr_long_word_tie += 1

            # Shared leading prefix across all 4 options
            toks = [o.strip().lower().split() for o in opts]
            sp = 0
            while sp < min(len(t) for t in toks) and all(t[sp] == toks[0][sp] for t in toks):
                sp += 1
            if sp >= 3:
                errors.append(f"{qid}: shared leading prefix >=3 words ({toks[0][:sp]})")

            exp = q.get("explanation", "")
            if OPT_LETTER_EXP_RE.search(exp):
                errors.append(f"{qid}: explanation cites option letter A/B/C/D")
            if len(exp.strip()) < 50:
                errors.append(f"{qid}: explanation too short ({len(exp)} chars)")

            # Check Jaccard similarity against existing bank (only for NEW_12)
            if existing_qsets:
                q_set = norm_word_set(q["question"] + " " + opts[ans])
                for eid, eset in existing_qsets:
                    sim = jaccard(q_set, eset)
                    if sim > 0.55:
                        warnings.append(f"{qid}: Jaccard {sim:.2f} with {eid}")

    corr_pct_c = round(corr_long_char_tie * 100.0 / max(total_q, 1), 1)
    corr_pct_w = round(corr_long_word_tie * 100.0 / max(total_q, 1), 1)
    if corr_pct_c > max_corr_longest_pct:
        errors.append(f"{label}: correct_longest_char_tie {corr_pct_c}% > {max_corr_longest_pct}%")

    if check_ans_balance:
        expected_each = total_q // 4
        for k in range(4):
            if ans_dist[k] != expected_each:
                warnings.append(f"{label}: answer[{k}] count {ans_dist[k]} != {expected_each}")

    summary = {
        "label": label,
        "clusters": len(clusters),
        "questions": total_q,
        "word_min": min(all_w_lens),
        "word_max": max(all_w_lens),
        "word_mean": round(sum(all_w_lens) / len(all_w_lens), 2),
        "corr_longest_char_tie": f"{corr_long_char_tie}/{total_q} ({corr_pct_c}%)",
        "corr_longest_word_tie": f"{corr_long_word_tie}/{total_q} ({corr_pct_w}%)",
        "answer_dist": {str(k): ans_dist[k] for k in range(4)},
        "cog_dist": dict(cog_dist),
        "errors": errors,
        "warnings": warnings,
    }
    return summary


def main():
    with open(os.path.join(AUDIT_DIR, "existing_clusters_dump.json"), "r", encoding="utf-8") as f:
        dump = json.load(f)

    existing_ids = set()
    existing_qsets = []
    for cl in dump["clusters"]:
        existing_ids.add(cl["id"])
        for q in cl["questions"]:
            existing_ids.add(q["id"])
            existing_qsets.append((q["id"], norm_word_set(q["question"] + " " + q["options"][q["answer"]])))
    for m in dump["mcqs"]:
        existing_ids.add(m["id"])
        existing_qsets.append((m["id"], norm_word_set(m["question"] + " " + m["options"][m["answer"]])))

    with open(os.path.join(AUDIT_DIR, "draft_12_new_clusters.json"), "r", encoding="utf-8") as f:
        new12 = json.load(f)
    with open(os.path.join(AUDIT_DIR, "sample_6_upgrades.json"), "r", encoding="utf-8") as f:
        samp6 = json.load(f)

    res_new = validate_set(new12, "NEW_12", existing_ids, existing_qsets, check_ans_balance=True, max_corr_longest_pct=30.0)
    res_samp = validate_set(samp6, "SAMPLE_6", set(), None, check_ans_balance=True, max_corr_longest_pct=30.0)

    print(json.dumps({"NEW_12": res_new, "SAMPLE_6": res_samp}, ensure_ascii=False, indent=2))
    if res_new["errors"] or res_samp["errors"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()

# -*- coding: utf-8 -*-
"""Extract SSOT PDF for POLI202 (Tư tưởng Hồ Chí Minh) with rawdict bbox gap spacing."""
import json
import os
import re
import sys
import pymupdf

sys.stdout.reconfigure(encoding="utf-8")

PDF_PATH = r"C:\Users\Admin\OneDrive\Documents\HNUE\TTHCM\Câu hỏi trắc nghiệm Tư tưởng Hồ Chí Minh Trọn bộ.pdf"
OUT_DIR = os.path.dirname(os.path.abspath(__file__))
TXT_OUT = os.path.join(OUT_DIR, "poli202_pdf_extracted.txt")
JSON_OUT = os.path.join(OUT_DIR, "poli202_pdf_parsed.json")

POS_DEP_RE = re.compile(
    r"(?:tất\s+cả\s+(?:các\s+)?(?:phương\s+án|đáp\s+án|ý|câu)"
    r"|cả\s+(?:ba|hai|3|2|bốn|4|[a-d]\s*[,và&]+\s*[a-d])"
    r"|đều\s*(?:đúng|sai)"
    r"|(?:phương\s+án|đáp\s+án)\s+(?:trên|dưới)"
    r"|(?:phương\s+án|đáp\s+án|câu|ý)\s+[A-D]\b)",
    re.IGNORECASE,
)


def extract_page_clean(page):
    lines_out = []
    d = page.get_text("rawdict")
    for b in d["blocks"]:
        if "lines" not in b:
            continue
        for l in b["lines"]:
            chars = []
            for s in l["spans"]:
                fsize = s["size"]
                for c in s["chars"]:
                    chars.append((c["c"], c["bbox"], fsize))
            if not chars:
                continue
            buf = []
            for i, (ch, bbox, fsize) in enumerate(chars):
                if i > 0:
                    prev_ch, prev_bbox, prev_fsize = chars[i - 1]
                    gap = bbox[0] - prev_bbox[2]
                    if prev_ch != " " and ch != " " and gap > max(1.8, 0.16 * min(fsize, prev_fsize)):
                        buf.append(" ")
                buf.append(ch)
            line_txt = "".join(buf).strip()
            if line_txt:
                lines_out.append(line_txt)
    return "\n".join(lines_out)


def clean_ws(s):
    return re.sub(r"\s+", " ", s).strip()


def detect_minor_notes(stem, options):
    notes = []
    joined = " | ".join([stem] + options)
    # Check double spaces or stray spacing before punctuation
    if re.search(r"\s+[.,;:?!]", joined):
        notes.append("Có khoảng trắng thừa trước dấu câu")
    # Check unbalanced quotes
    q_open = joined.count("“")
    q_close = joined.count("”")
    if q_open != q_close:
        notes.append(f"Ngoặc kép cong không cân bằng (“={q_open}, ”={q_close})")
    if joined.count('"') % 2 != 0:
        notes.append("Ngoặc kép thẳng không cân bằng")
    # Check missing closing/opening parens
    if joined.count("(") != joined.count(")"):
        notes.append(f"Ngoặc đơn không cân bằng ((={joined.count('(')}, )={joined.count(')')})")
    # Check trailing punctuation inconsistency among options
    if re.search(r"\.\.\.\.\.", joined):
        notes.append("Chuỗi dấu chấm bất thường")
    if re.search(
        r"[a-zàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]"
        r"[A-ZÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]",
        joined,
    ):
        notes.append("Có thể dính chữ thường–hoa")
    return notes


def main():
    doc = pymupdf.open(PDF_PATH)
    pages_raw = []
    for idx, page in enumerate(doc):
        pnum = idx + 1
        txt = extract_page_clean(page)
        pl = txt.splitlines()
        if pl and pl[-1].strip() == str(pnum):
            pl = pl[:-1]
        pages_raw.append((pnum, "\n".join(pl)))

    # Write extracted full text with page markers
    with open(TXT_OUT, "w", encoding="utf-8") as f:
        for pnum, ptxt in pages_raw:
            f.write(f"\n=== TRANG {pnum} ===\n")
            f.write(ptxt + "\n")

    # Build text with inline page markers to map each question to its starting page
    marked_text = "\n".join(f"\n<<PAGE:{pnum}>>\n{ptxt}" for pnum, ptxt in pages_raw)

    parts = marked_text.split("GỢI Ý ĐÁP ÁN HỆ THỐNG CÂU HỎI TRẮC NGHIỆM")
    if len(parts) != 2:
        raise RuntimeError(f"Expected 2 parts split by answer header, got {len(parts)}")
    q_part = parts[0]
    a_part = parts[1].split("TÀI LIỆU THAM KHẢO")[0]

    # Parse answers
    a_part_clean = re.sub(r"<<PAGE:\d+>>", "", a_part)
    a_splits = re.split(r"(?m)^Chương\s+([1-6])\s*$", a_part_clean)
    ans_map = {}
    for i in range(1, len(a_splits), 2):
        ch = int(a_splits[i])
        pairs = re.findall(r"Câu\s+(\d+)\.\s*([A-D])", a_splits[i + 1])
        ans_map[ch] = {int(n): a for n, a in pairs}

    # Parse questions with page tracking
    questions = []
    ch_splits = re.split(r"(CHƯƠNG\s+[1-6]\s*:)", q_part)
    chapter_titles = {}
    for i in range(1, len(ch_splits), 2):
        ch = int(re.search(r"[1-6]", ch_splits[i]).group())
        body = ch_splits[i + 1]
        # Track page numbers before this chapter header
        prev_pages = re.findall(r"<<PAGE:(\d+)>>", "".join(ch_splits[:i + 1]))
        current_page = int(prev_pages[-1]) if prev_pages else 1

        # Extract chapter title (text before first Câu 1.)
        first_q_pos = re.search(r"(?m)^Câu\s+1\.", body)
        title_raw = body[: first_q_pos.start()] if first_q_pos else ""
        chapter_titles[ch] = clean_ws(re.sub(r"<<PAGE:\d+>>", " ", title_raw))

        # Iterate through chunks split at line-start Câu N.
        # First update page across the whole body by tracking marker positions
        chunks = re.split(r"(?m)^(?=Câu\s+\d+\.)", body)
        for chunk in chunks:
            m = re.match(r"^Câu\s+(\d+)\.\s*(.*)", chunk.strip(), re.S)
            if not m:
                pgs = re.findall(r"<<PAGE:(\d+)>>", chunk)
                if pgs:
                    current_page = int(pgs[-1])
                continue
            q_page = current_page
            pgs_in_chunk = re.findall(r"<<PAGE:(\d+)>>", chunk)
            if pgs_in_chunk:
                current_page = int(pgs_in_chunk[-1])

            qnum = int(m.group(1))
            rest_clean = re.sub(r"<<PAGE:\d+>>", " ", m.group(2))
            opts_split = re.split(r"(?m)^([A-D])\.\s*", rest_clean)
            stem = clean_ws(opts_split[0])
            om = {}
            for j in range(1, len(opts_split) - 1, 2):
                om[opts_split[j]] = clean_ws(opts_split[j + 1])

            if sorted(om.keys()) != ["A", "B", "C", "D"]:
                raise RuntimeError(f"Ch{ch} Q{qnum} bad options keys: {list(om.keys())}")
            ans_letter = ans_map[ch].get(qnum)
            if ans_letter not in ("A", "B", "C", "D"):
                raise RuntimeError(f"Ch{ch} Q{qnum} missing answer")

            options = [om["A"], om["B"], om["C"], om["D"]]
            pos_dep_hits = [
                f"{lbl}: {opt}"
                for lbl, opt in zip(["A", "B", "C", "D"], options)
                if POS_DEP_RE.search(opt)
            ]
            notes = detect_minor_notes(stem, options)
            if any(not o for o in options):
                notes.append("Có phương án rỗng")

            questions.append(
                {
                    "pdf_id": f"PDF-C{ch}-{qnum:02d}",
                    "chapter": ch,
                    "qnum": qnum,
                    "page": q_page,
                    "question": stem,
                    "options": options,
                    "answer": ord(ans_letter) - ord("A"),
                    "answer_letter": ans_letter,
                    "position_dependent": bool(pos_dep_hits),
                    "position_dependent_hits": pos_dep_hits,
                    "raw_notes": notes,
                }
            )

    # Validation checks
    expected_counts = {1: 25, 2: 50, 3: 60, 4: 51, 5: 51, 6: 54}
    summary_by_ch = {}
    for ch in range(1, 7):
        ch_qs = [q for q in questions if q["chapter"] == ch]
        nums = [q["qnum"] for q in ch_qs]
        assert len(ch_qs) == expected_counts[ch], f"Ch{ch} got {len(ch_qs)}"
        assert nums == list(range(1, expected_counts[ch] + 1)), f"Ch{ch} non-sequential"
        assert len(ans_map[ch]) == expected_counts[ch], f"Ans Ch{ch} count mismatch"
        ans_dist = [sum(1 for q in ch_qs if q["answer"] == i) for i in range(4)]
        summary_by_ch[f"C{ch}"] = {
            "count": len(ch_qs),
            "ans_dist": ans_dist,
            "pos_dep": sum(1 for q in ch_qs if q["position_dependent"]),
            "notes_count": sum(1 for q in ch_qs if q["raw_notes"]),
        }

    # Check global text quality
    full_plain = "\n".join(ptxt for _, ptxt in pages_raw)
    mojibake = re.findall(r"(Ã[\x80-\xBF]|Â[\x80-\xBF]|\uFFFD|â€|Ä‘|Æ°)", full_plain)
    long_words = sorted(set(w for w in re.findall(r"[A-Za-zÀ-ỹ]+", full_plain) if len(w) > 8))
    split_upper = [
        x
        for x in set(
            re.findall(
                r"\b[A-ZÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÊỀẾỂỄỆÔỒỐỔỖỘƠỜỚỞỠỢƯỪỨỬỮỰ]\s+[A-ZÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬĐÊỀẾỂỄỆÔỒỐỔỖỘƠỜỚỞỠỢƯỪỨỬỮỰ]{1,2}\b",
                full_plain,
            )
        )
        if not re.match(r"^[A-D]\s+", x)
    ]

    with open(JSON_OUT, "w", encoding="utf-8") as f:
        json.dump(
            {
                "source_pdf": PDF_PATH,
                "total_pages": len(doc),
                "total_questions": len(questions),
                "chapter_titles": chapter_titles,
                "summary_by_chapter": summary_by_ch,
                "quality_checks": {
                    "mojibake_count": len(mojibake),
                    "long_words_gt8": long_words,
                    "split_upper": split_upper,
                },
                "questions": questions,
            },
            f,
            ensure_ascii=False,
            indent=2,
        )

    print("EXTRACTION OK:", len(questions), "questions,", len(doc), "pages")
    print("TXT:", TXT_OUT)
    print("JSON:", JSON_OUT)
    print("Summary by chapter:", json.dumps(summary_by_ch, ensure_ascii=False))
    print("Quality checks:", {"mojibake": len(mojibake), "long_words_gt8": long_words, "split_upper": split_upper})
    print("Position-dependent PDF questions:")
    for q in questions:
        if q["position_dependent"]:
            print(f"  {q['pdf_id']} (p.{q['page']}, ans={q['answer_letter']}): {q['question'][:80]} | {q['position_dependent_hits']}")
    print("Questions with raw_notes:")
    for q in questions:
        if q["raw_notes"]:
            print(f"  {q['pdf_id']} (p.{q['page']}): {q['raw_notes']} | {q['question'][:70]}")


if __name__ == "__main__":
    main()

# -*- coding: utf-8 -*-
"""Generate audit/merge_POLI202_changelog.md summarizing all Phase 2 changes."""
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

AUDIT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_MD = os.path.join(AUDIT_DIR, "merge_POLI202_changelog.md")

with open(os.path.join(AUDIT_DIR, "build_poli202_report.py"), encoding="utf-8") as f:
    src = f.read().split("# Load data")[0]
ns = {"__file__": os.path.join(AUDIT_DIR, "build_poli202_report.py")}
exec(src, ns)

with open(os.path.join(AUDIT_DIR, "merge_poli202.py"), encoding="utf-8") as f:
    msrc = f.read().split("def main()")[0]
mns = {"__file__": os.path.join(AUDIT_DIR, "merge_poli202.py")}
exec(msrc, mns)

with open(os.path.join(AUDIT_DIR, "_merge_summary.json"), encoding="utf-8") as f:
    summary = json.load(f)
with open(os.path.join(AUDIT_DIR, "legacy_bank_dump.json"), encoding="utf-8") as f:
    leg_map = {q["id"]: q for q in json.load(f)["items"] if q.get("type") == "mcq"}
with open(os.path.join(AUDIT_DIR, "poli202_pdf_parsed.json"), encoding="utf-8") as f:
    pdf_map = {q["pdf_id"]: q for q in json.load(f)["questions"]}

EXACT_PDF = ns["EXACT_PDF"]
SAMESAME_PDF = ns["SAMESAME_PDF"]
INTERNAL_DUP_DROP = ns["INTERNAL_DUP_DROP"]
DELETE_OTHER = ns["DELETE_OTHER"]
LEGACY_FIXES = mns["LEGACY_FIXES"]

OLD_CH_COUNTS = {1: 86, 2: 99, 3: 102, 4: 20, 5: 20, 6: 111}
CLUSTER_COUNTS = {1: 11, 2: 11, 3: 17, 4: 11, 5: 8, 6: 14}


def trunc(s, n=85):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    return s if len(s) <= n else s[: n - 1] + "…"


lines = []
lines.append("# CHANGELOG HỢP NHẤT NGÂN HÀNG ĐỀ POLI202 (TƯ TƯỞNG HỒ CHÍ MINH)")
lines.append("")
lines.append("- **Ngày thực hiện:** `2026-12-31`")
lines.append("- **Tài liệu chuẩn (SSOT):** `C:\\Users\\Admin\\OneDrive\\Documents\\HNUE\\TTHCM\\Câu hỏi trắc nghiệm Tư tưởng Hồ Chí Minh Trọn bộ.pdf`")
lines.append("- **Nhãn nguồn (`source`):** `\"Sách trắc nghiệm tư tưởng hồ chí minh\"` (290 câu PDF) | `\"legacy\"` (348 câu cũ giữ lại)")
lines.append("- **Giải thích bổ sung:** Toàn bộ 290 câu PDF được gắn giải thích chuẩn Giáo trình Bộ GD&ĐT 2021 với tiền tố `[Giải thích bổ sung]`.")
lines.append("- **File giữ nguyên (không chỉnh sửa):** 7 file chùm ngữ liệu đọc hiểu `data/tthcm/chum_ngu_lieu*.js` (72 chùm × 4 = 288 câu con), `TTHCM-C3-014` và `TTHCM-C6-050`.")
lines.append("")

lines.append("## 1. Tổng quan Trước / Sau Hợp nhất")
lines.append("")
lines.append("| Chương | Trước (MCQ cũ) | Loại bỏ (cũ) | Giữ/Sửa (`legacy`) | Thêm từ PDF | **Sau (MCQ)** | Chùm (câu con) | **Tổng câu** |")
lines.append("| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |")
for ch in range(1, 7):
    old_c = OLD_CH_COUNTS[ch]
    kept = summary["legacy_kept_by_ch"][str(ch)]
    drop = old_c - kept
    pdf_c = summary["pdf_added_by_ch"][str(ch)]
    merged = kept + pdf_c
    cl = CLUSTER_COUNTS[ch]
    lines.append(f"| Chương {ch} | {old_c} | {drop} | {kept} | {pdf_c} | **{merged}** | {cl} ({cl*4}) | **{merged + cl*4}** |")
lines.append(
    f"| **TỔNG** | **438** | **{summary['total_legacy_dropped']}** | **{summary['total_legacy_kept']}** | "
    f"**{summary['total_pdf']}** | **{summary['total_merged_mcq']}** | **72 (288)** | **{summary['grand_total']}** |"
)
lines.append("")

lines.append("## 2. File Sao lưu & File Hệ thống Đã Cập nhật")
lines.append("")
lines.append("### 2.1. File sao lưu (`.backup.20261231`)")
for ch in range(1, 7):
    lines.append(f"- `data/tthcm/chuong{ch}.js.backup.20261231`")
lines.append("")
lines.append("### 2.2. File mã nguồn & cấu hình đã cập nhật")
lines.append("- `data/tthcm/chuong1.js` .. `data/tthcm/chuong6.js`: dữ liệu hợp nhất (638 câu đơn MCQ).")
lines.append("- `src/data/subjects.js`: cập nhật `heroLead` và `bankSummary.totalQuestions` từ `726` → `926`; nâng cache-buster `?v=4` cho `chuong1..6.js`.")
lines.append("- `src/components/question-card.js`: hiển thị nhãn nguồn gọn cho `legacy` (`Nguồn: Ngân hàng bổ sung`) và `Sách trắc nghiệm tư tưởng hồ chí minh` (không lặp nếu `reference` đã ghi sẵn).")
lines.append("- `scripts/audit-tthcm.js`: cập nhật `EXPECTED_MCQ_FILES`, `VALID_SOURCES`, kiểm tra `dataScripts` từ `subjects.js`, thêm kiểm tra cấm nhắc chữ cái A/B/C/D trong giải thích MCQ và bắt buộc `[Giải thích bổ sung]` cho câu PDF, ngoại lệ `C. Mác` trong `OPT_PREFIX_RE`, tách kiểm định lệch độ dài `< 5%` cho `legacy` (giữ nguyên văn PDF).")
lines.append("")

lines.append("## 3. Câu PDF Bị Loại Theo Yêu Cầu Người Dùng (1 câu)")
lines.append("")
lines.append("- **`PDF-C5-12`** (Chương 5, Câu 12, Tr.34): *Có bao nhiêu nguyên tắc xây dựng và hoạt động của Mặt trận Dân tộc thống nhất theo tư tưởng Hồ Chí Minh?* — Đã loại bỏ theo quyết định người dùng do mâu thuẫn số lượng (PDF ghi 4 nguyên tắc, GT 2021 & bản cũ ghi 3 nguyên tắc).")
lines.append("")

lines.append("## 4. Danh sách Đầy đủ 74 Câu Cũ Được Thay Thế Bởi PDF")
lines.append("")
lines.append("| ID cũ bị thay | Loại trùng | Câu PDF thay thế | Tóm tắt câu cũ |")
lines.append("| :--- | :--- | :--- | :--- |")
for qid in sorted(EXACT_PDF):
    pid, _ = EXACT_PDF[qid]
    lines.append(f"| `{qid}` | Trùng hẳn | `{pid}` | {trunc(leg_map[qid]['question'])} |")
for qid in sorted(SAMESAME_PDF):
    pid, _ = SAMESAME_PDF[qid]
    note = " *(bỏ cả 2)*" if pid == "PDF-C5-12" else ""
    lines.append(f"| `{qid}` | Same-same | `{pid}`{note} | {trunc(leg_map[qid]['question'])} |")
lines.append("")

lines.append("## 5. Danh sách Đầy đủ 16 Câu Cũ Bị Xóa (14 trùng nội bộ + 2 vụn vặt)")
lines.append("")
lines.append("| ID cũ bị xóa | Nhóm lý do | Chi tiết |")
lines.append("| :--- | :--- | :--- |")
for qid in sorted(INTERNAL_DUP_DROP):
    keep_id, reason = INTERNAL_DUP_DROP[qid]
    lines.append(f"| `{qid}` | Trùng nội bộ (giữ `{keep_id}`) | {reason} |")
for qid, reason in sorted(DELETE_OTHER.items()):
    lines.append(f"| `{qid}` | Chi tiết vụn vặt | {reason} |")
lines.append("")

lines.append("## 6. Danh sách Đầy đủ 35 Câu Cũ Đã Sửa (giữ nguyên ID & đáp án)")
lines.append("")
lines.append("| ID cũ | Thay đổi đã áp dụng |")
lines.append("| :--- | :--- |")
for qid in sorted(LEGACY_FIXES):
    lines.append(f"| `{qid}` | {LEGACY_FIXES[qid]['_note']} |")
lines.append("")
lines.append("*Ghi chú:* `TTHCM-C3-014` (giữ nguyên theo chỉ đạo người dùng) và `TTHCM-C6-050` (4 phương án đều là bút danh thật) không chỉnh sửa.")
lines.append("")

lines.append("## 7. Danh sách Đầy đủ 290 Câu Thêm Mới Từ PDF Chuẩn")
lines.append("")
lines.append("| ID mới | PDF ID | Chương / Mục | Mức độ | Ghi chú kỹ thuật |")
lines.append("| :--- | :--- | :--- | :---: | :--- |")
for new_id, pid, ch, sub, lvl, note in summary["pdf_id_mapping"]:
    lines.append(f"| `{new_id}` | `{pid}` | `chuong{ch}/{sub}` | `{lvl}` | {note if note else 'Giữ nguyên bản PDF'} |")
lines.append("")

lines.append("## 8. Kết quả Kiểm chứng Tự động")
lines.append("")
lines.append("- **`node scripts/audit-tthcm.js`:** **PASS (`errorsCount: 0`)**")
lines.append("  - Tổng ngân hàng: **926 câu** (`638` câu đơn MCQ + `72` chùm / `288` câu con)")
lines.append("  - Phân bố nguồn: `Sách trắc nghiệm tư tưởng hồ chí minh`: **290** | `legacy`: **348**")
lines.append("  - Phân bố mức độ: `NB: 171` | `TH: 332` | `VD: 135` (`chuong4` & `chuong5`: `0` câu `VD`)")
lines.append("  - Cổng chất lượng: `giveawaysCount: 0`, `templateExplanationsCount: 0`, `ocrErrorsCount: 0`, `abbrevSplitCount: 0`, `clusterExtremeWrong1/2Count: 0`, `clusterLengthViolations: 0`, `legacySevereSkewPct: 0.29%` (`1/348`), `pdfPreservedSkewGt165Count: 114` (giữ nguyên bản PDF)")
lines.append("  - Phủ mục: `16/16 subs`")
lines.append("  - Stress-test lắp đề 40 câu: **50/50 PASS** (`57` chùm khác nhau được rút, `0` câu VD rò ở Chương 4/5)")
lines.append("- **Kiểm tra trùng lặp sau hợp nhất:** **0 cặp trùng** (638/638 ID duy nhất; 8 cặp cùng khung câu dẫn đều là câu chuỗi hỏi đáp án khác nhau).")
lines.append("- **Kiểm tra cú pháp JS (Node VM):** **9/9 file OK** (`chuong1..6.js`, `src/data/subjects.js`, `src/components/question-card.js`, `scripts/audit-tthcm.js`).")
lines.append("")

with open(OUT_MD, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(lines))

print("CHANGELOG WRITTEN:", OUT_MD, f"({len(lines)} lines)")

# -*- coding: utf-8 -*-
"""
Generates audit/audit_and_draft_clusters_POLI202.md from:
  - audit/existing_clusters_audit.json
  - audit/existing_clusters_dump.json
  - audit/draft_12_new_clusters.json
  - audit/sample_6_upgrades.json
"""
import json
import os
from collections import Counter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIT_DIR = os.path.join(ROOT, "audit")
OUT_MD = os.path.join(AUDIT_DIR, "audit_and_draft_clusters_POLI202.md")
LETTERS = ["A", "B", "C", "D"]
COG_VN = {
    "thong-hieu": "Thông hiểu",
    "van-dung": "Vận dụng / Phân tích",
    "van-dung-cao": "Vận dụng cao",
}


def fmt_q_flaws(q):
    tags = []
    if q["opts_gt16"] > 0:
        tags.append(f"{q['opts_gt16']}/4 pa >16 từ ({q['w_min']}–{q['w_max']}w)")
    if q["w_ratio"] > 1.5:
        tags.append(f"tỷ lệ từ {q['w_ratio']}")
    if q["corr_lc_tie"]:
        tags.append("đáp án đúng dài nhất")
    if q["shared_prefix"] >= 3:
        tags.append(f"lặp {q['shared_prefix']} từ đầu")
    if q["hedge_hits"]:
        tags.append("rào đón: " + ", ".join(q["hedge_hits"]))
    if q["is_ctrl_f"]:
        tags.append(f"Ctrl+F ({q['ctrl_f_corr_o3']:.2f}/{q['ctrl_f_dist_o3']:.2f})")
    if q["formulaic_stem"]:
        tags.append("stem mòn: " + ", ".join(q["formulaic_stem"]))
    if q["extreme_unbal"]:
        words = sorted({ew for _, ew in q["extreme_unbal"]})
        tags.append("cực đoan nhiễu: " + ", ".join(words))
    if q["intra_leak"]:
        tags.append("nguy cơ lộ với " + ",".join(q["intra_leak"]))
    if q["is_tpl_exp"]:
        tags.append("giải thích template")
    return "; ".join(tags) if tags else "Đạt"


def main():
    with open(os.path.join(AUDIT_DIR, "existing_clusters_audit.json"), "r", encoding="utf-8") as f:
        audit = json.load(f)
    with open(os.path.join(AUDIT_DIR, "existing_clusters_dump.json"), "r", encoding="utf-8") as f:
        dump = json.load(f)
    with open(os.path.join(AUDIT_DIR, "draft_12_new_clusters.json"), "r", encoding="utf-8") as f:
        new12 = json.load(f)
    with open(os.path.join(AUDIT_DIR, "sample_6_upgrades.json"), "r", encoding="utf-8") as f:
        samp6 = json.load(f)

    s = audit["summary"]
    orig_map = {cl["id"]: cl for cl in dump["clusters"]}

    # Count coverage matrix
    old_by_topic = Counter(c["topic"] for c in audit["clusters"])
    old_replace_by_topic = Counter(c["topic"] for c in audit["clusters"] if c["verdict"] == "THAY THẾ")
    new_by_topic = Counter()
    for cl in new12:
        if cl["id"] in ("POLI202-CL83", "POLI202-CL84"):
            new_by_topic["lien-chuong"] += 1
        else:
            new_by_topic[cl["topic"]] += 1
    new_by_ptype = Counter(cl["passageType"] for cl in new12)

    L = []
    L.append("# BÁO CÁO GIAI ĐOẠN 1: KIỂM ĐỊNH, NÂNG CẤP & BỔ SUNG CÂU HỎI CHÙM MÔN TƯ TƯỞNG HỒ CHÍ MINH (`POLI202`)\n")
    L.append("> **Trạng thái:** Chỉ đọc & soạn thảo bản nháp — **0 file gốc bị chỉnh sửa** (ngân hàng câu hỏi đơn 638 câu trong `data/tthcm/chuong1..6.js` được giữ nguyên tuyệt đối).\n")
    L.append("> **Phạm vi thực tế đã khảo sát:** **53 chùm ngữ liệu hiện có (212 câu hỏi con)** trên 7 file (`chum_ngu_lieu.js`, `chum_ngu_lieu_mo_rong_1..6.js`). Đề xuất thêm **12 chùm mới (48 câu hỏi con)** từ `POLI202-CL73` đến `POLI202-CL84`.\n")

    # SECTION 1
    L.append("---\n")
    L.append("## PHẦN 1. TỔNG QUAN & MA TRẬN PHỦ SÓNG\n")

    L.append("### 1.1. Phân bổ chùm câu hỏi Cũ vs Mới theo Chương\n")
    L.append("| Chương / Nhóm | Chùm cũ (53) | Đề xuất `[NÂNG CẤP]` | Đề xuất `[THAY THẾ]` | Chùm mới bổ sung (12) | Tổng sau GĐ2 (nếu gộp) | Mục con còn mỏng được vá |")
    L.append("|---|---:|---:|---:|---:|---:|---|")
    rows = [
        ("Chương I (`chuong1`)", "chuong1", "Đặt thêm góc `doi-tuong-pp-y-nghia` & liên chương (`CL84`)"),
        ("Chương II (`chuong2`)", "chuong2", "Thay 3 chùm trùng 1911/1941; liên kết `co-so-li-luan` (`CL83`)"),
        ("Chương III (`chuong3`)", "chuong3", "**Vá lỗ hổng Mục I:** `doc-lap-dan-toc` & `cm-giai-phong-dt` (`CL81`, `CL82`)"),
        ("Chương IV (`chuong4`)", "chuong4", "**Bổ sung từ 0 → 4 chùm chính:** `dang-cong-san` & `nha-nuoc-nhan-dan` (`CL73`–`CL76`)"),
        ("Chương V (`chuong5`)", "chuong5", "**Bổ sung từ 0 → 4 chùm chính:** `dai-doan-ket-dt` & `doan-ket-quoc-te` (`CL77`–`CL80`)"),
        ("Chương VI (`chuong6`)", "chuong6", "Cắt trùng lặp 'Văn hóa soi đường'; liên kết `van-hoa`, `dao-duc`, `con-nguoi` (`CL83`, `CL84`)"),
    ]
    for label, key, note in rows:
        old_n = old_by_topic[key]
        rep_n = old_replace_by_topic[key]
        upg_n = old_n - rep_n
        add_n = new_by_topic[key]
        L.append(f"| {label} | {old_n} | {upg_n} | {rep_n} | +{add_n} | {old_n + add_n} | {note} |")
    L.append(f"| Liên chương (Ch1–Ch6) | *(đã có trường `topics`)* | — | — | +{new_by_topic['lien-chuong']} | 2 chùm chuyên biệt | `CL83` (Ch6+Ch2+Ch1), `CL84` (Ch1+Ch3+Ch4+Ch5+Ch6) |")
    L.append(f"| **Tổng cộng** | **53 (212 câu)** | **40** | **13** | **+12 (48 câu)** | **65 (260 câu)** | Cân bằng cả 6 chương & 4 loại ngữ liệu |\n")

    L.append("### 1.2. Phân bổ theo 4 Loại ngữ liệu\n")
    L.append("| Loại ngữ liệu | Chùm cũ (53) | Chùm mới (12) | Tỷ trọng trong 12 chùm mới | Ghi chú nguồn |")
    L.append("|---|---:|---:|---:|---|")
    L.append(f"| 1. Thực tiễn đương đại (văn kiện, Chỉ thị, bài phát biểu) | **53** (100%) | **{new_by_ptype['Thực tiễn đương đại']}** (`CL76`, `CL80`, `CL84`) | 25% | Chỉ thị 07-CT/TW, Chỉ thị 10-CT/TW, Giáo trình 2026 |")
    L.append(f"| 2. Tình huống giả định (`Tình huống:`) | **0** (0%) | **{new_by_ptype['Tình huống giả định']}** (`CL75`, `CL78`, `CL82`) | 25% | Gắn nhãn rõ `**Tình huống:**`, không giả trích dẫn |")
    L.append(f"| 3. Lịch sử – đời thường (lời căn dặn, tác phẩm HCM) | **0** (0%) | **{new_by_ptype['Lịch sử – đời thường']}** (`CL73`, `CL74`, `CL77`) | 25% | Trích từ *Giáo trình TTHCM 2026* trong thư mục cục bộ |")
    L.append(f"| 4. Cặp ngữ liệu đối chiếu (2 đoạn ngắn song hành) | **0** (0%) | **{new_by_ptype['Cặp ngữ liệu đối chiếu']}** (`CL79`, `CL81`, `CL83`) | 25% | Gồm `**Đoạn 1**` & `**Đoạn 2**` đánh số liên tục |\n")

    L.append("### 1.3. Phát hiện quan trọng về kiến trúc codebase (Cần chốt trước Giai đoạn 2)\n")
    L.append("1. **Giới hạn chương trong đề thi thử (`src/data/subjects.js`):** Hiện `dynamicMatrix.allowedClusterTopics` chỉ gồm `['chuong1', 'chuong2', 'chuong3', 'chuong6']`. Nếu muốn đề thi thử bốc cả chùm Chương IV (`CL73`–`CL76`) và Chương V (`CL77`–`CL80`), Giai đoạn 2 cần mở rộng mảng này sang cả 6 chương (hoặc giữ nguyên 4 chương trọng tâm nếu bạn chỉ muốn Ch4–Ch5 dùng ở chế độ Luyện tập).")
    L.append("2. **Rào cản rule cũ gây phình phương án (`scripts/audit-tthcm.js`):** Script audit hiện tại bắt buộc:")
    L.append("   - `os.length < 55` (ép mọi phương án phải >= 55 ký tự → nguyên nhân trực tiếp khiến **100% câu chùm cũ dài 17–36 từ**!),")
    L.append("   - `mx / mn > 1.25` (quá chặt khi rút gọn câu ngắn 6–16 từ),")
    L.append("   - bắt buộc `sourceUrl` thuộc danh sách báo điện tử `OFFICIAL_DOMAINS` (chặn `Tình huống:` và sách giáo trình nội bộ),")
    L.append("   - cấm `chuong4`/`chuong5` làm `topic` chính của chùm và ép cứng `EXPECTED_ROLES` 4 vai trò rập khuôn.")
    L.append("   → Giai đoạn 2 cần cập nhật `scripts/audit-tthcm.js` đồng bộ với chuẩn mới (cho phép 6–16 từ, `max/min <= 1.6`, chấp nhận `sourceUrl` rỗng cho tình huống/giáo trình, cho phép `van-dung-cao`).")
    L.append("3. **UI hiển thị (`src/utils/rich-text.js`, `src/components/question-card.js`):** Đã xác minh tương thích sẵn — `buildPassageSourceElement` hiển thị sạch khi không có `sourceUrl`, `appendPassageWithClauses` hỗ trợ đa đoạn `\n\n` + chữ đậm (`**Tình huống:**`, `**Đoạn 1:**`), và `COGNITIVE_LABELS` đã có sẵn `'van-dung-cao'`.\n")

    # SECTION 2
    L.append("---\n")
    L.append("## PHẦN 2. BÁO CÁO KIỂM ĐỊNH 53 CHÙM CŨ (212 CÂU)\n")

    qf = s["question_flaws"]
    ow = s["option_words"]
    L.append("### 2.1. Các lỗi hệ thống đo tự động (`audit/audit_clusters_poli202.py`)\n")
    L.append("| Chỉ số kiểm định | Kết quả thực tế (212 câu cũ) | Ngưỡng chuẩn mới | Đánh giá |")
    L.append("|---|---:|---|---|")
    L.append(f"| Độ dài phương án (từ) | Min **{ow['min']}** / Trung vị **{ow['median']}** / TB **{ow['mean']}** / Max **{ow['max']}** | 6–16 từ | ❌ **Vi phạm 100%** |")
    L.append(f"| Câu có phương án > 16 từ / > 20 từ / > 25 từ | **{qf['has_opt_gt16_words']}** / **{qf['has_opt_gt20_words']}** / **{qf['has_opt_gt25_words']}** (trên 212) | 0 | ❌ **Quá dài** |")
    L.append(f"| Tỷ lệ `max/min` vượt 1,5 (từ / ký tự) | **{qf['word_ratio_gt15']}** / **{qf['char_ratio_gt15']}** | ≤ 1,5 | ✅ Cân đối (do bị kéo dài đều) |")
    L.append(f"| Đáp án đúng dài nhất (ký tự, tính cả hòa) | **{qf['correct_longest_char_tie']}/212 ({qf['correct_longest_char_tie_pct']}%)** | ≤ 35% | ❌ **Lộ đáp án độ dài** |")
    L.append(f"| Đáp án đúng dài nhất tuyệt đối (ký tự) | **{qf['correct_longest_char_strict']}/212 ({round(qf['correct_longest_char_strict']*100/212,1)}%)** | ≤ 25–30% | ❌ **Cao** |")
    L.append(f"| Lặp ≥ 3 từ mở đầu giống nhau ở cả 4 phương án | **{qf['shared_prefix_ge3']}/212 ({round(qf['shared_prefix_ge3']*100/212,1)}%)** | 0 | ❌ Cần đẩy lên stem |")
    L.append(f"| Từ rào đón chỉ xuất hiện ở đáp án đúng | **{qf['hedge_cue_correct_only']}/212 ({round(qf['hedge_cue_correct_only']*100/212,1)}%)** | 0 | ⚠️ Dễ đoán mẹo |")
    L.append(f"| Nguy cơ câu hỏi 'Ctrl+F' (lặp 3–4 gram ngữ liệu) | **{qf['ctrl_f_overlap']}/212 ({round(qf['ctrl_f_overlap']*100/212,1)}%)** | Giảm tối đa | ⚠️ Cần viết lại |")
    L.append(f"| Giải thích mở đầu template lặp (`Cả bốn phương án đều...`) | **{qf['template_explanation']}/212 ({round(qf['template_explanation']*100/212,1)}%)** | Ngắn, sắc | ❌ Đơn điệu |")
    L.append(f"| Từ cực đoan bất cân xứng ở phương án nhiễu | **{qf['extreme_word_unbalanced']}/212** | 0 | ⚠️ Cần lọc |")
    L.append(f"| Nguy cơ rò rỉ 4-gram nội chùm | **{qf['intra_cluster_leak']}/212** | Kiểm soát thủ công | ⚠️ Cần tách ý |")
    L.append(f"| Giveaway phá shuffle (`tất cả`, `cả A và B`) | **{qf['giveaway_options']}** | 0 | ✅ Sạch |")
    L.append(f"| Nhắc chữ cái `A/B/C/D` trong giải thích | **{qf['opt_letter_in_explanation']}** | 0 | ✅ Sạch |")
    L.append(f"| Phân bổ đáp án đúng (0/1/2/3) | **53 / 53 / 53 / 53** | Cân bằng | ✅ Sạch |\n")

    L.append("**Tần suất cụm từ câu dẫn mòn (Formulaic Stems):** " + ", ".join(f"`{k}` ({v})" for k, v in s["formulaic_stem_counts"].items()) + ".\n")
    L.append("**Cấu trúc mức độ nhận thức cũ:** 106 câu `thong-hieu` + 106 câu `van-dung` (**0 câu `van-dung-cao`**); 100% chùm lặp cứng 4 nhãn vai trò `nen-tang-ly-luan → ban-chat-dong-luc → van-dung-sang-tao → phan-bien-tong-hop`.\n")

    L.append("### 2.2. Nhóm trùng lặp chủ đề giữa 53 chùm cũ\n")
    L.append("| Chủ đề lặp dày | Số chùm | Danh sách ID |")
    L.append("|---|---:|---|")
    for tname, cids in sorted(s["theme_clusters"].items(), key=lambda x: -len(x[1])):
        if len(cids) >= 3:
            L.append(f"| {tname} | {len(cids)} | {', '.join(cids)} |")
    L.append("")

    L.append("### 2.3. Phân loại & Kiểm định chi tiết toàn bộ 53/53 chùm cũ\n")
    L.append("- **`[GIỮ NGUYÊN]`: 0 chùm** (do 212/212 câu hiện vượt ngưỡng 16 từ và lặp khung cứng 4 vai trò/câu dẫn).\n")
    L.append("- **`[NÂNG CẤP]`: 40 chùm** (giữ ngữ liệu gốc đặc sắc; rút gọn phương án 6–16 từ, phá khuôn stem, tái phân tầng `1 TH → 2 VD → 1 VDC`, hạ tỷ lệ đáp án đúng dài nhất ≤ 35%).\n")
    L.append("- **`[THAY THẾ]`: 13 chùm** (trùng lặp dày chủ đề NQ 57, NQ 68, bảo vệ nền tảng, Nhà Rồng/Pác Bó, Văn hóa soi đường).\n")

    for cr in audit["clusters"]:
        L.append(f"#### {cr['id']} — `{cr['verdict']}` | `{cr['topic']}` | {cr['title']}")
        L.append(f"- **File:** `{cr['file']}` | **Nguồn:** {cr['sourceOrg']} ({cr['sourceDate']}) | **Ngữ liệu:** {cr['passage_words']} từ, {cr['clause_count']} mệnh đề.")
        L.append(f"- **Lý do phân loại:** {cr['verdict_reason']}")
        L.append("| Câu | Mục con | Đáp án | Lỗi phát hiện chi tiết |")
        L.append("|---|---|---:|---|")
        for qi, q in enumerate(cr["questions"], 1):
            L.append(f"| `Q{qi}` | `{q['sub']}` | {LETTERS[q['answer']]} | {fmt_q_flaws(q)} |")
        L.append("")

    L.append("### 2.4. Bản đề xuất nâng cấp mẫu hoàn chỉnh (Trước → Sau) cho 6 chùm đại diện\n")
    L.append("> Đã kiểm định tự động 6 chùm mẫu (24 câu) bằng `audit/validate_draft_clusters.py`: **8–15 từ/phương án (TB 11,68 từ), 0 lỗi tỷ lệ > 1,5, đáp án đúng dài nhất 4/24 (16,7%), phân bổ A/B/C/D = 6/6/6/6, đúng nhịp 1 TH → 2 VD → 1 VDC.**\n")
    for cl in samp6:
        orig = orig_map[cl["id"]]
        L.append(f"#### Mẫu nâng cấp: {cl['id']} (`{cl['topic']}`) — {cl['title']}")
        L.append(f"- **Ghi chú:** {cl['note']}\n")
        for i, q in enumerate(cl["questions"]):
            oq = orig["questions"][i]
            old_w = [len(o.split()) for o in oq["options"]]
            new_w = [len(o.split()) for o in q["options"]]
            new_ratio = round(max(new_w) / min(new_w), 2)
            L.append(f"**Q{i+1} (`{q['id']}` — {COG_VN[q['cognitiveLevel']]}):**")
            L.append(f"- *Trước ({min(old_w)}–{max(old_w)} từ):* {oq['question']}")
            L.append(f"- *Sau ({min(new_w)}–{max(new_w)} từ, tỷ lệ {new_ratio}):* **{q['question']}**")
            for oi, o in enumerate(q["options"]):
                mark = " ✅" if oi == q["answer"] else ""
                L.append(f"  - {LETTERS[oi]}. {o} *({new_w[oi]} từ)*{mark}")
            L.append(f"- *Giải thích gọn:* {q['explanation']}\n")

    # SECTION 3
    L.append("---\n")
    L.append("## PHẦN 3. TOÀN VĂN 12 CHÙM MỚI BIÊN SOẠN (`POLI202-CL73`–`CL84`, 48 CÂU)\n")
    L.append("> Đã kiểm định tự động bằng `audit/validate_draft_clusters.py`: **0 lỗi, 0 cảnh báo** — độ dài phương án **8–15 từ (TB 11,09 từ)**, mọi câu đều có `max/min ≤ 1,5` (cả từ lẫn ký tự), đáp án đúng dài nhất **10/48 (20,8%)**, phân bổ đáp án **12/12/12/12**, **0 trùng lặp Jaccard > 0,55** với toàn bộ 850 câu cũ, **0 từ cấm phá shuffle**, đúng phân tầng **1 TH → 2 VD/Phân tích → 1 VDC** mỗi chùm.\n")

    for cl in new12:
        L.append(f"### {cl['id']} — {cl['title']}")
        L.append(f"- **Chương chính / liên kết:** `{cl['topic']}` / `{', '.join(cl['topics'])}`")
        L.append(f"- **Loại ngữ liệu:** **{cl['passageType']}**")
        L.append(f"- **Nguồn:** {cl['source']}")
        L.append(f"- **Cờ kiểm chứng nguyên văn:** {'⚠️ `[CẦN KIỂM CHỨNG NGUYÊN VĂN OCR]`' if cl.get('needsVerbatimCheck') else '✅ Không (tình huống giả định, không đóng ngoặc kép trích dẫn)'}")
        L.append("\n**Ngữ liệu:**\n")
        for para in cl["passage"].split("\n\n"):
            L.append(f"> {para}\n")
        L.append(f"**Ghi nhớ cốt lõi (`takeaway`):** {cl['takeaway']}\n")

        for qi, q in enumerate(cl["questions"], 1):
            w_lens = [len(o.split()) for o in q["options"]]
            c_lens = [len(o.strip()) for o in q["options"]]
            w_r = round(max(w_lens) / min(w_lens), 2)
            c_r = round(max(c_lens) / min(c_lens), 2)
            L.append(f"**Câu {qi} (`{q['id']}` | `{q['topic']}/{q['sub']}` | {COG_VN[q['cognitiveLevel']]} | {q['stemType']} | `max/min` từ={w_r}, ký tự={c_r}):** {q['question']}")
            for oi, o in enumerate(q["options"]):
                mark = " ✅" if oi == q["answer"] else ""
                L.append(f"- {LETTERS[oi]}. {o} *({w_lens[oi]} từ)*{mark}")
            L.append(f"- *Căn cứ:* `{q['evidenceClauses']}` — *Giải thích:* {q['explanation']}\n")

    # SECTION 4
    L.append("---\n")
    L.append("## PHẦN 4. DANH SÁCH CỜ `[CẦN KIỂM CHỨNG NGUYÊN VĂN]`\n")
    L.append("Toàn bộ trích dẫn trong ngoặc kép của 12 chùm mới đều được lấy trực tiếp từ các file cục bộ trong `C:\\Users\\Admin\\OneDrive\\Documents\\HNUE\\TTHCM\\work\\text\\`. Tuy nhiên, do một số file gốc là bản PDF scan phải đọc qua lớp OCR (`.ocr.txt`), các chùm dưới đây được gắn cờ để bạn rà nhanh lại dấu thanh/chính tả trên PDF gốc trước khi đưa vào sản xuất:\n")
    L.append("| Mã chùm | Nguồn cục bộ | Ghi chú làm sạch OCR |")
    L.append("|---|---|---|")
    for cl in new12:
        if cl.get("needsVerbatimCheck"):
            L.append(f"| `{cl['id']}` | {cl['sourceTitle']} ({cl['sourceDate']}) | {cl.get('ocrNotes', '')} |")
    L.append("\n> Ba chùm tình huống giả định (`CL75`, `CL78`, `CL82`) **không chứa trích dẫn ngoặc kép** nên **không cần kiểm chứng nguyên văn**.\n")

    # Approval checklist
    L.append("---\n")
    L.append("## CÁC ĐIỂM CẦN BẠN XÁC NHẬN TRƯỚC KHI CHẠY GIAI ĐOẠN 2\n")
    L.append("1. **Danh sách phân loại 53 chùm cũ:** Đồng ý giữ & nâng cấp 40 chùm `[NÂNG CẤP]` và thay thế 13 chùm trùng lặp `[THAY THẾ]` (hay muốn nâng cấp cả 53)?")
    L.append("2. **12 chùm mới (`CL73`–`CL84`):** Duyệt nội dung, tỷ lệ 4 loại ngữ liệu và xác nhận các đoạn đã làm sạch OCR ở Phần 4.")
    L.append("3. **Ma trận đề thi thử (`src/data/subjects.js`):** Có mở rộng `allowedClusterTopics` từ 4 chương (`chuong1, 2, 3, 6`) sang cả **6 chương** (gồm Ch4 và Ch5) không, hay giữ Ch4–Ch5 cho chế độ Luyện tập?")
    L.append("4. **Cập nhật rule kiểm định (`scripts/audit-tthcm.js`):** Đồng ý gỡ bỏ ngưỡng cũ `os.length < 55` và bắt buộc `OFFICIAL_DOMAINS` để áp dụng chuẩn mới (6–16 từ, `max/min <= 1.6`, đáp án đúng dài nhất ≤ 35%, cho phép tình huống/giáo trình nội bộ và mức `van-dung-cao`)?\n")

    with open(OUT_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(L))

    print(f"Wrote {OUT_MD} ({len(L)} lines, {os.path.getsize(OUT_MD):,} bytes)")


if __name__ == "__main__":
    main()

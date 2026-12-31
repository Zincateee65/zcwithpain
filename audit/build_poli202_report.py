# -*- coding: utf-8 -*-
"""Generate mathematically verified audit/audit_POLI202_report.md for POLI202 (Phase 1)."""
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8")

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
PDF_JSON = os.path.join(OUT_DIR, "poli202_pdf_parsed.json")
LEGACY_DUMP = os.path.join(OUT_DIR, "legacy_bank_dump.json")
AUTO_QA = os.path.join(OUT_DIR, "legacy_auto_qa.json")
REPORT_OUT = os.path.join(OUT_DIR, "audit_POLI202_report.md")


# =============================================================================
# 1. VERIFIED DISJOINT CLASSIFICATION OF LEGACY MCQs (Old vs PDF, Internal, Errors)
# =============================================================================
# Group 1: Exact / Near-exact duplicate of SSOT PDF -> REPLACE by PDF
EXACT_PDF = {
    # Ch1
    "TTHCM-C1-006": ("PDF-C1-23", "Trùng gần nguyên văn câu hỏi & đáp án (Phương pháp lịch sử)."),
    "TTHCM-C1-009": ("PDF-C1-19", "Trùng gần nguyên văn câu hỏi & đáp án (Thống nhất tính đảng và tính khoa học)."),
    "TTHCM-C1-010": ("PDF-C1-22", "Trùng hoàn toàn ý hỏi & đáp án (Phương pháp logic)."),
    "TTHCM-C1-014": ("PDF-C1-07", "Trùng nội dung & đáp án (Danh hiệu UNESCO 1987)."),
    "TTHCM-C1-025": ("PDF-C1-10", "Trùng hoàn toàn ý cốt lõi (Nền tảng tư tưởng: CN Mác–Lênin, TTHCM); lưu ý PDF-C1-10 có phương án D phụ thuộc vị trí."),
    # Ch2
    "TTHCM-C2-001": ("PDF-C2-39", "Trùng hoàn toàn câu hỏi & đáp án (Chủ nghĩa yêu nước là truyền thống quý báu nhất)."),
    "TTHCM-C2-008": ("PDF-C2-04", "Trùng hoàn toàn câu hỏi & đáp án (Dạy học tại Trường Dục Thanh)."),
    "TTHCM-C2-016": ("PDF-C2-48", "Trùng nguyên văn câu hỏi & đáp án (Ưu điểm lớn nhất của học thuyết Khổng Tử: sự tu dưỡng đạo đức cá nhân)."),
    "TTHCM-C2-036": ("PDF-C2-14", "Trùng nội dung & đáp án (Thời kỳ 1921–1930 hình thành cơ bản con đường CMVN)."),
    "TTHCM-C2-054": ("PDF-C2-02", "Trùng nguyên văn câu hỏi & đáp án (Người thầy giáo đầu tiên: cụ Nguyễn Sinh Sắc)."),
    "TTHCM-C2-088": ("PDF-C2-26", "Trùng hoàn toàn câu hỏi & đáp án (Đặc trưng giai đoạn 1930–1941: vượt qua thử thách, giữ vững đường lối)."),
    "TTHCM-C2-089": ("PDF-C2-01", "Trùng hoàn toàn câu hỏi & đáp án (Giai đoạn trước 1911: hình thành tư tưởng yêu nước & chí hướng cứu nước)."),
    # Ch3
    "TTHCM-C3-003": ("PDF-C3-14", "Trùng nguyên văn câu hỏi & đáp án (Con đường cách mạng vô sản)."),
    "TTHCM-C3-019": ("PDF-C3-13", "Trùng nguyên văn câu hỏi & đáp án (Mâu thuẫn chủ yếu ở thuộc địa: dân tộc – đế quốc)."),
    "TTHCM-C3-020": ("PDF-C3-11", "Trùng nguyên văn câu hỏi & đáp án (Nhiệm vụ hàng đầu của CMVN: giải phóng dân tộc)."),
    "TTHCM-C3-030": ("PDF-C2-33", "Trùng câu hỏi & đáp án (chéo chương: mong muốn cuối cùng trong Di chúc -> Việt Nam hòa bình, thống nhất, độc lập, dân chủ, giàu mạnh)."),
    "TTHCM-C3-033": ("PDF-C3-50", "Trùng gần nguyên văn câu hỏi & đáp án (Đặc điểm lớn nhất của thời kỳ quá độ ở VN)."),
    "TTHCM-C3-042": ("PDF-C3-47", "Trùng nguyên văn câu hỏi & đáp án (Muốn xây dựng CNXH trước hết cần có con người XHCN)."),
    "TTHCM-C3-044": ("PDF-C3-38", "Trùng câu hỏi & đáp án (Đặc trưng kinh tế nổi bật của CNXH: công hữu / sở hữu xã hội về TLSX)."),
    "TTHCM-C3-054": ("PDF-C3-22", "Trùng nguyên văn câu hỏi & đáp án (Lực lượng CMGPDT: toàn dân tộc)."),
    "TTHCM-C3-062": ("PDF-C3-60", "Trùng câu hỏi & đáp án (Nội dung cơ bản/cốt lõi: ĐLDT gắn liền với CNXH)."),
    "TTHCM-C3-084": ("PDF-C3-26", "Trùng hoàn toàn nội dung & đáp án (Luận điểm sáng tạo nhất về CMGPDT)."),
    # Ch4
    "TTHCM-C4-001": ("PDF-C4-50", "Trùng nguyên văn câu hỏi & đáp án (Công tác gốc của Đảng: công tác cán bộ)."),
    "TTHCM-C4-005": ("PDF-C6-49", "Trùng nguyên văn câu hỏi & đáp án (chéo chương: mọi việc thành công hay thất bại do cán bộ tốt hay kém)."),
    "TTHCM-C4-010": ("PDF-C4-08", "Trùng nội dung & đáp án (\"Đảng ta là đạo đức, là văn minh\")."),
    "TTHCM-C4-016": ("PDF-C4-28", "Trùng nguyên văn câu hỏi & đáp án (\"Giặc nội xâm\": tham ô, lãng phí, quan liêu)."),
    # Ch5
    "TTHCM-C5-004": ("PDF-C5-06", "Trùng nguyên văn câu hỏi & đáp án (Nền tảng khối ĐĐK dân tộc: công – nông – trí thức)."),
    "TTHCM-C5-007": ("PDF-C5-12", "Trùng nguyên văn câu hỏi (Số nguyên tắc của Mặt trận DT thống nhất) — **LƯU Ý KHÁC ĐÁP ÁN**: cũ ghi 3 nguyên tắc, PDF-C5-12 ghi 4 nguyên tắc (B=3, C=4). Ưu tiên SSOT PDF & gắn cảnh báo kiểm tra."),
    "TTHCM-C5-015": ("PDF-C5-37", "Trùng nguyên văn câu hỏi & đáp án (4 tầng mặt trận)."),
    # Ch6
    "TTHCM-C6-002": ("PDF-C6-05", "Trùng nguyên văn câu hỏi & đáp án (Tính chất văn hóa: dân tộc, khoa học, đại chúng)."),
    "TTHCM-C6-013": ("PDF-C6-13", "Trùng nguyên văn câu hỏi & đáp án (\"Văn hóa ... cho quốc dân đi\" -> soi đường)."),
    "TTHCM-C6-035": ("PDF-C6-34", "Trùng nguyên văn câu hỏi & đáp án (\"Đạo đức cách mạng không phải trên trời sa xuống...\" -> Hồ Chí Minh)."),
    "TTHCM-C6-096": ("PDF-C6-30", "Trùng nguyên văn ý hỏi & đáp án (Chuẩn mực đạo đức giữ vị trí hàng đầu: trung với nước, hiếu với dân)."),
}

# Group 2: Same-same (same core knowledge unit & answer concept) -> REPLACE by PDF
SAMESAME_PDF = {
    # Ch1
    "TTHCM-C1-001": ("PDF-C1-06", "Cùng hỏi Đại hội khẳng định CN Mác–Lênin và TTHCM là nền tảng tư tưởng, kim chỉ nam (ĐH VII – 1991)."),
    "TTHCM-C1-002": ("PDF-C1-13", "Cùng hỏi nghĩa của thuật ngữ \"tư tưởng\" trong môn TTHCM — **LƯU Ý KHÁC ĐÁP ÁN**: cũ ghi \"của một giai cấp, một dân tộc\" (chuẩn GT), PDF-C1-13 ghi D (\"của một nhà tư tưởng phản ánh...\"). Ưu tiên SSOT PDF & cảnh báo để người dùng xác nhận."),
    "TTHCM-C1-005": ("PDF-C1-15", "Cùng hỏi đối tượng nghiên cứu môn học TTHCM (diễn đạt hơi khác ở vế ứng dụng)."),
    "TTHCM-C1-015": ("PDF-C1-10", "Cùng hỏi nhận định nền tảng tư tưởng & kim chỉ nam (câu cũ còn thiếu câu dẫn cụ thể)."),
    "TTHCM-C1-022": ("PDF-C1-15", "Cùng hỏi đối tượng nghiên cứu môn học TTHCM (và trùng nội bộ C1-005)."),
    "TTHCM-C1-058": ("PDF-C1-06", "Cùng kiểm tra cột mốc Đại hội VII (1991) về nền tảng tư tưởng (câu cũ lại có từ cực đoan ở phương án sai)."),
    "TTHCM-C1-080": ("PDF-C1-15", "Cùng hỏi hai bộ phận của đối tượng nghiên cứu môn học TTHCM."),
    "TTHCM-C1-082": ("PDF-C1-17", "Cùng hỏi cơ sở phương pháp luận chung nhất (CNDV biện chứng và CNDV lịch sử)."),
    "TTHCM-C1-086": ("PDF-C1-25", "Cùng hỏi nội hàm ý nghĩa \"nâng cao năng lực tư duy lý luận\" (câu cũ có từ cực đoan)."),
    # Ch2
    "TTHCM-C2-050": ("PDF-C4-15", "Cùng trích \"học thuyết nhiều, chủ nghĩa nhiều...\" — **LƯU Ý KHÁC ĐÁP ÁN**: cũ ghi \"Chủ nghĩa Mác – Lênin\", PDF-C4-15 giữ nguyên văn 1927 \"chủ nghĩa Lênin\"."),
    "TTHCM-C2-065": ("PDF-C2-43", "Cùng hỏi tiền đề/cơ sở lý luận quyết định bản chất (bước phát triển về chất): chủ nghĩa Mác – Lênin."),
    "TTHCM-C2-085": ("PDF-C2-07", "Cùng hỏi giai đoạn 1911–1920 xác định con đường cách mạng vô sản."),
    "TTHCM-C2-086": ("PDF-C2-14", "Cùng hỏi vị trí giai đoạn 1920–1930 (1921–1930): hình thành cơ bản tư tưởng về con đường CMVN."),
    # Ch3
    "TTHCM-C3-008": ("PDF-C3-26", "Cùng kiểm tra mệnh đề chủ động, sáng tạo, thắng lợi trước chính quốc."),
    "TTHCM-C3-013": ("PDF-C3-02", "Cùng hỏi luận điểm độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm."),
    "TTHCM-C3-021": ("PDF-C3-12", "Cùng hỏi thực chất giải phóng dân tộc (đánh đổ thực dân, đế quốc)."),
    "TTHCM-C3-024": ("PDF-C3-31", "Cùng hỏi lực lượng/hình thức bạo lực cách mạng — **LƯU Ý KHÁC THUẬT NGỮ**: cũ ghi \"chính trị và vũ trang\", PDF-C3-31 ghi B \"Chính trị và quân sự\"."),
    "TTHCM-C3-037": ("PDF-C3-36", "Cùng hỏi tiến lên CNXH là một tất yếu lịch sử (khách quan)."),
    "TTHCM-C3-045": ("PDF-C3-39", "Cùng hỏi nguyên tắc phân phối chủ yếu trong CNXH (theo lao động; PDF dùng trích dẫn trực tiếp)."),
    "TTHCM-C3-048": ("PDF-C2-33", "Cùng hỏi mong muốn cuối cùng trong Di chúc (chéo chương, và trùng nội bộ C3-030)."),
    "TTHCM-C3-053": ("PDF-C3-17", "Cùng hỏi nhiệm vụ/vấn đề đặt lên hàng đầu ở thuộc địa: giải phóng dân tộc."),
    "TTHCM-C3-055": ("PDF-C3-12", "Cùng hỏi thực chất giải phóng dân tộc (và trùng nội bộ C3-021)."),
    "TTHCM-C3-061": ("PDF-C3-24", "Cùng hỏi lực lượng/nền tảng CMGPDT là toàn dân trên cơ sở liên minh công – nông."),
    "TTHCM-C3-066": ("PDF-C3-02", "Cùng hỏi luận điểm độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm (và trùng nội bộ C3-013)."),
    "TTHCM-C3-068": ("PDF-C3-31", "Cùng hỏi bạo lực cách mạng (và trùng nội bộ C3-024)."),
    "TTHCM-C3-073": ("PDF-C6-40", "Cùng hỏi trở ngại/kẻ thù lớn nhất của CNXH: chủ nghĩa cá nhân (chéo chương)."),
    "TTHCM-C3-098": ("PDF-C3-50", "Cùng hỏi đặc điểm lớn nhất của thời kỳ quá độ lên CNXH ở Việt Nam (và trùng nội bộ C3-033)."),
    # Ch4
    "TTHCM-C4-011": ("PDF-C4-35", "Cùng hỏi bản chất \"Nhà nước của (nhân) dân\" (bản cũ còn lỗi giải thích nhắc chữ cái C, D)."),
    "TTHCM-C4-019": ("PDF-C4-28", "Cùng hỏi \"giặc nội xâm\" (tham ô, lãng phí, quan liêu) và trùng nội bộ C4-016."),
    # Ch5
    "TTHCM-C5-002": ("PDF-C5-10", "Cùng hỏi hình thức tổ chức của khối đại đoàn kết toàn dân: Mặt trận Dân tộc thống nhất."),
    "TTHCM-C5-009": ("PDF-C5-17", "Cùng hỏi vai trò hai mặt của Đảng đối với Mặt trận (vừa là thành viên, vừa lãnh đạo)."),
    "TTHCM-C5-010": ("PDF-C5-10", "Cùng hỏi điều kiện cả dân tộc trở thành lực lượng to lớn (được tổ chức thành khối vững chắc trong Mặt trận)."),
    "TTHCM-C5-011": ("PDF-C5-01", "Cùng hỏi ý nghĩa chiến lược của đại đoàn kết dân tộc."),
    "TTHCM-C5-018": ("PDF-C5-48", "Cùng hỏi tinh thần tự lực cánh sinh trong quan hệ đoàn kết quốc tế."),
    "TTHCM-C5-019": ("PDF-C5-32", "**XUNG ĐỘT NGHIÊM TRỌNG**: Cũ chọn \"Vô sản các nước và các dân tộc bị áp bức trên thế giới đoàn kết lại\", PDF-C5-32 chọn C \"Nhân dân lao động các nước đoàn kết lại\" (bản cũ còn lệch độ dài 1.86x). Ưu tiên SSOT PDF & cảnh báo đối chiếu giáo trình."),
    "TTHCM-C5-020": ("PDF-C5-22", "Cùng hỏi nguyên tắc/phương châm ngoại giao (bản cũ có phương án D \"Dĩ bất biến, ứng vạn biến\" gây tranh cãi 2 đáp án cùng đúng)."),
    # Ch6
    "TTHCM-C6-052": ("PDF-C6-26", "Cùng trích \"Sức có mạnh mới gánh được nặng...\" hỏi vai trò/nền tảng của đạo đức cách mạng."),
    "TTHCM-C6-072": ("PDF-C6-47", "Cùng hỏi vai trò của con người (vừa là mục tiêu vừa là động lực)."),
    "TTHCM-C6-076": ("PDF-C6-45", "Cùng hỏi phạm vi chữ \"người\" (gia đình, đồng bào, loài người)."),
    "TTHCM-C6-079": ("PDF-C6-11", "Cùng xoay quanh câu \"Học để làm việc, làm người, làm cán bộ\"."),
    "TTHCM-C6-088": ("PDF-C6-47", "Cùng hỏi vai trò con người (\"vốn quý nhất, nhân tố quyết định\")."),
}

# Group 3: Related to PDF but DIFFERENT angle / cognitive level -> KEEP BOTH (logged in Table 4.1)
KEEP_BOTH_PDF = [
    ("TTHCM-C1-003", "PDF-C1-08", "Khác góc hỏi: C1-003 điền trật tự từ \"toàn diện và sâu sắc\"; PDF-C1-08 hỏi Đại hội XI."),
    ("TTHCM-C1-013", "PDF-C2-50", "Khác góc hỏi: C1-013 hỏi văn kiện (Điếu văn 9/9/1969); PDF-C1-02/C2-50 điền khuyết."),
    ("TTHCM-C1-016", "PDF-C1-07", "Khác góc hỏi: C1-016 hỏi năm UNESCO ra nghị quyết (1987); PDF-C1-07 hỏi nội dung danh hiệu."),
    ("TTHCM-C1-033", "PDF-C1-08", "Khác góc hỏi: C1-033 phân tích ý nghĩa vế \"mãi mãi soi đường\"; PDF-C1-08 hỏi mốc Đại hội."),
    ("TTHCM-C1-056", "PDF-C1-07", "Khác góc hỏi: C1-056 kiểm tra số hiệu 24C/18.65 + năm kỷ niệm 100 năm (1990) + danh hiệu."),
    ("TTHCM-C2-032", "PDF-C2-10", "Khác góc hỏi: C2-032 hỏi thời gian/địa điểm đọc Luận cương (7/1920, Paris); PDF-C2-10 hỏi sự kiện."),
    ("TTHCM-C2-041", "PDF-C2-27", "Khác góc hỏi: C2-041 hỏi đích danh luật sư Lôdơbai; PDF-C2-27 tổng hợp 3 yếu tố thoát tù."),
    ("TTHCM-C2-045", "PDF-C3-04", "Khác góc hỏi: C2-045 hỏi người nhận chỉ thị (Võ Nguyên Giáp); PDF-C3-04 hỏi thời gian (1945)."),
    ("TTHCM-C2-051", "PDF-C2-39", "Khác góc hỏi: C2-051 tìm phương án SAI về truyền thống dân tộc; PDF-C2-39 hỏi truyền thống quan trọng nhất."),
    ("TTHCM-C2-052", "PDF-C2-11", "Khác mốc sự kiện: C2-052 rời bến Nhà Rồng (5/6/1911); PDF-C2-11 đặt chân lên Pháp (6/7/1911)."),
    ("TTHCM-C2-069", "PDF-C3-15", "Khác góc hỏi: C2-069 hỏi nhận định \"cách mạng không đến nơi\"; PDF-C3-15 điền khuyết \"cách mệnh tư bản\"."),
    ("TTHCM-C3-002", "PDF-C3-05", "Khác góc hỏi: C3-002 hỏi năm & bối cảnh (1966); PDF-C3-05 hỏi chân lý thời đại được nêu."),
    ("TTHCM-C3-080", "PDF-C3-10", "Khác góc hỏi: C3-080 nhận diện luận điểm toàn vẹn lãnh thổ; PDF-C3-10 hỏi năm phát biểu (1946)."),
    ("TTHCM-C3-082", "PDF-C3-05", "Khác góc hỏi (mức VD): C3-082 phân tích tầm vóc thời đại của khẩu hiệu; PDF-C3-05 hỏi nhận biết."),
    ("TTHCM-C3-085", "PDF-C2-24", "Khác góc hỏi (mức VD): C3-085 phân tích ý nghĩa hình tượng \"con đỉa hai vòi\"; PDF-C2-24/C3-28 điền từ/tác phẩm."),
    ("TTHCM-C3-086", "PDF-C3-14", "Khác góc hỏi (mức VD): C3-086 giải thích *vì sao tất yếu* theo con đường vô sản; PDF-C3-14 hỏi tên con đường."),
    ("TTHCM-C3-087", "PDF-C3-24", "Khác góc hỏi (mức VD): C3-087 phân tích quan hệ toàn dân tộc – liên minh công–nông; PDF-C3-24 hỏi nền tảng."),
    ("TTHCM-C3-096", "PDF-C3-37", "Khác mức độ: C3-096 mô tả nội hàm 4 lĩnh vực đặc trưng CNXH; PDF-C3-37 liệt kê tên các mặt."),
    ("TTHCM-C3-100", "PDF-C3-53", "Khác mức độ: C3-100 tổng hợp cả hai vế biện chứng ĐLDT ↔ CNXH; PDF-C3-53/54 tách từng vế."),
    ("TTHCM-C4-008", "PDF-C4-04", "Khác góc hỏi: C4-008 hỏi công thức đủ 3 yếu tố ra đời Đảng; PDF-C4-04 hỏi riêng yếu tố sáng tạo (phong trào yêu nước)."),
    ("TTHCM-C4-012", "PDF-C4-34", "Khác góc hỏi: C4-012 hỏi đặc trưng thống nhất bản chất Nhà nước; PDF-C4-34 hỏi nguyên nhân của sự thống nhất."),
    ("TTHCM-C4-017", "PDF-C4-33", "Khác góc hỏi: C4-017 hỏi biểu hiện tính nhân dân–dân tộc; PDF-C4-33 hỏi phương án KHÔNG thuộc bản chất GCCN."),
    ("TTHCM-C4-020", "PDF-C4-46", "Khác góc hỏi: C4-020 hỏi Trưởng ban dự thảo Hiến pháp 1946; PDF-C4-46 hỏi số lần tham gia soạn thảo."),
    ("TTHCM-C5-016", "PDF-C5-23", "Khác góc hỏi: C5-016 giải thích thực chất (CN yêu nước + CN quốc tế vô sản); PDF-C5-23 hỏi cách tạo sức mạnh tổng hợp."),
    ("TTHCM-C5-017", "PDF-C5-34", "Khác góc hỏi: C5-017 điền câu thơ \"Bốn phương vô sản\"; PDF-C5-34 hỏi lực lượng đoàn kết thể hiện qua bài thơ."),
    ("TTHCM-C6-008", "PDF-C6-01", "Khác góc hỏi: C6-008 điền \"các phương thức sử dụng\"; PDF-C6-01 hỏi tên tác phẩm (*Nhật ký trong tù*)."),
    ("TTHCM-C6-027", "PDF-C6-39", "Khác góc hỏi: C6-027 liệt kê trọn bộ 4 chuẩn mực; PDF-C6-39 hỏi chuẩn mực cốt lõi hằng ngày."),
    ("TTHCM-C6-034", "PDF-C6-41", "Khác góc hỏi: C6-034 liệt kê đủ 3 nguyên tắc; PDF-C6-41 hỏi nguyên tắc hàng đầu."),
    ("TTHCM-C6-038", "PDF-C6-34", "Khác góc hỏi: C6-038 hỏi tác phẩm (*Đạo đức cách mạng*, 1958); PDF-C6-34 hỏi tác giả."),
    ("TTHCM-C6-054", "PDF-C6-28", "Khác góc hỏi: C6-054 hỏi nhóm nội dung (vai trò đạo đức); PDF-C6-28 hỏi tác phẩm (*Sửa đổi lối làm việc*, 1947)."),
    ("TTHCM-C6-071", "PDF-C6-11", "Khác góc hỏi: C6-071 hỏi nhóm chuẩn mực đạo đức; PDF-C6-11 hỏi mục đích việc học."),
    ("TTHCM-C6-084", "PDF-C6-07", "Khác góc hỏi: C6-084 hỏi tên bài viết (*Những nhiệm vụ cấp bách...*); PDF-C6-07 hỏi ngày sự kiện (3/9/1945)."),
]

# Internal duplicates within the REMAINING legacy bank (not already in EXACT_PDF/SAMESAME_PDF)
INTERNAL_DUP_DROP = {
    "TTHCM-C1-018": ("TTHCM-C1-002", "Trùng hoàn toàn câu hỏi với C1-002 (mà C1-002 đã được đưa vào nhóm Same-same thay bằng PDF-C1-13)."),
    "TTHCM-C1-020": ("TTHCM-C1-012", "Trùng hoàn toàn với C1-012 (cùng hỏi năm chính thức sử dụng khái niệm TTHCM: 1991). Giữ C1-012."),
    "TTHCM-C1-064": ("TTHCM-C1-049", "Trùng kịch bản/ý kiểm tra với C1-049 (lỗi gán ngược định nghĩa ĐH XI vào ĐH VII). Giữ C1-049."),
    "TTHCM-C2-002": ("TTHCM-C2-058", "Trùng nội dung với C2-058 (thành lập Hội VNCMTN: 1925 vs tháng 6/1925). Giữ C2-058 vì chính xác hơn (tháng/năm)."),
    "TTHCM-C2-030": ("TTHCM-C2-027", "Gần trùng với C2-027 (cùng hỏi ảnh hưởng từ cụ Nguyễn Sinh Sắc thời niên thiếu). Giữ C2-027."),
    "TTHCM-C2-068": ("TTHCM-C2-042", "Trùng hoàn toàn với C2-042 (ngày Bác về nước trực tiếp lãnh đạo CM: 28/01/1941). Giữ C2-042."),
    "TTHCM-C3-060": ("TTHCM-C3-049", "Trùng hoàn toàn với C3-049 (cùng trích câu mở đầu Tuyên ngôn Độc lập 1945). Giữ C3-049."),
    "TTHCM-C3-064": ("TTHCM-C3-023", "Trùng hoàn toàn với C3-023 (CMGPDT muốn thắng lợi phải có Đảng của GCCN lãnh đạo). Giữ C3-023."),
    "TTHCM-C3-075": ("TTHCM-C3-046", "Trùng hoàn toàn với C3-046 (đặc trưng chính trị nổi bật của CNXH: dân chủ triệt để). Giữ C3-046."),
    "TTHCM-C3-101": ("TTHCM-C3-077", "Trùng ý cốt lõi với C3-077 (mối quan hệ cải tạo cũ – xây mới). Giữ C3-077 (giữ nguyên câu chuẩn pdf-500)."),
    "TTHCM-C6-015": ("TTHCM-C6-022", "Cặp gương đảo chiều với C6-022 (cùng gắn \"Văn hóa nghệ thuật cũng là một mặt trận\" ↔ \"Vị trí và vai trò của văn hóa\"). Giữ C6-022."),
    "TTHCM-C6-030": ("TTHCM-C6-099", "Trùng hoàn toàn với C6-099 (phẩm chất \"Chính\" trong 3 mối quan hệ). Giữ C6-099 (văn phong rõ hơn, không dính lỗi)."),
    "TTHCM-C6-060": ("TTHCM-C6-106", "Cùng trích \"Đạo đức cách mạng không phải trên trời sa xuống...\"; C6-106 hỏi chính xác tên nguyên tắc (Tu dưỡng đạo đức suốt đời), sắc nét hơn C6-060."),
    "TTHCM-C6-089": ("TTHCM-C6-026", "Trùng ý \"đạo đức là gốc của người cách mạng\" với C6-026 (C6-026 còn đặt tương quan đức – tài hay hơn). Giữ C6-026."),
}

# Other deletions (off-topic / trivial / poor quality)
DELETE_OTHER = {
    "TTHCM-C2-015": "Chi tiết sự kiện hậu thế vụn vặt (ngày khởi công 02/9/1973 và khánh thành 29/8/1975 Lăng Chủ tịch HCM), không thuộc trọng tâm lý luận & lịch sử tư tưởng POLI202.",
    "TTHCM-C2-029": "Chi tiết giờ mất cơ học (9h47 vs 9h45 ngày 02/9/1969) mang tính đố mẹo vụn vặt, không phù hợp mục tiêu ôn tập tư tưởng học phần POLI202 (cần lưu ý: có thể giữ nếu giảng viên hay hỏi).",
}

# Items needing fixes (shuffle letter refs in explanation, extreme words, vague stems, typo, subset cue, minor historical nuance)
# Note: Only items NOT already dropped above!
FIX_KEEP_NOTES = {}

def add_fix(qid, severity, reason, action):
    assert qid not in EXACT_PDF and qid not in SAMESAME_PDF and qid not in INTERNAL_DUP_DROP and qid not in DELETE_OTHER, f"Conflict {qid}"
    FIX_KEEP_NOTES.setdefault(qid, []).append((severity, reason, action))

# Load data
with open(PDF_JSON, encoding="utf-8") as f:
    pdf_data = json.load(f)
with open(LEGACY_DUMP, encoding="utf-8") as f:
    leg_dump = json.load(f)
with open(AUTO_QA, encoding="utf-8") as f:
    auto_qa = json.load(f)

leg_mcqs = [x for x in leg_dump["items"] if x.get("type") == "mcq"]
leg_map = {q["id"]: q for q in leg_mcqs}
leg_clusters = [x for x in leg_dump["items"] if x.get("type") == "passage_cluster"]
pdf_qs = pdf_data["questions"]
pdf_map = {q["pdf_id"]: q for q in pdf_qs}

# Verify all keys exist in leg_map
for dname, d in [("EXACT_PDF", EXACT_PDF), ("SAMESAME_PDF", SAMESAME_PDF), ("INTERNAL_DUP_DROP", INTERNAL_DUP_DROP), ("DELETE_OTHER", DELETE_OTHER)]:
    for k in d:
        assert k in leg_map, f"Missing {k} in {dname}"

# Verify pairwise disjointness
sets = [set(EXACT_PDF), set(SAMESAME_PDF), set(INTERNAL_DUP_DROP), set(DELETE_OTHER)]
for i in range(len(sets)):
    for j in range(i + 1, len(sets)):
        inter = sets[i] & sets[j]
        assert not inter, f"Overlap between drop sets {i} and {j}: {inter}"

# Auto-add shuffle explanation fixes from auto_qa for kept MCQs
OPT_LETTER_RE = re.compile(r"(?:phương\s+án|đáp\s+án|lựa\s+chọn)\s+[ABCD](?![\wÀ-ỹ])", re.UNICODE)
for item in auto_qa["mcq_flags"]:
    qid = item["id"]
    if qid in EXACT_PDF or qid in SAMESAME_PDF or qid in INTERNAL_DUP_DROP or qid in DELETE_OTHER:
        continue
    for fl in item["flags"]:
        if fl["cat"] == "shuffle":
            add_fix(
                qid,
                "CẦN SỬA",
                f"Lỗi tương thích đảo phương án (shuffle): {fl['msg']}. Khi web xáo thứ tự phương án, chữ cái A/B/C/D trong giải thích sẽ sai lệch.",
                "Viết lại phần `explanation` để trích nội dung phương án thay vì gọi tên chữ cái A/B/C/D."
            )
        elif fl["cat"] == "extreme_words":
            add_fix(
                qid,
                "CẦN SỬA",
                f"Lỗi kỹ thuật trắc nghiệm (từ cực đoan không cân bằng): {fl['msg']}.",
                "Biên tập lại phương án nhiễu bỏ từ tuyệt đối hóa (`thay thế hoàn toàn`, `tách rời hoàn toàn`, `duy nhất`) để tăng độ nhiễu."
            )
        elif fl["cat"] == "length_skew":
            add_fix(
                qid,
                "CẦN SỬA",
                f"Lệch độ dài phương án (nhẹ, đều là từ ngắn): {fl['msg']}.",
                "Rà lại độ dài 4 phương án cho đồng đều hơn (tùy chọn nếu giữ nguyên dạng tên riêng/bút danh)."
            )

# Manual academic / technical fixes on kept MCQs
add_fix(
    "TTHCM-C1-021",
    "CẦN SỬA",
    "Diễn đạt câu dẫn hơi lỏng: \"Mục đích tư tưởng Hồ Chí Minh là gì?\" (dễ nhầm về chủ thể của mục đích).",
    "Chỉnh câu dẫn thành: \"Mục tiêu bao trùm, xuyên suốt của Tư tưởng Hồ Chí Minh là gì?\"."
)
add_fix(
    "TTHCM-C1-055",
    "CẦN SỬA",
    "Ba phương án nhiễu đều chứa từ tuyệt đối/phủ định mạnh (\"bác bỏ toàn bộ\", \"hoàn toàn không\", \"chưa từng\"), dễ lộ đáp án đúng.",
    "Viết mềm lại 3 phương án nhiễu bằng các lỗi lịch sử tinh vi hơn."
)
add_fix(
    "TTHCM-C2-061",
    "CẦN SỬA",
    "Lỗi dấu câu trong trích dẫn gốc: \"hỡi đồng bào bị đọa đày đau khổ?\" (dùng dấu hỏi `?` thay vì dấu chấm than `!`).",
    "Sửa `?` thành `!` đúng nguyên văn bài *Con đường dẫn tôi đến với chủ nghĩa Mác – Lênin* (4/1960)."
)
add_fix(
    "TTHCM-C2-069",
    "CẦN SỬA",
    "Lỗi chính tả trong `explanation`: viết \"tước lục công nông\" thay vì \"tước lột công nông\" (trùng kiểu lỗi OCR từ PDF gốc).",
    "Sửa thành \"tước lột công nông\" trong `explanation`."
)
add_fix(
    "TTHCM-C2-041",
    "CẦN SỬA",
    "Không đồng nhất phiên âm tên riêng với SSOT PDF (`Lôdơbai` vs `Lôdobi` ở PDF-C2-27).",
    "Ghi chú mở ngoặc `(Lôdobi / Frank Loseby)` trong giải thích để người học không bối rối."
)
add_fix(
    "TTHCM-C3-001",
    "CẦN SỬA",
    "Phương án A/B/C/D quá sát chữ (chỉ khác \"Nước nhà\" vs \"Nước\" và thêm \"tự do\"), có thể gây tranh cãi máy móc.",
    "Sửa các phương án nhiễu phân biệt rõ hơn về nội dung hoặc nêu rõ \"Chọn nguyên văn phát biểu năm 1946...\"."
)
add_fix(
    "TTHCM-C3-014",
    "NGHIÊM TRỌNG",
    "Nhận định gây tranh cãi học thuật: \"Vấn đề dân tộc trong TTHCM là sự kết hợp nhuần nhuyễn giữa: B. Chủ nghĩa dân tộc và chủ nghĩa yêu nước\" (trong giáo trình chuẩn Bộ GD&ĐT thường nhấn mạnh *chủ nghĩa yêu nước chân chính* với *chủ nghĩa quốc tế vô sản* / *vấn đề dân tộc thuộc địa*, chứ không tách \"chủ nghĩa dân tộc\" và \"chủ nghĩa yêu nước\" thành hai vế riêng rẽ).",
    "Cần người dùng duyệt: (a) sửa đáp án & câu dẫn theo đúng Giáo trình Bộ GD&ĐT 2021/2026 (chủ nghĩa yêu nước chân chính và chủ nghĩa quốc tế vô sản), hoặc (b) xóa bỏ."
)
add_fix(
    "TTHCM-C3-034",
    "CẦN SỬA",
    "Câu dẫn quá chung chung (\"Tìm luận điểm KHÔNG ĐÚNG với Tư tưởng Hồ Chí Minh\") không nêu chủ đề công nghiệp hóa.",
    "Bổ sung chủ đề vào câu dẫn: \"Tìm luận điểm KHÔNG ĐÚNG với Tư tưởng Hồ Chí Minh về công nghiệp hóa ở Việt Nam:\"."
)
add_fix(
    "TTHCM-C3-041",
    "CẦN SỬA",
    "Lộ đáp án kiểu bao hàm tập hợp: phương án A liệt kê đầy đủ 3 vế trong khi B/C/D chỉ là tập con ngắn hơn của A.",
    "Thay 3 phương án nhiễu bằng các mệnh đề có độ dài và số ý tương đương (hoặc đổi sang câu dẫn \"nhận định nào KHÔNG thuộc trở lực\")."
)
add_fix(
    "TTHCM-C3-096",
    "CẦN SỬA",
    "Ba phương án nhiễu đều chứa từ thu hẹp/thừa (\"tập trung riêng\", \"đề cập riêng\", \"cồng kềnh\"), dễ loại trừ cơ học.",
    "Viết lại 3 phương án nhiễu cân đối hơn về sắc thái trung tính."
)
add_fix(
    "TTHCM-C4-004",
    "CẦN SỬA",
    "Mốc ngày \"03/02/1930\" là ngày kỷ niệm do Đại hội III (1960) ấn định; Hội nghị hợp nhất thực tế diễn ra từ 6/1 đến 7/2/1930 (tuy phần `explanation` có nói rõ nhưng câu dẫn có thể gây hiểu nhầm). Đồng thời có giao thoa nhẹ với môn Lịch sử Đảng.",
    "Diễn đạt rõ trong câu dẫn: \"Ngày kỷ niệm thành lập Đảng Cộng sản Việt Nam (do Đại hội III ấn định) và địa điểm hợp nhất là:\"."
)
add_fix(
    "TTHCM-C6-024",
    "CẦN SỬA",
    "Hai phương án A (`Chức năng, vị trí của văn hóa`) và B (`Vị trí và vai trò của văn hóa`) giao nhau về khái niệm \"vị trí\", dễ gây mơ hồ.",
    "Tách rõ 4 phương án theo đúng 4 mục của Giáo trình (quan niệm / vai trò / tính chất / xây dựng nền văn hóa mới) hoặc chỉnh dứt điểm nội dung phương án B."
)
add_fix(
    "TTHCM-C6-025",
    "CẦN SỬA",
    "Dẫn chứng giữ gìn tiếng nói dân tộc có thể hiểu là *tính chất* (tính dân tộc) hoặc *xây dựng nền văn hóa mới* (cũng được nêu ở phần xây dựng văn hóa), hơi mơ hồ giữa A và C.",
    "Làm rõ trong câu dẫn \"nhằm trực tiếp nhấn mạnh nội dung nào trong ba *tính chất*...\" hoặc thay nhiễu A thành phương án phân tách rạch ròi."
)

# Serious conflicts inside EXACT_PDF / SAMESAME_PDF (for Section 5.1 visibility)
PDF_LEGACY_CONFLICTS = [
    ("TTHCM-C1-002", "PDF-C1-13", "Mâu thuẫn đáp án: Bản cũ chọn \"Là tư tưởng đại diện cho ý chí, nguyện vọng của một giai cấp, một dân tộc\" (chuẩn GT 2021 Ch.I), còn SSOT PDF-C1-13 chọn **D** (\"Tư tưởng của một nhà tư tưởng phản ánh và vạch đường đi cho thế giới.\"). Đã xếp vào nhóm thay bằng PDF theo nguyên tắc SSOT nhưng **đặc biệt đề nghị người dùng kiểm tra lại**."),
    ("TTHCM-C2-050", "PDF-C4-15", "Khác biệt trích dẫn nguyên văn: Bản cũ ghi \"Chủ nghĩa Mác – Lênin\", SSOT PDF-C4-15 giữ đúng nguyên văn *Đường Kách mệnh* (1927) là **\"chủ nghĩa Lênin\"**. Bản PDF chuẩn xác hơn về mặt trích dẫn gốc."),
    ("TTHCM-C3-024", "PDF-C3-31", "Khác biệt thuật ngữ: Bản cũ ghi \"chính trị và vũ trang\", SSOT PDF-C3-31 chọn **B** (\"Chính trị và quân sự\") dù PDF-C3-32 ngay sau vẫn dùng \"lực lượng vũ trang và đấu tranh vũ trang\". Ưu tiên PDF theo SSOT, đề nghị người dùng lưu ý."),
    ("TTHCM-C5-007", "PDF-C5-12", "Mâu thuẫn số lượng nguyên tắc Mặt trận: Bản cũ ghi **3 nguyên tắc** (khớp Giáo trình Bộ GD&ĐT 2021 Chương V), còn SSOT PDF-C5-12 chọn **C. 4 nguyên tắc**. Đã xếp vào nhóm thay bằng PDF theo nguyên tắc SSOT nhưng **đặc biệt đề nghị người dùng kiểm tra lại**."),
    ("TTHCM-C5-019", "PDF-C5-32", "Mâu thuẫn đáp án nghiêm trọng: Bản cũ chọn \"Vô sản các nước và các dân tộc bị áp bức trên thế giới đoàn kết lại\" (lời kêu gọi gốc của Quốc tế Cộng sản/V.I. Lênin năm 1920), còn SSOT PDF-C5-32 chọn **C** (\"Nhân dân lao động các nước đoàn kết lại\"). Đã xếp vào nhóm thay bằng PDF theo nguyên tắc SSOT nhưng **đặc biệt đề nghị người dùng kiểm tra lại**."),
]

# Remaining legacy MCQs are KEEP_OK
KEEP_OK = set(leg_map.keys()) - set(EXACT_PDF) - set(SAMESAME_PDF) - set(INTERNAL_DUP_DROP) - set(DELETE_OTHER) - set(FIX_KEEP_NOTES)

# Mathematical verification
total_check = len(EXACT_PDF) + len(SAMESAME_PDF) + len(INTERNAL_DUP_DROP) + len(DELETE_OTHER) + len(FIX_KEEP_NOTES) + len(KEEP_OK)
assert total_check == len(leg_mcqs) == 438, f"Total mismatch: {total_check} vs {len(leg_mcqs)}"

# Check per-chapter math
ch_stats = {}
for ch in range(1, 7):
    t = f"chuong{ch}"
    ch_leg = [q["id"] for q in leg_mcqs if q["topic"] == t]
    ch_exact = [i for i in ch_leg if i in EXACT_PDF]
    ch_same = [i for i in ch_leg if i in SAMESAME_PDF]
    ch_int = [i for i in ch_leg if i in INTERNAL_DUP_DROP]
    ch_del = [i for i in ch_leg if i in DELETE_OTHER]
    ch_fix = [i for i in ch_leg if i in FIX_KEEP_NOTES]
    ch_ok = [i for i in ch_leg if i in KEEP_OK]
    ch_pdf = [q for q in pdf_qs if q["chapter"] == ch]
    ch_cl = [c for c in leg_clusters if c["topic"] == t]
    assert len(ch_exact) + len(ch_same) + len(ch_int) + len(ch_del) + len(ch_fix) + len(ch_ok) == len(ch_leg)
    ch_stats[ch] = {
        "leg_total": len(ch_leg),
        "exact_pdf": len(ch_exact),
        "samesame_pdf": len(ch_same),
        "internal_dup": len(ch_int),
        "delete_other": len(ch_del),
        "fix_keep": len(ch_fix),
        "keep_ok": len(ch_ok),
        "legacy_kept": len(ch_fix) + len(ch_ok),
        "pdf_total": len(ch_pdf),
        "merged_mcq": len(ch_pdf) + len(ch_fix) + len(ch_ok),
        "clusters": len(ch_cl),
        "cluster_qs": len(ch_cl) * 4,
    }

# Also compute sub coverage of legacy kept MCQs
sub_kept_counts = Counter()
for qid in (set(FIX_KEEP_NOTES) | KEEP_OK):
    q = leg_map[qid]
    sub_kept_counts[f"{q['topic']}/{q['sub']}"] += 1

# PDF spelling/editorial notes (manual + automatic)
MANUAL_PDF_NOTES = [
    ("PDF-C1-01", "Tr.1", "Cần lưu ý học thuật: Hỏi sự kiện đầu tiên HCM chủ trì & đưa quan điểm vào chương trình hành động của Đảng — PDF chọn B (Hội nghị TW 8, 5/1941), không nhầm với Hội nghị thành lập Đảng 2/1930."),
    ("PDF-C1-10", "Tr.3", "**Lỗi shuffle (D = `cả ba đáp án trên`)** và lưu ý đáp án: khóa trang 50 ghi **A** (`chủ nghĩa Mác - Lênin`), D là phương án nhiễu phụ thuộc vị trí."),
    ("PDF-C1-13", "Tr.3", "**Cần người kiểm tra (khác biệt với GT 2021)**: khóa trang 50 ghi **D** (`Tư tưởng của một nhà tư tưởng phản ánh và vạch đường đi cho thế giới`), khác với câu cũ `TTHCM-C1-002` (`của một giai cấp, một dân tộc`)."),
    ("PDF-C2-21", "Tr.9", "**Lỗi shuffle (D = `Cả ba đáp án trên`, ĐÁP ÁN = D)** — khi đảo phương án sẽ sai nghĩa nếu không cố định phương án D."),
    ("PDF-C2-27", "Tr.10", "**Lỗi shuffle (D = `Tất cả các phương án trên`, ĐÁP ÁN = D)** — cần cố định phương án D khi đảo."),
    ("PDF-C2-29", "Tr.10", "**Lỗi shuffle (D = `Tất cả các phương án trên`)** — khóa trang 50 ghi **C** (`Hội nghị BCH TW Đảng tháng 5/1941`), D là phương án nhiễu phụ thuộc vị trí."),
    ("PDF-C3-06", "Tr.15", "Lỗi dấu câu nhỏ: phương án D thừa dấu ngoặc kép đóng `”` (`Đánh đổ Pháp, dựng ra chính phủ công nông binh...”`)."),
    ("PDF-C3-15", "Tr.16", "Lỗi chính tả gốc PDF: `tước lục công nông` (đúng chính tả: `tước lột công nông`)."),
    ("PDF-C3-31", "Tr.19", "Lưu ý thuật ngữ: khóa chọn B (`Chính trị và quân sự`), trong khi PDF-C3-32 dùng cụm `lực lượng vũ trang và đấu tranh vũ trang`."),
    ("PDF-C3-55", "Tr.23", "Lỗi viết hoa nhỏ: phương án C viết thường `đảng cộng sản`."),
    ("PDF-C4-15", "Tr.26", "Lưu ý học thuật: giữ đúng nguyên văn *Đường Kách mệnh* (1927) nên đáp án là D (`chủ nghĩa Lênin`), không phải B (`chủ nghĩa Mác - Lênin`)."),
    ("PDF-C4-29", "Tr.28", "Lỗi chính tả nhỏ: phương án C viết `Giấu diếm` (chuẩn chính tả: `Giấu giếm`)."),
    ("PDF-C5-12", "Tr.34", "**Cần người kiểm tra (mâu thuẫn với GT 2021 & bản cũ `TTHCM-C5-007`)**: khóa trang 51 ghi **C** (`4 nguyên tắc`), trong khi Giáo trình Bộ GD&ĐT 2021 Chương V trình bày 3 nguyên tắc cơ bản."),
    ("PDF-C5-32", "Tr.37", "**Cần người kiểm tra (mâu thuẫn với bản cũ `TTHCM-C5-019`)**: khóa trang 51 ghi **C** (`Nhân dân lao động các nước đoàn kết lại`), không phải D (`Vô sản tất cả các nước và các dân tộc bị áp bức đoàn kết lại`)."),
    ("PDF-C5-50", "Tr.40", "Lưu ý đối chiếu: khóa trang 51 ghi **B** (`Đại hội lần thứ VIII`, 1996); nên kiểm tra thêm đối chiếu với NQ 23-NQ/TW khóa IX nếu giảng viên dùng giáo trình mới."),
    ("PDF-C6-04", "Tr.41", "**Lỗi shuffle (D = `Tất cả các phương án trên`, ĐÁP ÁN = D)** — cần cố định phương án D khi đảo."),
    ("PDF-C6-06", "Tr.41", "**Lỗi shuffle (D = `Tất cả các phương án trên`)** — khóa trang 51 ghi **B**, D là phương án nhiễu phụ thuộc vị trí."),
    ("PDF-C6-22", "Tr.44", "**Lỗi shuffle (D = `Tất cả các phương án trên`, ĐÁP ÁN = D)** — cần cố định phương án D khi đảo."),
    ("PDF-C6-41", "Tr.47", "**Lỗi shuffle (D = `Tất cả các phương án trên`)** — khóa trang 51 ghi **A**, D là phương án nhiễu phụ thuộc vị trí."),
]

# Helper for truncating
def trunc(s, n=95):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    return s if len(s) <= n else s[: n - 1] + "…"

# =============================================================================
# 2. RENDER MARKDOWN REPORT
# =============================================================================
lines = []
lines.append("# BÁO CÁO KIỂM ĐỊNH & ĐỐI CHIẾU NGÂN HÀNG ĐỀ POLI202 (TƯ TƯỞNG HỒ CHÍ MINH)")
lines.append("")
lines.append("> **Giai đoạn:** GIAI ĐOẠN 1 — Trích xuất, Kiểm định & Lập báo cáo (**CHƯA sửa bất kỳ file gốc nào trong repository**).")
lines.append(">")
lines.append("> **Tài liệu chuẩn (SSOT):** `C:\\Users\\Admin\\OneDrive\\Documents\\HNUE\\TTHCM\\Câu hỏi trắc nghiệm Tư tưởng Hồ Chí Minh Trọn bộ.pdf` (52 trang, **291 câu đơn** có đầy đủ bảng đáp án tại trang 50–51).")
lines.append(">")
lines.append("> **File trích xuất trung gian (UTF-8):** [poli202_pdf_extracted.txt](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Phát%20triển%20chương%20trình%20nhà%20trường/ptctnt-comm004-quiz/audit/poli202_pdf_extracted.txt) | [poli202_pdf_parsed.json](file:///c:/Users/Admin/OneDrive/Documents/HNUE/Phát%20triển%20chương%20trình%20nhà%20trường/ptctnt-comm004-quiz/audit/poli202_pdf_parsed.json)")
lines.append("")

# --- SECTION 1 ---
lines.append("## 1. Khảo sát Codebase & Cơ chế Dữ liệu POLI202")
lines.append("")
lines.append("- **13 file dữ liệu Classic Script tại `data/tthcm/`** (nạp động qua `subject.dataScripts` trong `src/data/subjects.js` bởi `src/services/data-service.js`, **không** gắn thẻ `<script>` trực tiếp trong `index.html`):")
lines.append("  - **6 file câu đơn MCQ (438 câu):** `chuong1.js` (86), `chuong2.js` (99), `chuong3.js` (102), `chuong4.js` (20), `chuong5.js` (20), `chuong6.js` (111).")
lines.append("  - **7 file chùm ngữ liệu đọc hiểu (72 chùm × 4 = 288 câu):** `chum_ngu_lieu.js` (12 chùm) và `chum_ngu_lieu_mo_rong_1..6.js` (mỗi file 10 chùm).")
lines.append("- **Cấu trúc đề thi chuẩn (`src/data/subjects.js`):** 40 câu / 60 phút / thang 10,0 điểm:")
lines.append("  - Phần 1 (câu 1–32): 32 câu MCQ đơn theo ma trận chương **`6 - 6 - 8 - 3 - 3 - 6`** (Chương I→VI).")
lines.append("  - Phần 2 & 3 (câu 33–36 & 37–40): 02 chùm ngữ liệu đọc hiểu × 4 câu = 8 câu.")
lines.append("  - **Không** có câu hỏi Đúng/Sai.")
lines.append("- **Schema dữ liệu hiện hành:**")
lines.append("  - **MCQ đơn:** `{ id: \"TTHCM-C[1-6]-XXX\", topic: \"chuong1\"..\"chuong6\", sub, difficulty: 1|2|3, level: \"NB\"|\"TH\"|\"VD\", cognitiveLevel: \"nhan-biet\"|\"thong-hieu\"|\"van-dung\", tag, type: \"mcq\", source: \"pdf-500\"|\"generated\", reference, question, options: [4], answer: 0..3, explanation }`.")
lines.append("  - **Chùm ngữ liệu:** `{ id: \"POLI202-CLXX\", type: \"passage_cluster\", topic, topics, difficulty, tag: \"chum-ngu-lieu\", title, passage, sourceTitle, sourceOrg, sourceDate, sourceUrl, source, takeaway, questions: [4 câu có clusterRole, evidenceClauses] }`.")
lines.append("- **Cơ chế lưu tiến độ & phụ thuộc ID (`src/services/storage.js`, `exam-engine.js`, `practice-engine.js`):**")
lines.append("  - Lưu tại `localStorage` key `zincate_quiz_tthcm_state_v1` gồm `progress[q.id]`, `starred`, `wrongPool`, `recentExamIds` (bao gồm cả `q.id` và `cl.id`).")
lines.append("  - Thuật toán giảm tần suất lặp câu đã làm đúng (`masteryMultiplier`, `calcPracticeQuestionWeight`) tra cứu trực tiếp theo `q.id` và `cl.id` → **Giai đoạn 2 bắt buộc giữ nguyên ID của các câu cũ được giữ lại** và chỉ cấp ID mới không trùng cho các câu thêm từ PDF.")
lines.append("- **Cơ chế đảo phương án (`src/utils/random.js`):**")
lines.append("  - `buildSessionItem(q, shouldShuffleOptions, rng)` luôn xáo ngẫu nhiên `[0, 1, 2, 3]` khi thi thử (`exam-engine.js` truyền `true`) và khi luyện tập bật xáo trộn.")
lines.append("  - `scripts/audit-tthcm.js` hiện đặt cổng kiểm định cứng: `GIVEAWAY_RE` cấm phương án kiểu `Tất cả các phương án trên` / `Cả ba đáp án trên`, `VALID_SOURCES = new Set(['pdf-500', 'generated'])`, `expectedCount` cố định cho từng file (`chuong4.js`: 18–22 câu, `chuong5.js`: 18–22 câu), và kiểm tra `<script>` trong `index.html` (đã lệch so với kiến trúc lazy-load hiện hành → báo 13 lỗi `index.html missing <script>` khi chạy baseline).")
lines.append("")

# --- SECTION 2 ---
lines.append("## 2. Bảng Tổng quan Số liệu")
lines.append("")
lines.append("| Hạng mục | Số lượng | Ghi chú |")
lines.append("| :--- | :---: | :--- |")
lines.append("| Tổng câu ngân hàng cũ (`data/tthcm/`) | **726** | 438 câu đơn MCQ + 72 chùm ngữ liệu (288 câu con) |")
lines.append("| Tổng câu trích xuất từ PDF chuẩn (SSOT) | **291** | Đủ 291/291 câu & 291/291 đáp án (C1=25, C2=50, C3=60, C4=51, C5=51, C6=54) |")
lines.append("| **Phân rã 438 câu đơn cũ (các tập rời nhau, cộng đủ 438):** | **438** | |")
lines.append(f"| — Trùng hoàn toàn / gần nguyên văn với PDF (thay bằng PDF) | **{len(EXACT_PDF)}** | Ưu tiên tuyệt đối bản PDF |")
lines.append(f"| — Trùng ý / Same-same với PDF (thay bằng PDF) | **{len(SAMESAME_PDF)}** | Ưu tiên tuyệt đối bản PDF; giữ đối chiếu ở Bảng 4.1 |")
lines.append(f"| — Trùng nội bộ trong phần còn lại của ngân hàng cũ (xóa bản thừa) | **{len(INTERNAL_DUP_DROP)}** | Đã lọc chéo cả cặp gương đảo chiều & câu gần trùng |")
lines.append(f"| — Đề xuất xóa vì lý do khác (vụn vặt / lạc trọng tâm) | **{len(DELETE_OTHER)}** | `TTHCM-C2-015`, `TTHCM-C2-029` |")
shuf_kept_count = sum(
    1 for qid, ns in FIX_KEEP_NOTES.items()
    if any("Lỗi tương thích đảo phương án (shuffle)" in r for _, r, _ in ns)
)
serious_kept_count = sum(1 for qid, ns in FIX_KEEP_NOTES.items() if any(s == "NGHIÊM TRỌNG" for s, _, _ in ns))
need_fix_count = sum(1 for qid, ns in FIX_KEEP_NOTES.items() if any(s == "CẦN SỬA" for s, _, _ in ns))
lines.append(f"| — Đề xuất **sửa rồi giữ lại** (`[NGHIÊM TRỌNG]` / `[CẦN SỬA]`) | **{len(FIX_KEEP_NOTES)}** | {serious_kept_count} `[NGHIÊM TRỌNG]` + {need_fix_count} `[CẦN SỬA]` (trong đó **{shuf_kept_count} câu** giải thích nhắc chữ cái A/B/C/D khi shuffle) |")
lines.append(f"| — Giữ nguyên (đạt chuẩn, gồm cả {len(KEEP_BOTH_PDF)} cặp \"Giữ cả 2\" với PDF) | **{len(KEEP_OK)}** | Giữ nguyên ID cũ để bảo toàn tiến độ `localStorage` |")
lines.append(f"| Tổng câu đơn **dự kiến sau hợp nhất** | **{len(pdf_qs) + len(FIX_KEEP_NOTES) + len(KEEP_OK)}** | {len(pdf_qs)} câu PDF + {len(FIX_KEEP_NOTES) + len(KEEP_OK)} câu cũ giữ/sửa |")
lines.append("| Chùm ngữ liệu đọc hiểu dự kiến sau hợp nhất | **72 chùm (288 câu)** | **0 lỗi** cấu trúc/kỹ thuật; giữ nguyên toàn bộ 72 chùm |")
lines.append(f"| **TỔNG NGÂN HÀNG DỰ KIẾN SAU HỢP NHẤT** | **{len(pdf_qs) + len(FIX_KEEP_NOTES) + len(KEEP_OK) + 288}** | **{len(pdf_qs) + len(FIX_KEEP_NOTES) + len(KEEP_OK)} câu đơn + 288 câu chùm** |")
lines.append("")
lines.append(f"*Kiểm tra tổng số học:* `{len(EXACT_PDF)} + {len(SAMESAME_PDF)} + {len(INTERNAL_DUP_DROP)} + {len(DELETE_OTHER)} + {len(FIX_KEEP_NOTES)} + {len(KEEP_OK)} = {total_check}` (khớp 100% với 438 câu đơn cũ).")
lines.append("")

# --- SECTION 3 ---
lines.append("## 3. Cảnh báo Trích xuất PDF & Tương thích Đảo phương án (Shuffle)")
lines.append("")
lines.append("### 3.1. Kết quả kiểm tra chất lượng trích xuất")
lines.append("- **Phương pháp:** `pymupdf` chế độ `rawdict` + thuật toán chèn khoảng trắng theo `bbox` (`gap > max(1.8, 0.16 * fontSize)`) để khắc phục triệt để lỗi font LaTeX `LMRoman12` bị dính chữ sau nguyên âm có dấu (ví dụ `get_text('text')` mặc định tạo `HồChủtịch`, `chỗtrống`, `thứII`).")
lines.append("- **Toàn vẹn:** Không phải file scan/ảnh; **0 lỗi font / mojibake**, **0 ký tự thay thế (U+FFFD)**, **0 từ hoa tách rời**, chỉ có 2 từ > 8 ký tự đều hợp lệ (`Manđenxtam`, `dangcongsan`).")
lines.append("- **Cấu trúc:** 291/291 câu đánh số liên tục `1..N` ở từng chương, 291/291 câu đủ 4 phương án A–D, khớp **100%** với 291 đáp án tại trang 50–51.")
lines.append("- **Lưu ý định dạng trung gian:** Có 14 câu PDF gốc có khoảng trắng thừa trước dấu `...` hoặc dấu câu (đã liệt kê trong `poli202_pdf_parsed.json` trường `raw_notes`); khi hợp nhất ở Giai đoạn 2 chỉ làm sạch khoảng trắng hiển nhiên, giữ nguyên câu chữ.")
lines.append("")
lines.append("### 3.2. Danh sách 8 câu PDF có phương án phụ thuộc vị trí (Cảnh báo Shuffle)")
lines.append("Hệ thống web đang bật **đảo phương án ngẫu nhiên** (`buildSessionItem(q, true, rng)`). 8 câu sau trong PDF chứa phương án D kiểu `Tất cả các phương án trên` / `Cả ba đáp án trên` — **nếu xáo trộn nguyên trạng, câu sẽ hỏng nghĩa**:")
lines.append("")
lines.append("| PDF ID | Trang | Đáp án PDF | Phương án phụ thuộc vị trí | Ghi chú đặc biệt |")
lines.append("| :--- | :---: | :---: | :--- | :--- |")
for q in pdf_qs:
    if q["position_dependent"]:
        note = "**Đáp án là D** (cần giữ D ở cuối)" if q["answer_letter"] == "D" else f"Đáp án là **{q['answer_letter']}** (D là phương án nhiễu phụ thuộc vị trí)"
        lines.append(f"| `{q['pdf_id']}` | Tr.{q['page']} | **{q['answer_letter']}** | `{', '.join(q['position_dependent_hits'])}` | {note} |")
lines.append("")
lines.append("> **Đề xuất giải pháp cho Giai đoạn 2 (chờ bạn chọn):**")
lines.append("> - **Phương án A (Khuyên dùng — bảo toàn 100% nguyên bản PDF):** Thêm cờ tùy chọn `noShuffleOptions: true` (hoặc `pinLastOption: true`) cho đúng 8 câu trên trong `src/utils/random.js` (`buildSessionItem`) và ngoại lệ tương ứng trong `scripts/audit-tthcm.js`.")
lines.append("> - **Phương án B:** Viết lại phương án D thành nội dung tường minh không phụ thuộc vị trí (thay đổi nhẹ chữ ở PDF → cần bạn duyệt riêng).")
lines.append("")
lines.append("### 3.3. Danh sách câu PDF cần người dùng kiểm tra thêm (giữ nguyên SSOT, KHÔNG tự ý sửa)")
lines.append("| PDF ID | Trang | Nội dung cảnh báo / lưu ý |")
lines.append("| :--- | :---: | :--- |")
for pid, pg, msg in MANUAL_PDF_NOTES:
    lines.append(f"| `{pid}` | {pg} | {msg} |")
lines.append("")

# --- SECTION 4 ---
lines.append("## 4. Bảng Đối chiếu Trùng lặp")
lines.append("")
lines.append("### 4.1. Đối chiếu Ngân hàng cũ vs PDF chuẩn (Old vs PDF)")
lines.append(f"Tổng cộng: **{len(EXACT_PDF)}** trùng hoàn toàn/gần nguyên văn + **{len(SAMESAME_PDF)}** same-same + **{len(KEEP_BOTH_PDF)}** liên quan nhưng khác góc hỏi (giữ cả 2).")
lines.append("")
lines.append("| ID cũ | Tóm tắt câu cũ | Câu PDF tương ứng | Mức độ | Hành động |")
lines.append("| :--- | :--- | :--- | :--- | :--- |")
for qid in sorted(EXACT_PDF):
    pid, reason = EXACT_PDF[qid]
    lines.append(f"| `{qid}` | {trunc(leg_map[qid]['question'], 75)} | `{pid}` — {trunc(pdf_map[pid]['question'], 65)} | Trùng hẳn | **Thay bằng PDF** ({reason}) |")
for qid in sorted(SAMESAME_PDF):
    pid, reason = SAMESAME_PDF[qid]
    lines.append(f"| `{qid}` | {trunc(leg_map[qid]['question'], 75)} | `{pid}` — {trunc(pdf_map[pid]['question'], 65)} | Same-same | **Thay bằng PDF** ({reason}) |")
for qid, pid, reason in KEEP_BOTH_PDF:
    # Note if qid was dropped internally
    extra = " *(lưu ý: đã lọc trùng nội bộ riêng)*" if qid in INTERNAL_DUP_DROP else ""
    lines.append(f"| `{qid}` | {trunc(leg_map[qid]['question'], 75)} | `{pid}` — {trunc(pdf_map[pid]['question'], 65)} | Giữ cả 2 | **Giữ cả hai** — {reason}{extra} |")
lines.append("")

lines.append("### 4.2. Trùng lặp nội bộ trong phần còn lại của Ngân hàng cũ")
lines.append(f"Tổng số câu cũ bị loại do trùng nội bộ: **{len(INTERNAL_DUP_DROP)}** câu.")
lines.append("")
lines.append("| ID cũ bị loại | ID cũ giữ lại | Tóm tắt | Hành động |")
lines.append("| :--- | :--- | :--- | :--- |")
for qid in sorted(INTERNAL_DUP_DROP):
    keep_id, reason = INTERNAL_DUP_DROP[qid]
    lines.append(f"| `{qid}` | `{keep_id}` | {trunc(leg_map[qid]['question'], 75)} | **Xóa bản thừa** — {reason} |")
lines.append("")

# --- SECTION 5 ---
lines.append("## 5. Danh sách Chi tiết Câu cũ Có lỗi")
lines.append("")
lines.append("### 5.1. `[NGHIÊM TRỌNG]` Sai kiến thức / mâu thuẫn đáp án với PDF chuẩn hoặc giáo trình")
lines.append("")
lines.append("**A. Các câu xung đột trực tiếp giữa bản cũ và SSOT PDF (đã xếp thay bằng PDF, nêu rõ để bạn rà duyệt cuối):**")
lines.append("")
for qid, pid, note in PDF_LEGACY_CONFLICTS:
    lines.append(f"- **`{qid}` ↔ `{pid}`:** {note}")
lines.append("")
lines.append("**B. Câu cũ giữ lại nhưng có vấn đề học thuật cần xử lý (`[NGHIÊM TRỌNG]`):**")
lines.append("")
for qid in sorted(FIX_KEEP_NOTES):
    for sev, reason, action in FIX_KEEP_NOTES[qid]:
        if sev == "NGHIÊM TRỌNG":
            lines.append(f"- **`{qid}`** ({leg_map[qid]['topic']}/{leg_map[qid]['sub']}): *{trunc(leg_map[qid]['question'], 110)}*")
            lines.append(f"  - Lý do: {reason}")
            lines.append(f"  - Đề xuất: {action}")
lines.append("")

lines.append("### 5.2. `[CẦN SỬA]` Lỗi kỹ thuật trắc nghiệm, lỗi shuffle, diễn đạt hoặc chính tả")
lines.append("")
lines.append(f"Tổng số câu cũ giữ lại có gắn cờ `[CẦN SỬA]`: **{need_fix_count}** câu (trong đó có **{shuf_kept_count} câu** nhắc trực tiếp chữ cái `phương án A/B/C/D` trong `explanation`, hỏng khi web đảo phương án!).")
lines.append("")
lines.append("| ID cũ | Chương/Mục | Lý do | Phương án sửa đề xuất |")
lines.append("| :--- | :--- | :--- | :--- |")
for qid in sorted(FIX_KEEP_NOTES):
    for sev, reason, action in FIX_KEEP_NOTES[qid]:
        if sev == "CẦN SỬA":
            lines.append(f"| `{qid}` | `{leg_map[qid]['topic']}/{leg_map[qid]['sub']}` | {reason} | {action} |")
lines.append("")

lines.append("### 5.3. `[ĐỀ XUẤT XÓA]` Vụn vặt / lạc trọng tâm / trùng lặp nội bộ")
lines.append("")
lines.append(f"**A. Lạc trọng tâm / chi tiết cơ học vụn vặt ({len(DELETE_OTHER)} câu):**")
lines.append("")
for qid, reason in sorted(DELETE_OTHER.items()):
    lines.append(f"- **`{qid}`** ({leg_map[qid]['topic']}/{leg_map[qid]['sub']}): *{leg_map[qid]['question']}* — {reason}")
lines.append("")
lines.append(f"**B. Trùng nội bộ trong ngân hàng cũ ({len(INTERNAL_DUP_DROP)} câu):** Xem danh sách chi tiết tại **Bảng 4.2**.")
lines.append("")

lines.append("### 5.4. Thẩm định riêng 72 Chùm ngữ liệu đọc hiểu (288 câu con)")
lines.append("- **Không so trùng với câu đơn** theo đúng quy tắc 3.3.4.")
lines.append("- **Kết quả kiểm tra tự động & cấu trúc:** **0 lỗi**.")
lines.append("  - 72/72 tiêu đề duy nhất, 72/72 URL duy nhất thuộc miền chính thống (`tulieuvankien.dangcongsan.vn`: 1, `special.nhandan.vn`: 1, `nhandan.vn`: 5, `xaydungchinhsach.chinhphu.vn`: 16, `baochinhphu.vn`: 49).")
lines.append("  - 100% đoạn ngữ liệu đánh số câu `(1)..(n)` liên tục, không cắt câu sau viết tắt, 100% `evidenceClauses` hợp lệ.")
lines.append("  - 288/288 câu con cân bằng đáp án tuyệt đối **`72A - 72B - 72C - 72D`**, cân bằng nhận thức **`144 TH + 144 VD`**, giải thích dài 390–745 ký tự (TB 546 ký tự), **0** giveaway, **0** từ cực đoan mất cân bằng, **0** lệch độ dài > 1.25, **0** nhắc chữ cái A/B/C/D trong giải thích.")
lines.append("- **Ghi chú nhỏ (không ảnh hưởng chức năng):** `POLI202-CL02` có `sourceDate` là `\"Xuân Ất Tỵ 2025\"` thay vì định dạng `DD/MM/YYYY`.")
lines.append("- **Phân bổ chùm theo chương:** C1=11, C2=11, C3=17 (trong đó 54/68 câu con nằm ở `chu-nghia-xa-hoi`, chỉ có 2 câu ở `doc-lap-dan-toc` và 2 ở `cm-giai-phong-dt`), C4=11, C5=8 *(mỏng nhất)*, C6=14.")
lines.append("")

# --- SECTION 6 ---
lines.append("## 6. Phân bổ Dự kiến Sau Hợp nhất & Các Điểm Cần Chốt Trước Giai đoạn 2")
lines.append("")
lines.append("| Chương | Cũ (MCQ) | Trùng/Xóa | Giữ/Sửa (Cũ) | PDF SSOT | **MCQ Sau hợp nhất** | Chùm (câu con) | Trọng số đề (MCQ) | Đánh giá độ dày |")
lines.append("| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |")
exam_w = {1: 6, 2: 6, 3: 8, 4: 3, 5: 3, 6: 6}
tot_leg = tot_drop = tot_kept = tot_pdf = tot_merged = tot_cl = 0
for ch in range(1, 7):
    s = ch_stats[ch]
    drop = s["exact_pdf"] + s["samesame_pdf"] + s["internal_dup"] + s["delete_other"]
    tot_leg += s["leg_total"]
    tot_drop += drop
    tot_kept += s["legacy_kept"]
    tot_pdf += s["pdf_total"]
    tot_merged += s["merged_mcq"]
    tot_cl += s["clusters"]
    eval_txt = "Rất dày" if s["merged_mcq"] >= 110 else ("Đầy đủ" if s["merged_mcq"] >= 60 else "Khá mỏng (chỉ đủ ~20 đề mới)")
    lines.append(f"| Chương {ch} | {s['leg_total']} | {drop} | {s['legacy_kept']} | {s['pdf_total']} | **{s['merged_mcq']}** | {s['clusters']} ({s['cluster_qs']}) | {exam_w[ch]} | {eval_txt} |")
lines.append(f"| **TỔNG** | **{tot_leg}** | **{tot_drop}** | **{tot_kept}** | **{tot_pdf}** | **{tot_merged}** | **{tot_cl} ({tot_cl*4})** | **32** | **Tổng = {tot_merged + tot_cl*4} câu** |")
lines.append("")
lines.append("**Nhận xét phân bổ & tác động tới cấu hình dự án:**")
lines.append(f"- **Chương 4 & Chương 5 tăng mạnh** (từ 20 → **{ch_stats[4]['merged_mcq']} câu** ở C4 và 20 → **{ch_stats[5]['merged_mcq']} câu** ở C5), giải quyết triệt để điểm mỏng nhất trước đây của ngân hàng câu đơn. Nếu chuyển sang Giai đoạn 2, cần nới ngưỡng `minCount/maxCount/expectedCount` trong `scripts/audit-tthcm.js` và cập nhật `bankSummary.totalQuestions` trong `src/data/subjects.js` + `heroLead` mô tả tổng số câu.")
lines.append("- **Lưu ý về độ phủ theo mức độ nhận thức (`NB/TH/VD`):** 291 câu PDF chưa có nhãn `sub`, `level`, `difficulty`, `cognitiveLevel`, `tag`, `explanation`. Ở Giai đoạn 2, chúng ta sẽ phân loại `sub`/`level`/`tag` theo đúng 16 mục `subs` hiện hành và bổ sung giải thích ngắn gọn chuẩn Giáo trình Bộ GD&ĐT gắn tiền tố **`[Giải thích bổ sung]`**.")
lines.append("- **Ghi nhận chương/mục còn mỏng:** Trong phần câu hỏi **chùm ngữ liệu**, Chương 5 chỉ có 8 chùm (mỏng nhất) và ở Chương 3 các mục `doc-lap-dan-toc` & `cm-giai-phong-dt` chỉ có 2 câu con mỗi mục (nghiêng nặng về `chu-nghia-xa-hoi` = 54 câu con).")
lines.append("- **Schema nhãn `source`:** Đề xuất thêm giá trị `\"pdf_tron_bo\"` cho 291 câu PDF và `\"legacy\"` (hoặc giữ `\"pdf-500\"`/`\"generated\"` + trường `sourceGroup: \"legacy\"`) cho câu cũ giữ lại — cần bạn xác nhận vì `scripts/audit-tthcm.js` hiện chỉ cho phép `{'pdf-500', 'generated'}`.")
lines.append("")
lines.append("### Danh sách quyết định chờ bạn xác nhận trước khi chạy Giai đoạn 2")
lines.append("1. **Xử lý 8 câu PDF có phương án phụ thuộc vị trí (`Tất cả các phương án trên` / `Cả ba đáp án trên`):** Chọn **Phương án A** (thêm cờ `noShuffleOptions: true` trong `src/utils/random.js` để giữ nguyên bản 100% PDF) hay **Phương án B** (viết lại phương án D)?")
lines.append("2. **Kiểm tra 3 điểm mâu thuẫn học thuật giữa PDF chuẩn và GT 2021 / bản cũ:** `PDF-C1-13` (đáp án D vs `giai cấp, dân tộc`), `PDF-C5-12` (đáp án C = `4 nguyên tắc` vs `3 nguyên tắc` trong GT 2021), `PDF-C5-32` (đáp án C = `Nhân dân lao động...` vs `Vô sản tất cả các nước và các dân tộc bị áp bức...`). Bạn muốn giữ nguyên tuyệt đối đáp án PDF hay điều chỉnh câu nào?")
lines.append("3. **Xử lý `TTHCM-C3-014` (`[NGHIÊM TRỌNG]`):** Sửa đáp án & câu dẫn theo GT Bộ GD&ĐT hay xóa bỏ?")
lines.append("4. **Xử lý 2 câu vụn vặt (`TTHCM-C2-015`, `TTHCM-C2-029`):** Xác nhận xóa hay giữ lại?")
lines.append("5. **Xử lý nhãn `source`:** Gắn `source: \"pdf_tron_bo\"` cho PDF và `\"legacy\"` cho câu cũ (đồng thời cập nhật `VALID_SOURCES` trong `scripts/audit-tthcm.js`), hay giữ `pdf-500`/`generated` và thêm trường mới `origin`?")
lines.append(f"6. **Duyệt toàn bộ {len(INTERNAL_DUP_DROP)} câu xóa trùng nội bộ (Bảng 4.2) và {need_fix_count} câu `[CẦN SỬA]` (Mục 5.2, gồm {shuf_kept_count} câu sửa giải thích bỏ chữ cái A/B/C/D).**")
lines.append("")

with open(REPORT_OUT, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print("REPORT WRITTEN:", REPORT_OUT)
print("Stats summary:", json.dumps({
    "exact_pdf": len(EXACT_PDF),
    "samesame_pdf": len(SAMESAME_PDF),
    "internal_dup_drop": len(INTERNAL_DUP_DROP),
    "delete_other": len(DELETE_OTHER),
    "fix_keep": len(FIX_KEEP_NOTES),
    "keep_ok": len(KEEP_OK),
    "keep_both_pdf_noted": len(KEEP_BOTH_PDF),
    "total_legacy_mcq": total_check,
    "pdf_total": len(pdf_qs),
    "merged_mcq": len(pdf_qs) + len(FIX_KEEP_NOTES) + len(KEEP_OK),
    "clusters": len(leg_clusters),
    "merged_grand_total": len(pdf_qs) + len(FIX_KEEP_NOTES) + len(KEEP_OK) + len(leg_clusters) * 4,
    "by_chapter": ch_stats,
}, ensure_ascii=False, indent=2))

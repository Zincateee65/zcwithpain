# -*- coding: utf-8 -*-
"""Phase 2: Merge SSOT PDF (290 Qs) + cleaned legacy bank (348 Qs) into data/tthcm/chuong1..6.js."""
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

AUDIT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(AUDIT_DIR)
DATA_DIR = os.path.join(ROOT_DIR, "data", "tthcm")

PDF_SOURCE_LABEL = "Sách trắc nghiệm tư tưởng hồ chí minh"
LEGACY_SOURCE_LABEL = "legacy"
LEVEL_TO_DIFF = {"NB": 1, "TH": 2, "VD": 3}
LEVEL_TO_COG = {"NB": "nhan-biet", "TH": "thong-hieu", "VD": "van-dung"}
CH_ROMAN = {1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI"}
CH_TITLES = {
    1: "Chương I: Khái niệm, đối tượng, phương pháp nghiên cứu và ý nghĩa học tập TTHCM [TRỌNG TÂM]",
    2: "Chương II: Cơ sở, quá trình hình thành và phát triển TTHCM [TRỌNG TÂM]",
    3: "Chương III: Tư tưởng Hồ Chí Minh về độc lập dân tộc và chủ nghĩa xã hội [TRỌNG TÂM]",
    4: "Chương IV: Tư tưởng Hồ Chí Minh về Đảng CSVN và Nhà nước của nhân dân, do nhân dân, vì nhân dân [Cốt lõi NB–TH]",
    5: "Chương V: Tư tưởng Hồ Chí Minh về đại đoàn kết toàn dân tộc và đoàn kết quốc tế [Cốt lõi NB–TH]",
    6: "Chương VI: Tư tưởng Hồ Chí Minh về văn hóa, đạo đức, con người [TRỌNG TÂM]",
}

# Reuse exact verified drop lists from build_poli202_report.py
import importlib.util
spec = importlib.util.spec_from_file_location("audit_mod", os.path.join(AUDIT_DIR, "build_poli202_report.py"))
# Extract only the dicts safely by parsing lines before "# Load data"
with open(os.path.join(AUDIT_DIR, "build_poli202_report.py"), encoding="utf-8") as f:
    src = f.read().split("# Load data")[0]
ns = {"__file__": os.path.join(AUDIT_DIR, "build_poli202_report.py")}
exec(src, ns)

EXACT_PDF = ns["EXACT_PDF"]
SAMESAME_PDF = ns["SAMESAME_PDF"]
INTERNAL_DUP_DROP = ns["INTERNAL_DUP_DROP"]
DELETE_OTHER = ns["DELETE_OTHER"]
DROP_IDS = set(EXACT_PDF) | set(SAMESAME_PDF) | set(INTERNAL_DUP_DROP) | set(DELETE_OTHER)
assert len(DROP_IDS) == 90, f"Expected 90 drops, got {len(DROP_IDS)}"

EXCLUDED_PDF_IDS = {"PDF-C5-12"}

POS_DEP_PDF_MAP = {
    "PDF-C1-10": "tất cả các phương án còn lại",
    "PDF-C2-21": "Tất cả các phương án còn lại",
    "PDF-C2-27": "Tất cả các phương án còn lại",
    "PDF-C2-29": "Tất cả các phương án còn lại",
    "PDF-C6-04": "Tất cả các phương án còn lại",
    "PDF-C6-06": "Tất cả các phương án còn lại",
    "PDF-C6-22": "Tất cả các phương án còn lại",
    "PDF-C6-41": "Tất cả các phương án còn lại",
}

# Exact starting IDs (strictly after current max ID in each chapter)
START_ID_NUM = {1: 87, 2: 100, 3: 103, 4: 21, 5: 21, 6: 112}


def clean_pdf_technical(text):
    s = str(text or "")
    s = re.sub(r"\s+", " ", s).strip()
    # Fix obvious space before comma/period/question/semicolon/colon (keep space before "..." in fill-in blanks only if needed, normalize multiple spaces)
    s = re.sub(r"\s+([,;:?!])", r"\1", s)
    s = re.sub(r"\s+\.(?!\.)", ".", s)
    return s


# 35 verified fixes for kept legacy MCQs (preserving exact `id` and `answer` index!)
LEGACY_FIXES = {
    "TTHCM-C1-021": {
        "question": "Mục tiêu bao trùm, xuyên suốt của Tư tưởng Hồ Chí Minh là gì?",
        "_note": "Làm rõ câu dẫn: \"Mục đích tư tưởng...\" → \"Mục tiêu bao trùm, xuyên suốt của Tư tưởng Hồ Chí Minh...\"."
    },
    "TTHCM-C1-043": {
        "options": [
            "Ưu tiên suy luận trừu tượng thuần túy hơn việc khảo sát thực tiễn cách mạng",
            "Giữ nguyên các khẩu hiệu thời kỳ chiến tranh trong bối cảnh phát triển mới",
            "Đề cao mục tiêu lợi nhuận ngắn hạn trước yêu cầu công bằng và tiến bộ xã hội",
            "Phản ánh đúng quy luật khách quan của lịch sử nhằm mục tiêu giải phóng con người"
        ],
        "_note": "Bỏ từ tuyệt đối hóa (`thay thế hoàn toàn`, `mọi`) ở hai phương án nhiễu."
    },
    "TTHCM-C1-046": {
        "options": [
            "Vì nó chỉ ra bản chất cốt lõi, nguồn gốc và yêu cầu phát triển sáng tạo trước thực tiễn mới",
            "Vì nó cho phép điều chỉnh tùy ý mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội",
            "Vì nó đặt lịch sử đấu tranh cách mạng tách biệt khỏi nhiệm vụ xây dựng đất nước",
            "Vì nó không đưa ra tiêu chí nào để phân biệt tư tưởng đúng với quan điểm sai trái"
        ],
        "_note": "Bỏ cụm từ tuyệt đối hóa (`tách rời hoàn toàn`) ở phương án nhiễu."
    },
    "TTHCM-C1-055": {
        "options": [
            "Do ảnh hưởng của quan điểm tả khuynh từ Đại hội VI Quốc tế Cộng sản (1928) dẫn tới một thời gian đánh giá sai lệch",
            "Do Hội nghị Trung ương 8 (5/1941) điều chỉnh một số phương hướng chiến lược của Cương lĩnh đầu tiên",
            "Do Cương lĩnh 2/1930 thiên về nhiệm vụ giành độc lập dân tộc mà chưa nhấn mạnh vai trò giai cấp công nhân",
            "Do văn kiện này chủ yếu lưu hành hẹp ở nước ngoài nên ít được phổ biến rộng rãi trong phong trào trong nước"
        ],
        "_note": "Làm mềm 3 phương án nhiễu, bỏ các từ tuyệt đối/phủ định mạnh (`bác bỏ toàn bộ`, `hoàn toàn không`, `chưa từng`)."
    },
    "TTHCM-C1-063": {
        "options": [
            "Lần đầu tiên tổ chức lễ kỷ niệm 100 năm Ngày sinh Chủ tịch Hồ Chí Minh theo Nghị quyết UNESCO",
            "Lần đầu tiên phát động phong trào kháng chiến toàn quốc bảo vệ chính quyền cách mạng non trẻ",
            "Lần đầu tiên đưa Tư tưởng Hồ Chí Minh cùng chủ nghĩa Mác – Lênin thành nền tảng tư tưởng và kim chỉ nam trong văn kiện Đảng",
            "Lần đầu tiên thống nhất ba tổ chức cộng sản thành một chính đảng tại Hương Cảng"
        ],
        "_note": "Bỏ từ tuyệt đối hóa (`duy nhất`) ở phương án nhiễu."
    },
    "TTHCM-C2-041": {
        "explanation": "Luật sư người Anh Francis Henry Loseby (Lôdơbai / Lôdobi) là người đã dũng cảm, tận tâm bào chữa và giúp Nguyễn Ái Quốc thoát khỏi lệnh dẫn độ của thực dân Pháp, rời khỏi Hồng Kông an toàn đầu năm 1933. Không nên nhầm với Phó Thống đốc Hồng Kông hay các tên luật sư nhiễu như Nôoen Pri, Pennis.",
        "_note": "Ghi chú thêm phiên âm `Lôdobi` trong `explanation` để đồng nhất với SSOT PDF."
    },
    "TTHCM-C2-061": {
        "question": "“Luận cương của V.I. Lênin làm cho tôi rất cảm động, phấn khởi, sáng tỏ, tin tưởng biết bao. Tôi vui mừng đến phát khóc lên. Ngồi một mình trong buồng tối mà tôi nói to lên như đang nói trước quần chúng đông đảo: hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng của chúng ta”. Câu nói này của Nguyễn Ái Quốc được trích từ tác phẩm nào?",
        "_note": "Sửa lỗi dấu câu trong trích dẫn: `đau khổ?` → `đau khổ!`."
    },
    "TTHCM-C2-069": {
        "explanation": "Trong tác phẩm Đường Kách mệnh (1927), Hồ Chí Minh nhận xét Cách mạng Mỹ (1776) và Cách mạng Pháp (1789) là những cuộc “cách mệnh không đến nơi” vì tiếng là cộng hòa, dân chủ nhưng trong vẫn tước lột công nông, ngoài vẫn áp bức thuộc địa. Cụm từ “chưa thật trọn vẹn” nghe gần nghĩa nhưng không đúng nguyên văn cách đánh giá kinh điển của Người.",
        "_note": "Sửa lỗi chính tả trong `explanation`: `tước lục` → `tước lột`."
    },
    "TTHCM-C3-001": {
        "question": "Theo nguyên văn phát biểu trả lời nhà báo nước ngoài tháng 1/1946, “ham muốn tột bậc” của Hồ Chí Minh là gì?",
        "explanation": "Tháng 1/1946, trả lời các nhà báo nước ngoài, Hồ Chí Minh nêu rõ ham muốn tột bậc gồm đủ ba vế: nước được hoàn toàn độc lập, dân được hoàn toàn tự do, và đồng bào ai cũng có cơm ăn, áo mặc, ai cũng được học hành. Ba phương án còn lại đều thiếu một vế cốt lõi hoặc rút gọn cấu trúc song hành “nước được độc lập, dân được tự do” nên không khớp nguyên văn lời Người.",
        "_note": "Làm rõ câu dẫn hỏi theo nguyên văn phát biểu tháng 1/1946 để tránh tranh cãi sát chữ."
    },
    "TTHCM-C3-034": {
        "question": "Tìm luận điểm KHÔNG ĐÚNG với Tư tưởng Hồ Chí Minh về công nghiệp hóa ở Việt Nam:",
        "_note": "Bổ sung chủ đề \"về công nghiệp hóa ở Việt Nam\" vào câu dẫn cho rõ phạm vi."
    },
    "TTHCM-C3-041": {
        "options": [
            "Chủ nghĩa cá nhân; bệnh tham ô, lãng phí, quan liêu; sự chia rẽ, bè phái, mất đoàn kết",
            "Chủ nghĩa cá nhân; lối làm việc kinh nghiệm chủ nghĩa; sự ngại đổi mới, cầu an",
            "Chia rẽ, bè phái, mất đoàn kết; tư tưởng bảo thủ, trì trệ; tâm lý bình quân chủ nghĩa",
            "Bệnh tham ô, lãng phí, quan liêu; tư duy nóng vội, chủ quan; lối sống hưởng thụ"
        ],
        "_note": "Viết lại 3 phương án nhiễu có cấu trúc 3 vế tương đương, xóa lỗi lộ đáp án dạng bao hàm tập hợp."
    },
    "TTHCM-C3-096": {
        "options": [
            "Chính trị (chế độ nghị viện), kinh tế (tư hữu tự do), văn hóa (bảo tồn truyền thống), xã hội (tự phát thị trường)",
            "Chính trị (tập quyền hành chính), kinh tế (kế hoạch hóa bao cấp), văn hóa (học thuật hàn lâm), xã hội (phân phối bình quân)",
            "Chính trị (dân làm chủ), kinh tế (phát triển cao, công hữu), văn hóa - đạo đức (tiến bộ), xã hội (công bằng, không áp bức)",
            "Chính trị (đối ngoại đa phương), kinh tế (công nghiệp nặng ưu tiên), văn hóa (tiếp biến hiện đại), xã hội (ổn định trật tự)"
        ],
        "_note": "Cân đối lại 3 phương án nhiễu, bỏ các từ thu hẹp/thừa (`tập trung riêng`, `đề cập riêng`, `cồng kềnh`)."
    },
    "TTHCM-C4-004": {
        "question": "Ngày kỷ niệm thành lập Đảng Cộng sản Việt Nam (do Đại hội III ấn định) và địa điểm diễn ra Hội nghị hợp nhất là:",
        "_note": "Chỉnh câu dẫn chính xác hơn về mặt lịch sử (ngày 03/02/1930 là ngày kỷ niệm do Đại hội III ấn định)."
    },
    "TTHCM-C6-001": {
        "explanation": "Theo Giáo trình Tư tưởng Hồ Chí Minh (Chương VI), văn hóa nằm trong kinh tế và chính trị, nên có vai trò vừa phục vụ nhiệm vụ chính trị vừa thúc đẩy xây dựng và phát triển kinh tế. Các phương án chỉ nêu thúc đẩy kinh tế hoặc khoa học công nghệ đều phiến diện, còn phương án “ưu tiên phát triển kinh tế trọng điểm” tách rời tính chủ động thúc đẩy xây dựng và tự thêm ý không có trong luận điểm gốc.",
        "_note": "Bỏ tham chiếu chữ cái `A, C, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-003": {
        "explanation": "Hồ Chí Minh xác định mục tiêu cao nhất của văn hóa giáo dục là đào tạo những con người tốt, công dân hữu ích cho xã hội, phát triển toàn diện và phát huy đầy đủ năng lực sẵn có của người học. Ba phương án còn lại chỉ nêu một bộ phận mục tiêu cụ thể (nâng cao dân trí, bồi dưỡng phẩm chất hoặc bồi dưỡng tư tưởng, tình cảm) nên chưa bao quát trọn vẹn mục tiêu đào tạo con người toàn diện.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-005": {
        "explanation": "Trong quan niệm học tập suốt đời, Hồ Chí Minh căn dặn phải học “ở mọi lúc, mọi nơi, ở mọi người” — nhấn mạnh tinh thần khiêm tốn học hỏi trong thực tiễn đời sống và từ nhân dân. Ba phương án còn lại đều thu hẹp hoặc bổ sung cứng nhắc cụm “ở những người thầy”, chưa phản ánh đúng tính mở rộng toàn diện trong lời dạy nguyên gốc của Người.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-007": {
        "explanation": "Định nghĩa văn hóa của Hồ Chí Minh (trong *Nhật ký trong tù*, 1943) nêu khái quát đủ bốn phương diện: nguồn gốc (vì lẽ sinh tồn), mục tiêu (mục đích cuộc sống), các bộ phận hợp thành (ngôn ngữ, chữ viết, đạo đức, pháp luật, khoa học, tôn giáo, văn học, nghệ thuật…) và chức năng (thích ứng nhu cầu đời sống và sinh tồn). Ba phương án còn lại chỉ đề cập từng khía cạnh hẹp hoặc gán nhầm yêu cầu giáo dục “hồng - chuyên” vào định nghĩa.",
        "_note": "Bỏ tham chiếu chữ cái `A, C, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-009": {
        "explanation": "Vận dụng tục ngữ “có thực mới vực được đạo”, Hồ Chí Minh diễn đạt ngắn gọn mối quan hệ giữa cơ sở vật chất và đời sống tinh thần: “vì thế kinh tế phải đi trước”. Ba phương án còn lại tuy gần nghĩa nhưng sai từ ngữ nguyên văn (“phải đi trước” khẳng định tính tất yếu, khác với dạng bị động “được đi trước” hay lối diễn đạt khái quát khác).",
        "_note": "Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-016": {
        "explanation": "Luận điểm “Nghệ thuật chân chính cốt phục vụ nhân dân, đồng thời phục vụ tinh thần quốc tế” trả lời câu hỏi văn hóa làm gì, phục vụ ai — tức nói về chức năng xã hội của văn hóa. Ngược lại, “văn hóa cũng là một mặt trận” thuộc nhóm vị trí – vai trò, “kháng chiến hóa văn hóa” là phương châm hoạt động thời chiến, còn “xây dựng chính trị dân quyền” thuộc lĩnh vực chính trị.",
        "_note": "Bỏ tham chiếu chữ cái `A, B` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-018": {
        "explanation": "Tại Hội nghị Văn hóa toàn quốc 1946, Hồ Chí Minh nêu rõ chức năng cải tạo xã hội, giáo dục đạo đức và nếp sống của văn hóa qua yêu cầu đưa văn hóa vào sâu tâm lý quốc dân để “sửa đổi được tham nhũng, lười biếng, phù hoa, xa xỉ”. Các phương án nhắc đến “một mặt trận” hay “kháng chiến hóa văn hóa” nói về vị trí hoặc phương châm thời chiến, còn “xây dựng chính trị dân quyền” thiên về nhiệm vụ chính trị.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-024": {
        "options": [
            "Chức năng, vị trí của văn hóa",
            "Nguồn gốc, bản chất của văn hóa",
            "Tính chất, đặc trưng của văn hóa",
            "Xây dựng nền văn hóa mới"
        ],
        "explanation": "Hai câu thơ “Nay ở trong thơ nên có thép / Nhà thơ cũng phải biết xung phong” (*Nhật ký trong tù*, 1942) vừa nêu chức năng chiến đấu, cổ vũ cách mạng của thơ ca (“nên có thép”), vừa khẳng định vị trí của người nghệ sĩ như một chiến sĩ trên mặt trận văn hóa (“biết xung phong”). Ba phương án còn lại đều lệch nhóm nội dung (nguồn gốc, tính chất hoặc nhiệm vụ xây dựng văn hóa mới).",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` và tách rõ phương án nhiễu giao nghĩa `Vị trí và vai trò của văn hóa` → `Nguồn gốc, bản chất của văn hóa`."
    },
    "TTHCM-C6-025": {
        "question": "Hồ Chí Minh chỉ rõ “Tiếng nói là thứ của cải vô cùng lâu đời và vô cùng quý báu của dân tộc. Chúng ta phải giữ gìn nó, quý trọng nó, làm cho nó phổ biến ngày càng rộng khắp” nhằm trực tiếp làm rõ nội dung nào sau đây của văn hóa:",
        "options": [
            "Quan niệm chung về văn hóa",
            "Vai trò và vị trí của văn hóa",
            "Tính chất của nền văn hóa",
            "Chức năng của văn hóa"
        ],
        "explanation": "Lời căn dặn phải giữ gìn, quý trọng tiếng nói dân tộc trực tiếp làm rõ tính **dân tộc** — một trong ba tính chất cơ bản (dân tộc, khoa học, đại chúng) của nền văn hóa mới. Các phương án “quan niệm chung”, “vai trò và vị trí” hay “chức năng của văn hóa” đều lệch trọng tâm so với yêu cầu bảo tồn bản sắc ngôn ngữ dân tộc.",
        "_note": "Giảm mơ hồ giữa `Xây dựng nền văn hóa mới` và `Tính chất của nền văn hóa`."
    },
    "TTHCM-C6-026": {
        "explanation": "Hồ Chí Minh khẳng định đạo đức là “cái gốc” của người cách mạng (“cũng như sông thì có nguồn mới có nước… cây phải có gốc”), đồng thời kết hợp chặt chẽ giữa đức và tài. Hai phương án đặt tài năng làm gốc hoặc quyết định đều đảo ngược vai trò, còn phương án coi tài năng và đạo đức ngang nhau tuy nhấn mạnh cả hai mặt nhưng không phản ánh đúng vị trí “cái gốc” của chữ Đức.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-028": {
        "explanation": "Trong *Cần, Kiệm, Liêm, Chính* (1949), Hồ Chí Minh giải thích “Cần” không chỉ là siêng năng, dẻo dai mà còn phải lao động có kế hoạch, sáng tạo, năng suất cao, với tinh thần tự lực cánh sinh và không lười biếng. Ba phương án còn lại đều thiếu hoặc phủ nhận một yếu tố cốt lõi (kế hoạch, sáng tạo hoặc cần cù, siêng năng).",
        "_note": "Bỏ tham chiếu chữ cái `A, C, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-031": {
        "explanation": "Chữ “Chính” trong *Cần, Kiệm, Liêm, Chính* (1949) bao hàm đầy đủ cả ba mối quan hệ: đối với mình (không tự kiêu, tự đại), đối với người (không nịnh người trên, không khinh kẻ dưới, khiêm tốn, chân thành) và đối với việc (đặt việc nước lên trước việc nhà, việc thiện nhỏ cũng làm, việc ác nhỏ cũng tránh). Ba phương án còn lại chỉ nêu đúng một trong ba mối quan hệ đó.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-032": {
        "explanation": "Trong nguyên tắc thứ ba về xây dựng đạo đức mới, Hồ Chí Minh đòi hỏi việc tu dưỡng đạo đức phải được tiến hành kiên trì, bền bỉ và suốt đời — giống như việc rửa mặt hằng ngày. Ba phương án còn lại đều giới hạn thời gian (“ngắn hạn”, “lúc trẻ”) hoặc tính liên tục (“từng lúc”), trái với yêu cầu bền bỉ suốt đời.",
        "_note": "Bỏ tham chiếu chữ cái `B, C, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-034": {
        "explanation": "Giáo trình Tư tưởng Hồ Chí Minh (Chương VI) xác định đầy đủ ba nguyên tắc xây dựng đạo đức mới: (1) Nói đi đôi với làm, phải nêu gương về đạo đức; (2) Xây đi đôi với chống; (3) Phải tu dưỡng đạo đức suốt đời. Ba phương án còn lại đều lược bỏ mất một trong ba nguyên tắc thiết yếu này.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-036": {
        "explanation": "Trong Tư tưởng Hồ Chí Minh, tình yêu thương và lý tưởng sống cao đẹp mang tính thống nhất biện chứng giữa lòng yêu nước, thương dân với thương nhân loại bị áp bức — đó là cơ sở kết hợp chủ nghĩa yêu nước chân chính và tinh thần quốc tế trong sáng. Ba phương án còn lại đều cắt rời hoặc thu hẹp một bộ phận trong chỉnh thể đạo lý đó.",
        "_note": "Bỏ tham chiếu chữ cái `B, C, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-040": {
        "explanation": "Lời dạy “Chớ nịnh hót người trên. Chớ xem khinh người dưới…” thuộc phần giải thích chữ *Chính* (đối với người) trong tác phẩm *Cần, Kiệm, Liêm, Chính* (1949). Luận điểm nhắc tới “Đảng cầm quyền” trích từ *Di chúc* (1969), câu về tài giỏi không có đạo đức nói về vai trò đạo đức cách mạng, còn câu “ngọc càng mài càng sáng” trích từ tác phẩm *Đạo đức cách mạng* (1958).",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-041": {
        "explanation": "Lời răn “Việc thiện thì dù nhỏ mấy cũng làm. Việc ác thì dù nhỏ mấy cũng tránh…” thuộc phần giải thích chữ *Chính* (đối với việc) trong tác phẩm *Cần, Kiệm, Liêm, Chính* (1949). Trong khi đó, câu “ngọc càng mài càng sáng” trích từ *Đạo đức cách mạng* (1958), câu về “Đảng cầm quyền” trích từ *Di chúc* (1969).",
        "_note": "Bỏ tham chiếu chữ cái `B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-074": {
        "explanation": "Theo Hồ Chí Minh, giáo dục đào tạo không dừng lại ở nhà trường mà phải gắn liền với ý thức **tự học, tự đào tạo và đào tạo lại** thường xuyên để đáp ứng yêu cầu phát triển của cách mạng. Ba phương án còn lại đều chỉ nêu một phần của quá trình học tập suốt đời đó.",
        "_note": "Bỏ tham chiếu chữ cái `B, C, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-075": {
        "explanation": "Hồ Chí Minh ví “Thiếu một đức thì không thành người” để nhấn mạnh bốn đức **Cần, Kiệm, Liêm, Chính** là những đức tính nền tảng, cần thiết nhất của mỗi con người. Ba phương án còn lại chỉ tách riêng từng đức tính đơn lẻ (*Kiệm*, *Cần* hoặc *Liêm*), chưa đầy đủ như chỉnh thể bốn đức.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-081": {
        "explanation": "Hồ Chí Minh chủ trương nền giáo dục mới phải giáo dục toàn diện cả bốn mặt **đức, trí, thể, mỹ** (đạo đức, tri thức, sức khỏe thể chất và thẩm mỹ), nhằm phát triển hài hòa nhân cách con người Việt Nam mới. Ba phương án còn lại đều phiến diện vì chỉ tách lấy một mặt riêng lẻ.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-082": {
        "explanation": "Trong bài nói chuyện về người tốt, việc tốt (năm 1968), Hồ Chí Minh nhận định biện chứng: “Mỗi con người đều có thiện và ác ở trong lòng” — tức tồn tại cả mặt tốt – xấu, thiện – ác. Nhận thức đúng điều này giúp tránh cái nhìn cực đoan ở ba phương án còn lại và biết khơi dậy phần thiện để đẩy lùi phần ác.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, D` trong `explanation` (tương thích shuffle)."
    },
    "TTHCM-C6-083": {
        "explanation": "Khi phê phán nền giáo dục phong kiến cũ, Hồ Chí Minh chỉ ra đầy đủ các hạn chế: lối học từ chương, kinh viện, xa rời thực tiễn sản xuất – đời sống và mang tính bất bình đẳng, trọng nam khinh nữ. Ba phương án còn lại đều đúng một phần nhưng chưa bao quát hết cả tính chất học thuật lẫn xã hội của hạn chế đó.",
        "_note": "Bỏ tham chiếu chữ cái `A, B, C` trong `explanation` (tương thích shuffle)."
    },
}

# Verify no fix touches a dropped ID
for fid in LEGACY_FIXES:
    assert fid not in DROP_IDS, f"Fix target {fid} is in DROP_IDS!"


def main():
    with open(os.path.join(AUDIT_DIR, "legacy_bank_dump.json"), encoding="utf-8") as f:
        leg_dump = json.load(f)
    leg_mcqs = [x for x in leg_dump["items"] if x.get("type") == "mcq"]
    leg_clusters = [x for x in leg_dump["items"] if x.get("type") == "passage_cluster"]

    with open(os.path.join(AUDIT_DIR, "poli202_pdf_parsed.json"), encoding="utf-8") as f:
        pdf_qs = json.load(f)["questions"]

    pdf_meta = {}
    for ch in range(1, 7):
        with open(os.path.join(AUDIT_DIR, f"pdf_meta_ch{ch}.json"), encoding="utf-8") as f:
            pdf_meta.update(json.load(f))

    # Build merged chapters
    merged_by_ch = {ch: [] for ch in range(1, 7)}
    legacy_kept_by_ch = {ch: 0 for ch in range(1, 7)}
    pdf_added_by_ch = {ch: 0 for ch in range(1, 7)}
    pdf_id_mapping = []  # (new_id, pdf_id, ch, sub, level, note)
    seen_ids = set()

    # 1. Keep legacy MCQs in original order, applying fixes and updating source
    for q in leg_mcqs:
        qid = q["id"]
        if qid in DROP_IDS:
            continue
        ch = int(q["topic"][-1])
        clean_q = {
            "id": qid,
            "topic": q["topic"],
            "sub": q["sub"],
            "difficulty": q["difficulty"],
            "level": q["level"],
            "cognitiveLevel": q["cognitiveLevel"],
            "tag": q["tag"],
            "type": "mcq",
            "source": LEGACY_SOURCE_LABEL,
            "reference": q["reference"],
            "question": q["question"],
            "options": list(q["options"]),
            "answer": q["answer"],
            "explanation": q["explanation"],
        }
        if qid in LEGACY_FIXES:
            fx = LEGACY_FIXES[qid]
            for field in ("question", "options", "explanation"):
                if field in fx:
                    clean_q[field] = fx[field]
        assert qid not in seen_ids, f"Dup ID {qid}"
        seen_ids.add(qid)
        merged_by_ch[ch].append(clean_q)
        legacy_kept_by_ch[ch] += 1

    # 2. Append enriched PDF MCQs (skip PDF-C5-12)
    next_num = dict(START_ID_NUM)
    for pq in pdf_qs:
        pid = pq["pdf_id"]
        if pid in EXCLUDED_PDF_IDS:
            continue
        ch = pq["chapter"]
        meta = pdf_meta[pid]
        lvl = meta["level"]
        if ch in (4, 5):
            assert lvl in ("NB", "TH"), f"Ch{ch} PDF {pid} must be NB/TH, got {lvl}"
        new_id = f"TTHCM-C{ch}-{next_num[ch]:03d}"
        next_num[ch] += 1
        assert new_id not in seen_ids, f"ID collision {new_id}"
        seen_ids.add(new_id)

        opts = [clean_pdf_technical(o) for o in pq["options"]]
        note_parts = []
        if pid in POS_DEP_PDF_MAP:
            old_d = opts[3]
            opts[3] = POS_DEP_PDF_MAP[pid]
            note_parts.append(f"Đổi phương án D: \"{old_d}\" → \"{opts[3]}\"")
        if pid == "PDF-C3-06" and opts[3].endswith("”") and "“" not in opts[3]:
            opts[3] = opts[3][:-1]
            note_parts.append("Bỏ dấu ngoặc kép đóng thừa cuối phương án D")

        stem = clean_pdf_technical(pq["question"])
        item = {
            "id": new_id,
            "topic": f"chuong{ch}",
            "sub": meta["sub"],
            "difficulty": LEVEL_TO_DIFF[lvl],
            "level": lvl,
            "cognitiveLevel": LEVEL_TO_COG[lvl],
            "tag": meta["tag"],
            "type": "mcq",
            "source": PDF_SOURCE_LABEL,
            "reference": f"Sách Hệ thống câu hỏi trắc nghiệm môn Tư tưởng Hồ Chí Minh — Chương {CH_ROMAN[ch]} (Câu {pq['qnum']})",
            "question": stem,
            "options": opts,
            "answer": pq["answer"],
            "explanation": meta["explanation"],
        }
        merged_by_ch[ch].append(item)
        pdf_added_by_ch[ch] += 1
        pdf_id_mapping.append((new_id, pid, ch, meta["sub"], lvl, "; ".join(note_parts)))

    # 3. Write out 6 Classic Script JS files
    for ch in range(1, 7):
        items = merged_by_ch[ch]
        out_path = os.path.join(DATA_DIR, f"chuong{ch}.js")
        header = (
            f"/* ==========================================================================\n"
            f"   POLI202 — Tư tưởng Hồ Chí Minh | {CH_TITLES[ch]}\n"
            f"   Tổng số: {len(items)} câu ({PDF_SOURCE_LABEL}: {pdf_added_by_ch[ch]} | {LEGACY_SOURCE_LABEL}: {legacy_kept_by_ch[ch]})\n"
            f"   Classic Script — Zero bundler / Zero ES modules / Zero fetch\n"
            f"   ========================================================================== */\n\n"
            f"window.QUIZ_DATA = window.QUIZ_DATA || {{}};\n"
            f"window.QUIZ_DATA.tthcm = window.QUIZ_DATA.tthcm || [];\n\n"
            f"window.QUIZ_DATA.tthcm.push(\n"
        )
        body = ",\n".join("  " + json.dumps(x, ensure_ascii=False, indent=2).replace("\n", "\n  ") for x in items)
        with open(out_path, "w", encoding="utf-8", newline="\n") as f:
            f.write(header + body + "\n);\n")
        print(f"WROTE {out_path}: {len(items)} MCQs (PDF={pdf_added_by_ch[ch]}, legacy={legacy_kept_by_ch[ch]})")

    # Save mapping & summary JSON for changelog generation
    total_pdf = sum(pdf_added_by_ch.values())
    total_leg = sum(legacy_kept_by_ch.values())
    summary = {
        "total_merged_mcq": total_pdf + total_leg,
        "total_pdf": total_pdf,
        "total_legacy_kept": total_leg,
        "total_legacy_dropped": len(DROP_IDS),
        "total_clusters": len(leg_clusters),
        "total_cluster_qs": len(leg_clusters) * 4,
        "grand_total": total_pdf + total_leg + len(leg_clusters) * 4,
        "pdf_added_by_ch": pdf_added_by_ch,
        "legacy_kept_by_ch": legacy_kept_by_ch,
        "fixes_applied": len(LEGACY_FIXES),
        "pdf_id_mapping": pdf_id_mapping,
        "excluded_pdf": list(EXCLUDED_PDF_IDS),
    }
    with open(os.path.join(AUDIT_DIR, "_merge_summary.json"), "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print("MERGE DONE:", total_pdf, "PDF +", total_leg, "legacy =", total_pdf + total_leg, "MCQs | +288 cluster Qs =", summary["grand_total"])


if __name__ == "__main__":
    main()

/**
 * DỮ LIỆU 56 TRANG SÁCH ẢNH — TRIỂN LÃM 75 NĂM NGÀY TRUYỀN THỐNG
 * VĂN PHÒNG CƠ QUAN CẢNH SÁT ĐIỀU TRA (31/12/1951 - 31/12/2026)
 *
 * HƯỚNG DẪN CHỈNH SỬA:
 * - Mỗi phần tử trong mảng `pagesData` tương ứng với 1 trang (pageNumber: 1 -> 56).
 * - Các trường chuẩn:
 *   + pageNumber : Số thứ tự trang hiển thị (1 -> 56) — dùng cho deep-link ?page=N
 *   + badge      : Nhãn ngắn trên đầu trang (VD: "Trang bìa", "Trang sách số 1"...)
 *   + title      : Tiêu đề chính của trang sách ảnh
 *   + subtitle   : Mô tả ngắn dưới tiêu đề
 *   + pageImage  : Đường dẫn ảnh toàn trang (./assets/pages/page-01.jpg ... page-56.jpg)
 *   + audioSrc   : Đường dẫn file audio MP3 riêng (./assets/audio/page-01.mp3 ... page-56.mp3)
 *   + transcript : Kịch bản thuyết minh chi tiết (các đoạn cách nhau bằng \n\n)
 *
 * LƯU Ý ÁNH XẠ TỪ THƯ MỤC `SÁCH ẢNH/` (56 ảnh PNG -> 56 ảnh JPG tối ưu):
 * - Trang 01 (page-01.jpg <- 1.png): Trang bìa
 * - Trang 02 (page-02.jpg <- 2.png): Lời mở đầu
 * - Trang 03 (page-03.jpg <- 3.png): Chương 1 — Cội nguồn lịch sử
 * - Trang 04 (page-04.jpg <- 4.png): Trang sách in số 1 (có QR) — Cách mạng Tháng 8 thành công năm 1945
 * - Trang 05 (page-05.jpg <- 5.png): Trang sách in số 2 (có QR) — Những tổ chức đầu tiên đặt nền móng cho lực lượng CAND
 * - Trang 06 (page-06.jpg <- 6.png): Trang sách in số 3 (có QR) — Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng
 * - ...
 * - Trang 54 (page-54.jpg <- 54.png): Trang sách in số 47 — Tiếp bước tương lai
 * - Trang 55 (page-55.jpg <- 55.png): Trang sách in số 48 — Tiếp bước tương lai
 * - Trang 56 (page-56.jpg <- 56.png): Trang bìa sau — 75 năm vì sự thật và công lý
 */

const pad2 = (n) => String(n).padStart(2, '0');

// Nội dung đã được biên tập sẵn cho các trang đầu và trang cuối tiêu biểu
const customPages = {
    1: {
        badge: "Trang bìa",
        title: "Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra",
        subtitle: "Bộ Công an · Học viện Cảnh sát nhân dân · Chặng đường lịch sử 31/12/1951 – 31/12/2026",
        transcript: [
            "Nhiệt liệt chào mừng các đồng chí đến với Triển lãm Sách ảnh Tương tác: Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra (31/12/1951 – 31/12/2026).",
            "Đây là công trình phục vụ Cuộc thi tìm hiểu truyền thống vẻ vang của lực lượng, được biên soạn theo hành trình 56 trang ảnh tư liệu quý giá, kết hợp thuyết minh trực tuyến và tra cứu nhanh bằng mã QR trên từng trang sách.",
            "Xin kính mời các đồng chí nhấn nút Trang sau hoặc mở Mục lục 56 trang để bắt đầu hành trình ôn lại lịch sử 75 năm xây dựng, chiến đấu và trưởng thành của Văn phòng Cơ quan Cảnh sát điều tra."
        ].join("\n\n")
    },
    2: {
        badge: "Lời mở đầu",
        title: "Lời mở đầu",
        subtitle: "Tri ân chặng đường 75 năm xây dựng, chiến đấu và trưởng thành của lực lượng Cơ quan Cảnh sát điều tra",
        transcript: [
            "Kính thưa các đồng chí!",
            "75 năm xây dựng, chiến đấu và trưởng thành là hành trình ghi dấu những cống hiến, hy sinh và chiến công vẻ vang của các thế hệ cán bộ, chiến sĩ lực lượng Cơ quan Cảnh sát điều tra. Từ những ngày đầu hình thành với muôn vàn khó khăn, thử thách, lực lượng đã không ngừng tôi luyện, trưởng thành, khẳng định vai trò nòng cốt trên mặt trận đấu tranh phòng, chống tội phạm, góp phần bảo vệ công lý, giữ gìn bình yên cho đất nước và Nhân dân.",
            "Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra tái hiện chặng đường lịch sử vẻ vang ấy, khắc họa hành trình hình thành, chiến đấu và trưởng thành của lực lượng qua từng thời kỳ. Mỗi dấu mốc, mỗi hình ảnh là một lát cắt lịch sử, làm nổi bật bản lĩnh chính trị, tinh thần mưu trí, dũng cảm, tận tụy và những đóng góp thầm lặng của các thế hệ cán bộ, chiến sĩ.",
            "Tiếp nối truyền thống vẻ vang, bước vào thời kỳ mới với những yêu cầu và thách thức mới, lực lượng Cơ quan Cảnh sát điều tra không ngừng đổi mới, nâng cao năng lực, tạo nên những bước bứt phá mạnh mẽ, quyết tâm hoàn thành xuất sắc mọi nhiệm vụ được Đảng và Nhân dân giao phó.",
            "Hy vọng rằng, tác phẩm sẽ đưa độc giả trở lại những dấu mốc đáng nhớ của một hành trình 75 năm đầy tự hào, hiểu thêm về những chiến công, sự hy sinh và cống hiến thầm lặng của các thế hệ cán bộ, chiến sĩ. Từ đó thêm trân trọng, tự hào về truyền thống của lực lượng Cảnh sát điều tra. Đồng thời, mỗi trang sách cũng sẽ là lời nhắc nhở về trách nhiệm gìn giữ, kế thừa và phát huy những giá trị truyền thống, tiếp thêm niềm tin và động lực để các thế hệ hôm nay vững bước trên chặng đường phía trước.",
            "Xin chân thành cảm ơn các đồng chí!"
        ].join("\n\n")
    },
    3: {
        badge: "Chương 1",
        title: "Chương 1: Cội nguồn lịch sử",
        subtitle: "Những tiền đề cách mạng và nền móng đầu tiên của lực lượng Công an nhân dân Việt Nam",
        transcript: [
            "Xin mời các đồng chí bước vào Chương 1: Cội nguồn lịch sử.",
            "Chương mở đầu này tái hiện bối cảnh thắng lợi vĩ đại của Cách mạng Tháng Tám năm 1945, sự ra đời của các tổ chức tiền thân Công an nhân dân ở cả ba miền Bắc – Trung – Nam và quá trình thống nhất tổ chức, đặt nền móng vững chắc cho sự hình thành lực lượng điều tra chuyên trách sau này."
        ].join("\n\n")
    },
    4: {
        badge: "Trang sách số 1",
        title: "Cách mạng Tháng 8 thành công năm 1945",
        subtitle: "Ba tư liệu lịch sử tiêu biểu tạo tiền đề cho sự ra đời và phát triển của lực lượng Cảnh sát điều tra, trong đó có Văn phòng Cơ quan Cảnh sát điều tra",
        transcript: [
            "Kính thưa các đồng chí! Chúng ta đang đến với trang trưng bày đầu tiên (Trang sách số 1), mang chủ đề: Cách mạng Tháng Tám thành công năm 1945. Thắng lợi của Cách mạng Tháng Tám năm 1945 đã mở ra một bước ngoặt vĩ đại trong lịch sử dân tộc, đưa nhân dân Việt Nam từ thân phận nô lệ trở thành người làm chủ đất nước, đồng thời mở ra một thời kỳ mới – kỷ nguyên độc lập dân tộc gắn liền với chủ nghĩa xã hội. Thắng lợi này là dấu mốc lịch sử quan trọng, tạo tiền đề cho sự ra đời và phát triển của lực lượng Công an nhân dân nói chung, lực lượng Cảnh sát điều tra nói riêng, trong đó có Văn phòng Cơ quan Cảnh sát điều tra ngày nay.",
            "Trước tiên, xin mời các đồng chí hướng mắt về phía bên trái trang trưng bày. Đây là hình ảnh Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập tại Quảng trường Ba Đình, ngày 2 tháng 9 năm 1945. Sự kiện trọng đại này đánh dấu sự ra đời của nước Việt Nam Dân chủ Cộng hòa, khẳng định trước quốc dân, đồng bào và toàn thế giới quyền độc lập, tự do của dân tộc Việt Nam.",
            "Tiếp theo, ở vị trí trung tâm là hình ảnh nhân dân Hà Nội giành chính quyền tại Bắc Bộ Phủ, ngày 19 tháng 8 năm 1945. Hình ảnh này tái hiện khí thế cách mạng sục sôi của quần chúng nhân dân trong những ngày Tổng khởi nghĩa, thể hiện sức mạnh đoàn kết và tinh thần đấu tranh kiên cường của nhân dân Hà Nội trong cuộc đấu tranh giành chính quyền về tay nhân dân.",
            "Ở phía bên phải là tư liệu Mệnh lệnh khởi nghĩa của Ủy ban chỉ huy lâm thời Khu giải phóng, ngày 12 tháng 8 năm 1945. Tư liệu này gắn với công tác chuẩn bị và phát động khởi nghĩa, phản ánh vai trò chỉ đạo, tổ chức của các lực lượng cách mạng trong thời khắc lịch sử trước Tổng khởi nghĩa Tháng Tám.",
            "Ba hình ảnh, ba dấu mốc lịch sử đã góp phần tái hiện tiến trình Cách mạng Tháng Tám năm 1945 – từ mệnh lệnh khởi nghĩa, khí thế nhân dân giành chính quyền, đến sự ra đời của Nhà nước Việt Nam Dân chủ Cộng hòa. Đáp ứng yêu cầu bảo vệ chính quyền cách mạng non trẻ và giữ gìn an ninh, trật tự, các tổ chức tiền thân của lực lượng Công an nhân dân lần lượt được thành lập ở ba miền đất nước, mở đầu cho những dấu mốc lịch sử tiếp theo. Xin kính mời các đồng chí tiếp tục sang trang."
        ].join("\n\n")
    },
    5: {
        badge: "Trang sách số 2",
        title: "Những tổ chức đầu tiên đặt nền móng cho lực lượng CAND",
        subtitle: "Sở Liêm phóng Bắc Bộ, Sở Trinh sát Trung Bộ và Quốc gia Tự vệ Cuộc Nam Bộ ra đời sau Cách mạng Tháng Tám năm 1945",
        transcript: [
            "Kính thưa các đồng chí! Tiếp nối thắng lợi của Cách mạng Tháng Tám năm 1945, chúng ta cùng đến với Trang sách số 2: Những tổ chức đầu tiên đặt nền móng cho lực lượng Công an nhân dân.",
            "Sau khi chính quyền cách mạng được thiết lập, yêu cầu cấp bách đặt ra là phải bảo vệ chính quyền non trẻ, đấu tranh chống các thế lực phản cách mạng và giữ gìn an ninh, trật tự cho nhân dân. Ở cả ba miền Bắc, Trung, Nam, những tổ chức Công an đầu tiên đã nhanh chóng ra đời.",
            "Tại miền Bắc là Sở Liêm phóng Bắc Bộ. Hình ảnh bên trái ghi lại cảnh cán bộ, chiến sĩ Sở Liêm phóng Bắc Bộ trực tiếp làm nhiệm vụ bảo vệ Lễ Tuyên ngôn Độc lập tại Quảng trường Ba Đình ngày 2 tháng 9 năm 1945 — một nhiệm vụ lịch sử thiêng liêng ngay trong những ngày đầu thành lập nước.",
            "Tại miền Trung là Sở Trinh sát Trung Bộ. Hình ảnh ở giữa là Đội Công an Đà Nẵng thuộc Sở Trinh sát Trung Bộ năm 1945, thể hiện tinh thần kỷ luật, sẵn sàng chiến đấu và bảo vệ vững chắc trật tự an ninh tại khu vực miền Trung.",
            "Tại miền Nam là Quốc gia Tự vệ Cuộc Nam Bộ. Hình ảnh bên phải tái hiện khí thế kiên cường của lực lượng Quốc gia Tự vệ Cuộc trong cuộc đấu tranh chống các thế lực phản cách mạng, giữ gìn an ninh, trật tự và bảo vệ nhân dân.",
            "Chính những tổ chức đầu tiên trên ba miền đất nước này đã đặt những viên gạch nền móng vững chắc cho sự hình thành, kiện toàn và phát triển của lực lượng điều tra Công an nhân dân qua các thời kỳ lịch sử. Xin kính mời các đồng chí theo dõi trang tiếp theo."
        ].join("\n\n")
    },
    6: {
        badge: "Trang sách số 3",
        title: "Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng",
        subtitle: "Sắc lệnh số 23/SL, Nghị định số 121-NgĐ và quá trình hình thành Việt Nam Công an Vụ",
        transcript: [
            "Kính thưa các đồng chí! Trang sách số 3 ghi lại dấu mốc thống nhất tổ chức lực lượng Công an trên toàn quốc với Sắc lệnh số 23/SL ngày 21/02/1946 của Chủ tịch Hồ Chí Minh và Nghị định số 121-NgĐ ngày 18/04/1946 của Bộ Nội vụ về tổ chức Việt Nam Công an Vụ.",
            "[Ghi chú biên tập: Bạn có thể bổ sung thêm kịch bản thuyết minh chi tiết cho trang này trực tiếp trong file data/pages.js và chép file audio vào ./assets/audio/page-06.mp3.]"
        ].join("\n\n")
    },
    54: {
        badge: "Trang sách số 47",
        title: "Tiếp bước tương lai",
        subtitle: "Lễ ra mắt mô hình dân vận khéo và khóa luận tốt nghiệp chuyên ngành Điều tra tội phạm về trật tự xã hội",
        transcript: ""
    },
    55: {
        badge: "Trang sách số 48",
        title: "Tiếp bước tương lai",
        subtitle: "Cuộc thi Olympic Điều tra hình sự, tọa đàm khoa học quốc tế và hoạt động sinh hoạt chính trị của sinh viên Cảnh sát",
        transcript: ""
    },
    56: {
        badge: "Trang bìa sau",
        title: "75 năm vì sự thật và công lý",
        subtitle: "Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra (31/12/1951 – 31/12/2026)",
        transcript: [
            "Kính thưa các đồng chí! Chúng ta vừa cùng nhau đi qua trọn vẹn 56 trang của Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra.",
            "75 năm vì sự thật và công lý — truyền thống anh hùng của các thế hệ đi trước sẽ mãi là ngọn lửa soi đường cho thế hệ cán bộ, chiến sĩ hôm nay và mai sau tiếp tục phấn đấu, hoàn thành xuất sắc mọi nhiệm vụ được Đảng, Nhà nước và Nhân dân giao phó.",
            "Xin trân trọng cảm ơn các đồng chí đã lắng nghe và đồng hành cùng triển lãm!"
        ].join("\n\n")
    }
};

// Khởi tạo chuẩn mảng 56 phần tử (pageNumber: 1 -> 56)
const pagesData = Array.from({ length: 56 }, (_, idx) => {
    const pageNumber = idx + 1;
    const padded = pad2(pageNumber);
    const custom = customPages[pageNumber] || {};

    return {
        pageNumber,
        badge: custom.badge || `Trang ${padded} / 56`,
        title: custom.title || `Trang trưng bày số ${padded}`,
        subtitle: custom.subtitle || "Đang cập nhật mô tả tư liệu lịch sử — vui lòng bổ sung trong file data/pages.js",
        pageImage: `./assets/pages/page-${padded}.jpg`,
        audioSrc: `./assets/audio/page-${padded}.mp3`,
        transcript: custom.transcript !== undefined ? custom.transcript : ""
    };
});

// Cho phép import nếu dùng module bundler sau này, đồng thời giữ biến toàn cục cho <script>
if (typeof window !== 'undefined') {
    window.pagesData = pagesData;
}

/**
 * DỮ LIỆU 56 TRANG SÁCH ẢNH — TRIỂN LÃM 75 NĂM NGÀY TRUYỀN THỐNG
 * VĂN PHÒNG CƠ QUAN CẢNH SÁT ĐIỀU TRA (31/12/1951 - 31/12/2026)
 *
 * HƯỚNG DẪN CHỈNH SỬA:
 * - Mỗi phần tử trong mảng `pagesData` tương ứng với 1 trang web (pageNumber: 1 -> 56).
 * - Các trường chuẩn:
 *   + pageNumber : Số thứ tự trang web (1 -> 56) — dùng cho deep-link ?page=N
 *   + badge      : Nhãn ngắn trên đầu trang (VD: "Trang bìa", "Trang sách số 1"...)
 *   + title      : Tiêu đề chính của trang sách ảnh
 *   + subtitle   : Mô tả ngắn dưới tiêu đề
 *   + pageImage  : Đường dẫn ảnh toàn trang (./assets/pages/page-01.jpg ... page-56.jpg)
 *   + audioSrc   : Đường dẫn file audio MP3 riêng (mặc định ./assets/audio/page-XX.mp3)
 *   + transcript : Kịch bản thuyết minh chi tiết (các đoạn cách nhau bằng \n\n)
 *
 * LƯU Ý ÁNH XẠ TRANG SÁCH IN <-> TRANG WEB (56 ảnh):
 * - Trang web 01 -> Trang bìa
 * - Trang web 02 -> Lời mở đầu
 * - Trang web 03 -> Chương 1: Cội nguồn lịch sử
 * - Trang web 04..12 -> Trang sách in số 1..9 (đã có đầy đủ audio MP3 + thuyết minh; cặp 3&4 dùng chung page-06.mp3, cặp 8&9 dùng chung page-11.mp3)
 * - Trang web 13 -> Chương 2: Những chặng đường xây dựng và trưởng thành
 * - Trang web 14..22 -> Trang sách in số 10..18 (đã có đầy đủ audio MP3 + thuyết minh; cặp 14&15 dùng chung page-18.mp3)
 * - Trang web 23..53 -> Đang chờ bổ sung audio MP3 + thuyết minh
 * - Trang web 54..55 -> Trang sách in số 47..48: Tiếp bước tương lai
 * - Trang web 56 -> Trang bìa sau: 75 năm vì sự thật và công lý
 */

const pad2 = (n) => String(n).padStart(2, '0');

// Nội dung biên tập đầy đủ theo sách ảnh và tài liệu thuyết minh gốc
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
        title: "Cách mạng Tháng Tám thành công năm 1945",
        subtitle: "Tiền đề lịch sử quan trọng cho sự ra đời và phát triển của lực lượng Cảnh sát điều tra, trong đó có Văn phòng Cơ quan Cảnh sát điều tra",
        transcript: [
            "Kính thưa các đồng chí!",
            "Chúng ta đang đến với trang trưng bày đầu tiên, mang chủ đề “Cách mạng Tháng Tám thành công năm 1945”.",
            "Thưa các đồng chí!",
            "Thắng lợi của Cách mạng Tháng Tám năm 1945 đã mở ra một bước ngoặt vĩ đại trong lịch sử dân tộc, đưa nhân dân Việt Nam từ thân phận nô lệ trở thành người làm chủ đất nước, đồng thời mở ra một thời kỳ mới - kỷ nguyên độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
            "Thắng lợi này là dấu mốc lịch sử quan trọng, tạo tiền đề cho sự ra đời và phát triển của lực lượng Công an nhân dân nói chung, lực lượng Cảnh sát điều tra nói riêng, trong đó có Văn phòng Cơ quan Cảnh sát điều tra ngày nay.",
            "Trên trang sách ảnh này, xin mời các đồng chí cùng quan sát ba hình ảnh tư liệu tiêu biểu, được bố trí theo thứ tự từ trái sang phải, tái hiện những dấu mốc quan trọng gắn với thắng lợi của Cách mạng Tháng Tám năm 1945.",
            "Trước tiên, xin mời các đồng chí hướng mắt về phía bên trái trang trưng bày. Đây là hình ảnh Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập tại Quảng trường Ba Đình, ngày 02 tháng 9 năm 1945. Sự kiện trọng đại này đánh dấu sự ra đời của nước Việt Nam Dân chủ Cộng hòa, khẳng định trước quốc dân đồng bào và toàn thế giới quyền độc lập, tự do của dân tộc Việt Nam, mở ra kỷ nguyên mới – kỷ nguyên độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
            "Tiếp theo, ở vị trí trung tâm, là hình ảnh nhân dân Hà Nội giành chính quyền tại Bắc Bộ Phủ ngày 19 tháng 8 năm 1945. Hình ảnh này tái hiện khí thế cách mạng sục sôi của quần chúng nhân dân trong những ngày Tổng khởi nghĩa, thể hiện sức mạnh đoàn kết và tinh thần đấu tranh kiên cường của nhân dân Hà Nội trong cuộc đấu tranh giành chính quyền về tay nhân dân.",
            "Và cuối cùng, ở phía bên phải, là tư liệu Mệnh lệnh khởi nghĩa của Ủy ban chỉ huy lâm thời Khu giải phóng, ngày 12 tháng 8 năm 1945. Tư liệu này gắn với công tác chuẩn bị và phát động khởi nghĩa, phản ánh vai trò chỉ đạo, tổ chức của các lực lượng cách mạng trong thời khắc lịch sử trước Tổng khởi nghĩa Tháng Tám.",
            "Ba hình ảnh, ba dấu mốc lịch sử đã góp phần tái hiện tiến trình Cách mạng Tháng Tám năm 1945: từ mệnh lệnh khởi nghĩa, khí thế nhân dân giành chính quyền đến sự ra đời của Nhà nước Việt Nam Dân chủ Cộng hòa.",
            "Thắng lợi của Cách mạng Tháng Tám đã mở ra một nhiệm vụ lịch sử mới: xây dựng, củng cố và bảo vệ chính quyền cách mạng, giữ gìn an ninh, trật tự, bảo vệ cuộc sống bình yên của Nhân dân. Đáp ứng yêu cầu đó, cùng với quá trình thiết lập chính quyền cách mạng, các tổ chức tiền thân của lực lượng Công an nhân dân lần lượt được thành lập ở ba miền đất nước, đặt nền móng cho quá trình xây dựng và phát triển lực lượng qua các thời kỳ.",
            "Từ những tổ chức đầu tiên ấy, lực lượng Công an nhân dân không ngừng được củng cố, kiện toàn và trưởng thành, từng bước đáp ứng yêu cầu nhiệm vụ trong từng giai đoạn lịch sử. Đây cũng là nền tảng lịch sử cho sự hình thành và phát triển của các tổ chức điều tra chuyên trách, với những dấu mốc quan trọng sẽ được giới thiệu trong các trang trưng bày tiếp theo.",
            "Xin kính mời các đồng chí tiếp tục theo dõi hành trình lịch sử!"
        ].join("\n\n")
    },
    5: {
        badge: "Trang sách số 2",
        title: "Những tổ chức đầu tiên đặt nền móng cho lực lượng CAND",
        subtitle: "Sở Liêm phóng Bắc Bộ, Sở Trinh sát Trung Bộ và Quốc gia Tự vệ Cuộc Nam Bộ ra đời sau Cách mạng Tháng Tám năm 1945",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối dấu mốc Cách mạng Tháng Tám năm 1945, xin mời các đồng chí đến với trang trưng bày thứ hai: “Những tổ chức đầu tiên đặt nền móng cho lực lượng Công an nhân dân”.",
            "Ngay sau ngày độc lập, trước yêu cầu cấp thiết về bảo vệ chính quyền, giữ gìn an ninh, trật tự và đấu tranh chống các thế lực phản cách mạng, các tổ chức Công an đầu tiên ở ba miền Bắc, Trung, Nam lần lượt ra đời – tiêu biểu qua ba hình ảnh tư liệu trước mắt các đồng chí.",
            "Bên trái là Sở Liêm phóng Bắc Bộ tham gia bảo vệ Lễ Tuyên ngôn Độc lập tại Quảng trường Ba Đình, ngày 02 tháng 9 năm 1945, ghi dấu vai trò bảo đảm an ninh cho sự kiện khai sinh nước Việt Nam Dân chủ Cộng hòa. Ở trung tâm là Đội Công an Đà Nẵng thuộc Sở Trinh sát Trung Bộ năm 1945, khắc họa buổi đầu xây dựng lực lượng tại các địa phương. Còn bên phải là Quốc gia Tự vệ Cuộc Nam Bộ, phản ánh cuộc đấu tranh giữ vững an ninh và chính quyền giữa bối cảnh chính trị nhiều diễn biến phức tạp sau ngày độc lập.",
            "Dù khác nhau về tên gọi, mô hình lẫn địa bàn hoạt động, cả ba tổ chức đều chung một sứ mệnh: bảo vệ chính quyền cách mạng và cuộc sống bình yên của Nhân dân. Đó chính là nền móng lịch sử cho sự lớn mạnh của lực lượng Công an nhân dân, trong đó có lực lượng Cảnh sát điều tra ngày nay."
        ].join("\n\n")
    },
    6: {
        badge: "Trang sách số 3",
        title: "Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng",
        subtitle: "Sắc lệnh số 23/SL, Nghị định số 121-NgĐ và quá trình hình thành Việt Nam Công an Vụ (Audio thuyết minh chung trang sách số 3 & 4)",
        audioSrc: "./assets/audio/page-06.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trước yêu cầu ngày càng cao của nhiệm vụ bảo vệ chính quyền cách mạng, việc thống nhất bộ máy Công an trên toàn quốc đã trở nên cấp thiết. Xin mời các đồng chí cùng đến với trang trưng bày thứ ba và thứ tư, với chủ đề “Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng”.",
            "Tại trang thứ ba, góc trên bên trái giới thiệu hình ảnh đồng chí Lê Giản, sinh năm 1913, mất năm 2003 – người được giao phụ trách Việt Nam Công an vụ. Ngay bên cạnh là tư liệu về ngày 21 tháng 02 năm 1946, khi Chủ tịch Hồ Chí Minh ký Sắc lệnh số 23/SL, hợp nhất các Sở Cảnh sát và Sở Liêm phóng trên toàn quốc thành cơ quan thống nhất này, đặt trong Bộ Nội vụ. Hướng mắt sang bên phải là hình ảnh lực lượng bảo vệ kỳ họp thứ nhất Quốc hội khóa I, ngày 02 tháng 3 năm 1946, khẳng định vai trò giữ vững an ninh cho chính quyền non trẻ. Phía dưới trang trưng bày là hai văn bản pháp lý then chốt: Sắc lệnh số 23/SL đặt nền tảng thống nhất và Nghị định số 121-NĐ ngày 18 tháng 4 năm 1946 cụ thể hóa cơ cấu ba cấp gồm Trung ương, kỳ và tỉnh.",
            "Bước sang trang thứ tư, chúng ta đến với những hoạt động thực tiễn đầy bản lĩnh trong bảo vệ chính quyền và kháng chiến chống thực dân Pháp. Phía bên trái là Mệnh lệnh sự vụ của Sở Công an Bắc Bộ, đặt phía trên hình ảnh Đội Trinh sát đặc biệt làm nhiệm vụ tại số 7 phố Ôn Như Hầu, Hà Nội, năm 1946. Hai tư liệu gắn kết chặt chẽ từ chỉ đạo đến hành động, khắc họa tinh thần mưu trí, kiên quyết khi khám phá tổ chức phản động. Sang phía bên phải là hai hình ảnh Tự vệ chiến đấu và Công an xung phong Hà Nội dựng chướng ngại vật trên phố Duvigneau, nay là phố Bùi Thị Xuân, tái hiện khí thế chiến đấu khẩn trương trong những ngày đầu Toàn quốc kháng chiến, tháng 12 năm 1946.",
            "Hai trang trưng bày đã khắc họa rõ nét giai đoạn 1946 đến 1947: lực lượng Công an vừa được thống nhất, kiện toàn về tổ chức và pháp lý, vừa sát cánh cùng các lực lượng khác bảo vệ chính quyền cách mạng và chiến đấu giữ Thủ đô. Chính chặng đường này đã hun đúc truyền thống trung thành, bản lĩnh, mưu trí và dũng cảm, đặt nền móng vững chắc cho sự trưởng thành của các lực lượng nghiệp vụ, trong đó có lực lượng Cảnh sát điều tra ngày nay."
        ].join("\n\n")
    },
    7: {
        badge: "Trang sách số 4",
        title: "Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng (tiếp)",
        subtitle: "Bảo vệ chính quyền và kháng chiến chống thực dân Pháp, 1946–1947 (Audio thuyết minh chung trang sách số 3 & 4)",
        audioSrc: "./assets/audio/page-06.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trước yêu cầu ngày càng cao của nhiệm vụ bảo vệ chính quyền cách mạng, việc thống nhất bộ máy Công an trên toàn quốc đã trở nên cấp thiết. Xin mời các đồng chí cùng đến với trang trưng bày thứ ba và thứ tư, với chủ đề “Thống nhất tổ chức và hoạt động bảo vệ chính quyền cách mạng”.",
            "Tại trang thứ ba, góc trên bên trái giới thiệu hình ảnh đồng chí Lê Giản, sinh năm 1913, mất năm 2003 – người được giao phụ trách Việt Nam Công an vụ. Ngay bên cạnh là tư liệu về ngày 21 tháng 02 năm 1946, khi Chủ tịch Hồ Chí Minh ký Sắc lệnh số 23/SL, hợp nhất các Sở Cảnh sát và Sở Liêm phóng trên toàn quốc thành cơ quan thống nhất này, đặt trong Bộ Nội vụ. Hướng mắt sang bên phải là hình ảnh lực lượng bảo vệ kỳ họp thứ nhất Quốc hội khóa I, ngày 02 tháng 3 năm 1946, khẳng định vai trò giữ vững an ninh cho chính quyền non trẻ. Phía dưới trang trưng bày là hai văn bản pháp lý then chốt: Sắc lệnh số 23/SL đặt nền tảng thống nhất và Nghị định số 121-NĐ ngày 18 tháng 4 năm 1946 cụ thể hóa cơ cấu ba cấp gồm Trung ương, kỳ và tỉnh.",
            "Bước sang trang thứ tư, chúng ta đến với những hoạt động thực tiễn đầy bản lĩnh trong bảo vệ chính quyền và kháng chiến chống thực dân Pháp. Phía bên trái là Mệnh lệnh sự vụ của Sở Công an Bắc Bộ, đặt phía trên hình ảnh Đội Trinh sát đặc biệt làm nhiệm vụ tại số 7 phố Ôn Như Hầu, Hà Nội, năm 1946. Hai tư liệu gắn kết chặt chẽ từ chỉ đạo đến hành động, khắc họa tinh thần mưu trí, kiên quyết khi khám phá tổ chức phản động. Sang phía bên phải là hai hình ảnh Tự vệ chiến đấu và Công an xung phong Hà Nội dựng chướng ngại vật trên phố Duvigneau, nay là phố Bùi Thị Xuân, tái hiện khí thế chiến đấu khẩn trương trong những ngày đầu Toàn quốc kháng chiến, tháng 12 năm 1946.",
            "Hai trang trưng bày đã khắc họa rõ nét giai đoạn 1946 đến 1947: lực lượng Công an vừa được thống nhất, kiện toàn về tổ chức và pháp lý, vừa sát cánh cùng các lực lượng khác bảo vệ chính quyền cách mạng và chiến đấu giữ Thủ đô. Chính chặng đường này đã hun đúc truyền thống trung thành, bản lĩnh, mưu trí và dũng cảm, đặt nền móng vững chắc cho sự trưởng thành của các lực lượng nghiệp vụ, trong đó có lực lượng Cảnh sát điều tra ngày nay."
        ].join("\n\n")
    },
    8: {
        badge: "Trang sách số 5",
        title: "Bối cảnh và yêu cầu thành lập lực lượng Chấp pháp",
        subtitle: "Từ yêu cầu thực tiễn kháng chiến chống thực dân Pháp đến sự ra đời của Phòng Chấp pháp ngày 31/12/1951",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối chặng đường những năm đầu bảo vệ chính quyền cách mạng, xin mời các đồng chí đến với trang trưng bày thứ năm: “Bối cảnh và yêu cầu thành lập lực lượng Chấp pháp”.",
            "Trong kháng chiến chống thực dân Pháp, nhiệm vụ của lực lượng Công an ngày càng đa dạng và phức tạp – vừa giữ gìn an ninh, trật tự, vừa bảo vệ cơ quan, căn cứ cách mạng, chống địch phá hoại và phục vụ chiến đấu. Thực tiễn đó đòi hỏi bộ máy phải tiếp tục kiện toàn và chuyên môn hóa các mặt công tác, thể hiện rõ qua bốn tư liệu tiêu biểu trước mắt các đồng chí.",
            "Góc trên bên trái là hình ảnh Công an xưởng Nam Bộ chế tạo vũ khí năm 1949, khắc họa tinh thần chủ động, sáng tạo và tự lực cánh sinh vượt qua thiếu thốn. Góc trên bên phải là Chủ tịch Hồ Chí Minh cùng các chiến sĩ cảnh vệ trên đường đi Chiến dịch Biên giới năm 1950, ghi dấu nhiệm vụ bảo vệ lãnh tụ. Ở phía dưới bên trái là tư liệu lực lượng Công an làm tan rã hầu hết các cụm phỉ, phá tan âm mưu gây phỉ của địch, góp phần giữ vững hậu phương và bảo vệ Chiến dịch Điện Biên Phủ. Còn phía dưới bên phải là bản đồ các khu căn cứ cách mạng và vùng tự do – những địa bàn chiến lược cần được bảo vệ vững chắc.",
            "Trước yêu cầu hình thành bộ phận chuyên trách điều tra, xét hỏi nhằm đấu tranh với các đối tượng do thám, phản động, ngày 31 tháng 12 năm 1951, Phòng Chấp pháp thuộc Ty Bảo vệ chính trị, Nha Công an Trung ương được thành lập; tại Công an các Liên khu cũng thành lập các Ban Chấp pháp thuộc Phòng Bảo vệ chính trị. Đây là cột mốc lịch sử quan trọng, đánh dấu sự ra đời của lực lượng điều tra chuyên trách trong Công an nhân dân, đặt nền móng cho Văn phòng Cơ quan Cảnh sát điều tra ngày nay."
        ].join("\n\n")
    },
    9: {
        badge: "Trang sách số 6",
        title: "Dấu mốc hình thành Văn phòng Cơ quan Cảnh sát điều tra (31/12/1951)",
        subtitle: "Khu di tích Nha Công an Trung ương tại Đồng Đon, Tuyên Quang và Lán Chính trị – nơi đặt Phòng Chấp pháp",
        transcript: [
            "Kính thưa các đồng chí!",
            "Xin mời các đồng chí đến với trang trưng bày thứ sáu: “Dấu mốc hình thành Văn phòng Cơ quan Cảnh sát điều tra”, gắn với ngày 31 tháng 12 năm 1951.",
            "Vào ngày lịch sử này, Nghị quyết về tổ chức Nha Công an Trung ương được ban hành, quyết nghị thành lập Phòng Chấp pháp thuộc Ty Bảo vệ chính trị và các Ban Chấp pháp thuộc Phòng Bảo vệ chính trị tại Công an các Liên khu, với nhiệm vụ bắt, hỏi cung các đối tượng trong các vụ án do thám, phản động. Sự kiện ấy đã chính thức đánh dấu sự ra đời của tổ chức điều tra chuyên trách trong lực lượng Công an nhân dân.",
            "Trên trang trưng bày, hình ảnh phía trên giới thiệu Khu di tích lịch sử Nha Công an Trung ương tại Đồng Đon, Tuyên Quang – nơi cơ quan từng đóng quân trong kháng chiến chống thực dân Pháp và nay là địa chỉ đỏ giáo dục truyền thống. Phía dưới bên trái là Lán Chính trị của Ty Bảo vệ chính trị, gợi nhắc điều kiện làm việc, sinh hoạt còn nhiều thiếu thốn cùng sự cống hiến của thế hệ đi trước trong buổi đầu hình thành tổ chức Chấp pháp. Còn phía dưới bên phải là công trình tượng đài tại Khu di tích Đồng Đon, biểu tượng tri ân những đóng góp, hy sinh của các thế hệ cán bộ, chiến sĩ vì sự nghiệp bảo vệ an ninh Tổ quốc.",
            "Từ những tổ chức ban đầu còn mỏng về lực lượng và gặp muôn vàn khó khăn, dấu mốc ngày 31 tháng 12 năm 1951 đã mở ra hành trình 75 năm xây dựng, chiến đấu và trưởng thành của Văn phòng Cơ quan Cảnh sát điều tra. Đây không chỉ là niềm tự hào về truyền thống vẻ vang, mà còn nhắc nhở trách nhiệm kế thừa và phát huy những giá trị tốt đẹp mà các thế hệ đi trước đã dày công vun đắp."
        ].join("\n\n")
    },
    10: {
        badge: "Trang sách số 7",
        title: "Những hoạt động đầu tiên của lực lượng Chấp pháp",
        subtitle: "Nghiên cứu hồ sơ, truy bắt, tra hỏi đối tượng và rèn luyện nghiệp vụ trong những năm đầu thành lập",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối dấu mốc thành lập Phòng Chấp pháp ngày 31 tháng 12 năm 1951, xin mời các đồng chí đến với trang trưng bày thứ bảy: “Những hoạt động đầu tiên của lực lượng Chấp pháp”.",
            "Ngay sau khi thành lập, lực lượng Chấp pháp từng bước triển khai các nhiệm vụ chuyên môn quan trọng từ nghiên cứu hồ sơ, điều tra, truy bắt đến hỏi cung các đối tượng do thám, phản động, đồng thời chú trọng học tập, bồi dưỡng nghiệp vụ. Bốn tư liệu trên trang trưng bày tái hiện rõ nét những hoạt động tiêu biểu ấy của lực lượng Chấp pháp và ngành Công an thời kỳ đầu.",
            "Góc trên bên trái là hình ảnh cán bộ Phòng Chấp pháp nghiên cứu hồ sơ, tài liệu – khâu chuyên môn quan trọng giúp phân tích tình hình, xác minh và giải quyết vụ án ngay từ những ngày đầu. Góc trên bên phải là Chủ tịch Hồ Chí Minh đến thăm cán bộ lớp Trung cấp Công an tại chiến khu Việt Bắc năm 1950, thể hiện sự quan tâm sâu sắc của Người đối với công tác giáo dục chính trị và đào tạo đội ngũ.",
            "Phía dưới bên trái là tư liệu lực lượng Chấp pháp truy bắt, tra hỏi các đối tượng chống phá chính quyền cách mạng, khắc họa hoạt động đấu tranh trực tiếp đòi hỏi sự kiên quyết, bản lĩnh và tinh thần trách nhiệm giữa muôn vàn gian khó. Còn góc dưới bên phải là Nội san của Nha Công an Trung ương với các tài liệu học tập của Phòng Chấp pháp, phản ánh nỗ lực trao đổi kinh nghiệm, nâng cao nhận thức và từng bước chuẩn hóa trình độ chuyên môn.",
            "Trong điều kiện kháng chiến còn nhiều thiếu thốn, chính những hoạt động toàn diện ấy đã giúp các thế hệ cán bộ Chấp pháp tích lũy kinh nghiệm thực tiễn, rèn luyện bản lĩnh chính trị và xây dựng nền tảng cho công tác điều tra chuyên trách. Đó cũng là những dấu ấn đầu tiên trong hành trình 75 năm xây dựng, chiến đấu và trưởng thành của Văn phòng Cơ quan Cảnh sát điều tra."
        ].join("\n\n")
    },
    11: {
        badge: "Trang sách số 8",
        title: "Những chiến công ngày đầu thành lập",
        subtitle: "Chuyên án TT3, vụ án Nhân văn – Giai phẩm và những chiến công thầm lặng (Audio thuyết minh chung trang sách số 8 & 9)",
        audioSrc: "./assets/audio/page-11.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối những hoạt động buổi đầu trong điều kiện lực lượng còn mỏng và nhiều thiếu thốn, cán bộ, chiến sĩ Chấp pháp từng bước khẳng định bản lĩnh trên mặt trận điều tra, xét hỏi và bảo vệ an ninh chính trị.",
            "Trước tiên, xin mời các đồng chí quan sát trang trưng bày thứ tám: “Những chiến công ngày đầu thành lập”. Góc trên bên trái là tư liệu về Chuyên án TT3, đấu tranh với tổ chức Liên tôn – Liên minh tại Thanh Hóa trong giai đoạn từ năm 1950 đến 1952, góp phần giữ vững địa bàn và hậu phương kháng chiến. Phía dưới bên trái là hình ảnh Tòa án nhân dân thành phố Hà Nội xét xử vụ Nhân văn – Giai phẩm ngày 19 tháng 01 năm 1960, một dấu mốc pháp lý, chính trị đáng chú ý khi miền Bắc bước vào thời kỳ xây dựng chủ nghĩa xã hội. Hướng mắt sang bên phải là tư liệu Báo Nhân Văn và các tập Giai Phẩm năm 1956, gắn với phong trào này trong những năm 1956 đến 1958 và quá trình xử lý vụ việc vào năm 1960.",
            "Bước sang trang trưng bày thứ chín, với chủ đề “Những đóng góp trong chiến thắng Điện Biên Phủ”, chúng ta đến với những chiến công thầm lặng của lực lượng Công an khi phối hợp cùng quân đội và các lực lượng khác phục vụ chiến dịch. Phía bên trái là hình ảnh hoạt động tại địa bàn miền núi thuộc chuyên đề “Công an tiễu phỉ ở Đồng Văn”, góp phần ổn định an ninh, trật tự và bảo vệ cơ sở cách mạng. Ở vị trí trung tâm là tư liệu lực lượng Công an phá tan âm mưu gây phỉ của địch, giữ vững hậu phương và các tuyến giao thông trọng yếu. Còn phía bên phải là hình ảnh toán nữ gián điệp của Pháp bị bắt giữ, khống chế năm 1954; nhờ khai thác phương tiện liên lạc và điện đài của đối phương, lực lượng Công an đã chủ động giữ bí mật kế hoạch quân sự và bảo đảm an toàn cho hoạt động của ta.",
            "Hai trang trưng bày đã khắc họa rõ nét tinh thần chủ động, mưu trí, kiên quyết và trách nhiệm của lực lượng Chấp pháp cùng các lực lượng Công an nhân dân – từ điều tra, xét hỏi đến phản gián, tiễu phỉ và bảo vệ hậu phương. Những đóng góp thầm lặng ấy không chỉ góp phần làm nên chiến thắng lịch sử Điện Biên Phủ năm 1954, mà còn hun đúc bản lĩnh, kinh nghiệm và truyền thống vẻ vang, tạo tiền đề cho những bước phát triển tiếp theo của lực lượng điều tra và Văn phòng Cơ quan Cảnh sát điều tra!"
        ].join("\n\n")
    },
    12: {
        badge: "Trang sách số 9",
        title: "Những đóng góp trong chiến thắng Điện Biên Phủ",
        subtitle: "Phối hợp phản gián, tiễu phỉ, giữ vững hậu phương phục vụ Chiến dịch Điện Biên Phủ 1954 (Audio thuyết minh chung trang sách số 8 & 9)",
        audioSrc: "./assets/audio/page-11.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối những hoạt động buổi đầu trong điều kiện lực lượng còn mỏng và nhiều thiếu thốn, cán bộ, chiến sĩ Chấp pháp từng bước khẳng định bản lĩnh trên mặt trận điều tra, xét hỏi và bảo vệ an ninh chính trị.",
            "Trước tiên, xin mời các đồng chí quan sát trang trưng bày thứ tám: “Những chiến công ngày đầu thành lập”. Góc trên bên trái là tư liệu về Chuyên án TT3, đấu tranh với tổ chức Liên tôn – Liên minh tại Thanh Hóa trong giai đoạn từ năm 1950 đến 1952, góp phần giữ vững địa bàn và hậu phương kháng chiến. Phía dưới bên trái là hình ảnh Tòa án nhân dân thành phố Hà Nội xét xử vụ Nhân văn – Giai phẩm ngày 19 tháng 01 năm 1960, một dấu mốc pháp lý, chính trị đáng chú ý khi miền Bắc bước vào thời kỳ xây dựng chủ nghĩa xã hội. Hướng mắt sang bên phải là tư liệu Báo Nhân Văn và các tập Giai Phẩm năm 1956, gắn với phong trào này trong những năm 1956 đến 1958 và quá trình xử lý vụ việc vào năm 1960.",
            "Bước sang trang trưng bày thứ chín, với chủ đề “Những đóng góp trong chiến thắng Điện Biên Phủ”, chúng ta đến với những chiến công thầm lặng của lực lượng Công an khi phối hợp cùng quân đội và các lực lượng khác phục vụ chiến dịch. Phía bên trái là hình ảnh hoạt động tại địa bàn miền núi thuộc chuyên đề “Công an tiễu phỉ ở Đồng Văn”, góp phần ổn định an ninh, trật tự và bảo vệ cơ sở cách mạng. Ở vị trí trung tâm là tư liệu lực lượng Công an phá tan âm mưu gây phỉ của địch, giữ vững hậu phương và các tuyến giao thông trọng yếu. Còn phía bên phải là hình ảnh toán nữ gián điệp của Pháp bị bắt giữ, khống chế năm 1954; nhờ khai thác phương tiện liên lạc và điện đài của đối phương, lực lượng Công an đã chủ động giữ bí mật kế hoạch quân sự và bảo đảm an toàn cho hoạt động của ta.",
            "Hai trang trưng bày đã khắc họa rõ nét tinh thần chủ động, mưu trí, kiên quyết và trách nhiệm của lực lượng Chấp pháp cùng các lực lượng Công an nhân dân – từ điều tra, xét hỏi đến phản gián, tiễu phỉ và bảo vệ hậu phương. Những đóng góp thầm lặng ấy không chỉ góp phần làm nên chiến thắng lịch sử Điện Biên Phủ năm 1954, mà còn hun đúc bản lĩnh, kinh nghiệm và truyền thống vẻ vang, tạo tiền đề cho những bước phát triển tiếp theo của lực lượng điều tra và Văn phòng Cơ quan Cảnh sát điều tra!"
        ].join("\n\n")
    },
    13: {
        badge: "Chương 2",
        title: "Chương 2: Những chặng đường xây dựng và trưởng thành",
        subtitle: "Từ sau Hiệp định Giơ-ne-vơ 1954, kháng chiến chống Mỹ đến hoàn thiện cơ sở pháp lý và kiện toàn bộ máy",
        transcript: [
            "Xin mời các đồng chí bước vào Chương 2: Những chặng đường xây dựng và trưởng thành.",
            "Chương này tái hiện những dấu mốc tiêu biểu của lực lượng Chấp pháp và Cơ quan Cảnh sát điều tra từ sau Hiệp định Giơ-ne-vơ năm 1954, qua các chuyên án tiễu phỉ, thành lập Cục Chấp pháp, đóng góp trong kháng chiến chống Mỹ, Đại thắng mùa Xuân 1975 và công tác hoàn thiện cơ sở pháp lý, kiện toàn bộ máy."
        ].join("\n\n")
    },
    14: {
        badge: "Trang sách số 10",
        title: "Bối cảnh đất nước sau Hiệp định Giơ-ne-vơ năm 1954",
        subtitle: "Dấu mốc lịch sử trong sự nghiệp cách mạng Việt Nam và nhiệm vụ mới của lực lượng Chấp pháp",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối những chiến công trong kháng chiến chống thực dân Pháp, chúng ta cùng đến với trang trưng bày mang chủ đề: “Bối cảnh đất nước sau Hiệp định Giơ-ne-vơ năm 1954”.",
            "Chiến thắng Điện Biên Phủ năm 1954 đã giáng đòn quyết định vào ý chí xâm lược của thực dân Pháp, mở đường cho việc ký kết Hiệp định Giơ-ne-vơ về đình chỉ chiến sự ở Việt Nam và Đông Dương. Bốn tư liệu trên trang trưng bày sẽ tái hiện những dấu mốc tiêu biểu của bước ngoặt lịch sử ấy.",
            "Góc trên bên trái là hình ảnh đồng chí Phạm Văn Đồng, Trưởng đoàn đại biểu Chính phủ Việt Nam Dân chủ Cộng hòa tại Hội nghị Giơ-ne-vơ năm 1954, ghi dấu vai trò đấu tranh ngoại giao của đoàn đại biểu Việt Nam trong việc bảo vệ quyền lợi dân tộc. Góc trên bên phải là toàn cảnh Hội nghị Giơ-ne-vơ – nơi bản Hiệp định chấm dứt chiến tranh, lập lại hòa bình được ký kết vào ngày 21 tháng 7 năm 1954.",
            "Hướng mắt xuống phía dưới bên trái là tư liệu ghi lại hình ảnh các lực lượng cách mạng trở về tiếp quản các vùng mới giải phóng ở miền Bắc, tái hiện không khí giai đoạn chuyển tiếp lịch sử năm 1954 khi nhân dân bắt tay vào dựng xây cuộc sống mới. Còn ở góc dưới bên phải là hình ảnh nhân dân Hà Nội hân hoan chào mừng quân kháng chiến trở về trong ngày 10 tháng 10 năm 1954 – ngày giải phóng Thủ đô, đánh dấu miền Bắc hoàn toàn giải phóng và bước vào thời kỳ xây dựng chủ nghĩa xã hội.",
            "Theo Hiệp định Giơ-ne-vơ, đất nước tạm thời bị chia cắt tại vĩ tuyến 17 để chờ tổng tuyển cử thống nhất. Trong khi miền Nam tiếp tục đấu tranh vì hòa bình, thống nhất, thì trên miền Bắc, nhiệm vụ củng cố chính quyền, bảo vệ thành quả cách mạng và đấu tranh chống gián điệp, phá hoại đặt ra yêu cầu ngày càng cao đối với lực lượng Công an nhân dân. Chính trong bối cảnh mới ấy, lực lượng Chấp pháp tiếp tục củng cố tổ chức, nâng cao năng lực điều tra, xét hỏi và tích lũy kinh nghiệm nghiệp vụ, tạo đà trưởng thành cho những chặng đường tiếp theo."
        ].join("\n\n")
    },
    15: {
        badge: "Trang sách số 11",
        title: "Triển khai nghiệp vụ sau kháng chiến",
        subtitle: "Tiếp quản vùng mới giải phóng, giữ gìn trật tự và đấu tranh chống phản động, gián điệp",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối bối cảnh sau Hiệp định Giơ-ne-vơ năm 1954, miền Bắc bước vào thời kỳ khôi phục kinh tế, ổn định đời sống nhân dân và củng cố chính quyền cách mạng. Xin mời các đồng chí đến với trang trưng bày thứ mười một, mang chủ đề: “Triển khai nghiệp vụ sau kháng chiến”.",
            "Bốn hình ảnh tư liệu trên trang trưng bày phản ánh rõ nét những nhiệm vụ trọng tâm của lực lượng Công an ở miền Bắc trong giai đoạn chuyển tiếp này. Góc trên bên trái là hình ảnh lực lượng Công an tham gia tiếp quản thị xã Hòn Gai, tỉnh Quảng Ninh năm 1954, nhanh chóng ổn định tình hình, bảo vệ cơ sở vật chất và giữ vững trật tự tại địa bàn mới giải phóng. Góc trên bên phải là phiên tòa xét xử các đối tượng phản động cưỡng ép đồng bào miền Bắc di cư vào miền Nam năm 1954, thể hiện quyết tâm bảo vệ quyền lợi nhân dân và giữ gìn ổn định chính trị, xã hội.",
            "Hướng mắt xuống phía dưới bên trái là tư liệu Công an Hà Nội khai quật hầm chôn giấu điện đài của tổ chức gián điệp Pháp tại phố Đội Cấn, Hà Nội năm 1954 – một hoạt động nghiệp vụ quan trọng giúp thu giữ phương tiện liên lạc bí mật và bóc gỡ phương thức hoạt động của địch. Còn ở góc dưới bên phải là phiên tòa xét xử nhóm gián điệp do Trần Minh Châu cầm đầu tại Hà Nội, ngày 04 tháng 4 năm 1959, ghi dấu yêu cầu ngày càng cao của công tác điều tra, xét hỏi và thu thập chứng cứ trong đấu tranh chống các hoạt động xâm phạm an ninh quốc gia.",
            "Từ tiếp quản địa bàn, giữ gìn trật tự đến đấu tranh chống phản động và gián điệp, công tác Chấp pháp tiếp tục phát huy vai trò nòng cốt trong điều tra, xét hỏi, nghiên cứu tài liệu và làm rõ các vụ án an ninh chính trị. Qua thực tiễn ấy, đội ngũ cán bộ, chiến sĩ không ngừng tích lũy kinh nghiệm, nâng cao trình độ nghiệp vụ, góp phần bảo vệ thành quả cách mạng và tạo tiền đề cho những bước kiện toàn tổ chức ở các giai đoạn tiếp theo.",
            "Xin kính mời các đồng chí tiếp tục đến với trang trưng bày tiếp theo để tìm hiểu những dấu mốc mới trong hành trình xây dựng và trưởng thành của lực lượng!"
        ].join("\n\n")
    },
    16: {
        badge: "Trang sách số 12",
        title: "Chuyên án tiễu phỉ",
        subtitle: "Cuộc đấu tranh gian khổ ổn định địa bàn miền núi và biên giới tại Đồng Văn, Hà Giang (1959–1962)",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối những hoạt động nghiệp vụ sau kháng chiến, lực lượng Công an tiếp tục đối mặt với nhiều thử thách phức tạp tại các địa bàn miền núi và biên giới. Xin mời các đồng chí cùng đến với trang trưng bày thứ mười hai, mang chủ đề: “Chuyên án tiễu phỉ”.",
            "Trong giai đoạn 1959 đến 1960, tại Đồng Văn, Hà Giang, các toán phỉ tiến hành nhiều hoạt động vũ trang chống phá, gây mất ổn định an ninh, trật tự và đe dọa cuộc sống của nhân dân. Trước tình hình đó, lực lượng Công an đã phối hợp cùng các lực lượng liên quan kiên trì bám địa bàn, tổ chức đấu tranh và truy quét. Sáu hình ảnh, bản đồ và hiện vật trên trang trưng bày đã tái hiện sinh động cuộc đấu tranh đầy gian khổ này.",
            "Ở hàng trên, góc bên trái là hình ảnh cán bộ, chiến sĩ Công an trực tiếp chiến đấu tại Hà Giang giữa địa hình miền núi hiểm trở, nhiều thiếu thốn. Ở vị trí trung tâm là phiên tòa xét xử các đối tượng lãnh đạo, chỉ huy tập đoàn phỉ Đồng Văn năm 1962 – dấu mốc khẳng định thắng lợi trong việc xử lý các đối tượng cầm đầu và lập lại an ninh, trật tự. Phía bên phải là bản đồ các hướng tấn công chính của thổ phỉ tại Đồng Văn giai đoạn 1959 đến 1960, giúp chúng ta hình dung phạm vi hoạt động phức tạp cùng những khó khăn khi bảo vệ khu dân cư và cơ sở cách mạng vùng biên giới.",
            "Hướng mắt xuống hàng dưới, phía bên trái là hiện vật lịch sử đặc biệt: lọ mỡ người cùng con dao của Sùng Mí Thương, một chỉ huy phỉ Đồng Văn, dùng trong hành vi tàn bạo sát hại cán bộ – phản ánh tính chất khốc liệt và những hiểm nguy, mất mát mà lực lượng cùng nhân dân ta phải đối mặt. Ở trung tâm là Nhà bia tưởng niệm các anh hùng liệt sĩ hy sinh trong cuộc tiễu phỉ tại xã Tả Ngài Chồ, huyện Mường Khương, tỉnh Lào Cai, gợi nhắc sự cống hiến, hy sinh vì cuộc sống bình yên của nhân dân. Còn ở góc dưới bên phải là các loại vũ khí của thổ phỉ bị tịch thu, hiện lưu giữ tại Bảo tàng Hà Giang, minh chứng cho quy mô hoạt động vũ trang của địch và chiến công thu giữ tang vật của ta.",
            "Đằng sau thành quả ổn định địa bàn miền núi và biên giới là biết bao hy sinh thầm lặng của các thế hệ cán bộ, chiến sĩ và nhân dân. Chuyên án tiễu phỉ tại Hà Giang không chỉ là dấu ấn sâu đậm trong lịch sử bảo vệ an ninh quốc gia, mà còn góp phần hun đúc bản lĩnh, ý chí kiên quyết và tinh thần trách nhiệm của lực lượng Công an nhân dân trong sự nghiệp bảo vệ Tổ quốc!"
        ].join("\n\n")
    },
    17: {
        badge: "Trang sách số 13",
        title: "Thành lập Cục Chấp pháp",
        subtitle: "Nghị định số 132-CP (29/9/1961) và bước phát triển tách thành hai lực lượng điều tra năm 1981",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trước yêu cầu ngày càng cao của nhiệm vụ bảo vệ an ninh quốc gia và giữ gìn trật tự, an toàn xã hội, công tác điều tra trong Công an nhân dân không ngừng được củng cố, kiện toàn theo hướng chuyên môn hóa. Xin mời các đồng chí cùng quan sát trang trưng bày thứ mười ba, với chủ đề: “Thành lập Cục Chấp pháp”.",
            "Phía trên trang trưng bày là hai hình ảnh đồng chí Trần Quốc Hoàn, Bộ trưởng Bộ Công an, trực tiếp kiểm tra và chỉ đạo nghiên cứu thiết bị nghiệp vụ của Cục Chấp pháp, thể hiện sự quan tâm sát sao của lãnh đạo Bộ đối với việc cải tiến phương tiện và nâng cao điều kiện phục vụ công tác.",
            "Hướng mắt xuống phía dưới bên trái là văn bản Nghị định số 132-CP ngày 29 tháng 9 năm 1961 của Hội đồng Chính phủ, quy định nhiệm vụ, quyền hạn và tổ chức bộ máy của Bộ Công an. Gắn với dấu mốc pháp lý quan trọng này, Vụ Chấp pháp chính thức được đổi tên thành Cục Chấp pháp, đánh dấu bước phát triển mới về tổ chức và năng lực hoạt động của lực lượng điều tra.",
            "Sang phía dưới bên phải là sơ đồ tổ chức, ghi dấu bước phát triển tiếp theo vào ngày 12 tháng 6 năm 1981. Theo Nghị định số 250/CP của Hội đồng Chính phủ quy định nhiệm vụ, quyền hạn và tổ chức của Bộ Nội vụ, Cục Chấp pháp được tổ chức thành hai lực lượng: Cục An ninh điều tra xét hỏi thuộc Tổng cục An ninh nhân dân và Cục Cảnh sát điều tra xét hỏi thuộc Tổng cục Cảnh sát nhân dân.",
            "Từ dấu mốc năm 1961 đến bước phân định rõ hai lĩnh vực An ninh và Cảnh sát năm 1981, lực lượng điều tra trong Công an nhân dân đã từng bước trưởng thành, tạo nền tảng vững chắc cho quá trình hoàn thiện tổ chức và nâng cao năng lực hoạt động của các lực lượng điều tra ngày nay."
        ].join("\n\n")
    },
    18: {
        badge: "Trang sách số 14",
        title: "Đóng góp trong kháng chiến chống Mỹ",
        subtitle: "Bảo vệ nhân dân, chống gián điệp biệt kích và góp phần vào Đại thắng mùa Xuân 1975 (Audio thuyết minh chung trang sách số 14 & 15)",
        audioSrc: "./assets/audio/page-18.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trong cuộc kháng chiến chống Mỹ, cứu nước, lực lượng Công an nhân dân tiếp tục gánh vác những nhiệm vụ đặc biệt quan trọng trên cả hai miền Nam, Bắc – vừa kiên quyết đấu tranh chống tình báo, gián điệp, biệt kích, vừa tận tụy bảo vệ nhân dân giữa bom đạn ác liệt. Xin mời các đồng chí cùng quan sát trang trưng bày thứ mười bốn và thứ mười lăm, với chủ đề: “Đóng góp trong kháng chiến chống Mỹ”.",
            "Tại trang thứ mười bốn, phía bên trái là hình ảnh chiến sĩ Công an dũng cảm cứu hai em bé trong trận máy bay Mỹ đánh phá Nghệ An tháng 5 năm 1968. Ở hàng trên, vị trí trung tâm ghi lại chiến công Công an tỉnh Lai Châu bắt giữ toán gián điệp nhảy dù, góp phần giữ vững an ninh vùng miền núi, biên giới; còn góc bên phải là dấu mốc tiến công chiếm Bộ Tư lệnh Cảnh sát Quốc gia ngụy ngày 30 tháng 4 năm 1975. Hướng mắt xuống hàng dưới, chính giữa là cụm hình ảnh lực lượng Cảnh sát giúp nhân dân sơ tán, cứu sập hầm và khắc phục hậu quả chiến tranh phá hoại; bên phải là những vật dụng thu giữ từ các toán gián điệp bị bắt. Tất cả đã khắc họa toàn diện tinh thần kiên quyết đánh địch cùng sự gắn bó máu thịt với nhân dân của lực lượng Công an.",
            "Bước sang trang thứ mười lăm, chúng ta đến với những đóng góp thầm lặng cho sự nghiệp giải phóng miền Nam, thống nhất đất nước. Phía bên trái là cụm hình ảnh và tư liệu về những cán bộ Công an tình nguyện vượt Trường Sơn vào Nam chiến đấu. Nổi bật trên trang là lời trích dẫn đầy xúc động về tinh thần cống hiến của những cán bộ ưu tú, sẵn sàng tạm biệt gia đình, gửi lại con thơ để lên đường thực hiện nhiệm vụ cách mạng. Ở phía trên bên phải là hình ảnh lực lượng Công an bảo vệ Lễ mít tinh mừng miền Nam hoàn toàn giải phóng ngày 15 tháng 5 năm 1975, giữ vững an ninh cho những ngày đầu thống nhất. Còn góc dưới bên phải ghi lại hình ảnh các chiến sĩ trinh sát giám sát nhân viên điện đài của toán gián điệp, biệt kích liên lạc về Trung tâm chỉ huy ở Sài Gòn, phản ánh tính chất bí mật và phức tạp của cuộc đấu tranh bảo vệ an ninh.",
            "Chiến thắng mùa Xuân 1975, với đỉnh cao là Chiến dịch Hồ Chí Minh lịch sử, đã giải phóng hoàn toàn miền Nam, thống nhất đất nước. Những chiến công và sự hy sinh thầm lặng của các thế hệ cán bộ, chiến sĩ Công an đã góp phần quan trọng vào thắng lợi chung của dân tộc, tiếp tục hun đúc bản lĩnh chính trị, tinh thần mưu trí, dũng cảm và truyền thống vẻ vang của lực lượng Công an nhân dân Việt Nam!"
        ].join("\n\n")
    },
    19: {
        badge: "Trang sách số 15",
        title: "Đóng góp trong kháng chiến chống Mỹ (tiếp)",
        subtitle: "Những đóng góp thầm lặng cho sự nghiệp giải phóng miền Nam, thống nhất đất nước (Audio thuyết minh chung trang sách số 14 & 15)",
        audioSrc: "./assets/audio/page-18.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trong cuộc kháng chiến chống Mỹ, cứu nước, lực lượng Công an nhân dân tiếp tục gánh vác những nhiệm vụ đặc biệt quan trọng trên cả hai miền Nam, Bắc – vừa kiên quyết đấu tranh chống tình báo, gián điệp, biệt kích, vừa tận tụy bảo vệ nhân dân giữa bom đạn ác liệt. Xin mời các đồng chí cùng quan sát trang trưng bày thứ mười bốn và thứ mười lăm, với chủ đề: “Đóng góp trong kháng chiến chống Mỹ”.",
            "Tại trang thứ mười bốn, phía bên trái là hình ảnh chiến sĩ Công an dũng cảm cứu hai em bé trong trận máy bay Mỹ đánh phá Nghệ An tháng 5 năm 1968. Ở hàng trên, vị trí trung tâm ghi lại chiến công Công an tỉnh Lai Châu bắt giữ toán gián điệp nhảy dù, góp phần giữ vững an ninh vùng miền núi, biên giới; còn góc bên phải là dấu mốc tiến công chiếm Bộ Tư lệnh Cảnh sát Quốc gia ngụy ngày 30 tháng 4 năm 1975. Hướng mắt xuống hàng dưới, chính giữa là cụm hình ảnh lực lượng Cảnh sát giúp nhân dân sơ tán, cứu sập hầm và khắc phục hậu quả chiến tranh phá hoại; bên phải là những vật dụng thu giữ từ các toán gián điệp bị bắt. Tất cả đã khắc họa toàn diện tinh thần kiên quyết đánh địch cùng sự gắn bó máu thịt với nhân dân của lực lượng Công an.",
            "Bước sang trang thứ mười lăm, chúng ta đến với những đóng góp thầm lặng cho sự nghiệp giải phóng miền Nam, thống nhất đất nước. Phía bên trái là cụm hình ảnh và tư liệu về những cán bộ Công an tình nguyện vượt Trường Sơn vào Nam chiến đấu. Nổi bật trên trang là lời trích dẫn đầy xúc động về tinh thần cống hiến của những cán bộ ưu tú, sẵn sàng tạm biệt gia đình, gửi lại con thơ để lên đường thực hiện nhiệm vụ cách mạng. Ở phía trên bên phải là hình ảnh lực lượng Công an bảo vệ Lễ mít tinh mừng miền Nam hoàn toàn giải phóng ngày 15 tháng 5 năm 1975, giữ vững an ninh cho những ngày đầu thống nhất. Còn góc dưới bên phải ghi lại hình ảnh các chiến sĩ trinh sát giám sát nhân viên điện đài của toán gián điệp, biệt kích liên lạc về Trung tâm chỉ huy ở Sài Gòn, phản ánh tính chất bí mật và phức tạp của cuộc đấu tranh bảo vệ an ninh.",
            "Chiến thắng mùa Xuân 1975, với đỉnh cao là Chiến dịch Hồ Chí Minh lịch sử, đã giải phóng hoàn toàn miền Nam, thống nhất đất nước. Những chiến công và sự hy sinh thầm lặng của các thế hệ cán bộ, chiến sĩ Công an đã góp phần quan trọng vào thắng lợi chung của dân tộc, tiếp tục hun đúc bản lĩnh chính trị, tinh thần mưu trí, dũng cảm và truyền thống vẻ vang của lực lượng Công an nhân dân Việt Nam!"
        ].join("\n\n")
    },
    20: {
        badge: "Trang sách số 16",
        title: "Hiệp định Paris 1973 – Bước ngoặt tiến tới hòa bình",
        subtitle: "Từ thắng lợi ngoại giao năm 1973 đến Đại thắng mùa Xuân năm 1975, thống nhất đất nước",
        transcript: [
            "Kính thưa các đồng chí!",
            "Tiếp nối những đóng góp của lực lượng Công an trong cuộc kháng chiến chống Mỹ, cứu nước, chúng ta cùng đến với một dấu mốc trọng đại của dân tộc.",
            "Ngày 27 tháng 01 năm 1973, Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam chính thức được ký kết. Đây là thắng lợi mang tầm vóc lịch sử trên mặt trận ngoại giao, buộc Hoa Kỳ và các bên liên quan cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, tạo bước chuyển quyết định cho công cuộc giải phóng miền Nam.",
            "Trên trang trưng bày, hình ảnh phía dưới bên trái ghi lại toàn cảnh Hội nghị Paris – nơi diễn ra gần năm năm đàm phán kiên trì, quyết liệt, song hành cùng cuộc chiến đấu ngoài chiến trường. Ngay ở phía dưới là hình ảnh nhân dân giương cao cờ và biểu ngữ, gửi trọn niềm tin cùng khát vọng hòa bình, độc lập và thống nhất. Còn ở góc trên bên phải, hình ảnh xe tăng mang cờ cách mạng tiến qua cổng đã kết nối trọn vẹn thắng lợi ngoại giao năm 1973 với khí thế tiến công của Đại thắng mùa Xuân năm 1975.",
            "Sau khi Hiệp định được ký kết, tình hình miền Nam vẫn tiếp tục diễn biến phức tạp, đòi hỏi quân và dân ta kiên trì đấu tranh đi đến thắng lợi cuối cùng. Mùa Xuân năm 1975, dưới sự lãnh đạo của Đảng, Chiến dịch Hồ Chí Minh lịch sử đã toàn thắng vào ngày 30 tháng 4 năm 1975, giải phóng hoàn toàn miền Nam, thống nhất đất nước. Trong thời khắc lịch sử ấy, lực lượng Công an tiếp tục phát huy vai trò bảo vệ thành quả cách mạng, tham gia tiếp quản địa bàn mới giải phóng và giữ vững an ninh, trật tự.",
            "Hiệp định Paris năm 1973 và Đại thắng mùa Xuân năm 1975 đã trở thành những mốc son chói lọi, khép lại cuộc kháng chiến chống Mỹ, cứu nước, mở ra kỷ nguyên độc lập, thống nhất và đi lên chủ nghĩa xã hội – đồng thời đặt ra những nhiệm vụ mới cho lực lượng Công an nhân dân trong sự nghiệp xây dựng và bảo vệ Tổ quốc!"
        ].join("\n\n")
    },
    21: {
        badge: "Trang sách số 17",
        title: "Công tác sau ngày thống nhất",
        subtitle: "Ổn định an ninh trật tự, đấu tranh chuyên án CM12 và các vụ án đặc biệt sau ngày 30/4/1975",
        transcript: [
            "Sau ngày 30/04/1975, đất nước hoàn toàn thống nhất, bước vào thời kỳ khôi phục kinh tế và xây dựng chủ nghĩa xã hội. Tuy nhiên, hậu quả chiến tranh còn nặng nề, tình hình an ninh, trật tự tại các địa bàn mới giải phóng diễn biến phức tạp trước âm mưu của các tổ chức phản động, gián điệp, biệt kích và nhiều loại tội phạm. Xin mời các đồng chí cùng quan sát trang trưng bày thứ mười bảy, mang chủ đề: “Công tác sau ngày thống nhất”.",
            "Ở hàng trên, góc bên trái là hình ảnh Bộ trưởng Trần Quốc Hoàn chủ trì cuộc họp với lãnh đạo Công an các tỉnh Tây Nguyên năm 1978, triển khai Chỉ thị số 04 của Ban Bí thư Trung ương Đảng về đấu tranh giải quyết vấn đề Phun-rô ở Tây Nguyên và Nam Khu Nam cũ. Ngay bên cạnh là tư liệu lực lượng Công an thu giữ vũ khí, tiền giả do tổ chức phản động “Mặt trận thống nhất các lực lượng yêu nước giải phóng Việt Nam” đưa vào Việt Nam năm 1981. Góc trên bên phải ghi lại hình ảnh đồng chí Mai Chí Thọ thăm, động viên cán bộ, chiến sĩ Công an Thành phố Hồ Chí Minh, tiếp thêm động lực cho lực lượng vượt qua khó khăn sau ngày giải phóng.",
            "Hướng mắt xuống phía dưới bên trái là cụm tư liệu “Một số chuyên án đặc biệt”. Nổi bật là Kế hoạch phản gián Xê Mờ mười hai, giai đoạn 1981 đến 1984, đấu tranh với tổ chức phản động nêu trên do Lê Quốc Túy và Mai Văn Hạnh cầm đầu. Qua ba năm kiên trì đấu tranh, lực lượng Công an đã đón bắt 18 chuyến xâm nhập, bắt giữ 146 đối tượng gián điệp, biệt kích, thu giữ hơn 143 tấn vũ khí các loại, gần 300 triệu đồng tiền Việt Nam giả cùng nhiều phương tiện chiến tranh, đập tan âm mưu xâm nhập, phá hoại và gây bạo loạn, lật đổ. Bên cạnh đó là chân dung Nguyễn Thanh Tân, liên quan đến vụ án sát hại vợ chồng nghệ sĩ Thanh Nga – một vụ án hình sự đặc biệt nghiêm trọng, thể hiện quyết tâm đấu tranh quyết liệt với tội phạm hình sự trong những năm đầu sau thống nhất. Còn ở góc dưới bên phải là hình ảnh lực lượng Chấp pháp tuần tra trên đường phố, góp phần giữ gìn trật tự và ổn định cuộc sống nhân dân.",
            "Từ tiếp quản địa bàn, đấu tranh chống phản động, gián điệp đến điều tra các vụ án hình sự nghiêm trọng, nhiệm vụ của lực lượng điều tra sau ngày thống nhất ngày càng đa dạng và phức tạp. Qua muôn vàn thử thách cùng những chiến công lớn, các thế hệ cán bộ, chiến sĩ không ngừng rèn luyện bản lĩnh chính trị, trí tuệ và trình độ nghiệp vụ, góp phần bảo vệ vững chắc thành quả cách mạng và cuộc sống bình yên của nhân dân!"
        ].join("\n\n")
    },
    22: {
        badge: "Trang sách số 18",
        title: "Hoàn thiện cơ sở pháp lý – Kiện toàn bộ máy",
        subtitle: "Từ Bộ luật Tố tụng hình sự năm 1988 đến Pháp lệnh Tổ chức điều tra hình sự 1989, 2004 và Văn bản hợp nhất 2013",
        transcript: [
            "Kính thưa các đồng chí!",
            "Cùng với công cuộc xây dựng và phát triển đất nước sau ngày thống nhất, yêu cầu hoàn thiện hệ thống pháp luật và kiện toàn bộ máy để hoạt động điều tra hình sự được thực hiện thống nhất, chính quy, đúng trình tự, thủ tục ngày càng trở nên cấp thiết. Xin mời các đồng chí cùng quan sát trang trưng bày thứ mười tám, với chủ đề: “Hoàn thiện cơ sở pháp lý – Kiện toàn bộ máy”.",
            "Góc trên bên trái là hình ảnh Bộ luật Tố tụng hình sự năm 1988 – bộ luật tố tụng hình sự đầu tiên của nước ta, được Quốc hội khóa 8 thông qua ngày 28/06/1988 tại kỳ họp thứ ba và có hiệu lực từ ngày 01/01/1989. Văn bản quy định trình tự, thủ tục khởi tố, điều tra, truy tố, xét xử và thi hành án hình sự, đặt cơ sở pháp lý quan trọng cho hoạt động của các cơ quan tiến hành tố tụng.",
            "Hướng mắt xuống phía dưới bên trái là Pháp lệnh Tổ chức điều tra hình sự số 17 của Hội đồng Nhà nước, ban hành ngày 04/04/1989. Pháp lệnh đã cụ thể hóa Bộ luật Tố tụng hình sự, quy định rõ tổ chức, nhiệm vụ, quyền hạn của các cơ quan điều tra hình sự và các cơ quan được giao tiến hành một số hoạt động điều tra trong Công an nhân dân cùng các cơ quan có thẩm quyền.",
            "Chuyển ánh nhìn lên góc trên bên phải là Pháp lệnh Tổ chức điều tra hình sự số 23 của Ủy ban Thường vụ Quốc hội, ban hành ngày 20/08/2004. Tiếp tục hoàn thiện bộ máy và thẩm quyền điều tra, đặc biệt tại Điều 9, Pháp lệnh đã quy định tổ chức Cơ quan Cảnh sát điều tra trong Công an nhân dân, trong đó có Văn phòng Cơ quan Cảnh sát điều tra ở cấp Bộ và cấp tỉnh. Đây là dấu mốc pháp lý quan trọng, chính thức ghi nhận vị trí của đơn vị trong hệ thống tổ chức điều tra hình sự.",
            "Cuối cùng, ở phía dưới bên phải là Văn bản hợp nhất số 25 ngày 18/12/2013 của Văn phòng Quốc hội, đăng Công báo ngày 08/01/2014, tập hợp Pháp lệnh năm 2004 cùng các nội dung sửa đổi, bổ sung vào một văn bản thống nhất, thuận lợi cho việc tra cứu và áp dụng.",
            "Những dấu mốc từ năm 1988 đến năm 2004 và quá trình bổ sung sau đó cho thấy hệ thống pháp luật về tố tụng và tổ chức điều tra hình sự ngày càng được hoàn thiện. Việc chính thức ghi nhận Văn phòng Cơ quan Cảnh sát điều tra về mặt pháp lý đã tạo nền tảng vững chắc để đơn vị không ngừng lớn mạnh, phát huy vai trò tham mưu, hướng dẫn, kiểm tra và phối hợp trong hoạt động điều tra, đáp ứng yêu cầu đấu tranh phòng, chống tội phạm qua từng giai đoạn."
        ].join("\n\n")
    },
    35: {
        badge: "Trang sách số 30",
        title: "Vụ án Rance Pharma, Hacofood (2025)",
        subtitle: "Đấu tranh, kiểm kê, niêm phong tang vật và làm rõ đường dây sản xuất, tiêu thụ sữa giả",
        transcript: ""
    },
    36: {
        badge: "Trang sách số 31",
        title: "Đấu tranh với tội phạm ma túy và các đường dây tội phạm xuyên quốc gia",
        subtitle: "Phối hợp INTERPOL, bắt giữ và bàn giao đối tượng truy nã quốc tế, triệt phá đường dây ma túy",
        audioSrc: "./assets/audio/page-36.mp3",
        transcript: ""
    },
    37: {
        badge: "Trang sách số 32",
        title: "Đấu tranh với tội phạm trên không gian mạng",
        subtitle: "Triệt phá đường dây cho vay lãi nặng xuyên quốc gia trên 600 tỷ đồng và lừa đảo chiếm đoạt tài sản online",
        audioSrc: "./assets/audio/page-37.mp3",
        transcript: ""
    },
    38: {
        badge: "Trang sách số 33",
        title: "Hiệp đồng, phối hợp trong điều tra tội phạm",
        subtitle: "Phối hợp cùng Bộ Quốc phòng, Thanh tra Chính phủ, Viện kiểm sát nhân dân tối cao, Tòa án nhân dân tối cao và các cục nghiệp vụ",
        audioSrc: "./assets/audio/page-38.mp3",
        transcript: ""
    },
    39: {
        badge: "Chương 4",
        title: "Chương 4: Dấu ấn lịch sử, sự kiện trọng đại",
        subtitle: "Những phần thưởng cao quý, sự kiện trọng đại và dấu ấn hội nhập quốc tế của Văn phòng Cơ quan Cảnh sát điều tra",
        transcript: ""
    },
    40: {
        badge: "Trang sách số 34",
        title: "Bảng vàng thi đua",
        subtitle: "Danh hiệu Anh hùng LLVTND (2026), Huân chương Hồ Chí Minh (2026), Cờ thi đua của Chính phủ (Audio chung trang 34, 35, 36)",
        audioSrc: "./assets/audio/page-40.mp3",
        transcript: ""
    },
    41: {
        badge: "Trang sách số 35",
        title: "Bảng vàng thi đua (tiếp)",
        subtitle: "Lễ kỷ niệm 65 năm Ngày truyền thống lực lượng Văn phòng Cơ quan Cảnh sát điều tra (2016) (Audio chung trang 34, 35, 36)",
        audioSrc: "./assets/audio/page-40.mp3",
        transcript: ""
    },
    42: {
        badge: "Trang sách số 36",
        title: "Bảng vàng thi đua (tiếp)",
        subtitle: "Cờ thi đua của Chính phủ (2021) và Huân chương Chiến công hạng Nhất tặng Phòng 3 (2025) (Audio chung trang 34, 35, 36)",
        audioSrc: "./assets/audio/page-40.mp3",
        transcript: ""
    },
    43: {
        badge: "Trang sách số 37",
        title: "Lễ khánh thành trụ sở mới",
        subtitle: "Lễ cắt nóc (02/2025) và Lễ khánh thành, gắn biển Trụ sở Cơ quan Cảnh sát điều tra Bộ Công an",
        audioSrc: "./assets/audio/page-43.mp3",
        transcript: ""
    },
    44: {
        badge: "Trang sách số 38",
        title: "Hội nhập quốc tế — Hội nghị INTERPOL Việt Nam – Hàn Quốc",
        subtitle: "Hội nghị INTERPOL song phương Việt Nam – Hàn Quốc lần thứ 8 tại Hà Nội (Audio chung trang 38 & 39)",
        audioSrc: "./assets/audio/page-44.mp3",
        transcript: ""
    },
    45: {
        badge: "Trang sách số 39",
        title: "Hội nhập quốc tế — Hợp tác ASEANPOL & INTERPOL",
        subtitle: "Tập huấn Sĩ quan Cảnh sát cấp cao ASEAN, Hội nghị ASEANPOL và bàn giao đối tượng truy nã quốc tế (Audio chung trang 38 & 39)",
        audioSrc: "./assets/audio/page-44.mp3",
        transcript: ""
    },
    46: {
        badge: "Trang sách số 40",
        title: "Dấu ấn 75 năm",
        subtitle: "Lễ kỷ niệm 75 năm Ngày truyền thống lực lượng Văn phòng Cơ quan Cảnh sát điều tra, Bộ Công an (Audio chung trang 40 & 41)",
        audioSrc: "./assets/audio/page-46.mp3",
        transcript: ""
    },
    47: {
        badge: "Trang sách số 41",
        title: "Dấu ấn 75 năm (tiếp)",
        subtitle: "Phát biểu chỉ đạo của Tổng Bí thư, Chủ tịch nước Tô Lâm và Lễ trao danh hiệu Anh hùng LLVTND (Audio chung trang 40 & 41)",
        audioSrc: "./assets/audio/page-46.mp3",
        transcript: ""
    },
    48: {
        badge: "Chương 5",
        title: "Chương 5: Tiếp nối truyền thống, hướng đến tương lai",
        subtitle: "Vững vàng từ truyền thống, bứt phá bằng trí tuệ, gần dân và tiếp bước thế hệ mai sau",
        transcript: ""
    },
    49: {
        badge: "Trang sách số 42",
        title: "Vững vàng từ truyền thống",
        subtitle: "Sáu điều Chủ tịch Hồ Chí Minh dạy Công an nhân dân và lời căn dặn đối với lực lượng",
        audioSrc: "./assets/audio/page-49.mp3",
        transcript: ""
    },
    50: {
        badge: "Trang sách số 43",
        title: "Bứt phá bằng trí tuệ",
        subtitle: "Ứng dụng phần mềm điều tra hình sự hiện đại, phòng thí nghiệm và hợp tác quốc tế INTERPOL, ASEANPOL",
        audioSrc: "./assets/audio/page-50.mp3",
        transcript: ""
    },
    51: {
        badge: "Trang sách số 44",
        title: "Nòng cốt xây dựng xã hội không tội phạm",
        subtitle: "Bám dân, bám cơ sở, mô hình camera an ninh cộng đồng và tuyên truyền pháp luật tại trường học",
        audioSrc: "./assets/audio/page-51.mp3",
        transcript: ""
    },
    52: {
        badge: "Trang sách số 45",
        title: "Kỷ luật nhất – Trung thành nhất – Gần dân nhất",
        subtitle: "Công tác Đảng, đối thoại đoàn viên, hiến máu nhân đạo và bàn giao nhà Đại đoàn kết (Audio chung trang 45 & 46)",
        audioSrc: "./assets/audio/page-52.mp3",
        transcript: ""
    },
    53: {
        badge: "Trang sách số 46",
        title: "Kỷ luật nhất – Trung thành nhất – Gần dân nhất (tiếp)",
        subtitle: "Hoạt động an sinh xã hội, khám chữa bệnh tại Hà Nam và khánh thành mái ấm, thăm học sinh tại Cà Mau (Audio chung trang 45 & 46)",
        audioSrc: "./assets/audio/page-52.mp3",
        transcript: ""
    },
    54: {
        badge: "Trang sách số 47",
        title: "Tiếp bước tương lai",
        subtitle: "Lễ ra mắt mô hình dân vận khéo và khóa luận tốt nghiệp chuyên ngành Điều tra tội phạm về trật tự xã hội (Audio chung trang 47 & 48)",
        audioSrc: "./assets/audio/page-54.mp3",
        transcript: ""
    },
    55: {
        badge: "Trang sách số 48",
        title: "Tiếp bước tương lai (tiếp)",
        subtitle: "Cuộc thi Olympic Điều tra hình sự, tọa đàm khoa học quốc tế và sinh hoạt chính trị của sinh viên Cảnh sát (Audio chung trang 47 & 48)",
        audioSrc: "./assets/audio/page-54.mp3",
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
        audioSrc: custom.audioSrc || `./assets/audio/page-${padded}.mp3`,
        transcript: custom.transcript !== undefined ? custom.transcript : ""
    };
});

// Cho phép import nếu dùng module bundler sau này, đồng thời giữ biến toàn cục cho <script>
if (typeof window !== 'undefined') {
    window.pagesData = pagesData;
}

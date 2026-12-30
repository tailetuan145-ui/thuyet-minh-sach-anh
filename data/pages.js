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

// Các đoạn kịch bản dùng chung cho cụm trang liên tiếp (khớp với file audio gộp)
const sharedTranscripts = {
    p34_36: [
        "Kính thưa các đồng chí!",
        "Trải qua 75 năm xây dựng, chiến đấu và trưởng thành, bằng tinh thần đoàn kết, bản lĩnh, trí tuệ và sự cống hiến không ngừng nghỉ của các thế hệ cán bộ, chiến sĩ, lực lượng Văn phòng Cơ quan Cảnh sát điều tra đã lập nên nhiều chiến công xuất sắc trong sự nghiệp bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội và đấu tranh phòng, chống tội phạm. Ghi nhận những đóng góp đó, Đảng, Nhà nước và Chính phủ đã trao tặng lực lượng nhiều phần thưởng và danh hiệu cao quý.",
        "Năm 2016, nhân kỷ niệm 65 năm Ngày truyền thống, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an vinh dự đón nhận Huân chương Chiến công hạng Nhất, cùng nhiều Huân chương Chiến công và Bằng khen trao cho các tập thể, cá nhân xuất sắc. Năm 2021, đơn vị được trao tặng Cờ thi đua của Chính phủ trong phong trào thi đua “Vì an ninh Tổ quốc”. Đến năm 2025, thành tích tiếp tục được nối dài khi Phòng 3 thuộc Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an đón nhận Huân chương Chiến công hạng Nhất và tập thể Văn phòng tiếp tục nhận Cờ thi đua xuất sắc của Chính phủ.",
        "Đặc biệt, năm 2026 đánh dấu một cột mốc lịch sử vẻ vang. Sáng ngày 20/12/2026, tại Hà Nội, Bộ Công an long trọng tổ chức Lễ kỷ niệm 75 năm Ngày truyền thống lực lượng Văn phòng Cơ quan Cảnh sát điều tra. Tại buổi lễ trọng đại này, lực lượng Văn phòng Cơ quan Cảnh sát điều tra vinh dự đón nhận Huân chương Hồ Chí Minh; đồng thời Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an được trao tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân – phần thưởng đặc biệt ghi nhận những công lao to lớn của đơn vị qua các thời kỳ.",
        "Đằng sau mỗi tấm huân chương, mỗi danh hiệu cao quý là biết bao ngày đêm miệt mài, là bản lĩnh, lòng trung thành và sự hy sinh thầm lặng của các thế hệ cán bộ điều tra. Phát huy truyền thống ấy, mỗi cán bộ, chiến sĩ hôm nay càng khắc sâu trách nhiệm kế thừa những giá trị tốt đẹp của thế hệ đi trước; không ngừng rèn luyện bản lĩnh chính trị, đạo đức, nâng cao trình độ nghiệp vụ và chủ động đổi mới. 75 năm – một chặng đường vẻ vang, một truyền thống đáng tự hào và là điểm tựa để lực lượng Văn phòng Cơ quan Cảnh sát điều tra vững bước trên hành trình mới, xứng đáng với niềm tin yêu của Đảng, Nhà nước và Nhân dân!"
    ].join("\n\n"),
    p38_39: [
        "Kính thưa các đồng chí!",
        "Trong bối cảnh hội nhập quốc tế ngày càng sâu rộng, tội phạm xuyên quốc gia liên tục lợi dụng biên giới giữa các nước để gây án và lẩn trốn. Nhận thức rõ hợp tác quốc tế là yêu cầu tất yếu, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an, thông qua Văn phòng In-tơ-pôn Việt Nam, đã chủ động phát huy vai trò đầu mối, đưa quan hệ phối hợp đi vào chiều sâu – từ trao đổi thông tin đến xác minh, điều tra, truy bắt và bàn giao đối tượng truy nã.",
        "Dấu ấn nổi bật trong hợp tác song phương là Hội nghị In-tơ-pôn song phương Việt Nam – Hàn Quốc diễn ra tại Hà Nội ngày 14/05/2025, do Thiếu tướng Trần Văn Toản, Phó Chánh Văn phòng và ngài Pắc Che Xớc, Phó Cục trưởng Cục Hợp tác quốc tế, Cơ quan Cảnh sát quốc gia Hàn Quốc đồng chủ trì. Từ thực tiễn tháo gỡ các vướng mắc, hội nghị thống nhất bảy phương hướng trọng tâm: đẩy nhanh xác minh, truy bắt và bàn giao đối tượng truy nã; nâng cao hiệu quả hỗ trợ điều tra; tăng cường trao đổi thông tin về công dân vi phạm pháp luật; thiết lập đường dây nóng giữa Văn phòng In-tơ-pôn hai nước và duy trì cơ chế hội nghị thường niên.",
        "Trên bình diện đa phương, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an đã chủ trì tổ chức Khóa tập huấn dành cho sĩ quan Cảnh sát cấp cao A-xê-an lần thứ 29. Khóa tập huấn quy tụ 34 đại biểu đến từ 10 quốc gia thành viên, Ban Thư ký cùng nhiều chuyên gia trong nước và quốc tế. Tại lễ khai mạc, Trung tướng Đỗ Văn Hoành, Nguyên Chánh Văn phòng đã nhấn mạnh vai trò của hợp tác quốc tế và tương trợ tư pháp về hình sự. Sự kiện không chỉ nâng cao năng lực nghiệp vụ, củng cố lòng tin mà còn khẳng định vị thế và trách nhiệm chủ động của Công an nhân dân Việt Nam trong khu vực.",
        "Hiệu quả hợp tác quốc tế còn được minh chứng trực tiếp qua công tác truy tìm, bắt giữ và bàn giao các đối tượng truy nã. Tiêu biểu, cuối tháng 11/2018, tại Cửa khẩu sân bay quốc tế Tân Sơn Nhất, Văn phòng đã bàn giao cho Cảnh sát Hàn Quốc đối tượng Chu Xê Hun – kẻ bị truy nã về tội lừa đảo chiếm đoạt tài sản và ẩn náu dưới vỏ bọc doanh nhân tại Thành phố Hồ Chí Minh. Tiếp đó, ngày 03/12/2018, cũng tại sân bay Tân Sơn Nhất, đơn vị phối hợp bàn giao Tu-rét A-phu-đa Cơ-xê-ni-a để phía Nga dẫn độ truy cứu trách nhiệm hình sự về hành vi liên quan đến mua bán, sản xuất trái phép chất ma túy.",
        "Có thể thấy, hợp tác quốc tế của Văn phòng được triển khai chặt chẽ trên ba phương diện: duy trì cơ chế song phương thường xuyên, chủ động đóng góp vào các cơ chế đa phương, và đưa hợp tác đi vào giải quyết hiệu quả các vụ việc thực tiễn. Trước xu thế tội phạm xuyên biên giới ngày càng phức tạp, hợp tác quốc tế đã trở thành nền tảng để lực lượng Văn phòng Cơ quan Cảnh sát điều tra tiếp tục đổi mới, nâng cao vị thế và đáp ứng yêu cầu bảo vệ an ninh quốc gia, trật tự, an toàn xã hội trong tình hình mới."
    ].join("\n\n"),
    p40_41: [
        "Kính thưa các đồng chí!",
        "Trải qua 75 năm xây dựng, chiến đấu và trưởng thành, mỗi chặng đường của lực lượng Văn phòng Cơ quan Cảnh sát điều tra đều in đậm lòng trung thành, bản lĩnh, trí tuệ và sự hy sinh thầm lặng của bao thế hệ cán bộ, chiến sĩ dưới sự lãnh đạo sâu sát của Đảng, Nhà nước, Đảng ủy Công an Trung ương và lãnh đạo Bộ Công an.",
        "Ngày 20/12/2026, tại Thủ đô Hà Nội, Bộ Công an long trọng tổ chức Lễ kỷ niệm 75 năm Ngày truyền thống lực lượng Văn phòng Cơ quan Cảnh sát điều tra. Buổi lễ vinh dự đón đồng chí Tô Lâm, Tổng Bí thư, Chủ tịch nước cùng các đồng chí lãnh đạo Đảng, Nhà nước, Quốc hội, Chính phủ, lãnh đạo Bộ Công an và đại diện các ban, bộ, ngành Trung ương đến dự, chúc mừng.",
        "Trình bày diễn văn tại buổi lễ, Trung tướng Trần Minh Tiến, Chánh Văn phòng, Phó Thủ trưởng Thường trực Cơ quan Cảnh sát điều tra Bộ Công an đã ôn lại chặng đường 75 năm từ những tổ chức Chấp pháp đầu tiên trong kháng chiến đến lực lượng hôm nay; dù mô hình tổ chức và tên gọi qua từng thời kỳ có thay đổi nhưng tinh thần trách nhiệm, bản lĩnh và sứ mệnh đấu tranh phòng, chống tội phạm luôn được kế thừa, phát huy.",
        "Phát biểu chỉ đạo tại buổi lễ, đồng chí Tô Lâm biểu dương những thành tích xuất sắc của lực lượng, đồng thời nhấn mạnh yêu cầu tiếp tục đổi mới mạnh mẽ tư duy, phương pháp công tác; khẳng định vững chắc vị thế là “trái tim”, “đầu não”, “hệ thần kinh trung ương” tham mưu, điều phối toàn diện công tác điều tra của lực lượng Cảnh sát nhân dân. Đồng chí đặt ra những định hướng chiến lược cho giai đoạn mới: chủ động nhận diện, dự báo chính xác tình hình tội phạm từ sớm, từ xa, từ cơ sở; kịp thời tham mưu hoàn thiện thể chế, pháp luật; nâng cao chất lượng điều tra bảo đảm khách quan, toàn diện, đúng pháp luật; đẩy mạnh chuyển đổi số trong tố tụng hình sự, làm chủ công nghệ và dữ liệu lớn; tăng cường hợp tác quốc tế và xây dựng lực lượng cách mạng, chính quy, tinh nhuệ, hiện đại.",
        "Đặc biệt, tại buổi lễ trọng đại này, lực lượng Văn phòng Cơ quan Cảnh sát điều tra vinh dự đón nhận Huân chương Hồ Chí Minh; đồng thời Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an được trao tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân. Đây là phần thưởng cao quý của Đảng, Nhà nước ghi nhận công lao to lớn, chiến công bền bỉ và niềm tự hào chung của các thế hệ lãnh đạo, chỉ huy, cán bộ, chiến sĩ qua các thời kỳ.",
        "Phát huy truyền thống Anh hùng Lực lượng vũ trang nhân dân, lực lượng Văn phòng Cơ quan Cảnh sát điều tra quyết tâm tiếp tục đoàn kết, đổi mới, giữ vững kỷ cương, thượng tôn pháp luật và nâng cao chất lượng tham mưu, hướng dẫn, kiểm tra, điều phối hoạt động điều tra. Với niềm tin, bản lĩnh và trách nhiệm được trao gửi, mỗi cán bộ, chiến sĩ hôm nay nguyện kế thừa xứng đáng truyền thống của thế hệ đi trước, hoàn thành xuất sắc mọi nhiệm vụ mà Đảng, Nhà nước và Nhân dân tin tưởng giao phó.",
        "75 năm tự hào – vững bước tương lai!"
    ].join("\n\n"),
    p45_46: [
        "Kính thưa các đồng chí!",
        "Trên hành trình xây dựng lực lượng Công an nhân dân chính quy, tinh nhuệ, hiện đại, phẩm chất người chiến sĩ không chỉ được tôi luyện qua những chiến công đấu tranh với tội phạm mà còn được khẳng định qua từng việc làm cụ thể vì Nhân dân. Hưởng ứng phong trào thi đua “Ba nhất: Kỷ luật nhất – Trung thành nhất – Gần dân nhất”, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an xác định đây là chuẩn mực định hướng nhận thức, hành động và trách nhiệm của mỗi cán bộ, chiến sĩ.",
        "Trong đó, kỷ luật nhất là giữ vững nguyên tắc, chấp hành nghiêm điều lệnh, quy trình công tác và đề cao vai trò nêu gương. Trung thành nhất là tuyệt đối trung thành với Đảng, Tổ quốc và Nhân dân, kiên định lý tưởng cách mạng cùng bản lĩnh chính trị. Còn gần dân nhất là gắn bó với cơ sở, lắng nghe, sẻ chia, chủ động bảo vệ quyền, lợi ích hợp pháp và lấy sự bình yên, hạnh phúc của Nhân dân làm mục tiêu phấn đấu.",
        "Những chuẩn mực ấy được thể hiện trước hết trong công tác xây dựng Đảng và xây dựng đơn vị đoàn kết, vững mạnh – từ việc bầu cử Ban Chấp hành Đảng ủy, phát huy dân chủ đến các buổi đối thoại giữa lãnh đạo đơn vị với đoàn viên, hội viên, tạo môi trường công tác kỷ cương, trách nhiệm. Cùng với đó, phong trào hiến máu nhân đạo tiếp tục lan tỏa nghĩa cử cao đẹp và tinh thần tương thân tương ái với cộng đồng.",
        "Đặc biệt, tinh thần vì Nhân dân phục vụ còn hiện hữu sinh động qua các hoạt động an sinh xã hội thiết thực: tặng quà, khám bệnh, cấp phát thuốc cho hộ nghèo, hộ cận nghèo và gia đình chính sách; xây dựng nhà Đại đoàn kết, mái ấm nghĩa tình giúp gia đình khó khăn; thăm hỏi, trao gửi yêu thương đến các em học sinh có hoàn cảnh đặc biệt. Mỗi công trình, mỗi phần quà tuy bình dị nhưng đong đầy nghĩa tình, góp phần cải thiện đời sống người dân và vun đắp niềm tin bền chặt với lực lượng Công an.",
        "Bởi bản lĩnh, nghiệp vụ là sức mạnh đấu tranh với tội phạm, còn sự tin yêu, ủng hộ của Nhân dân chính là nền tảng bền vững nhất. Phát huy truyền thống 75 năm xây dựng, chiến đấu và trưởng thành, mỗi cán bộ, chiến sĩ Văn phòng Cơ quan Cảnh sát điều tra tiếp tục nêu cao tinh thần “Kỷ luật nhất – Trung thành nhất – Gần dân nhất”, dựa vào Nhân dân để công tác và hết lòng phục vụ Nhân dân – lan tỏa hình ảnh người chiến sĩ Công an bản lĩnh, nhân văn, vì nước quên thân, vì dân phục vụ, xứng đáng với niềm tin yêu của Đảng, Nhà nước và Nhân dân!"
    ].join("\n\n"),
    p47_48: [
        "Kính thưa các đồng chí!",
        "Trên hành trình 75 năm xây dựng, chiến đấu và trưởng thành, truyền thống vẻ vang của Văn phòng Cơ quan Cảnh sát điều tra không chỉ được lưu giữ trong lịch sử mà còn được trao truyền, tiếp nối qua từng thế hệ. Nếu thế hệ đi trước đã bồi đắp truyền thống bằng lòng trung thành, bản lĩnh, trí tuệ và những chiến công thầm lặng, thì thế hệ hôm nay mang trọng trách kế thừa và viết tiếp những trang sử vẻ vang ấy.",
        "Nhận thức sâu sắc vai trò của lực lượng kế cận, Văn phòng Cơ quan Cảnh sát điều tra chú trọng phối hợp với Học viện Cảnh sát nhân dân nghiên cứu khoa học, trao đổi kinh nghiệm thực tiễn và đổi mới phương pháp đào tạo nghiệp vụ điều tra hình sự. Qua giảng dạy, hướng dẫn nghiên cứu, bảo vệ khóa luận, tọa đàm khoa học và hội thi nghiệp vụ, lý luận được gắn chặt với thực tiễn, trang bị cho học viên chuyên môn vững vàng, tư duy khoa học và bản lĩnh đáp ứng yêu cầu nhiệm vụ sau khi tốt nghiệp.",
        "Song hành với đào tạo nghiệp vụ là công tác giáo dục chính trị, tư tưởng và truyền thống tại các địa chỉ đỏ, lan tỏa những câu chuyện hy sinh, cống hiến của thế hệ đi trước, khơi dậy niềm tự hào và ý thức trách nhiệm của tuổi trẻ. Cùng với đó, các hoạt động nghiên cứu khoa học, tọa đàm chuyên môn bằng ngoại ngữ và giao lưu học thuật đã mở rộng tư duy độc lập, sáng tạo, nâng cao năng lực hội nhập để cán bộ trẻ tiếp cận tri thức và phương pháp điều tra hiện đại.",
        "Đặc biệt, các mô hình dân vận khéo kết hợp tuyên truyền pháp luật với phòng, chống tội phạm trên không gian mạng đã đưa kiến thức pháp luật đến gần người dân, nâng cao cảnh giác trước thủ đoạn lừa đảo trực tuyến; đồng thời giúp thế hệ trẻ trải nghiệm thực tiễn, rèn luyện ý thức gần dân, hiểu dân, trọng dân và biết dựa vào Nhân dân để hoàn thành nhiệm vụ.",
        "Tiếp bước truyền thống không chỉ là niềm tự hào mà còn là trách nhiệm thể hiện qua từng giờ học, công trình nghiên cứu và trải nghiệm thực tiễn. Phát huy truyền thống Anh hùng, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an quyết tâm tiếp tục chú trọng đào tạo đội ngũ cán bộ trẻ vững bản lĩnh chính trị, trong sáng về đạo đức, tinh thông nghiệp vụ, xây dựng lực lượng chính quy, tinh nhuệ, hiện đại – để ngọn lửa truyền thống 75 năm mãi được gìn giữ, lan tỏa và tỏa sáng trên những chặng đường phía trước!"
    ].join("\n\n")
};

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
    23: {
        badge: "Chương 3",
        title: "Chương 3: Chiến công, thành tích và đóng góp tiêu biểu",
        subtitle: "Những chuyên án, đại án tiêu biểu khẳng định bản lĩnh và tinh thần thượng tôn pháp luật của lực lượng Cảnh sát điều tra",
        transcript: ""
    },
    24: {
        badge: "Trang sách số 19",
        title: "Chuyên án K596 – Khánh Trắng (1996 – 1997)",
        subtitle: "Đấu tranh triệt phá băng đảng xã hội đen Dương Văn Khánh (Khánh Trắng) tại Hà Nội (Video tư liệu YouTube)",
        youtubeId: "YwG4BumQGfA",
        youtubeUrl: "https://www.youtube.com/live/YwG4BumQGfA?si=dv_dRa3AVDZirAoQ",
        transcript: "Trang trưng bày số 19 tái hiện Chuyên án K596 – Khánh Trắng (1996 – 1997): lực lượng Cảnh sát điều tra thu thập hồ sơ, đấu tranh triệt phá băng đảng xã hội đen do Dương Văn Khánh cầm đầu tại Hà Nội và phiên tòa xét xử năm 1997. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    25: {
        badge: "Trang sách số 20",
        title: "Chuyên án Z501 – Năm Cam (2001 – 2003)",
        subtitle: "Chuyên án đặc biệt lớn triệt phá tổ chức tội phạm của Trương Văn Cam (Năm Cam) và đồng bọn (Video tư liệu YouTube)",
        youtubeId: "elGYNbGjwMg",
        youtubeUrl: "https://youtu.be/elGYNbGjwMg?si=32b9Zre0omuM9v_q",
        transcript: "Trang trưng bày số 20 tái hiện Chuyên án Z501 – Năm Cam (2001 – 2003) dưới sự chỉ đạo của Trung tướng Nguyễn Việt Thành, đưa hơn 150 bị cáo ra trước vành móng ngựa. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    26: {
        badge: "Trang sách số 21",
        title: "Vụ án Lã Thị Kim Oanh (2002 – 2003)",
        subtitle: "Vụ án tham ô, cố ý làm trái tại Bộ Nông nghiệp và Phát triển nông thôn (Video tư liệu YouTube)",
        youtubeId: "E8CfXsypdmE",
        youtubeUrl: "https://youtube.com/shorts/E8CfXsypdmE?si=_p-raWoNAWBGsm2n",
        transcript: "Trang trưng bày số 21 tái hiện quá trình điều tra, thẩm vấn và xét xử bị cáo Lã Thị Kim Oanh cùng các bị cáo liên quan tại Bộ Nông nghiệp và Phát triển nông thôn (2002 – 2003). Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    27: {
        badge: "Trang sách số 22",
        title: "Vụ án PMU18 (2006 – 2018)",
        subtitle: "Điều tra vụ án đánh bạc, cố ý làm trái và tham ô tài sản tại Ban Quản lý các dự án PMU18 (Video tư liệu YouTube)",
        youtubeId: "IF-lIxPRD2c",
        youtubeUrl: "https://www.youtube.com/watch?v=IF-lIxPRD2c",
        transcript: "Trang trưng bày số 22 tái hiện vụ án PMU18 (2006 – 2018) liên quan đến Bùi Tiến Dũng (Dũng “con”), Tổng Giám đốc Ban Quản lý các dự án PMU18 thuộc Bộ Giao thông Vận tải. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    28: {
        badge: "Trang sách số 23",
        title: "Bài học về kỷ luật, bảo mật và trách nhiệm của cán bộ điều tra",
        subtitle: "Phiên tòa ngày 15/10/2008 liên quan quá trình xử lý thông tin vụ PMU18 (Video tư liệu YouTube)",
        youtubeId: "IF-lIxPRD2c",
        youtubeUrl: "https://www.youtube.com/watch?v=IF-lIxPRD2c",
        transcript: "Trang trưng bày số 23 nêu bài học sâu sắc về kỷ luật, bảo mật thông tin và trách nhiệm nghề nghiệp của cán bộ điều tra qua phiên tòa xét xử ngày 15/10/2008. Mời các đồng chí xem video tư liệu ngay phía trên."
    },
    29: {
        badge: "Trang sách số 24",
        title: "Vụ án Trịnh Xuân Thanh – Đinh La Thăng (2017 – 2018)",
        subtitle: "Điều tra, truy nã quốc tế và xét xử bị cáo Trịnh Xuân Thanh tại PVC – Tập đoàn Dầu khí Quốc gia (Video tư liệu YouTube)",
        youtubeId: "XikbTUr78YU",
        youtubeUrl: "https://youtu.be/XikbTUr78YU?si=c6fpH0GQm0CbR-OI",
        transcript: "Trang trưng bày số 24 tái hiện quá trình điều tra, truy nã quốc tế và xét xử bị cáo Trịnh Xuân Thanh (Nguyên Chủ tịch HĐQT Tổng công ty CP Xây lắp Dầu khí Việt Nam PVC). Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    30: {
        badge: "Trang sách số 25",
        title: "Vụ án Trịnh Xuân Thanh – Đinh La Thăng (2017 – 2018) (tiếp)",
        subtitle: "Điều tra, khám xét và xét xử bị cáo Đinh La Thăng liên quan các sai phạm kinh tế tại PVN (Video tư liệu YouTube)",
        youtubeId: "XikbTUr78YU",
        youtubeUrl: "https://youtu.be/XikbTUr78YU?si=c6fpH0GQm0CbR-OI",
        transcript: "Trang trưng bày số 25 tiếp tục tái hiện quá trình điều tra, dẫn giải và xét xử bị cáo Đinh La Thăng liên quan sai phạm kinh tế tại PVN và Dự án Nhiệt điện Thái Bình 2. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    31: {
        badge: "Trang sách số 26",
        title: "Vụ án Nguyễn Thành Tài (2018)",
        subtitle: "Sai phạm đấu thầu dự án tại khu đất vàng số 8–12 Lê Duẩn, Quận 1, TP. Hồ Chí Minh (Video tư liệu YouTube)",
        youtubeId: "65en8b9vuTc",
        youtubeUrl: "https://youtube.com/shorts/65en8b9vuTc?si=rPz0p4yFAhvh2AQI",
        transcript: "Trang trưng bày số 26 tái hiện vụ án Nguyễn Thành Tài (Nguyên Phó Chủ tịch UBND TP. HCM) về sai phạm tại khu đất số 8–12 Lê Duẩn, Quận 1, TP. Hồ Chí Minh. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    32: {
        badge: "Trang sách số 27",
        title: "Vụ án Vũ “Nhôm” (2017 – 2020)",
        subtitle: "Điều tra, truy nã quốc tế và xét xử Phan Văn Anh Vũ liên quan đất công tại Đà Nẵng và TP. HCM (Video tư liệu YouTube)",
        youtubeId: "s0RabBlKmzk",
        youtubeUrl: "https://youtu.be/s0RabBlKmzk?si=9qtCj7zzE_qhAfhw",
        transcript: "Trang trưng bày số 27 tái hiện vụ án Phan Văn Anh Vũ (Vũ “Nhôm”), quyết định truy nã, việc tạm giữ và trục xuất từ Singapore cùng phiên tòa xét xử. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    33: {
        badge: "Trang sách số 28",
        title: "Vụ án Trịnh Văn Quyết FLC (2022)",
        subtitle: "Điều tra hành vi thao túng thị trường chứng khoán và lừa đảo chiếm đoạt tài sản tại Tập đoàn FLC (Video tư liệu YouTube)",
        youtubeId: "YfrTYDHW5L8",
        youtubeUrl: "https://youtu.be/YfrTYDHW5L8?si=xLsJz8K6ISv5-QMS",
        transcript: "Trang trưng bày số 28 tái hiện quá trình khám xét, thu giữ tài liệu điện tử và xét xử Trịnh Văn Quyết (Nguyên Chủ tịch HĐQT Công ty CP Tập đoàn FLC). Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    34: {
        badge: "Trang sách số 29",
        title: "Vụ án Kẹo Kera (2025)",
        subtitle: "Điều tra hành vi lừa dối khách hàng liên quan kẹo rau củ Kera (Video tư liệu YouTube)",
        youtubeId: "XBuJKFnEx1o",
        youtubeUrl: "https://youtu.be/XBuJKFnEx1o?si=Zrke4AGE2xqXgNaN",
        transcript: "Trang trưng bày số 29 tái hiện quá trình kiểm nghiệm, bắt giữ, thu giữ tang vật và xét xử sơ thẩm vụ án Kẹo Kera (2025) về hành vi lừa dối khách hàng. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    35: {
        badge: "Trang sách số 30",
        title: "Vụ án Rance Pharma, Hacofood (2025)",
        subtitle: "Đấu tranh, kiểm kê, niêm phong tang vật và làm rõ đường dây sản xuất, tiêu thụ sữa giả (Video tư liệu YouTube)",
        youtubeId: "4ZeivN9_Iv8",
        youtubeUrl: "https://youtu.be/4ZeivN9_Iv8?si=Wp9rm_rimzwSn-f4",
        transcript: "Trang trưng bày số 30 tái hiện vụ án Rance Pharma, Hacofood (2025) với hoạt động kiểm kê, niêm phong tang vật và làm việc với các đối tượng liên quan đường dây sữa giả. Mời các đồng chí xem video tư liệu vụ án ngay phía trên."
    },
    36: {
        badge: "Trang sách số 31",
        title: "Đấu tranh với tội phạm ma túy và các đường dây tội phạm xuyên quốc gia",
        subtitle: "Phối hợp INTERPOL, bắt giữ và bàn giao đối tượng truy nã quốc tế, triệt phá đường dây ma túy",
        audioSrc: "./assets/audio/page-36.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trong đấu tranh phòng, chống tội phạm ma túy và tội phạm xuyên quốc gia, trước phương thức hoạt động ngày càng tinh vi, lực lượng Cảnh sát điều tra không chỉ bắt giữ người trực tiếp phạm tội mà còn kiên quyết truy xét toàn bộ đường dây, làm rõ từng mắt xích và truy tìm kẻ cầm đầu bỏ trốn ra nước ngoài.",
            "Trên mặt trận hợp tác quốc tế, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an giữ vai trò đầu mối quan trọng thông qua Văn phòng INTERPOL Việt Nam – đơn vị trực thuộc phụ trách hướng dẫn, đôn đốc phòng, chống tội phạm có yếu tố nước ngoài và kết nối hợp tác trong khuôn khổ INTERPOL, ASEANAPOL cùng cơ quan thực thi pháp luật các nước. Nhờ cơ chế trao đổi thông tin, xác minh và phối hợp đồng bộ này, lực lượng chức năng đã vượt qua rào cản địa lý và khác biệt pháp lý để truy tìm, hỗ trợ bắt giữ, tiếp nhận nhiều đối tượng truy nã, không để tội phạm lợi dụng biên giới trốn tránh pháp luật.",
            "Song hành với hợp tác quốc tế, lực lượng tại địa phương cũng trực tiếp triệt phá nhiều đường dây, tụ điểm ma túy phức tạp. Tiêu biểu, khoảng 4 giờ sáng ngày 06/12/2017, thực hiện chuyên án 12M-2017, Văn phòng Cơ quan Cảnh sát điều tra Công an tỉnh Hải Dương đã bắt giữ Trương Thị Thạch trên quốc lộ 10, đoạn Quý Cao, huyện Tứ Kỳ khi vận chuyển ma túy từ Thanh Hóa qua Hải Dương về Hải Phòng tiêu thụ; thu giữ 3 bánh heroin, gần 2 ki-lô-gam ma túy đá và 2.000 viên ma túy tổng hợp.",
            "Cũng tại Hải Dương, từ việc bắt quả tang Trịnh Ngọc Hồi mua bán trái phép chất ma túy, đơn vị đã mở rộng điều tra, làm rõ kẻ đứng sau điều hành là Lý Hoàng Cung. Dù đối tượng chống trả quyết liệt nhằm bỏ trốn, lực lượng Công an vẫn kịp thời bắt giữ và khám xét khẩn cấp nơi ở của Cung, minh chứng rõ nét cho quyết tâm bóc gỡ tận gốc các đường dây tội phạm.",
            "Từ điều phối hợp tác quốc tế đến trực tiếp phá án tại cơ sở, những chiến công ấy tiếp tục khẳng định vai trò nòng cốt của lực lượng Văn phòng Cơ quan Cảnh sát điều tra trong bảo vệ cuộc sống bình yên của Nhân dân; đồng thời đặt ra yêu cầu không ngừng đổi mới phương thức, nâng cao năng lực nghiệp vụ trước những thách thức mới!"
        ].join("\n\n")
    },
    37: {
        badge: "Trang sách số 32",
        title: "Đấu tranh với tội phạm trên không gian mạng",
        subtitle: "Triệt phá đường dây cho vay lãi nặng xuyên quốc gia trên 600 tỷ đồng và lừa đảo chiếm đoạt tài sản online",
        audioSrc: "./assets/audio/page-37.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Bước vào thời kỳ chuyển đổi số, không gian mạng đang trở thành địa bàn hoạt động của nhiều loại tội phạm với thủ đoạn ngày càng tinh vi. Từ cho vay lãi nặng trực tuyến, lừa đảo qua mạng đến việc núp bóng doanh nghiệp và ứng dụng công nghệ, nhiều đường dây được vận hành có tổ chức, sử dụng hệ thống tài khoản, nền tảng trung gian để che giấu dấu vết. Thực tiễn đó đòi hỏi lực lượng điều tra vừa phát huy kinh nghiệm truyền thống, vừa làm chủ kỹ năng phân tích dữ liệu điện tử, truy vết dòng tiền và phối hợp liên địa bàn, xuyên quốc gia.",
            "Tiêu biểu là chuyên án đấu tranh với tổ chức cho vay lãi nặng xuyên quốc gia do Văn phòng Cơ quan Cảnh sát điều tra Công an tỉnh Thanh Hóa phát hiện trong năm 2026. Tổ chức này chịu sự điều hành từ nước ngoài, đặt máy chủ ở nước ngoài và triển khai tại Việt Nam thông qua nhiều doanh nghiệp có tư cách pháp nhân riêng, chia nhau các khâu từ tư vấn, cho vay, xử lý phần mềm đến thu phí và mua bán nợ. Trên nền tảng website Moneyveo.vn và ứng dụng EVO Moneyveo, các đối tượng lách luật bằng cách ghi lãi suất hợp đồng khoảng 18,25% mỗi năm, nhưng buộc khách hàng ký thêm hợp đồng dịch vụ với hàng loạt khoản phí như tư vấn tài chính, xử lý dữ liệu, lưu trữ thông tin và quản lý khoản vay. Cộng dồn lãi và phí thực tế lên tới hơn 1.000% mỗi năm. Riêng hai năm 2025 và 2026, Công ty trách nhiệm hữu hạn Moneyveo Việt Nam đã giải ngân hơn 1.900 tỷ đồng trên cả nước, ước tính thu lợi bất chính khoảng 600 tỷ đồng.",
            "Ngày 01/12/2026, Ban chuyên án Công an tỉnh Thanh Hóa phối hợp với Công an Thành phố Hồ Chí Minh đồng loạt khám xét cơ sở của công ty tại Thành phố Hồ Chí Minh, bắt giữ, triệu tập hơn 80 đối tượng và thu giữ hơn 80 máy tính cùng nhiều dữ liệu điện tử. Đến ngày 10/12/2026, Cơ quan Cảnh sát điều tra Công an tỉnh Thanh Hóa đã khởi tố vụ án, khởi tố bị can và bắt tạm giam các đối tượng cầm đầu về tội Cho vay lãi nặng trong giao dịch dân sự, đồng thời tiếp tục truy vết dòng tiền và mở rộng điều tra.",
            "Tại Quảng Ninh, Văn phòng Cơ quan Cảnh sát điều tra Công an tỉnh cũng xác lập chuyên án đấu tranh với nhóm đối tượng lừa đảo chiếm đoạt tài sản qua mạng xã hội và ứng dụng nhắn tin. Một mặt, chúng giả danh nhân viên ngân hàng, công ty tài chính, quảng cáo vay vốn giải ngân nhanh, không cần thế chấp để yêu cầu bị hại chuyển trước các loại phí hồ sơ, bảo hiểm hay xác minh tài khoản rồi cắt liên lạc. Mặt khác, chúng dựng chiêu trò “săn sale” thiết bị điện tử giá rẻ trên sàn thương mại điện tử bằng ảnh hàng thật, hóa đơn giả và hội thoại dàn dựng, rồi chiếm đoạt tiền đặt cọc hoặc tiền thanh toán trước của người mua. Ngày 21/05/2026, Cơ quan Cảnh sát điều tra Công an tỉnh Quảng Ninh đã khởi tố bị can và bắt tạm giam Lê Minh Đạt cùng Trình Xuân Đông Thành về tội Lừa đảo chiếm đoạt tài sản.",
            "Hai chuyên án tại Thanh Hóa và Quảng Ninh cho thấy tội phạm công nghệ cao đang triệt để khai thác độ phủ rộng, tốc độ giao dịch nhanh và tính ẩn danh của môi trường số. Điều này đặt ra yêu cầu lực lượng điều tra phải kịp thời thu thập, bảo quản chứng cứ điện tử, truy vết dòng tiền, làm rõ kẻ điều hành phía sau và phối hợp đồng bộ từ trong nước đến quốc tế.",
            "Qua đó, hệ lực lượng Văn phòng Cơ quan Cảnh sát điều tra tiếp tục khẳng định vai trò vừa trực tiếp phá án tại cơ sở, vừa tham mưu, hướng dẫn và điều phối nghiệp vụ trong những vụ án phức tạp, phạm vi rộng. Làm chủ công nghệ, nhạy bén thích ứng với phương thức phạm tội mới chính là bản lĩnh của người cán bộ điều tra trong kỷ nguyên số, góp phần bảo vệ vững chắc quyền và lợi ích hợp pháp của Nhà nước, tổ chức và Nhân dân."
        ].join("\n\n")
    },
    38: {
        badge: "Trang sách số 33",
        title: "Hiệp đồng, phối hợp trong điều tra tội phạm",
        subtitle: "Phối hợp cùng Bộ Quốc phòng, Thanh tra Chính phủ, Viện kiểm sát nhân dân tối cao, Tòa án nhân dân tối cao và các cục nghiệp vụ",
        audioSrc: "./assets/audio/page-38.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Bên cạnh bản lĩnh và trình độ nghiệp vụ của từng đơn vị, yếu tố có ý nghĩa đặc biệt quan trọng quyết định chất lượng công tác điều tra hình sự chính là sự hiệp đồng, phối hợp chặt chẽ giữa Cơ quan Cảnh sát điều tra với các cơ quan, lực lượng chức năng trong và ngoài ngành Công an. Thực tiễn cho thấy, những vụ án nghiêm trọng, phức tạp liên quan đến nhiều địa bàn và nhiều lĩnh vực như kinh tế, tài chính, đất đai hay giám định chuyên môn không thể giải quyết hiệu quả nếu chỉ dựa vào một đơn vị độc lập.",
            "Trong phối hợp liên ngành, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an giữ vai trò tham mưu, hướng dẫn và kết nối hoạt động giữa Cơ quan Cảnh sát điều tra với Bộ Quốc phòng, Thanh tra Chính phủ, Tòa án nhân dân tối cao, Viện kiểm sát nhân dân tối cao và các cơ quan tư pháp. Thông qua các quy chế, cơ chế phối hợp, từng cơ quan phát huy đúng chức năng, thẩm quyền: phối hợp với Viện kiểm sát bảo đảm hoạt động tố tụng tuân thủ pháp luật và kịp thời tháo gỡ vướng mắc; phối hợp với Tòa án trong chuyển giao hồ sơ, giải quyết vụ án đúng trình tự; và phối hợp với các cơ quan thanh tra, kiểm toán, quản lý chuyên ngành để xác minh các vấn đề về tài chính, đất đai, tài sản công.",
            "Bên cạnh đó, sự hiệp đồng giữa các lực lượng nghiệp vụ trong ngành Công an trực tiếp tạo nên sức mạnh hỗ trợ đắc lực cho công tác điều tra. Lực lượng Kỹ thuật hình sự đồng hành từ khâu khám nghiệm hiện trường, thu thập dấu vết, vật chứng đến giám định sinh học, vân tay, cơ học và tài liệu, giúp xác định phương thức gây án và kiểm chứng lời khai. Lực lượng Cảnh sát giao thông hỗ trợ xác minh phương tiện, người điều khiển và hành trình di chuyển trong các vụ tai nạn giao thông, vận chuyển hàng cấm hay ma túy. Đồng thời, tùy tính chất vụ án, cơ quan điều tra còn phối hợp chặt chẽ với các lực lượng nghiệp vụ khác trong công tác trinh sát, truy tìm tang vật, truy xét dòng tiền và giám định dữ liệu điện tử. Khi thế mạnh chuyên môn của từng lực lượng được kết nối đồng bộ, cơ quan điều tra sẽ có cái nhìn toàn diện và hạn chế tối đa khoảng trống trong đánh giá chứng cứ.",
            "Kính thưa các đồng chí!",
            "Sự phối hợp nhịp nhàng ấy không chỉ rút ngắn thời gian xác minh và nâng cao chất lượng chứng cứ, mà quan trọng hơn là bảo đảm nguyên tắc thượng tôn pháp luật – xử lý đúng người, đúng tội, đúng pháp luật, không bỏ lọt tội phạm và không làm oan người vô tội. Với vai trò đầu mối tham mưu, hướng dẫn, điều hòa và kết nối thường xuyên cho toàn hệ lực lượng, Văn phòng Cơ quan Cảnh sát điều tra tiếp tục củng cố nền tảng hiệp đồng vững chắc, hướng tới mục tiêu bảo vệ công lý, giữ vững an ninh, trật tự và quyền, lợi ích hợp pháp của Nhà nước, tổ chức và Nhân dân trong tình hình mới!"
        ].join("\n\n")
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
        transcript: sharedTranscripts.p34_36
    },
    41: {
        badge: "Trang sách số 35",
        title: "Bảng vàng thi đua (tiếp)",
        subtitle: "Lễ kỷ niệm 65 năm Ngày truyền thống lực lượng Văn phòng Cơ quan Cảnh sát điều tra (2016) (Audio chung trang 34, 35, 36)",
        audioSrc: "./assets/audio/page-40.mp3",
        transcript: sharedTranscripts.p34_36
    },
    42: {
        badge: "Trang sách số 36",
        title: "Bảng vàng thi đua (tiếp)",
        subtitle: "Cờ thi đua của Chính phủ (2021) và Huân chương Chiến công hạng Nhất tặng Phòng 3 (2025) (Audio chung trang 34, 35, 36)",
        audioSrc: "./assets/audio/page-40.mp3",
        transcript: sharedTranscripts.p34_36
    },
    43: {
        badge: "Trang sách số 37",
        title: "Lễ khánh thành trụ sở mới",
        subtitle: "Lễ cắt nóc (02/2025) và Lễ khánh thành, gắn biển Trụ sở Cơ quan Cảnh sát điều tra Bộ Công an",
        audioSrc: "./assets/audio/page-43.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Khép lại hành trình nhìn lại 75 năm xây dựng, chiến đấu và trưởng thành, xin kính mời các đồng chí hướng tới một dấu mốc có ý nghĩa đặc biệt trong tiến trình phát triển của lực lượng, đó là công trình Trụ sở Cơ quan Cảnh sát điều tra Bộ Công an. Đây không chỉ là công trình hiện đại về quy mô, kiến trúc mà còn thể hiện sự quan tâm sâu sắc của Đảng ủy Công an Trung ương và lãnh đạo Bộ Công an trong chiến lược xây dựng lực lượng Công an nhân dân chính quy, tinh nhuệ, hiện đại, đáp ứng yêu cầu bảo đảm an ninh, trật tự trong tình hình mới.",
            "Được khởi công ngày 16/08/2024 tại xã Tam Hưng, thành phố Hà Nội trên tổng diện tích 10,3 héc-ta, dự án được quy hoạch đồng bộ với nhiều hạng mục quan trọng gồm tòa nhà văn phòng, Trung tâm kiểm định môi trường, khu doanh trại, nhà ăn, khu trực ban tiếp dân cùng hệ thống hạ tầng kỹ thuật và các công trình phụ trợ. Với tinh thần thi công khẩn trương, khoa học và quyết liệt, sau gần 12 tháng, công trình đã hoàn thành 100% khối lượng theo thiết kế, vượt tiến độ 242 ngày so với kế hoạch, bảo đảm các yêu cầu về chất lượng, kỹ thuật, mỹ thuật và an toàn.",
            "Ngày 09/08/2025, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an long trọng tổ chức Lễ khánh thành và gắn biển công trình. Tham dự buổi lễ có đồng chí Nguyễn Duy Ngọc, khi đó là Ủy viên Bộ Chính trị, Bí thư Trung ương Đảng, Chủ nhiệm Ủy ban Kiểm tra Trung ương; các đồng chí Thứ trưởng Bộ Công an cùng đại diện lãnh đạo các đơn vị, địa phương. Tại buổi lễ, các đại biểu đã thực hiện nghi thức cắt băng khánh thành, gắn biển công trình, tham quan các hạng mục và trồng cây lưu niệm trong khuôn viên trụ sở.",
            "Giá trị lâu dài của công trình nằm ở tầm nhìn quy hoạch đồng bộ, tạo dựng môi trường làm việc tập trung, chuyên nghiệp, phục vụ hiệu quả công tác tiếp dân, giải quyết vụ án, ứng dụng khoa học, công nghệ, chuyển đổi số và hiện đại hóa phương thức chỉ huy, điều hành, hiệp đồng giữa các đơn vị. Tuy nhiên, giá trị lớn nhất của một trụ sở hiện đại vẫn được khẳng định bằng chất lượng công tác và sự trưởng thành của đội ngũ cán bộ, chiến sĩ. Từ nền tảng cơ sở vật chất mới, mỗi cán bộ, chiến sĩ càng nêu cao trách nhiệm đổi mới tư duy, làm chủ công nghệ, giữ vững kỷ luật, kỷ cương và phát huy tinh thần đoàn kết, tận tụy, quyết tâm tiếp tục rèn luyện phẩm chất người Công an cách mạng, hoàn thành xuất sắc mọi nhiệm vụ mà Đảng, Nhà nước và Nhân dân tin tưởng giao phó."
        ].join("\n\n")
    },
    44: {
        badge: "Trang sách số 38",
        title: "Hội nhập quốc tế — Hội nghị INTERPOL Việt Nam – Hàn Quốc",
        subtitle: "Hội nghị INTERPOL song phương Việt Nam – Hàn Quốc lần thứ 8 tại Hà Nội (Audio chung trang 38 & 39)",
        audioSrc: "./assets/audio/page-44.mp3",
        transcript: sharedTranscripts.p38_39
    },
    45: {
        badge: "Trang sách số 39",
        title: "Hội nhập quốc tế — Hợp tác ASEANPOL & INTERPOL",
        subtitle: "Tập huấn Sĩ quan Cảnh sát cấp cao ASEAN, Hội nghị ASEANPOL và bàn giao đối tượng truy nã quốc tế (Audio chung trang 38 & 39)",
        audioSrc: "./assets/audio/page-44.mp3",
        transcript: sharedTranscripts.p38_39
    },
    46: {
        badge: "Trang sách số 40",
        title: "Dấu ấn 75 năm",
        subtitle: "Lễ kỷ niệm 75 năm Ngày truyền thống lực lượng Văn phòng Cơ quan Cảnh sát điều tra, Bộ Công an (Audio chung trang 40 & 41)",
        audioSrc: "./assets/audio/page-46.mp3",
        transcript: sharedTranscripts.p40_41
    },
    47: {
        badge: "Trang sách số 41",
        title: "Dấu ấn 75 năm (tiếp)",
        subtitle: "Phát biểu chỉ đạo của Tổng Bí thư, Chủ tịch nước Tô Lâm và Lễ trao danh hiệu Anh hùng LLVTND (Audio chung trang 40 & 41)",
        audioSrc: "./assets/audio/page-46.mp3",
        transcript: sharedTranscripts.p40_41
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
        transcript: [
            "Kính thưa các đồng chí!",
            "Trên hành trình 75 năm xây dựng, chiến đấu và trưởng thành, điểm tựa tinh thần luôn được các thế hệ cán bộ, chiến sĩ Văn phòng Cơ quan Cảnh sát điều tra gìn giữ, phát huy chính là truyền thống vẻ vang của lực lượng Công an nhân dân, được soi đường bởi tư tưởng, đạo đức, phong cách Hồ Chí Minh – đặc biệt là Sáu điều Bác Hồ kính yêu căn dặn.",
            "Ngày 11/03/1948, trong thư gửi đồng chí Hoàng Mai, Giám đốc Công an Khu 12, Chủ tịch Hồ Chí Minh đã nêu Sáu điều về “Tư cách người Công an cách mệnh”: đối với tự mình phải cần, kiệm, liêm, chính; đối với đồng sự phải thân ái giúp đỡ; đối với Chính phủ phải tuyệt đối trung thành; đối với Nhân dân phải kính trọng, lễ phép; đối với công việc phải tận tụy; đối với địch phải cương quyết, khôn khéo. Trải qua mọi thời kỳ cách mạng, những lời dạy giản dị mà sâu sắc ấy luôn là chuẩn mực để mỗi cán bộ, chiến sĩ tự soi, tự sửa và không ngừng rèn luyện.",
            "Đối với lực lượng Văn phòng Cơ quan Cảnh sát điều tra, học tập và thực hiện Sáu điều Bác Hồ dạy không chỉ là tu dưỡng đạo đức mà phải được thể hiện cụ thể trong từng nhiệm vụ chuyên môn. Đó là lòng trung thành tuyệt đối với Đảng, Tổ quốc và Nhân dân; là tinh thần tận tụy, khách quan, thận trọng, chính xác trong tham mưu, hướng dẫn, kiểm tra và điều phối hoạt động điều tra; là sự kiên quyết, khôn khéo trong đấu tranh phòng, chống tội phạm và ý thức nghiêm túc chấp hành pháp luật. Bởi mỗi hoạt động nghiệp vụ đều gắn trực tiếp với yêu cầu thực thi pháp luật nghiêm minh và bảo vệ quyền, lợi ích hợp pháp của tổ chức, cá nhân.",
            "75 năm đã qua, dù bối cảnh đất nước đổi mới và phương thức phạm tội ngày càng tinh vi, phức tạp, lời dạy của Bác vẫn vẹn nguyên giá trị soi đường. Vững vàng từ truyền thống để kiên định trước thử thách, lấy lời dạy của Bác làm nền tảng tu dưỡng và lấy niềm tin của Nhân dân làm mục tiêu phấn đấu – đó chính là cội nguồn sức mạnh để lực lượng Văn phòng Cơ quan Cảnh sát điều tra tiếp tục xây dựng đội ngũ trong sạch, vững mạnh, chính quy, tinh nhuệ, hiện đại, xứng đáng với niềm tin yêu của Đảng, Nhà nước và Nhân dân!"
        ].join("\n\n")
    },
    50: {
        badge: "Trang sách số 43",
        title: "Bứt phá bằng trí tuệ",
        subtitle: "Ứng dụng phần mềm điều tra hình sự hiện đại, phòng thí nghiệm và hợp tác quốc tế INTERPOL, ASEANPOL",
        audioSrc: "./assets/audio/page-50.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Kế thừa truyền thống vẻ vang qua 75 năm xây dựng, chiến đấu và trưởng thành, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an luôn xác định: muốn đáp ứng yêu cầu trong tình hình mới, phải không ngừng đổi mới tư duy, phát huy trí tuệ và làm chủ khoa học, công nghệ. Trong bối cảnh chuyển đổi số sâu rộng và cuộc Cách mạng công nghiệp lần thứ tư, khi tội phạm ngày càng lợi dụng không gian mạng để gây án và che giấu dấu vết, mỗi cán bộ điều tra không chỉ cần bản lĩnh chính trị, kinh nghiệm thực tiễn mà còn phải có tư duy khoa học cùng năng lực ứng dụng công nghệ hiện đại.",
            "Nhận thức rõ yêu cầu đó, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an đã chủ động nghiên cứu, ứng dụng công nghệ thông tin nhằm chuẩn hóa quy trình, kết nối dữ liệu và đổi mới phương thức chỉ đạo, hướng dẫn, kiểm tra, điều phối trong toàn lực lượng. Dấu ấn tiêu biểu là việc triển khai phần mềm Điều tra hình sự gắn với tập huấn tại Công an các đơn vị, địa phương, trong đó có hoạt động hướng dẫn trực tiếp cho lực lượng Công an cấp xã tại tỉnh Lào Cai. Bước đi thiết thực này đã đưa công nghệ số đến gần thực tiễn cơ sở, bảo đảm sự thống nhất trong quản lý và phối hợp điều tra từ cấp cơ sở đến cấp Bộ.",
            "Không chỉ đổi mới công tác quản lý, các phần mềm chuyên dụng, phương tiện kỹ thuật hiện đại và phương pháp phân tích dữ liệu còn hỗ trợ đắc lực cho việc thu thập, đánh giá chứng cứ điện tử và dữ liệu số, nâng cao tính khách quan, chính xác trong điều tra. Bên cạnh đó, thông qua hợp tác quốc tế, hội nghị và hội thảo chuyên môn, lực lượng chủ động tiếp thu thành tựu khoa học tiên tiến của thế giới để ứng phó hiệu quả với tội phạm công nghệ cao và tội phạm xuyên quốc gia.",
            "Tuy nhiên, công nghệ chỉ thực sự phát huy hiệu quả khi được vận hành bởi những con người có tri thức, bản lĩnh và trách nhiệm. Vì vậy, cùng với đầu tư kỹ thuật, đơn vị luôn chú trọng đào tạo kỹ năng công nghệ thông tin và phân tích dữ liệu, để mỗi cán bộ, chiến sĩ vận dụng công nghệ một cách khoa học, an toàn, đúng pháp luật.",
            "Bứt phá bằng trí tuệ, đổi mới bằng khoa học, công nghệ trên nền tảng truyền thống 75 năm là con đường tất yếu để xây dựng lực lượng Văn phòng Cơ quan Cảnh sát điều tra chính quy, tinh nhuệ, hiện đại – quyết tâm vững bước vào tương lai, bảo vệ Đảng, Nhà nước, giữ vững an ninh, trật tự và cuộc sống bình yên, hạnh phúc của Nhân dân!"
        ].join("\n\n")
    },
    51: {
        badge: "Trang sách số 44",
        title: "Nòng cốt xây dựng xã hội không tội phạm",
        subtitle: "Bám dân, bám cơ sở, mô hình camera an ninh cộng đồng và tuyên truyền pháp luật tại trường học",
        audioSrc: "./assets/audio/page-51.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Trong sự nghiệp bảo vệ an ninh, trật tự, mục tiêu cao nhất không chỉ là điều tra, xử lý nghiêm minh hành vi vi phạm pháp luật, mà quan trọng hơn là chủ động phòng ngừa từ sớm, từ xa, từng bước loại trừ nguyên nhân, điều kiện phát sinh tội phạm, giữ gìn cuộc sống bình yên cho Nhân dân.",
            "Quán triệt chỉ đạo của đồng chí Tô Lâm, Tổng Bí thư, Chủ tịch nước tại Lễ kỷ niệm 75 năm Ngày truyền thống, lực lượng Cảnh sát điều tra đi đầu trong cả đấu tranh lẫn phòng ngừa xã hội. Trên cơ sở nắm chắc tình hình, dự báo nguy cơ và làm rõ nguyên nhân phát sinh tội phạm, lực lượng kịp thời tham mưu cấp ủy, chính quyền phối hợp các ban, ngành, đoàn thể triển khai giải pháp căn cơ, sát từng địa bàn, đối tượng.",
            "Tại cơ sở, công tác phòng ngừa được cụ thể hóa bằng những hoạt động gần dân, sát dân: bám địa bàn tuyên truyền, vận động Nhân dân nâng cao cảnh giác, tố giác tội phạm; phát huy mô hình camera an ninh cộng đồng; đồng thời phối hợp nhà trường phổ biến pháp luật, trang bị kỹ năng phòng tránh vi phạm cho thế hệ trẻ.",
            "Đối với Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an, phòng ngừa là nhiệm vụ chiến lược, lâu dài. Thực hiện chức năng tham mưu, hướng dẫn, kiểm tra và điều phối, đơn vị chú trọng tổng kết thực tiễn, nhận diện những sơ hở trong quản lý nhà nước và bất cập về cơ chế, chính sách để kiến nghị khắc phục. Đặc biệt, kết quả điều tra mỗi vụ án không chỉ làm rõ sự thật, xử lý đúng người, đúng tội, mà còn chuyển hóa thành bài học thực tiễn để cảnh báo nguy cơ, ngăn chặn vi phạm tương tự một cách hệ thống, bền vững.",
            "Thành công của công tác Công an không chỉ đo bằng số vụ án được khám phá, mà còn ở những nguy cơ được ngăn chặn kịp thời và những địa bàn, cuộc sống được giữ vững bình yên. Chủ động phòng ngừa, kiên quyết đấu tranh bảo vệ công lý, lấy hạnh phúc của Nhân dân làm mục tiêu cao nhất – Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an tiếp tục phát huy vai trò tham mưu, điều phối, góp phần xây dựng xã hội an toàn, kỷ cương, lành mạnh, xứng đáng với truyền thống 75 năm vẻ vang!"
        ].join("\n\n")
    },
    52: {
        badge: "Trang sách số 45",
        title: "Kỷ luật nhất – Trung thành nhất – Gần dân nhất",
        subtitle: "Công tác Đảng, đối thoại đoàn viên, hiến máu nhân đạo và bàn giao nhà Đại đoàn kết (Audio chung trang 45 & 46)",
        audioSrc: "./assets/audio/page-52.mp3",
        transcript: sharedTranscripts.p45_46
    },
    53: {
        badge: "Trang sách số 46",
        title: "Kỷ luật nhất – Trung thành nhất – Gần dân nhất (tiếp)",
        subtitle: "Hoạt động an sinh xã hội, khám chữa bệnh tại Hà Nam và khánh thành mái ấm, thăm học sinh tại Cà Mau (Audio chung trang 45 & 46)",
        audioSrc: "./assets/audio/page-52.mp3",
        transcript: sharedTranscripts.p45_46
    },
    54: {
        badge: "Trang sách số 47",
        title: "Tiếp bước tương lai",
        subtitle: "Lễ ra mắt mô hình dân vận khéo và khóa luận tốt nghiệp chuyên ngành Điều tra tội phạm về trật tự xã hội (Audio chung trang 47 & 48)",
        audioSrc: "./assets/audio/page-54.mp3",
        transcript: sharedTranscripts.p47_48
    },
    55: {
        badge: "Trang sách số 48",
        title: "Tiếp bước tương lai (tiếp)",
        subtitle: "Cuộc thi Olympic Điều tra hình sự, tọa đàm khoa học quốc tế và sinh hoạt chính trị của sinh viên Cảnh sát (Audio chung trang 47 & 48)",
        audioSrc: "./assets/audio/page-54.mp3",
        transcript: sharedTranscripts.p47_48
    },
    56: {
        badge: "Trang bìa sau",
        title: "75 năm vì sự thật và công lý",
        subtitle: "Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra (31/12/1951 – 31/12/2026)",
        audioSrc: "./assets/audio/page-56.mp3",
        transcript: [
            "Kính thưa các đồng chí! Chúng ta vừa cùng nhau đi qua trọn vẹn 56 trang của Biên niên hình ảnh kỷ niệm 75 năm Ngày truyền thống Văn phòng Cơ quan Cảnh sát điều tra.",
            "75 năm vì sự thật và công lý — truyền thống anh hùng của các thế hệ đi trước sẽ mãi là ngọn lửa soi đường cho thế hệ cán bộ, chiến sĩ hôm nay và mai sau tiếp tục phấn đấu, hoàn thành xuất sắc mọi nhiệm vụ được Đảng, Nhà nước và Nhân dân giao phó.",
            "Xin trân trọng cảm ơn các đồng chí đã lắng nghe và đồng hành cùng triển lãm!"
        ].join("\n\n")
    },
    57: {
        badge: "Tranh trưng bày số 1",
        title: "75 năm – Dòng chảy tổ chức qua các thời kỳ",
        subtitle: "Infographic dòng thời gian tổ chức lực lượng Văn phòng Cơ quan Cảnh sát điều tra (31/12/1951 – 31/12/2026)",
        audioSrc: "./assets/audio/page-57.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Bức tranh đầu tiên đưa chúng ta đi dọc hành trình 75 năm xây dựng, chiến đấu và trưởng thành của lực lượng Văn phòng Cơ quan Cảnh sát điều tra. Dòng chảy xuyên suốt ở trung tâm kết nối các dấu mốc lịch sử qua từng thời kỳ – dù tên gọi và mô hình tổ chức nhiều lần thay đổi theo yêu cầu nhiệm vụ, mạch nguồn truyền thống vẫn luôn được gìn giữ, kế thừa và phát huy.",
            "Giai đoạn buổi đầu hình thành, từ năm 1951 đến năm 1961, mở ra từ ngày 31/12/1951 khi Bộ Nội vụ, nay là Bộ Công an, quyết nghị thành lập Phòng Chấp pháp thuộc Ty Bảo vệ chính trị, Nha Công an Trung ương và Ban Chấp pháp ở các Liên khu, với nhiệm vụ bắt, hỏi cung đối tượng thuộc các vụ án. Năm 1953, theo Sắc lệnh số 141 của Chủ tịch Hồ Chí Minh, Nha Công an đổi thành Thứ Bộ Công an; Phòng Chấp pháp tách thành Vụ Chấp pháp, sau là Vụ Chấp pháp và Lao cải; từ ngày 27/08/1953 đến ngày 29/08/1953, Thứ Bộ Công an đổi tên thành Bộ Công an. Tiếp đó, ngày 17/02/1955, đơn vị tách thành Phòng Chấp pháp làm nhiệm vụ điều tra và Vụ Lao cải quản lý trại giam. Tháng 4 năm 1957, Phòng Chấp pháp trực thuộc Bộ Công an, được nâng lên thành Vụ Chấp pháp ngày 28/08/1959 và chuyển thành Cục Chấp pháp ngày 29/09/1961, đánh dấu bước phát triển mới về tổ chức và chức năng, nhiệm vụ.",
            "Bước sang giai đoạn kiện toàn tổ chức và pháp chế hóa hoạt động điều tra, từ năm 1981 đến năm 2004. Năm 1981, thực hiện Nghị định số 250, Cục Chấp pháp tách thành Cục An ninh điều tra xét hỏi và Cục Cảnh sát điều tra xét hỏi, đánh dấu bước chuyên môn hóa. Tiếp đó, hệ thống pháp luật từng bước hoàn thiện với Bộ luật Tố tụng hình sự đầu tiên thông qua ngày 28/06/1988 và Pháp lệnh Tổ chức điều tra hình sự ban hành tháng 4 năm 1989. Ngày 27/03/1992, tổ chức Cục Cảnh sát điều tra được quy định cụ thể, cùng Phòng Cảnh sát điều tra ở cấp tỉnh và Đội Cảnh sát điều tra ở cấp huyện. Đến ngày 20/08/2004, Pháp lệnh Tổ chức điều tra hình sự mới được ban hành. Từ ngày 01/10/2004, Phòng Cảnh sát điều tra đổi tên thành Văn phòng Cơ quan Cảnh sát điều tra và cấp huyện thành lập Đội Điều tra tổng hợp – dấu mốc chính thức ghi nhận tên gọi của lực lượng trong hệ thống tổ chức.",
            "Giai đoạn hội nhập, đổi mới và tỏa sáng, từ năm 2015 đến năm 2026, bắt đầu với Luật Tổ chức cơ quan điều tra hình sự năm 2015 tiếp tục khẳng định vị trí của đơn vị ở các cấp. Ngày 06/08/2018, thực hiện Nghị định số 01 năm 2018, Văn phòng Cơ quan Cảnh sát điều tra trực thuộc Bộ Công an, đồng thời đảm nhiệm chức năng Văn phòng In-tơ-pôn Việt Nam, mở rộng hợp tác quốc tế phòng, chống tội phạm. Ngày 01/03/2025, đơn vị được kiện toàn theo mô hình hai cấp gồm cấp Bộ và cấp tỉnh, đáp ứng yêu cầu tinh gọn bộ máy trong tình hình mới. Đặc biệt, ngày 05/12/2026, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an vinh dự được Chủ tịch nước tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân – tiếp nối bảng vàng thành tích giai đoạn 2015 đến 2025 với 2 Huân chương Quân công, 4 Huân chương Chiến công hạng Nhất, 6 Cờ thi đua của Chính phủ và 10 Cờ thi đua của Bộ Công an.",
            "Kính thưa các đồng chí!",
            "Bảy mươi lăm năm đổi mới, kiện toàn và phát triển đã hun đúc nên bản lĩnh, ý chí và niềm tự hào sâu sắc của lực lượng Văn phòng Cơ quan Cảnh sát điều tra. Dòng chảy truyền thống vẻ vang ấy chính là nền tảng vững chắc để các thế hệ cán bộ, chiến sĩ hôm nay và mai sau tiếp tục kế thừa, phát huy và viết tiếp những trang sử tự hào trên chặng đường phía trước!"
        ].join("\n\n")
    },
    58: {
        badge: "Tranh trưng bày số 2",
        title: "Bản lĩnh – Chiến công",
        subtitle: "Bảng vàng phần thưởng cao quý, những con số ấn tượng và các chiến công tiêu biểu của Văn phòng Cơ quan Cảnh sát điều tra",
        audioSrc: "./assets/audio/page-58.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Dừng chân trước bức tranh thứ hai, chúng ta cùng chiêm ngưỡng bảng vàng những phần thưởng cao quý, những con số ấn tượng và các chiến công tiêu biểu – minh chứng sống động cho bản lĩnh, trí tuệ và tinh thần trách nhiệm của các thế hệ cán bộ, chiến sĩ Văn phòng Cơ quan Cảnh sát điều tra.",
            "Mở đầu cho hành trình vẻ vang ấy là dấu mốc ngày 31/12/1951, được xác định là Ngày truyền thống của lực lượng theo Quyết định số 3032 ngày 01/10/2009 của Bộ trưởng Bộ Công an. Ghi nhận 75 năm cống hiến bền bỉ, ngày 05/12/2026, Văn phòng Cơ quan Cảnh sát điều tra Bộ Công an vinh dự được Chủ tịch nước tặng danh hiệu Anh hùng Lực lượng vũ trang nhân dân. Tiếp đó, ngày 20/12/2026, tại Lễ kỷ niệm 75 năm Ngày truyền thống tổ chức trọng thể tại Hà Nội dưới sự chủ trì của Đại tướng Lương Tam Quang, Bộ trưởng Bộ Công an, đồng chí Tổng Bí thư, Chủ tịch nước Tô Lâm đã trao tặng lực lượng Huân chương Hồ Chí Minh. Bảng vàng thành tích của đơn vị còn rực rỡ với 6 Huân chương Quân công, 4 Huân chương Chiến công, 6 Cờ thi đua của Chính phủ và 10 Cờ thi đua của Bộ Công an.",
            "Đằng sau những phần thưởng cao quý là hiệu quả công tác được khẳng định qua những con số biết nói. Trong giai đoạn từ năm 2020 đến năm 2025, lực lượng đã tiếp nhận, phân loại và chuyển giải quyết 5.099 lượt tin báo, tố giác về tội phạm và kiến nghị khởi tố, hoàn thành 97,1% số vụ việc thuộc thẩm quyền. Riêng năm 2025, đơn vị trực tiếp điều tra, giải quyết 25 vụ án với 342 bị can cùng 13 vụ việc, trong đó có 5 vụ án thuộc diện Ban Chỉ đạo Trung ương theo dõi, chỉ đạo.",
            "Nhìn lại thời kỳ Đổi mới, bản lĩnh kiên quyết của lực lượng được khắc họa rõ nét qua nhiều chuyên án lớn chấn động dư luận, tiêu biểu như chuyên án Năm Cam với 183 bị can, triệt phá băng nhóm tội phạm có tổ chức khét tiếng, hay chuyên án Khánh “trắng” xử lý hơn 40 đối tượng. Không chỉ tấn công quyết liệt với tội phạm, lực lượng còn đề cao tinh thần bảo vệ công lý và khắc phục oan sai, góp phần minh oan cho các ông Huỳnh Văn Nén, Nguyễn Thanh Chấn và Trần Văn Thêm. Trước yêu cầu của tình hình mới, mặt trận đấu tranh tiếp tục được mở rộng sang nhiều loại tội phạm phức tạp, đặc biệt là tội phạm công nghệ cao và tội phạm trong lĩnh vực môi trường.",
            "Bước sang giai đoạn từ năm 2015 đến năm 2025, lực lượng giữ vững vai trò nòng cốt trong cuộc chiến chống tham nhũng, tội phạm kinh tế với nhiều vụ án đặc biệt nghiêm trọng. Có thể kể đến vụ Phan Văn Anh Vũ gây thiệt hại ngân sách hơn 5.424 tỷ đồng, đã kê biên, phong tỏa hơn 6.250 tỷ đồng; vụ án tại Sabeco liên quan khu đất số 2, 4, 6 Hai Bà Trưng trị giá hơn 3.816 tỷ đồng với 11 bị can; hay vụ FLC thao túng thị trường chứng khoán với 51 bị can. Đáng chú ý, trong vụ Trần Quý Thanh, lực lượng đã tổ chức 15 cuộc họp liên ngành nhằm phân định ranh giới giữa quan hệ dân sự và hành vi phạm tội. Từ thực tiễn điều tra các vụ án liên quan đến Tổng Công ty Nông nghiệp Sài Gòn và nhiều dự án đất đai, đơn vị còn chủ động kiến nghị hoàn thiện quy định pháp luật về giá đất – thể hiện rõ vai trò không chỉ xử lý tội phạm mà còn góp phần hoàn thiện thể chế, phòng ngừa vi phạm từ gốc.",
            "Trên mặt trận chống hàng giả, năm 2025 ghi dấu nhiều vụ án lớn như vụ kẹo rau củ Kera; vụ TSL, Avitech và Cục An toàn thực phẩm với 100 bị can, liên quan hơn 200.000 phiếu kiểm nghiệm giả; cùng vụ Rance Pharma, Hancofood Group và Herbitech với 29 bị can. Trên trường quốc tế, chuyên án Mattfeuter đã triệt phá đường dây tội phạm xuyên quốc gia chiếm hưởng khoảng 200 triệu đô la Mỹ. Song hành với đó, công tác truy bắt đối tượng truy nã tiếp tục khẳng định tinh thần kiên quyết: không có vùng cấm và không có nơi ẩn náu an toàn cho những kẻ trốn tránh pháp luật.",
            "Từ những phần thưởng cao quý đến những chiến công thầm lặng, từ cuộc đấu tranh với tội phạm truyền thống đến những mặt trận mới đầy cam go, tất cả đã khắc họa trọn vẹn bản lĩnh, trí tuệ và tinh thần trách nhiệm của các thế hệ cán bộ, chiến sĩ Văn phòng Cơ quan Cảnh sát điều tra!"
        ].join("\n\n")
    },
    59: {
        badge: "Tranh trưng bày số 3",
        title: "Chuyển đổi số – Tầm nhìn 2030",
        subtitle: "Bốn định hướng lớn: Số hóa toàn trình, bộ máy gọn – cơ sở mạnh, xã hội không tội phạm và hiện đại hóa trước năm 2030",
        audioSrc: "./assets/audio/page-59.mp3",
        transcript: [
            "Kính thưa các đồng chí!",
            "Nếu bức tranh thứ nhất đưa chúng ta trở về với hành trình lịch sử và truyền thống 75 năm vẻ vang, thì bức tranh thứ ba với tông màu xanh công nghệ mở ra tầm nhìn hướng tới tương lai, khái quát bốn định hướng lớn về chuyển đổi số, đổi mới tổ chức và hiện đại hóa lực lượng Văn phòng Cơ quan Cảnh sát điều tra.",
            "Định hướng đầu tiên là số hóa toàn trình hoạt động điều tra. Theo Quyết định số 422 ngày 10/03/2026 của Thủ tướng Chính phủ phê duyệt Đề án chuyển đổi số trong tố tụng hình sự và thi hành án hình sự, mỗi vụ án hình sự sẽ có một mã hồ sơ điện tử duy nhất, được quản lý xuyên suốt từ điều tra, truy tố, xét xử đến thi hành án. Lộ trình triển khai được xác định rõ ràng theo từng chặng: hết tháng 6 năm 2027 hoàn thành cơ sở dữ liệu tập trung từng ngành và dùng chung; tháng 7 năm 2027 thí điểm, đánh giá, điều chỉnh; hết tháng 9 năm 2027 thí điểm tại đơn vị cấp Cục và một số địa phương; để đến hết tháng 12 năm 2027 chính thức vận hành toàn trình trên phạm vi toàn quốc.",
            "Song hành với chuyển đổi số là định hướng xây dựng bộ máy gọn, cơ sở mạnh theo phương châm “tỉnh toàn diện, xã vững mạnh, bám cơ sở”. Thực hiện Phương án số 01 ngày 18/02/2025 và Hướng dẫn số 30 ngày 22/06/2025, 8 nhóm nhiệm vụ đã được chuyển lên cấp tỉnh và 3 nhóm nhiệm vụ được chuyển về cấp xã. Đồng thời, đầu mối Văn phòng Cơ quan Cảnh sát điều tra tiếp tục được tinh gọn qua các giai đoạn từ 10 xuống 8 rồi còn 6, tương ứng các mốc năm 2018, 2020 và 2023 – khẳng định bước chuyển mạnh mẽ sang bộ máy tinh gọn, hiệu lực, hiệu quả và tăng cường năng lực cho cơ sở.",
            "Định hướng thứ ba là mục tiêu đầy nhân văn: hướng tới một xã hội không tội phạm, với lộ trình xây dựng xã không tội phạm vào năm 2027 và tỉnh không tội phạm vào năm 2030. Quán triệt chỉ đạo ngày 20/12/2026 của đồng chí Tổng Bí thư, Chủ tịch nước Tô Lâm về việc sớm xây dựng chiến lược tổng thể, chủ động nhận diện, dự báo tội phạm từ sớm, từ xa, từ cơ sở, lực lượng đang chuyển hướng mạnh mẽ từ tư duy xử lý sang chủ động phòng ngừa và ngăn chặn tội phạm ngay từ gốc.",
            "Và định hướng thứ tư là quyết tâm hiện đại hóa lực lượng trước năm 2030 theo phương châm cách mạng, chính quy, tinh nhuệ, hiện đại, tập trung vào ba trọng tâm lớn. Một là, làm chủ dữ liệu lớn, nâng cao năng lực điều tra, truy vết dòng tiền và tài sản số. Hai là, chủ động đấu tranh với tội phạm lừa đảo trực tuyến, trong đó tham mưu thành lập Trung tâm phòng, chống tội phạm lừa đảo trực tuyến. Và ba là, đẩy mạnh hợp tác quốc tế, từng bước vươn lên giữ vai trò dẫn dắt trong hợp tác quốc tế về phòng, chống tội phạm.",
            "Kính thưa các đồng chí!",
            "Bức tranh khép lại bằng thông điệp: “Phát huy truyền thống – Đổi mới sáng tạo – Vững bước tương lai”. Đó không chỉ là tầm nhìn phát triển, mà còn là quyết tâm sắt son của lực lượng Văn phòng Cơ quan Cảnh sát điều tra trên hành trình tiếp nối truyền thống, đổi mới toàn diện và hoàn thành xuất sắc mọi yêu cầu nhiệm vụ trong tình hình mới!"
        ].join("\n\n")
    }
};

// Khởi tạo chuẩn mảng 59 phần tử (56 trang sách ảnh + 3 tranh trưng bày, pageNumber: 1 -> 59)
const pagesData = Array.from({ length: 59 }, (_, idx) => {
    const pageNumber = idx + 1;
    const padded = pad2(pageNumber);
    const custom = customPages[pageNumber] || {};

    return {
        pageNumber,
        badge: custom.badge || `Trang ${padded} / 59`,
        title: custom.title || `Trang trưng bày số ${padded}`,
        subtitle: custom.subtitle || "Đang cập nhật mô tả tư liệu lịch sử — vui lòng bổ sung trong file data/pages.js",
        pageImage: `./assets/pages/page-${padded}.jpg`,
        audioSrc: custom.audioSrc || `./assets/audio/page-${padded}.mp3`,
        youtubeId: custom.youtubeId || "",
        youtubeUrl: custom.youtubeUrl || "",
        transcript: custom.transcript !== undefined ? custom.transcript : ""
    };
});

// Cho phép import nếu dùng module bundler sau này, đồng thời giữ biến toàn cục cho <script>
if (typeof window !== 'undefined') {
    window.pagesData = pagesData;
}

/**
 * CẤU HÌNH THIỆP CƯỚI ĐĂNG DƯƠNG & HUYỀN TRANG
 * ---------------------------------------------------------
 * Bạn chỉ cần sửa thông tin trong file này, không cần chạm
 * vào code HTML hay CSS.
 */
window.WEDDING_CONFIG = {
  // 1. THÔNG TIN CÔ DÂU & CHÚ RỂ
  couple: {
    groomFullName: "Đăng Dương",
    brideFullName: "Huyền Trang",
    groomShortName: "Đăng Dương",
    brideShortName: "Huyền Trang",
    // Thứ tự hiển thị tiêu đề (ví dụ: Đăng Dương & Huyền Trang)
    displayOrder: ["Đăng Dương", "Huyền Trang"],
    quote:
      "Hôn nhân không phải là điểm đến, mà là hành trình hai trái tim cùng nắm tay nhau đi qua mọi mùa yêu thương.",
    thankYouMessage:
      "Cảm ơn bạn đã đến và trở thành một mảnh ghép tuyệt đẹp trong ngày trọng đại của chúng mình!",
  },

  // 2. NGÀY GIỜ CƯỚI CHÍNH
  // 09/01/2027 Âm lịch (năm Đinh Mùi) = Chủ Nhật, 14/02/2027 Dương lịch (Valentine)
  date: {
    isoTarget: "2027-02-14T10:30:00+07:00", // Dùng cho đồng hồ đếm ngược
    day: 14,
    month: 2,
    year: 2027,
    weekday: "CHỦ NHẬT",
    formattedDot: "14.02.2027",
    lunarText: "Tức ngày 09 tháng 01 năm Đinh Mùi",
  },

  // 3. THÔNG TIN HAI BÊN GIA ĐÌNH (Bạn cập nhật lại họ tên bố mẹ & địa chỉ thật nhé)
  family: {
    groomSide: {
      title: "NHÀ TRAI",
      father: "Ông: [Tên Bố Chú Rể]",
      mother: "Bà: [Tên Mẹ Chú Rể]",
      address: "[Địa chỉ tư gia Nhà Trai — Cập nhật sau]",
    },
    brideSide: {
      title: "NHÀ GÁI",
      father: "Ông: [Tên Bố Cô Dâu]",
      mother: "Bà: [Tên Mẹ Cô Dâu]",
      address: "[Địa chỉ tư gia Nhà Gái — Cập nhật sau]",
    },
  },

  // 4. CÁC SỰ KIỆN TRONG NGÀY CƯỚI
  events: [
    {
      title: "TIỆC CƯỚI",
      weekday: "CHỦ NHẬT",
      time: "10H30",
      dateText: "14 . 02 . 2027",
      lunarText: "(Tức ngày 09 tháng 01 năm Đinh Mùi)",
      venueTitle: "TẠI TƯ GIA NHÀ TRAI",
      address: "[Địa chỉ tổ chức tiệc cưới — Cập nhật sau]",
      mapUrl: "https://maps.google.com/?q=Ha+Noi+Vietnam",
      calendarStart: "20270214T103000",
      calendarEnd: "20270214T133000",
    },
    {
      title: "LỄ THÀNH HÔN",
      weekday: "CHỦ NHẬT",
      time: "11H30",
      dateText: "14 . 02 . 2027",
      lunarText: "(Tức ngày 09 tháng 01 năm Đinh Mùi)",
      venueTitle: "TẠI TƯ GIA NHÀ TRAI",
      address: "[Địa chỉ làm lễ thành hôn — Cập nhật sau]",
      mapUrl: "https://maps.google.com/?q=Ha+Noi+Vietnam",
      calendarStart: "20270214T113000",
      calendarEnd: "20270214T130000",
    },
  ],

  // 5. TIMELINE TRONG NGÀY CƯỚI
  timeline: [
    { time: "09:30", label: "Đón khách & Chụp ảnh", icon: "camera" },
    { time: "10:30", label: "Khai tiệc thân mật", icon: "dining" },
    { time: "11:30", label: "Nghi lễ Thành Hôn", icon: "rings" },
    { time: "12:30", label: "Chung vui & Giao lưu", icon: "party" },
  ],

  // 6. CHUYỆN TÌNH YÊU (DÒNG THỜI GIAN)
  // Khi có ảnh cưới, chỉ cần chép ảnh vào thư mục images/ rồi đổi đường dẫn bên dưới
  loveStory: [
    {
      date: "05.2024",
      title: "Lần đầu gặp gỡ",
      description: "Một cuộc gặp tình cờ nhưng đủ để nhớ mãi ánh mắt và nụ cười của đối phương.",
      image: "images/story-1.jpg",
    },
    {
      date: "02.2025",
      title: "Thương nhau",
      description: "Từ những câu chuyện nhỏ mỗi ngày, chúng mình nhận ra bình yên chính là khi có nhau.",
      image: "images/story-2.jpg",
    },
    {
      date: "09.2026",
      title: "Lời cầu hôn",
      description: "Một cái gật đầu dịu dàng mở ra chương mới rực rỡ nhất của cả hai.",
      image: "images/story-3.jpg",
    },
    {
      date: "02.2027",
      title: "Về chung một nhà",
      description: "Đúng ngày 14/02/2027 (09/01 Âm lịch), chúng mình chính thức nên duyên vợ chồng.",
      image: "images/story-4.jpg",
    },
  ],

  // 7. ẢNH CHÍNH & ALBUM ẢNH CƯỚI
  // Mẹo: Tải ảnh từ Google Drive về bỏ vào thư mục images/ đúng tên bên dưới là tự hiện!
  photos: {
    envelopeCard: "images/hero.jpg",
    hero: "images/hero.jpg",
    groom: "images/groom.jpg",
    bride: "images/bride.jpg",
    familyBanner: "images/family.jpg",
    footerBanner: "images/footer.jpg",
    gallery: [
      { src: "images/album-1.jpg", caption: "Đăng Dương & Huyền Trang" },
      { src: "images/album-2.jpg", caption: "Khoảnh khắc hạnh phúc" },
      { src: "images/album-3.jpg", caption: "Ngày chung đôi 14.02.2027" },
      { src: "images/album-4.jpg", caption: "Bên nhau trọn đời" },
      { src: "images/album-5.jpg", caption: "Nụ cười ngày cưới" },
      { src: "images/album-6.jpg", caption: "Tình yêu ngọt ngào" },
      { src: "images/album-7.jpg", caption: "Mãi bên nhau" },
      { src: "images/album-8.jpg", caption: "Kỷ niệm đẹp nhất" },
      { src: "images/album-9.jpg", caption: "Hành trình mới" },
    ],
  },

  // 8. THÔNG TIN MỪNG CƯỚI RIÊNG NHÀ TRAI & NHÀ GÁI (VIETQR TỰ ĐỘNG)
  // Mã bankCode phổ biến: ICB (VietinBank), VCB (Vietcombank), MB (MBBank), TCB (Techcombank), BIDV (BIDV), ACB (ACB), VPB (VPBank), TPB (TPBank)
  banks: {
    groom: {
      sideLabel: "Nhà Trai",
      roleLabel: "Mừng Chú Rể",
      recipientName: "Đăng Dương",
      bankCode: "ICB",
      bankName: "VietinBank",
      accountNumber: "105871178492",
      accountHolder: "DANG DUONG", // Sửa lại đúng tên chủ TK in hoa không dấu
      transferNote: "Mung cuoi Chu Re Dang Duong",
      customQrImage: "", // Để trống "" sẽ tự sinh mã VietQR chuẩn theo STK ở trên
    },
    bride: {
      sideLabel: "Nhà Gái",
      roleLabel: "Mừng Cô Dâu",
      recipientName: "Huyền Trang",
      bankCode: "ICB", // Đổi sang mã ngân hàng của cô dâu (vd: VCB, MB, TCB, BIDV...)
      bankName: "VietinBank",
      accountNumber: "", // Điền STK của cô dâu vào đây để tự sinh mã VietQR
      accountHolder: "HUYEN TRANG",
      transferNote: "Mung cuoi Co Dau Huyen Trang",
      customQrImage: "", // Hoặc điền đường dẫn ảnh QR: "images/qr-nha-gai.png"
    },
  },

  // 9. NHẠC NỀN
  // Bỏ 1 file mp3 vào thư mục audio/music.mp3 (vd: Beautiful In White.mp3).
  // Nếu chưa có file mp3, web sẽ tự phát giai điệu hộp nhạc êm dịu tích hợp sẵn.
  music: {
    src: "audio/music.m4a",
    title: "Beautiful In White",
  },

  // 10. LỜI CHÚC MẪU BAN ĐẦU
  initialWishes: [
    {
      name: "Hội Bạn Thân",
      message: "Chúc Đăng Dương & Huyền Trang trăm năm hạnh phúc, sớm đón tin vui nhé! ❤️",
      time: "14/02/2027",
    },
    {
      name: "Anh Minh & Chị Lan",
      message: "Chúc hai em luôn yêu thương, thấu hiểu và đồng hành cùng nhau trọn đời!",
      time: "14/02/2027",
    },
  ],

  // 11. DANH SÁCH KHÁCH MỜI TÙY CHỌN THEO SLUG NGẮN (?g=em-thu-trang hoặc /em-thu-trang)
  // Ngoài danh sách này, bạn luôn có thể dùng ?to=Bất+Kỳ+Tên+Nào mà không cần khai báo trước!
  guestSlugs: {
    "em-thu-trang": "Em Thu Trang",
    "anh-minh": "Anh Minh",
    "chi-lan": "Chị Lan & Gia đình",
    "ban-than": "Bạn thân yêu",
  },
  defaultGuestName: "Quý Khách",

  // 12. KẾT NỐI GOOGLE SHEETS (TÙY CHỌN)
  // Để trống "" -> lưu cục bộ trên trình duyệt (localStorage).
  // Khi muốn nhận RSVP & lời chúc thật từ tất cả khách, dán URL Web App Google Apps Script vào đây (xem README.md).
  googleSheetWebhookUrl: "",
};

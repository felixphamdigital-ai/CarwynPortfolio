/* ==========================================================================
   Creator Showreel & Media Kit — Interactive Logic & Content Catalog
   ========================================================================== */

const ITEMS = {
  // Featured Showreel & Flanking Hero Screens
  "showreel-2026": {
    cat: "Featured Showreel · 2026",
    title: "Creator Showreel — Stories That Stop The Scroll",
    sub: "TikTok · Reels · YouTube · Brand Campaigns (01:15)",
    ratio: "h",
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80",
    accent: "#FF5B23",
    hook: "“3 giây đầu quyết định 80% lượt xem — đây là cách mình biến câu chuyện thương hiệu thành triệu views.”",
    desc: "Tổng hợp các chiến dịch nổi bật nhất 2025–2026: từ viral short-form, UGC Spark Ads chuyển đổi cao đến vlog storytelling trên YouTube cho hơn 45 thương hiệu.",
    metrics: ["120M+ Total Views", "8.4% Engagement", "45+ Brand Deals"]
  },
  "hero-yt-studio": {
    cat: "YouTube Deep-Dive · 16:9",
    title: "Bên Trong Studio 1 Người Đạt 1.2M Views/Tháng",
    sub: "YouTube Original · 14:28 · 4K Cinema",
    ratio: "h",
    img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80",
    accent: "#FF5A7A",
    hook: "“Không cần ekip 10 người — quy trình 4 bước từ ý tưởng đến video triệu view.”",
    desc: "Video hậu trường phân tích cách xây dựng kịch bản giữ chân người xem (Average View Duration đạt 64%) và tích hợp nhà tài trợ mượt mà.",
    metrics: ["1.2M Views", "64% Avg Retention", "18K+ Comments"]
  },
  "hero-live-launch": {
    cat: "Brand Livestream & Keynote · 16:9",
    title: "Mega Livestream Ra Mắt Flagship — Peak 18.4K CCU",
    sub: "TikTok Live × Brand Partner · 120 mins",
    ratio: "h",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    accent: "#7C4DFF",
    hook: "“Chốt 2.400 đơn ngay trong 45 phút đầu nhờ kịch bản demo trực quan!”",
    desc: "Đảm nhận vai trò Host chính & lên khung kịch bản tương tác giữ chân người xem xuyên suốt phiên Mega Launch.",
    metrics: ["18.4K Peak CCU", "2,400+ Orders", "CTR 11.2%"]
  },

  // Category 01: Viral Short-Form (TikTok & Reels)
  "sf-hook-anatomy": {
    cat: "Viral Short-Form",
    title: "Giải Phẫu 3 Giây Hook Giữ Chân 82% Người Xem",
    sub: "TikTok · 9:16 · Storytelling",
    ratio: "v",
    badge: "TikTok · 9:16",
    dur: "3.8M ▶ · 0:48",
    img: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=700&q=80",
    accent: "#2F5BFF",
    hook: "“Đừng bắt đầu video bằng lời chào — hãy mở đầu bằng sự tò mò!”",
    desc: "Series chia sẻ tư duy sáng tạo đạt 3.8M lượt xem tự nhiên và hơn 190K lượt lưu (saves) chỉ sau 72 giờ đăng tải.",
    metrics: ["3.8M Views", "82% 3s Hook Rate", "190K Saves"]
  },
  "sf-solo-creator": {
    cat: "Viral Short-Form",
    title: "24h Làm Content Creator Full-Time Tại Sài Gòn",
    sub: "IG Reels · 9:16 · POV Vlog",
    ratio: "v",
    badge: "Reels · 9:16",
    dur: "2.1M ▶ · 0:55",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
    accent: "#2F5BFF",
    hook: "“6h sáng lên kịch bản, 2h chiều bấm máy, 9h tối lên xu hướng.”",
    desc: "Thước phim POV nhịp độ nhanh kết hợp sound design đời thực, thu hút 42K followers mới trong 1 tuần.",
    metrics: ["2.1M Views", "+42K Followers", "9.6% ER"]
  },
  "sf-ai-workflow": {
    cat: "Viral Short-Form",
    title: "5 Công Cụ AI Tiết Kiệm 10 Giờ Dựng Kịch Bản",
    sub: "YouTube Shorts · 9:16 · Edutainment",
    ratio: "v",
    badge: "Shorts · 9:16",
    dur: "1.9M ▶ · 0:58",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80",
    accent: "#2F5BFF",
    hook: "“AI không thay thế Creator, nhưng Creator biết dùng AI sẽ đi nhanh gấp 5 lần.”",
    desc: "Video Edutainment ngắn gọn, nhịp cắt sắc nét kèm kinetic subtitles giúp tỷ lệ xem hết video đạt 78%.",
    metrics: ["1.9M Views", "78% Completion", "115K Shares"]
  },
  "sf-coffee-story": {
    cat: "Viral Short-Form",
    title: "Một Quán Cà Phê Nhỏ Dạy Mình Bài Học Làm Thương Hiệu",
    sub: "TikTok · 9:16 · Micro-Documentary",
    ratio: "v",
    badge: "TikTok · 9:16",
    dur: "2.6M ▶ · 1:12",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
    accent: "#2F5BFF",
    hook: "“Không chạy quảng cáo 1 đồng nào nhưng 7h sáng nào cũng kín bàn...”",
    desc: "Kể chuyện (storytelling) cảm xúc kết hợp góc quay điện ảnh gần gũi, tạo thảo luận sôi nổi với hơn 4.200 bình luận.",
    metrics: ["2.6M Views", "4,200+ Comments", "Organic Viral"]
  },

  // Category 02: UGC & Brand Deals
  "ugc-skincare": {
    cat: "UGC & Brand Deals",
    title: "30 Ngày Thử Thách Phục Hồi Da Thức Khuya Dựng Phim",
    sub: "Skincare Brand · Spark Ads · 9:16",
    ratio: "v",
    badge: "Spark Ads · 9:16",
    dur: "ROAS 4.8x · 0:36",
    img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=700&q=80",
    accent: "#FF5B23",
    hook: "“Dân sáng tạo thức tới 2h sáng thì cứu da kiểu gì trước ngày quay TVC?”",
    desc: "Video UGC chân thật quay bằng ánh sáng tự nhiên, được nhãn hàng sử dụng chạy TikTok Spark Ads mang về ROAS 4.8x.",
    metrics: ["ROAS 4.8x", "3.4% Paid CTR", "1.5M Paid+Org Views"]
  },
  "ugc-fintech": {
    cat: "UGC & Brand Deals",
    title: "Cách Mình Chia Thu Nhập Freelance Thành 4 Hũ Tự Động",
    sub: "Fintech App · Sponsored Reel · 9:16",
    ratio: "v",
    badge: "Sponsored · 9:16",
    dur: "14K Installs · 0:44",
    img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=700&q=80",
    accent: "#FF5B23",
    hook: "“Sai lầm lớn nhất năm đầu làm Creator của mình là trộn lẫn tiền cá nhân và tiền dự án.”",
    desc: "Biến chủ đề tài chính khô khan thành câu chuyện cá nhân gần gũi, mang lại hơn 14.000 lượt tải ứng dụng qua link bio.",
    metrics: ["14,200+ Installs", "CPA -38%", "1.1M Views"]
  },
  "ugc-audio-brand": {
    cat: "UGC & Brand Deals",
    title: "Test Chống Ồn Giữa Ngã Tư Giờ Cao Điểm!",
    sub: "Audio Brand · Meta Paid Social · 4:5",
    ratio: "p",
    badge: "Paid Social · 4:5",
    dur: "CTR 4.1% · 0:28",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    accent: "#FF5B23",
    hook: "“Bật ANC lên một phát là cả tiếng còi xe biến mất — nghe thử trực tiếp nhé!”",
    desc: "Thử nghiệm thực tế ngoài phố (street test) tạo độ tin cậy tuyệt đối cho chiến dịch ra mắt tai nghe chống ồn.",
    metrics: ["4.1% Ad CTR", "920K Views", "Sold Out Batch 1"]
  },
  "ugc-fnb-launch": {
    cat: "UGC & Brand Deals",
    title: "Unbox Bộ Quà Tết Sáng Tạo — Biến Hộp Quà Thành Đèn Decor",
    sub: "F&B Lifestyle · 1:1 Feed Video",
    ratio: "s",
    badge: "Brand Deal · 1:1",
    dur: "860K ▶ · 0:32",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    accent: "#FF5B23",
    hook: "“Khoan vứt chiếc hộp này đi — nhìn cách mình biến nó thành góc đèn studio nhé!”",
    desc: "Góc tiếp cận DIY sáng tạo giúp sản phẩm quà tặng nổi bật hoàn toàn giữa mùa chiến dịch Tết.",
    metrics: ["860K Views", "62K Shares", "Brand Lift +29%"]
  },

  // Category 03: YouTube & Deep-Dive Vlog
  "yt-japan-vlog": {
    cat: "YouTube & Deep-Dive Vlog",
    title: "7 Ngày Một Mình Mang Máy Ảnh Đi Khắp Tokyo",
    sub: "YouTube Cinematic Vlog · 16:9 · 4K",
    ratio: "h",
    badge: "YouTube · 16:9",
    dur: "680K ▶ · 18:40",
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1100&q=80",
    accent: "#7C5CFF",
    hook: "“Đôi khi bạn phải rời khỏi bàn làm việc quen thuộc để tìm lại cảm hứng kể chuyện.”",
    desc: "Vlog du lịch phong cách điện ảnh kết hợp voiceover sâu lắng và tích hợp 90s sponsor camera gear tự nhiên.",
    metrics: ["680K Views", "11:20 Avg Watch", "98.4% Like Ratio"]
  },
  "yt-creator-burnout": {
    cat: "YouTube & Deep-Dive Vlog",
    title: "Sự Thật Về Áp Lực Thuật Toán & Cách Mình Xây Kênh Bền Vững",
    sub: "Video Essay · 16:9",
    ratio: "h",
    badge: "YouTube · 16:9",
    dur: "540K ▶ · 15:12",
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1100&q=80",
    accent: "#7C5CFF",
    hook: "“Chạy theo trend giúp bạn nổi lên trong 1 tuần, nhưng bản sắc mới giữ bạn lại 5 năm.”",
    desc: "Video essay phân tích chiến lược nội dung dài hạn kèm đồ họa minh họa trực quan.",
    metrics: ["540K Views", "+19K Subscribers", "6,100+ Comments"]
  },
  "yt-short-teaser": {
    cat: "YouTube & Deep-Dive Vlog",
    title: "Hậu Trường 6 Tiếng Quay 1 Cảnh Chuyển Giao Ngày & Đêm",
    sub: "YouTube Shorts Funnel · 9:16",
    ratio: "v",
    badge: "9:16",
    dur: "1.4M ▶ · 0:46",
    img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=700&q=80",
    accent: "#7C5CFF",
    hook: "“Chỉ 4 giây trên màn hình nhưng tốn 6 tiếng canh ánh sáng ngoài đời thực!”",
    desc: "Short-form đóng vai trò phễu điều hướng hơn 85.000 người xem sang video dài trên YouTube.",
    metrics: ["1.4M Views", "85K Funnel Clicks", "9.1% ER"]
  },

  // Category 04: Tech, Desk Setup & Lifestyle
  "tech-desk-2026": {
    cat: "Tech & Lifestyle Review",
    title: "Desk Tour 2026: Góc Làm Việc Tối Giản Cho Đa Nhiệm Sáng Tạo",
    sub: "YouTube & Reels · 16:9",
    ratio: "h",
    badge: "Desk Tour · 16:9",
    dur: "950K ▶ · 10:15",
    img: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1100&q=80",
    accent: "#10A36B",
    hook: "“Mọi món đồ trên chiếc bàn này đều phải trả lời được câu hỏi: có giúp mình làm nhanh hơn không?”",
    desc: "Video review hệ sinh thái bàn làm việc tối giản, tạo doanh thu affiliate vượt 42.000 USD cho các đối tác phần cứng.",
    metrics: ["950K Views", "$42K Affiliate GMV", "74K Bookmarks"]
  },
  "tech-pocket-cam": {
    cat: "Tech & Lifestyle Review",
    title: "Chiếc Camera Bỏ Túi Thay Đổi Hoàn Toàn Cách Mình Quay Vlog",
    sub: "TikTok Tech Review · 9:16",
    ratio: "v",
    badge: "Tech · 9:16",
    dur: "1.7M ▶ · 1:05",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    accent: "#10A36B",
    hook: "“Bật máy trong 1 giây, chống rung như gimbal mà nằm gọn trong túi áo!”",
    desc: "Đánh giá thực chiến so sánh trực tiếp màu sắc, thu âm và khả năng quay thiếu sáng.",
    metrics: ["1.7M Views", "12.4K Link Clicks", "Top #1 Hashtag"]
  },
  "tech-ipad-notes": {
    cat: "Tech & Lifestyle Review",
    title: "Hệ Thống Second Brain Trên Tablet Cho Người Hay Quên Ý Tưởng",
    sub: "Lifestyle Productivity · 1:1",
    ratio: "s",
    badge: "Productivity · 1:1",
    dur: "610K ▶ · 0:52",
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
    accent: "#10A36B",
    hook: "“Ý tưởng hay nhất thường đến lúc bạn sắp đi ngủ — đừng để sáng hôm sau quên sạch.”",
    desc: "Chia sẻ template quản lý ý tưởng đa nền tảng thu hút hơn 38.000 lượt tải template miễn phí.",
    metrics: ["610K Views", "38K Template Downloads", "8.9% ER"]
  },

  // Category 05: Podcast, Talkshow & Live Host
  "pod-creator-econ": {
    cat: "Podcast & Host",
    title: "Creator Economy 2026: Kiếm Tiền Từ Quảng Cáo Hay Xây Sản Phẩm Riêng?",
    sub: "Vodcast Host · Ep. 18 · 16:9",
    ratio: "h",
    badge: "Vodcast · 16:9",
    dur: "420K ▶ · 48:10",
    img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1100&q=80",
    accent: "#E8467C",
    hook: "“Followers là tài sản đi thuê từ nền tảng, còn niềm tin của khán giả mới là tài sản thật.”",
    desc: "Host tập podcast chuyên sâu cùng các founder & KOLs hàng đầu, lọt Top 5 Spotify Video Podcast tuần ra mắt.",
    metrics: ["Top #5 Podcast", "420K Full Plays", "14 Viral Clips"]
  },
  "pod-clip-founder": {
    cat: "Podcast & Host",
    title: "Câu Hỏi Khiến CEO Thương Hiệu Nội Địa Đứng Hình 5 Giây",
    sub: "Podcast Highlight · 9:16",
    ratio: "v",
    badge: "Clip · 9:16",
    dur: "2.3M ▶ · 0:59",
    img: "https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?auto=format&fit=crop&w=700&q=80",
    accent: "#E8467C",
    hook: "“Nếu ngày mai sản phẩm không được giảm giá nữa, khách hàng còn ở lại vì điều gì?”",
    desc: "Trích đoạn đắt giá từ buổi phỏng vấn với nhịp dựng đa góc máy và phụ đề nhấn trọng tâm.",
    metrics: ["2.3M Views", "95K Shares", "71% Retention"]
  },
  "pod-stage-mc": {
    cat: "Podcast & Host",
    title: "Moderator Phiên Thảo Luận: Tương Lai Của Nội Dung Ngắn & AI",
    sub: "Creator Summit · On-Stage · 9:16",
    ratio: "v",
    badge: "Event Host · 9:16",
    dur: "510K ▶ · 0:42",
    img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=700&q=80",
    accent: "#E8467C",
    hook: "“1.200 khán giả trực tiếp tại hội trường cùng tranh luận về ranh giới giữa AI và cá tính thật.”",
    desc: "Dẫn dắt panel discussion trực tiếp trước 1.200 khách mời doanh nghiệp và nhà sáng tạo trẻ.",
    metrics: ["1,200 Attendees", "510K Recap Views", "4 Brand Leads"]
  },

  // Category 06: Editorial Carousel & Campaign Concept
  "ed-lookbook-campaign": {
    cat: "Campaign Concept",
    title: "Chiến Dịch Urban Motion: Khi Thời Trang Đường Phố Kể Chuyện Bằng Nhịp Điệu",
    sub: "Creative Direction & Hero Film · 16:9",
    ratio: "h",
    badge: "Creative Dir · 16:9",
    dur: "1.3M ▶ · 1:10",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=80",
    accent: "#0E9FB5",
    hook: "“Mỗi bước chân trên phố là một cú chuyển cảnh — thời trang không đứng yên.”",
    desc: "Lên concept chủ đạo, moodboard, đạo diễn hình ảnh và xuất hiện chính trong chiến dịch Lookbook Thu-Đông.",
    metrics: ["1.3M Campaign Views", "3.2x Store Traffic", "12 Press Features"]
  },
  "ed-carousel-guide": {
    cat: "Campaign Concept",
    title: "Bộ 10 Slide: Công Thức Viết Storyboard 1 Trang Cho Mọi Brand Brief",
    sub: "Instagram Editorial Carousel · 4:5",
    ratio: "p",
    badge: "Carousel · 4:5",
    dur: "84K Saves · 10 Slides",
    img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80",
    accent: "#0E9FB5",
    hook: "“Lướt qua 10 slide này trước khi gửi kịch bản cho khách hàng để duyệt ngay từ vòng 1!”",
    desc: "Thiết kế visual storytelling dạng ảnh trượt (carousel) đạt tỷ lệ lưu kỷ lục trên Instagram & Threads.",
    metrics: ["84,000+ Saves", "640K Reach", "12.8% ER"]
  }
};

// Bilingual UI Dictionary (VI default, instant switch to EN)
const I18N = {
  vi: {
    langLabel: "EN",
    avail: "Nhận booking Q1/2027",
    navWork: "Dự án",
    navShort: "Short-form",
    navUgc: "UGC & Brand",
    navYoutube: "YouTube",
    navTech: "Tech & Setup",
    navServices: "Hợp tác",
    eyebrow: "Content Creator · Storyteller · Brand Partner",
    heroH1: `Nơi những câu chuyện <span class="mk" style="--mc:var(--lime)">chạm triệu</span> ánh nhìn.`,
    heroLead: "Sáng tạo nội dung ngắn viral, UGC chuyển đổi cao, YouTube storytelling và chiến dịch thương hiệu — kết nối tự nhiên với hơn 850K khán giả trẻ.",
    s1Tag: "Showreel nổi bật",
    s1H2: `Nội dung khiến người xem <span class="mk" style="--mc:#FFC9B5">dừng lướt.</span>`,
    s1Cta: "Xem toàn bộ dự án →",
    s2Tag: "Dự án tiêu biểu",
    s2H2: `Mỗi khung hình là một <span class="mk" style="--mc:#C7D3FF">điểm chạm.</span>`,
    s3Tag: "Sức ảnh hưởng & Media Kit",
    s3H2: `Khán giả của thương hiệu bạn <span class="mk" style="--mc:#BFEBD7">đang ở đây.</span>`,
    s3Sub: "Một nhà sáng tạo, đa định dạng — tối ưu ngôn ngữ kể chuyện riêng cho từng nền tảng.",
    stat1: "Lượt xem tự nhiên",
    stat2: "Followers đa kênh",
    stat3: "Tỷ lệ tương tác TB",
    stat4: "Thương hiệu hợp tác",
    s4Tag: "Gói hợp tác",
    s4H2: `Hình thức <span class="mk" style="--mc:#DCD3FF">đồng hành.</span>`,
    s4Desc: "Từ một video UGC chạy Spark Ads tối ưu chuyển đổi cho đến chuỗi chiến dịch đa nền tảng — mình phụ trách trọn gói từ nghiên cứu insight, kịch bản, quay dựng đến báo cáo hiệu quả.",
    s5Tag: "Liên hệ & Booking",
    s5H2: `Cùng tạo nên chiến dịch <span class="mk txt" style="--tc:var(--lime)">bùng nổ tiếp theo.</span>`,
    s5Desc: "Bạn đang tìm gương mặt đồng hành cho sản phẩm mới, chiến dịch ra mắt hay UGC hiệu suất cao? Gửi brief và mình sẽ phản hồi trong vòng 24 giờ."
  },
  en: {
    langLabel: "VI",
    avail: "Open for Brand Deals",
    navWork: "Work",
    navShort: "Short-form",
    navUgc: "UGC & Ads",
    navYoutube: "YouTube",
    navTech: "Tech & Lifestyle",
    navServices: "Packages",
    eyebrow: "Content Creator · Storyteller · Brand Partner",
    heroH1: `Where brand stories <span class="mk" style="--mc:var(--lime)">stop the</span> scroll.`,
    heroLead: "Viral short-form reels, high-converting UGC ads, YouTube deep-dives and creative campaigns — connecting authentically with 850K+ Gen Z & Millennial viewers.",
    s1Tag: "Featured showreel",
    s1H2: `Content that <span class="mk" style="--mc:#FFC9B5">moves</span> culture.`,
    s1Cta: "Explore all case studies →",
    s2Tag: "Selected case studies",
    s2H2: `Every second earns <span class="mk" style="--mc:#C7D3FF">attention.</span>`,
    s3Tag: "Reach & Media Kit",
    s3H2: `You'll find your next customers <span class="mk" style="--mc:#BFEBD7">among these.</span>`,
    s3Sub: "One creator, multi-platform impact — native storytelling tailored for every algorithm.",
    stat1: "Organic Views",
    stat2: "Total Followers",
    stat3: "Avg. Engagement",
    stat4: "Brand Partners",
    s4Tag: "Collaborations",
    s4H2: `Ways we <span class="mk" style="--mc:#DCD3FF">create.</span>`,
    s4Desc: "From a single high-ROAS Spark Ad to a full multi-platform launch — insight research, hook scripting, production, kinetic editing and post-campaign analytics included.",
    s5Tag: "Book & Media Kit",
    s5H2: `Let's make content <span class="mk txt" style="--tc:var(--lime)">that converts.</span>`,
    s5Desc: "Planning a product launch, ambassador campaign or paid-social creative sprint? Send over a brief and get a custom idea deck within 24 hours."
  }
};

// SVG Fallback Poster Generator if external image is offline
function makeFallbackPoster(title, accent = "#2F5BFF") {
  const safe = (title || "Creator Reel").replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#141418"/>
        <stop offset="55%" stop-color="#1f1f26"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#g)"/>
    <circle cx="650" cy="180" r="220" fill="${accent}" opacity="0.28"/>
    <text x="60" y="500" fill="#E8F46A" font-family="sans-serif" font-size="28" font-weight="700">${safe.slice(0, 34)}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Attach graceful fallback to all images (including already-errored ones)
  document.querySelectorAll("img").forEach((img) => {
    const applyFallback = () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "1";
        img.src = makeFallbackPoster(img.alt || "Creator Studio", "#FF5B23");
      }
    };
    img.addEventListener("error", applyFallback);
    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    }
  });

  // 2. Hero Ready & Scroll Reveal (.rv -> .rv.in)
  requestAnimationFrame(() => {
    document.querySelector(".hero")?.classList.add("hero-ready");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));
  }

  // Optional GSAP subtle parallax & entrance enhancement if loaded
  if (window.gsap) {
    gsap.from(".dcard", {
      y: 70,
      opacity: 0,
      duration: 0.9,
      stagger: 0.07,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });
    gsap.from(".led", {
      y: 35,
      opacity: 0,
      duration: 0.95,
      delay: 0.2,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });
  }

  // 3. Category Filtering (#filters)
  const filterBtns = document.querySelectorAll(".fbtn");
  const catSections = document.querySelectorAll(".cat");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("on", b === btn));

      catSections.forEach((sec) => {
        if (filter === "all" || sec.dataset.cat === filter) {
          sec.classList.remove("hide");
          sec.classList.add("in");
        } else {
          sec.classList.add("hide");
        }
      });
    });
  });

  // 4. Active Top Nav Link Highlighting on Scroll
  const navLinks = document.querySelectorAll(".links a[href^='#']");
  const observedTargets = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedTargets.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    observedTargets.forEach((t) => navObserver.observe(t));
  }

  // 5. Mobile Drawer Menu
  const menuBtn = document.getElementById("menuBtn");
  const mmenuLinks = document.querySelectorAll(".mmenu a");

  menuBtn?.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });

  mmenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
    });
  });

  // 6. Interactive Lightbox Modal
  const modal = document.getElementById("modal");
  const modalClose = document.getElementById("modalClose");
  const modalStage = document.getElementById("modalStage");
  const modalImg = document.getElementById("modalImg");
  const modalHook = document.getElementById("modalHook");
  const modalCat = document.getElementById("mc");
  const modalTitle = document.getElementById("mt");
  const modalDesc = document.getElementById("md");
  const modalSub = document.getElementById("msub");
  const modalMetrics = document.getElementById("mmetrics");
  const playToggle = document.getElementById("playToggle");

  function openModal(id) {
    const item = ITEMS[id];
    if (!item || !modal) return;

    modalStage.className = `modal-stage ratio-${item.ratio || "v"}`;
    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalHook.innerHTML = `<em>HOOK:</em> ${item.hook}`;
    modalCat.textContent = item.cat;
    modalTitle.textContent = item.title;
    modalSub.textContent = item.sub;
    modalDesc.textContent = item.desc;

    modalMetrics.innerHTML = (item.metrics || [])
      .map((m) => `<span>✦ ${m}</span>`)
      .join("");

    playToggle.textContent = "❚❚";
    modal.classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal?.classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-id]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.id));
  });

  playToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    const paused = modalStage.classList.toggle("paused");
    playToggle.textContent = paused ? "▶" : "❚❚";
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      document.body.classList.remove("menu-open");
    }
  });

  // 7. Copy Email & Media Kit Toast Action
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    const email = "hello@carwyncreates.com";
    navigator.clipboard?.writeText(email).catch(() => {});
    showToast("✓ Đã sao chép email: hello@carwyncreates.com");
  });

  document.getElementById("mediaKitBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    showToast("✦ Media Kit 2026: 850K+ Followers · 120M+ Views · Ratecard sẵn sàng qua email!");
    document.getElementById("among")?.scrollIntoView({ behavior: "smooth" });
  });

  // 8. Bilingual Switcher (VI <-> EN)
  let currentLang = "vi";
  const langBtn = document.getElementById("langBtn");

  langBtn?.addEventListener("click", () => {
    currentLang = currentLang === "vi" ? "en" : "vi";
    const t = I18N[currentLang];
    langBtn.textContent = t.langLabel;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key]) {
        el.innerHTML = t[key];
      }
    });

    // Re-trigger highlighter underline after innerHTML swap
    requestAnimationFrame(() => {
      document.querySelector(".hero")?.classList.add("hero-ready");
    });
    showToast(currentLang === "en" ? "Switched to English Media Kit" : "Đã chuyển sang Tiếng Việt");
  });
});

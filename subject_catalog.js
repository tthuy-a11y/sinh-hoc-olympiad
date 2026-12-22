/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — SUBJECT CONFIG, 6 DOMAINS, 6 WORLD TRADITIONS,
   4 PROGRESSIVE LEVELS (L6–12), CLASSIC LIBRARY & INTERNATIONAL CONTEST ATLAS
   ========================================================================== */

window.SUBJECT_CONFIG = {
  subjectKey: 'biology',
  storagePrefix: 'sinhhoc_',
  brandTitle: 'Sinh Học Olympiad',
  brandSymbol: '🧬',
  encyclopediaLabel: 'Cơ Chế & Quy Luật Sinh Học',
  levels: [1, 2, 3, 4],
  levelCodePrefix: { 1: 'C1', 2: 'C2', 3: 'C3', 4: 'C4' },
  levelShort: {
    1: 'Cấp 1 (L6–7)',
    2: 'Cấp 2 (L8–9 Chuyên)',
    3: 'Cấp 3 (L10–11)',
    4: 'Cấp 4 (QG & QT)'
  },
  levelPill: {
    1: 'Cấp 1·6-7',
    2: 'Cấp 2·8-9',
    3: 'Cấp 3·10-11',
    4: 'Cấp 4·QG-QT'
  },
  keypadTokens: [
    { label: 'a/b', insert: '/', title: 'Phân số xác suất' },
    { label: '%', insert: '%', title: 'Tần số phần trăm' },
    { label: '×10ⁿ', insert: 'e', title: 'Ký hiệu mũ khoa học' },
    { label: ':', insert: ':', title: 'Tỉ lệ phân ly kiểu hình' },
    { label: '−', insert: '-', title: 'Dấu âm (thế nước / điện thế màng)' },
    { label: '√', insert: '√(', title: 'Căn bậc hai (tần số alen q = √...)' },
    { label: '→', insert: '→', title: 'Chiều tổng hợp / dòng năng lượng' }
  ]
};

window.DOMAIN_CATALOG_V15 = [
  { key: 'cell', order: 1, icon: '①', short: 'Tế bào & Hóa sinh', label: 'Trục 1: Sinh Học Tế Bào, Hóa Sinh, Động Học Enzyme & Năng Lượng ATP' },
  { key: 'mol', order: 2, icon: '②', short: 'Di truyền Phân tử & NST', label: 'Trục 2: ADN – Phiên Mã – Dịch Mã, Operon, Đột Biến NST & PCR/Gel' },
  { key: 'gen', order: 3, icon: '③', short: 'Quy luật Di truyền & Phả hệ', label: 'Trục 3: Mendel, Tương Tác, Hoán Vị Bản Đồ Gen, Phả Hệ & Quần Thể' },
  { key: 'plant', order: 4, icon: '④', short: 'Sinh lý Thực vật', label: 'Trục 4: Thế Nước, Dinh Dưỡng Khoáng & Quang Hợp C₃–C₄–CAM / Hô Hấp' },
  { key: 'anim', order: 5, icon: '⑤', short: 'Sinh lý Động vật & Người', label: 'Trục 5: Điện Thế Thần Kinh, Tuần Hoàn, Đường Cong Bohr O₂–Hb, Thận & Nội Tiết' },
  { key: 'eco', order: 6, icon: '⑥', short: 'Tiến hóa & Sinh thái', label: 'Trục 6: Tiến Hóa Phát Sinh Chủng Loại, Sinh Thái Định Lượng & Thực Nghiệm' }
];

window.TRADITION_CATALOG_V15 = [
  { key: 'vn', flag: 'VN', short: 'Chuyên & HSG Việt Nam', label: 'Việt Nam: Vào 10 Chuyên Sinh (KHTN, ĐHSP, PTNK, Ams, Lam Sơn, PBC) • HSG Tỉnh • Olympic 30/4 • Duyên Hải • VBO' },
  { key: 'us', flag: 'Mỹ/USABO', short: 'Bắc Mỹ (USABO / Toronto NBC)', label: 'Bắc Mỹ: USA Biology Olympiad (USABO Open & Semifinal – CEE) • Toronto National Biology Competition (Canada)' },
  { key: 'uk_eu', flag: 'Anh/BBO', short: 'Anh & Âu (BBO / Biology Challenge)', label: 'Anh & Châu Âu: British Biology Olympiad (BBO – RSB) • Intermediate Biology Olympiad • Biology Challenge • EOES' },
  { key: 'asia', flag: 'Châu Á/IJSO', short: 'Châu Á – TBD (IJSO / SBO / ASOE)', label: 'Châu Á – TBD: IJSO Quốc tế • SJBO & SBO Singapore • ASOE Biology Úc • Vanda Science' },
  { key: 'ru_eu', flag: 'Nga/Đông Âu', short: 'Nga & Đông Âu (All-Russian / Lomonosov)', label: 'Nga & Đông Âu: All-Russian Biology Olympiad • Lomonosov Biology Olympiad • Hệ thống Sinh học Thực nghiệm MSU' },
  { key: 'intl', flag: 'IBO', short: 'Đỉnh cao IBO Quốc Tế', label: 'Olympiad Sinh Học Quốc Tế (IBO): Phân tích dữ liệu nghiên cứu, Tin sinh học & Sinh lý – Di truyền định lượng' }
];

window.LEVEL_METADATA = {
  1: {
    grade: 1,
    baseTitle: 'Cấp Độ 1 (Lớp 6–7) — Nền Tảng KHTN Sinh Học: Tế Bào – Thẩm Thấu, Bổ Sung Base ADN, Mendel 1 Tính Trạng, Quang Hợp, Tuần Hoàn & Lưới Thức Ăn',
    sub: 'Nguồn chuẩn: KHTN GDPT 2018 • Biology Challenge (Anh – RSB) • Vanda Science • IJSO Junior',
    color: '#10b981'
  },
  2: {
    grade: 2,
    baseTitle: 'Cấp Độ 2 (Lớp 8–9) — HSG THCS, Tuyển Sinh Vào 10 Chuyên Sinh & IJSO: Nguyên Phân – Giảm Phân, Nhân Đôi ¹⁵N/¹⁴N, Lệch Bộ, Tương Tác Gen, Phả Hệ & Tháp Năng Lượng',
    sub: 'Nguồn chuẩn: Đề vào 10 Chuyên Sinh KHTN, ĐHSP, PTNK, Hà Nội – Ams • HSG Sinh 9 Cấp Tỉnh • IJSO Quốc tế • SJBO Singapore',
    color: '#059669'
  },
  3: {
    grade: 3,
    baseTitle: 'Cấp Độ 3 (Lớp 10–11) — Chuyên THPT & Olympic Khu Vực: Động Học Enzyme Km/Vmax, Operon Lac, Bản Đồ Gen 3 Điểm, Thế Nước C₃–C₄–CAM, Điện Thế Màng & Quần Thể Logistic',
    sub: 'Nguồn chuẩn: Olympic 30/4 • Duyên hải Bắc Bộ • USABO Open (Mỹ) • BBO (Anh) • Campbell Biology',
    color: '#0284c7'
  },
  4: {
    grade: 4,
    baseTitle: 'Cấp Độ 4 (Lớp 11–12) — HSG Quốc Gia VBO & Quốc Tế IBO: Hóa Thẩm ATP, PCR – Bản Đồ Enzyme Cắt Gel, Hardy–Weinberg Chọn Lọc, Thanh Thải Thận, Phả Hệ Kép & Cây Chủng Loại',
    sub: 'Nguồn chuẩn: Đề HSG Quốc gia VBO • USABO Semifinal • Tuyển tập IBO Theoretical & Practical Data Analysis',
    color: '#7c3aed'
  }
};

window.SUBJECT_SYLLABUS_BLUEPRINT = [
  { id: 101, grade: 1, domain: 'cell', rank: 1, vizId: 'bio_101_osmosis', traditions: ['vn', 'uk_eu'], shortTitle: 'Kính Hiển Vi, Tỉ Lệ S/V Tế Bào & Thẩm Thấu Hồng Cầu – Tế Bào Thực Vật' },
  { id: 102, grade: 1, domain: 'mol', rank: 2, vizId: 'bio_102_macromol', traditions: ['vn', 'asia'], shortTitle: 'Nguyên Tắc Bổ Sung Chargaff (A=T, G=X), Chiều Dài & Liên Kết Hiđro ADN' },
  { id: 103, grade: 1, domain: 'gen', rank: 3, vizId: 'bio_103_mendel1', traditions: ['vn', 'uk_eu'], shortTitle: 'Thí Nghiệm Mendel, Lai Một Cặp Tính Trạng & Phép Lai Phân Tích' },
  { id: 104, grade: 1, domain: 'plant', rank: 4, vizId: 'bio_104_photosyn', traditions: ['asia', 'uk_eu'], shortTitle: 'Đóng Mở Khí Khổng, Thoát Hơi Nước & Cân Bằng Khí Quang Hợp – Hô Hấp' },
  { id: 105, grade: 1, domain: 'anim', rank: 5, vizId: 'bio_105_circul', traditions: ['vn', 'asia'], shortTitle: 'Chu Kỳ Tim, Lưu Lượng Tim (Q = f × Vs) & Trao Đổi Khí Phế Nang' },
  { id: 106, grade: 1, domain: 'eco', rank: 6, vizId: 'bio_106_foodweb', traditions: ['uk_eu', 'vn'], shortTitle: 'Lưới Thức Ăn, Bậc Dinh Dưỡng & Tích Lũy Sinh Học Độc Tố' },

  { id: 201, grade: 2, domain: 'cell', rank: 1, vizId: 'bio_201_mitomeio', traditions: ['vn', 'asia'], shortTitle: 'Động Học Số NST, Cromatit & Hàm Lượng ADN Qua Nguyên Phân – Giảm Phân' },
  { id: 202, grade: 2, domain: 'mol', rank: 2, vizId: 'bio_202_replictx', traditions: ['vn', 'us'], shortTitle: 'Nhân Đôi ADN Bán Bảo Toàn (¹⁵N/¹⁴N), Dịch Mã Ribosome & Đột Biến Điểm' },
  { id: 203, grade: 2, domain: 'mol', rank: 3, vizId: 'bio_203_aneuploid', traditions: ['vn', 'ru_eu'], shortTitle: 'Đột Biến Lệch Bộ & Không Phân Ly NST Ở Giảm Phân I vs. Giảm Phân II' },
  { id: 204, grade: 2, domain: 'gen', rank: 4, vizId: 'bio_204_interact', traditions: ['vn', 'ru_eu'], shortTitle: 'Tương Tác Gen (9:7, 9:6:1, Cộng Gộp) & Di Truyền Liên Kết Giới Tính X' },
  { id: 205, grade: 2, domain: 'gen', rank: 5, vizId: 'bio_205_pedigree', traditions: ['vn', 'us'], shortTitle: 'Phân Tích Cây Phả Hệ Người & Xác Suất Sinh Con Mang Bệnh Di Truyền' },
  { id: 206, grade: 2, domain: 'eco', rank: 6, vizId: 'bio_206_energy10', traditions: ['vn', 'uk_eu'], shortTitle: 'Tháp Năng Lượng Sinh Thái, Hiệu Suất Sinh Thái & Chu Trình Cacbon – Nitơ' },

  { id: 301, grade: 3, domain: 'cell', rank: 1, vizId: 'bio_301_michaelis', traditions: ['us', 'uk_eu', 'vn'], shortTitle: 'Động Học Enzyme Michaelis–Menten (Km, Vmax) & Chất Ức Chế Cạnh Tranh' },
  { id: 302, grade: 3, domain: 'mol', rank: 2, vizId: 'bio_302_operon', traditions: ['us', 'vn', 'intl'], shortTitle: 'Điều Hòa Operon Lac (Đột Biến I⁻, Oᶜ, P⁻, Thể Lưỡng Bội Từng Phần F\')' },
  { id: 303, grade: 3, domain: 'gen', rank: 3, vizId: 'bio_303_linkage', traditions: ['vn', 'us'], shortTitle: 'Hoán Vị Gen, Hệ Số Nhiễu & Lập Bản Đồ Di Truyền Ba Điểm (cM)' },
  { id: 304, grade: 3, domain: 'plant', rank: 4, vizId: 'bio_304_c3c4cam', traditions: ['vn', 'asia', 'us'], shortTitle: 'Thế Nước Tế Bào (Ψ = Ψs + Ψp) & Quang Hợp C₃ – C₄ – CAM, Điểm Bù CO₂' },
  { id: 305, grade: 3, domain: 'anim', rank: 5, vizId: 'bio_305_actionpot', traditions: ['us', 'vn', 'intl'], shortTitle: 'Điện Thế Hoạt Động Thần Kinh & Đường Cong Phân Ly O₂–Hb (Hiệu Ứng Bohr)' },
  { id: 306, grade: 3, domain: 'eco', rank: 6, vizId: 'bio_306_popgrowth', traditions: ['uk_eu', 'us', 'vn'], shortTitle: 'Tăng Trưởng Quần Thể Logistic (K, r) & Bắt – Đánh Dấu – Thả Lại Lincoln–Petersen' },

  { id: 401, grade: 4, domain: 'cell', rank: 1, vizId: 'bio_401_atpchemi', traditions: ['us', 'intl'], shortTitle: 'Hóa Thẩm Mitchell, Chuỗi Truyền Electron Hô Hấp & Chất Tháo Ghép DNP' },
  { id: 402, grade: 4, domain: 'mol', rank: 2, vizId: 'bio_402_pcrgel', traditions: ['us', 'uk_eu', 'intl'], shortTitle: 'Khuếch Đại PCR, Bản Đồ Cắt Enzyme Giới Hạn & Điện Di Gel Agarose' },
  { id: 403, grade: 4, domain: 'gen', rank: 3, vizId: 'bio_403_hardy', traditions: ['vn', 'us', 'intl'], shortTitle: 'Cân Bằng Hardy–Weinberg Đa Alen / Gen Trên X & Chọn Lọc Chống Alen Lặn' },
  { id: 404, grade: 4, domain: 'anim', rank: 4, vizId: 'bio_404_renal', traditions: ['vn', 'us', 'intl'], shortTitle: 'Hệ Số Thanh Thải Thận (Clearance Inulin/PAH) & Nội Tiết Phản Hồi Âm' },
  { id: 405, grade: 4, domain: 'gen', rank: 5, vizId: 'bio_405_complexped', traditions: ['vn', 'intl'], shortTitle: 'Phả Hệ Hai Bệnh Kết Hợp (Có Hoán Vị Trên X) & Xác Suất Hậu Nghiệm' },
  { id: 406, grade: 4, domain: 'eco', rank: 6, vizId: 'bio_406_phylo', traditions: ['uk_eu', 'us', 'intl'], shortTitle: 'Cây Phát Sinh Chủng Loại Tối Tiết Kiệm (Parsimony) & Đa Dạng Shannon H\'' }
];

window.CURRICULUM_TAXONOMY_V15 = {};
window.SUBJECT_SYLLABUS_BLUEPRINT.forEach(it => {
  window.CURRICULUM_TAXONOMY_V15[it.id] = { domain: it.domain, rank: it.rank, traditions: it.traditions };
});

window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    badge: '🌍 Kinh Thánh Sinh Học Olympiad Toàn Cầu',
    title: 'Campbell Biology (12th Edition — Bản Chuẩn USABO, BBO, VBO & IBO)',
    authors: 'Lisa A. Urry, Michael L. Cain, Steven A. Wasserman, Peter V. Minorsky',
    tradition: 'us',
    grades: [1, 2, 3, 4],
    focus: 'Tổng quan kết nối xuyên suốt từ Hóa sinh – Tế bào – Di truyền phân tử tới Sinh lý thực vật/động vật, Tiến hóa và Sinh thái học.',
    whyGreat: 'Nguồn tham chiếu số 1 của mọi kỳ thi Olympiad Sinh học quốc tế nhờ hệ thống sơ đồ cơ chế và thí nghiệm thực chứng chuẩn mực.',
    sampleIds: [101, 202, 304, 305]
  },
  {
    badge: '🇻🇳 Tủ Sách Chuyên Sinh Việt Nam',
    title: 'Tài Liệu Chuyên Sinh Học & Bồi Dưỡng HSG Sinh Học THCS – THPT',
    authors: 'Vũ Văn Vụ, Phan Cự Nhân, Đinh Đoàn Long, Phạm Thành Hổ, Vũ Đức Lưu',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    focus: 'Chuyên sâu Di truyền toán học, quy luật tương tác – hoán vị, phân tích phả hệ kép, cơ chế NST và bài toán sinh lý định lượng.',
    whyGreat: 'Đặc biệt sắc bén ở phương pháp đại số xác suất cho phả hệ, quần thể và đột biến không phân ly NST trong đề Chuyên và VBO.',
    sampleIds: [201, 204, 205, 405]
  },
  {
    badge: '🇺🇸 Chuyên Khảo Phân Tử & Hóa Sinh Chuyên Sâu',
    title: 'Lehninger Principles of Biochemistry & Alberts Molecular Biology of the Cell',
    authors: 'David L. Nelson, Michael M. Cox & Bruce Alberts et al.',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Động học enzyme Michaelis–Menten / Lineweaver–Burk, hóa thẩm ATP, điều hòa biểu hiện gen Operon và kỹ thuật sinh học phân tử PCR/Gel.',
    whyGreat: 'Nền tảng bắt buộc để giải các câu hỏi đọc dữ liệu thí nghiệm Western Blot, điện di và ức chế chuyển hóa ở USABO Semifinal & IBO.',
    sampleIds: [301, 302, 401, 402]
  },
  {
    badge: '🇬🇧 Trường Phái Sinh Thái & Tiến Hóa Anh Quốc',
    title: 'British Biology Olympiad (BBO), Biology Challenge & Sinh Thái Học Định Lượng',
    authors: 'Royal Society of Biology (UKBO) & Nicholas Gotelli (Primer of Ecology)',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    focus: 'Mô hình tăng trưởng quần thể Logistic, bắt – thả Lincoln–Petersen, chỉ số đa dạng Shannon–Simpson và dựng cây phát sinh chủng loại.',
    whyGreat: 'Biến Sinh thái & Tiến hóa từ môn học đọc chép thành khoa học mô hình hóa toán học và kiểm định giả thuyết sắc sảo.',
    sampleIds: [106, 206, 306, 406]
  },
  {
    badge: '🇸🇬 Olympiad Khoa Học Trẻ Châu Á – TBD',
    title: 'IJSO Biology, Singapore Biology Olympiad (SJBO / SBO) & ASOE Úc',
    authors: 'IJSO Academic Committee & Singapore Institute of Biology',
    tradition: 'asia',
    grades: [1, 2, 3],
    focus: 'Sinh lý tim mạch – hô hấp, thẩm thấu tế bào, quang hợp C₃–C₄–CAM và thiết kế đối chứng thí nghiệm thực hành.',
    whyGreat: 'Giúp học sinh THCS & đầu THPT thành thạo kỹ năng đọc đồ thị sinh lý đa biến số thực nghiệm.',
    sampleIds: [104, 105, 201, 304]
  },
  {
    badge: '🌍 Đỉnh Cao Sinh Học Thế Giới',
    title: 'Tuyển Tập Đề Thi Lý Thuyết & Thực Hành IBO (International Biology Olympiad)',
    authors: 'IBO International Jury & Host Country Scientific Committees',
    tradition: 'intl',
    grades: [4],
    focus: 'Câu hỏi cụm 4 mệnh đề Đúng/Sai dựa trên dữ liệu nghiên cứu mới: sinh lý thận Clearance, di truyền quần thể, tin sinh học và hóa sinh.',
    whyGreat: 'Đánh giá thuần túy năng lực suy luận khoa học từ bảng số liệu/hình ảnh thí nghiệm thay vì kiểm tra trí nhớ thuần túy.',
    sampleIds: [401, 402, 404, 406]
  }
];

window.US_INTL_CONTEST_GUIDE = [
  {
    region: 'Anh Quốc (RSB) • Lớp 7–9',
    ages: '12–15 tuổi',
    name: 'Biology Challenge (Royal Society of Biology — Vương Quốc Anh)',
    format: '2 bài thi trực tuyến (mỗi bài 25 phút) phủ Sinh học tế bào, cơ thể người, thực vật và hệ sinh thái tự nhiên.',
    signature: 'Khơi dậy óc quan sát tự nhiên, giải thích thí nghiệm thẩm thấu, quang hợp và chuỗi thức ăn sinh động.',
    sampleId: 101,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 8–9',
    ages: '13–15 tuổi',
    name: 'Tuyển Sinh Vào Lớp 10 Chuyên Sinh (KHTN, ĐHSP, PTNK, Hà Nội – Ams)',
    format: '5–7 câu tự luận sâu (120–150 phút): Nguyên phân – Giảm phân, ADN – Đột biến, Quy luật Mendel/Tương tác/Liên kết giới tính, Phả hệ & Sinh thái.',
    signature: 'Đòi hỏi kỹ năng tổ hợp xác suất chính xác trên cây phả hệ, biện luận phép lai và theo dõi số lượng NST/ADN qua từng kỳ phân bào.',
    sampleId: 205,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế Trẻ • Dưới 16 tuổi',
    ages: '12–15 tuổi',
    name: 'International Junior Science Olympiad (IJSO — Phần Sinh Học)',
    format: 'Trắc nghiệm + Tự luận + Thực hành hiển vi / hóa sinh thực vật – động vật.',
    signature: 'Gắn kết chặt chẽ Sinh học với Vật lí (áp suất thẩm thấu, huyết áp, quang phổ hấp thụ diệp lục) và Hóa học (pH, enzyme).',
    sampleId: 105,
    sampleExam: 1
  },
  {
    region: 'Mỹ (CEE) • THPT',
    ages: '14–18 tuổi',
    name: 'USA Biology Olympiad (USABO Open & Semifinal Exam)',
    format: 'Open: 50 câu phân tích sâu (50p); Semifinal: 120 phút gồm Trắc nghiệm đa đáp án, Đúng/Sai nhiều ý và Tự luận phân tích dữ liệu.',
    signature: 'Nổi tiếng với các bài toán Operon thể lưỡng bội từng phần, động học enzyme, đường cong Bohr O₂–Hb và bản đồ cắt ADN.',
    sampleId: 302,
    sampleExam: 1
  },
  {
    region: 'Anh Quốc (RSB) • THPT',
    ages: '16–18 tuổi',
    name: 'British Biology Olympiad (BBO)',
    format: '2 phần thi × 45 phút với các bài toán tình huống sinh thái định lượng, tiến hóa phân tử và sinh lý so sánh.',
    signature: 'Rất mạnh về ước lượng kích thước quần thể, dựng cây phát sinh chủng loại Parsimony và đọc đồ thị thực nghiệm mới.',
    sampleId: 306,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 10–11',
    ages: '15–17 tuổi',
    name: 'Olympic Truyền Thống 30/4 & Duyên Hải – Đồng Bằng Bắc Bộ Môn Sinh Học',
    format: '8–10 câu tự luận (180 phút) chia đều Vi sinh – Tế bào – Sinh lý Thực vật – Sinh lý Động vật – Di truyền.',
    signature: 'Rèn bản lĩnh giải thích cơ chế sinh lý (thế nước, quang hợp C₃/C₄, điện thế màng, hormone) bằng lập luận nhân – quả mạch lạc.',
    sampleId: 304,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 11–12',
    ages: '16–18 tuổi',
    name: 'Kỳ Thi Chọn Học Sinh Giỏi Quốc Gia Sinh Học (VBO)',
    format: '2 ngày thi Lý thuyết (180 phút/ngày, 10–12 câu tự luận phân tích thí nghiệm nghiên cứu) phủ toàn bộ 6 phân môn chuẩn IBO.',
    signature: 'Hầu hết câu hỏi đều mở đầu bằng một bảng số liệu hoặc biểu đồ thí nghiệm thật, yêu cầu rút ra quy luật và thiết kế thí nghiệm kiểm chứng.',
    sampleId: 404,
    sampleExam: 1
  },
  {
    region: 'Toàn Cầu • Đỉnh Cao THPT',
    ages: '16–19 tuổi',
    name: 'International Biology Olympiad (IBO)',
    format: '2 bài thi Lý thuyết (cấu trúc 4 mệnh đề Đúng/Sai a–b–c–d cho mỗi cụm thí nghiệm, 6 giờ) + 4 phòng thi Thực hành (6 giờ).',
    signature: 'Đỉnh cao tư duy tích hợp Hóa sinh – Di truyền – Tin sinh học – Sinh lý – Sinh thái học hiện đại.',
    sampleId: 402,
    sampleExam: 1
  }
];

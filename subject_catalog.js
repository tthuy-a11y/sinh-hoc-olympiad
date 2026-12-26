/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — GLOBAL WORLD ARCHIVE & PRECISION SVG EDITION
   52 Core Topics (208 Problems & 208 5-Stage SVG Virtual Labs) • 20 Exam Sets
   8 Global Traditions • 20 World Organizations & Open Archives •
   20 Classic Textbooks • 22 International Biology Competitions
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
  { key: 'cell', order: 1, icon: '①', short: 'Tế bào, Hóa sinh & Vi sinh', label: 'Trục 1: Sinh Học Tế Bào, Hóa Sinh Dinh Dưỡng, Động Học Enzyme, Vi Sinh & Hóa Thẩm ATP' },
  { key: 'mol', order: 2, icon: '②', short: 'Phân tử, NST & Công nghệ Gen', label: 'Trục 2: ADN – Phiên Mã – Dịch Mã, Operon, Đột Biến NST, PCR/Gel, RT-qPCR, CRISPR & ELISA' },
  { key: 'gen', order: 3, icon: '③', short: 'Quy luật Di truyền, χ² & Phả hệ', label: 'Trục 3: Mendel, Tương Tác, Bản Đồ Hoán Vị, Kiểm Định Thống Kê χ², Phả Hệ & Quần Thể' },
  { key: 'plant', order: 4, icon: '④', short: 'Giải phẫu & Sinh lý Thực vật', label: 'Trục 4: Khí Khổng, Potometer – RQ, Thế Nước C₃–C₄–CAM, Dòng Khối Münch & Phytochrome' },
  { key: 'anim', order: 5, icon: '⑤', short: 'Sinh lý Động vật, Miễn dịch & Người', label: 'Trục 5: Tuần Hoàn – Hô Hấp, Nhóm Máu ABO–Rh, Phản Xạ – Điện Thế Màng, Bohr O₂–Hb & Thận' },
  { key: 'eco', order: 6, icon: '⑥', short: 'Tiến hóa, Phân loại & Sinh thái', label: 'Trục 6: Lưới Thức Ăn, Ô Quadrat – Khóa Lưỡng Phân, Quần Thể Logistic & Cây Chủng Loại' }
];

window.TRADITION_CATALOG_V15 = [
  { key: 'vn', flag: '🇻🇳 VN', short: 'Việt Nam (Chuyên & VBO)', label: 'Việt Nam: Vào 10 Chuyên Sinh (KHTN, ĐHSP, PTNK, Ams, Lam Sơn, PBC) • Olympic 30/4 • Hùng Vương • Duyên Hải • VBO & TST' },
  { key: 'us', flag: '🇺🇸🇨🇦 Bắc Mỹ', short: 'Mỹ & Canada (USABO / Toronto NBC)', label: 'Bắc Mỹ: CEE (USABO Open, Semifinal & National Finals) • HHMI BioInteractive • University of Toronto NBC & CBO Canada' },
  { key: 'uk_eu', flag: '🇬🇧 Anh/Commonwealth', short: 'Anh & Khối TVC (RSB BBO / Bio Challenge)', label: 'Anh Quốc & Khối Thịnh Vượng Chung: Royal Society of Biology (British Biology Olympiad BBO, Intermediate iBO & Biology Challenge)' },
  { key: 'eu_cont', flag: '🇪🇺 Lục địa Âu', short: 'Lục địa Âu (Đức IPN / Séc / Ba Lan / EOES)', label: 'Châu Âu Lục Địa: Đức (IPN BiologieOlympiade) • CH Séc (Biologická olympiáda) • Ba Lan (OB) • Thụy Sĩ (SBO) • EOES' },
  { key: 'ru_eu', flag: '🇷🇺 Nga/Đông Âu', short: 'Nga & Đông Âu (Vseros / MSU)', label: 'Nga & Đông Âu: All-Russian Biology Olympiad (Vseros) • Lomonosov Biology Olympiad (ĐHQG Moscow MSU) • Baltic Bio' },
  { key: 'asia', flag: '🌏 Châu Á – Úc', short: 'Châu Á – Úc (CNBO/JBO/INBO/IJSO/Úc)', label: 'Châu Á – TBD: IJSO • Trung Quốc (CNBO) • Nhật Bản (JBO) • Ấn Độ (INBO – HBCSE) • Singapore (SJBO/SBO) • Úc (ASOE Biology)' },
  { key: 'latam', flag: '🌎 Ibero/Mỹ Latinh', short: 'Ibero-America (OIAB / OBB)', label: 'Mỹ Latinh & Bán đảo Iberia: Olimpiada Iberoamericana de Biología (OIAB) • Brazil (OBB – Instituto Butantan) • Tây Ban Nha (OEB)' },
  { key: 'intl', flag: '🌍 Toàn Cầu', short: 'Toàn Cầu (IBO / Tin Sinh Học)', label: 'Đỉnh Cao Toàn Cầu: International Biology Olympiad (IBO) • Tin Sinh Học NCBI/EMBL-EBI & Cold Spring Harbor DNALC' }
];

window.LEVEL_METADATA = {
  1: {
    grade: 1,
    baseTitle: 'Cấp Độ 1 (Lớp 6–7) — Nền Tảng KHTN & Sinh Học Trẻ Thế Giới: Hiển Vi – Thẩm Thấu, Hóa Sinh Thực Phẩm, ADN Chargaff, Mendel, Quang Hợp, Tuần Hoàn, Lưới Thức Ăn & Ô Quadrat',
    sub: 'Nguồn chuẩn: KHTN GDPT 2018 • RSB Biology Challenge (Anh) • Vanda Global • Australian Big Science / ASOE Jr • IJSO Junior',
    color: '#10b981'
  },
  2: {
    grade: 2,
    baseTitle: 'Cấp Độ 2 (Lớp 8–9) — Chuyên Sinh, IJSO & Thực Nghiệm Châu Âu: Phân Bào, Nhân Đôi ¹⁵N/¹⁴N, Lệch Bội, Tương Tác Gen, Phả Hệ, Khí Kế Potometer – RQ, Nhóm Máu ABO–Rh & Tháp Sinh Thái',
    sub: 'Nguồn chuẩn: Vào 10 Chuyên Sinh (KHTN, ĐHSP, PTNK, Ams) • IJSO Quốc tế • EOES Châu Âu • SJBO Singapore • UToronto NBC • Vseros Gr.8–9',
    color: '#059669'
  },
  3: {
    grade: 3,
    baseTitle: 'Cấp Độ 3 (Lớp 10–11) — Chuyên THPT & Quốc Gia Các Cường Quốc: Enzyme Km/Vmax, Vi Sinh CFU/mL, Operon Lac, Bản Đồ Gen 3 Điểm, Kiểm Định Thống Kê χ², C₃–C₄–CAM, Điện Thế Màng & Logistic',
    sub: 'Nguồn chuẩn: Olympic 30/4 & Duyên Hải • USABO Open (Mỹ) • RSB BBO & iBO (Anh) • INBO (Ấn Độ) • JBO (Nhật Bản) • Campbell Biology',
    color: '#0284c7'
  },
  4: {
    grade: 4,
    baseTitle: 'Cấp Độ 4 (Lớp 11–12) — Đỉnh Cao VBO, USABO Semifinal & IBO: Hóa Thẩm ATP, PCR/Gel, RT-qPCR – CRISPR – ELISA, Hardy–Weinberg, Phả Hệ Kép, Dòng Khối Münch – Phytochrome, Thận & Cây Chủng Loại',
    sub: 'Nguồn chuẩn: VBO & TST Việt Nam • USABO Semifinal & Finals • CNBO (Trung Quốc) • IPN Đức & Vseros MSU • OIAB • IBO Theoretical & Practical',
    color: '#7c3aed'
  }
};

window.SUBJECT_SYLLABUS_BLUEPRINT = [
  /* CẤP 1 (L6–7): Tế bào thẩm thấu → Hóa sinh dinh dưỡng → ADN Chargaff → Mendel → Quang hợp khí khổng → Tuần hoàn tim phổi → Lưới thức ăn → Ô Quadrat & Khóa lưỡng phân */
  { id: 101, grade: 1, domain: 'cell', rank: 1, vizId: 'bio_101_osmosis', traditions: ['vn', 'uk_eu'], shortTitle: 'Kính Hiển Vi, Tỉ Lệ S/V Tế Bào & Thẩm Thấu Hồng Cầu – Thực Vật' },
  { id: 107, grade: 1, domain: 'cell', rank: 2, vizId: 'bio_107_nutritest', traditions: ['uk_eu', 'eu_cont', 'asia'], shortTitle: 'Năng Lượng Khẩu Phần (4–9–4 kcal/g), Nhiệt Lượng Kế & Thuốc Thử Iod – Benedict – Biuret' },
  { id: 102, grade: 1, domain: 'mol', rank: 3, vizId: 'bio_102_macromol', traditions: ['vn', 'asia'], shortTitle: 'Nguyên Tắc Bổ Sung Chargaff (A=T, G=X), Chiều Dài & Liên Kết Hiđro ADN' },
  { id: 103, grade: 1, domain: 'gen', rank: 4, vizId: 'bio_103_mendel1', traditions: ['vn', 'uk_eu'], shortTitle: 'Thí Nghiệm Mendel, Lai Một Cặp Tính Trạng & Phép Lai Phân Tích' },
  { id: 104, grade: 1, domain: 'plant', rank: 5, vizId: 'bio_104_photosyn', traditions: ['asia', 'uk_eu'], shortTitle: 'Đóng Mở Khí Khổng, Thoát Hơi Nước & Cân Bằng Khí Quang Hợp – Hô Hấp' },
  { id: 105, grade: 1, domain: 'anim', rank: 6, vizId: 'bio_105_circul', traditions: ['vn', 'asia'], shortTitle: 'Chu Kỳ Tim, Lưu Lượng Tim (Q = f × Vs) & Trao Đổi Khí Phế Nang' },
  { id: 106, grade: 1, domain: 'eco', rank: 7, vizId: 'bio_106_foodweb', traditions: ['uk_eu', 'vn'], shortTitle: 'Lưới Thức Ăn, Bậc Dinh Dưỡng & Khuếch Đại Sinh Học Độc Tố' },
  { id: 108, grade: 1, domain: 'eco', rank: 8, vizId: 'bio_108_quadrat', traditions: ['uk_eu', 'asia', 'eu_cont'], shortTitle: 'Lấy Mẫu Ô Tiêu Chuẩn (Quadrat), Đường Cong Loài – Diện Tích & Khóa Lưỡng Phân' },
  { id: 109, grade: 1, domain: 'cell', rank: 9, vizId: 'bio_109_microbe_phage', traditions: ['uk_eu', 'asia', 'vn'], shortTitle: 'Vi Khuẩn – Thực Khuẩn Thể T₄, Phân Đôi Nhân Sơ (2ⁿ), Thanh Trùng Pasteur & Vòng Vô Khuẩn' },
  { id: 110, grade: 1, domain: 'plant', rank: 10, vizId: 'bio_110_seed_xylem', traditions: ['vn', 'eu_cont', 'asia'], shortTitle: 'Hô Hấp Hạt Nảy Mầm, Áp Suất Rễ Đẩy Nhựa Nguyên, Mao Dẫn Mạch Gỗ & Vòng Gỗ Hàng Năm' },
  { id: 111, grade: 1, domain: 'anim', rank: 11, vizId: 'bio_111_digest_thermo', traditions: ['vn', 'uk_eu', 'asia'], shortTitle: 'Enzyme Tiêu Hóa Amylase – Pepsin, Nhung Mao Ruột Non, Khẩu Phần Khoáng & Cân Bằng Nhiệt' },
  { id: 112, grade: 1, domain: 'gen', rank: 12, vizId: 'bio_112_sex_chrom_twins', traditions: ['vn', 'us', 'uk_eu'], shortTitle: 'Nhiễm Sắc Thể Giới Tính (XY, XO, ZW), Chỉ Số Nguyên Phân & Quy Tắc Sinh Đôi Weinberg' },
  { id: 113, grade: 1, domain: 'eco', rank: 13, vizId: 'bio_113_simpson_carbon', traditions: ['uk_eu', 'eu_cont', 'asia'], shortTitle: 'Chỉ Số Đa Dạng Simpson D, Bể Chứa Cacbon Rừng Ngập Mặn & Làm Mát Tiểu Khí Hậu Đô Thị' },

  /* CẤP 2 (L8–9): Phân bào NST → Nhân đôi ¹⁵N/¹⁴N & Dịch mã → Lệch bội → Tương tác gen → Phả hệ cơ bản → Potometer & Thương số hô hấp RQ → Nhóm máu ABO–Rh & Phản xạ → Tháp năng lượng 10% + 7 CĐ mở rộng v6.0 */
  { id: 201, grade: 2, domain: 'cell', rank: 1, vizId: 'bio_201_mitomeio', traditions: ['vn', 'asia'], shortTitle: 'Động Học Số NST, Cromatit & Hàm Lượng ADN Qua Nguyên Phân – Giảm Phân' },
  { id: 202, grade: 2, domain: 'mol', rank: 2, vizId: 'bio_202_replictx', traditions: ['vn', 'us'], shortTitle: 'Nhân Đôi ADN Bán Bảo Toàn (¹⁵N/¹⁴N), Dịch Mã Polysome & Đột Biến Điểm' },
  { id: 203, grade: 2, domain: 'mol', rank: 3, vizId: 'bio_203_aneuploid', traditions: ['vn', 'ru_eu'], shortTitle: 'Đột Biến Lệch Bội & Không Phân Ly NST Ở Giảm Phân I vs. Giảm Phân II' },
  { id: 204, grade: 2, domain: 'gen', rank: 4, vizId: 'bio_204_interact', traditions: ['vn', 'ru_eu'], shortTitle: 'Tương Tác Gen (9:7, 9:6:1, Cộng Gộp) & Di Truyền Liên Kết Giới Tính X' },
  { id: 205, grade: 2, domain: 'gen', rank: 5, vizId: 'bio_205_pedigree', traditions: ['vn', 'us'], shortTitle: 'Phân Tích Cây Phả Hệ Người & Xác Suất Sinh Con Mang Bệnh Di Truyền' },
  { id: 207, grade: 2, domain: 'plant', rank: 6, vizId: 'bio_207_potomrq', traditions: ['asia', 'eu_cont', 'vn'], shortTitle: 'Đo Thoát Hơi Nước Bằng Khí Kế Potometer, Quang Hợp Thực & Thương Số Hô Hấp (RQ)' },
  { id: 208, grade: 2, domain: 'anim', rank: 7, vizId: 'bio_208_aborh', traditions: ['vn', 'us', 'ru_eu'], shortTitle: 'Di Truyền – Miễn Dịch Nhóm Máu ABO – Rh, Cung Phản Xạ & Điều Hòa Đường Huyết' },
  { id: 206, grade: 2, domain: 'eco', rank: 8, vizId: 'bio_206_energy10', traditions: ['vn', 'uk_eu'], shortTitle: 'Tháp Năng Lượng Sinh Thái, Hiệu Suất Sinh Thái 10% & Chu Trình Cacbon – Nitơ' },
  { id: 209, grade: 2, domain: 'mol', rank: 9, vizId: 'bio_209_splicing_tx', traditions: ['vn', 'us', 'asia'], shortTitle: 'Cắt Nối Thay Thế Intron – Exon (Alternative Splicing), Chi Phí ATP Dịch Mã & Trượt Polysome' },
  { id: 210, grade: 2, domain: 'mol', rank: 10, vizId: 'bio_210_chrom_polyploid', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Đột Biến Cấu Trúc NST (Chuyển Đoạn Robertsonian, Đảo Đoạn) & Đa Bội Hóa Tứ Bội 4n' },
  { id: 211, grade: 2, domain: 'gen', rank: 11, vizId: 'bio_211_mendel_multigene', traditions: ['vn', 'ru_eu', 'us'], shortTitle: 'Lai Đa Tính Trạng Mendel, Quy Tắc Nhân Xác Suất Độc Lập & Xác Suất Có Điều Kiện Kiểu Hình' },
  { id: 212, grade: 2, domain: 'gen', rank: 12, vizId: 'bio_212_cytoplasmic_cms', traditions: ['vn', 'asia', 'eu_cont'], shortTitle: 'Bất Thụ Đực Tế Bào Chất (CMS), Phân Ly Lục Lạp Ngẫu Nhiên, Đột Biến mtDNA & Hiệu Ứng Dòng Mẹ' },
  { id: 213, grade: 2, domain: 'plant', rank: 13, vizId: 'bio_213_npk_rhizobium', traditions: ['vn', 'eu_cont', 'asia'], shortTitle: 'Cố Định Đạm Nốt Sần Rhizobium (16 ATP/N₂), Phân Bón NPK, Thủy Canh Hoagland & Định Luật Liebig' },
  { id: 214, grade: 2, domain: 'anim', rank: 14, vizId: 'bio_214_spirometry_vaccine', traditions: ['vn', 'us', 'asia'], shortTitle: 'Hô Hấp Ký Phổi (Dung Tích Sống VC, Thông Khí Phế Nang) & Miễn Dịch Cộng Đồng – Bán Hủy IgG' },
  { id: 215, grade: 2, domain: 'eco', rank: 15, vizId: 'bio_215_npp_succession', traditions: ['uk_eu', 'us', 'vn'], shortTitle: 'Chai Sáng – Chai Tối Đo GPP/NPP Thủy Vực, Hiệu Suất Sinh Trưởng NPE & Diễn Thế Sinh Thái' },

  /* CẤP 3 (L10–11): Enzyme Michaelis–Menten → Sinh trưởng vi sinh CFU/Chemostat → Operon Lac/Trp → Bản đồ gen 3 điểm → Kiểm định Chi-bình phương χ² → Thế nước & C₃–C₄–CAM → Điện thế màng & Bohr O₂–Hb → Logistic & Lincoln–Petersen + 4 CĐ mở rộng v6.0 */
  { id: 301, grade: 3, domain: 'cell', rank: 1, vizId: 'bio_301_michaelis', traditions: ['us', 'uk_eu', 'vn'], shortTitle: 'Động Học Enzyme Michaelis–Menten (Km, Vmax) & Chất Ức Chế Cạnh Tranh' },
  { id: 307, grade: 3, domain: 'cell', rank: 2, vizId: 'bio_307_microcfu', traditions: ['us', 'asia', 'vn'], shortTitle: 'Sinh Trưởng Vi Sinh Vật (N = N₀·2ⁿ, Pha Lag–Log), Đếm Khuẩn Lạc CFU/mL & Chemostat' },
  { id: 302, grade: 3, domain: 'mol', rank: 3, vizId: 'bio_302_operon', traditions: ['us', 'vn', 'intl'], shortTitle: 'Điều Hòa Operon Lac (Đột Biến I⁻, Oᶜ, P⁻, Thể Lưỡng Bội Từng Phần F\')' },
  { id: 303, grade: 3, domain: 'gen', rank: 4, vizId: 'bio_303_linkage', traditions: ['vn', 'us'], shortTitle: 'Hoán Vị Gen, Hệ Số Nhiễu & Lập Bản Đồ Di Truyền Ba Điểm (cM)' },
  { id: 308, grade: 3, domain: 'gen', rank: 5, vizId: 'bio_308_chisq', traditions: ['uk_eu', 'us', 'intl'], shortTitle: 'Kiểm Định Thống Kê Chi-Bình Phương (χ² = Σ(O−E)²/E), Bậc Tự Do df & Cỡ Mẫu Di Truyền' },
  { id: 304, grade: 3, domain: 'plant', rank: 6, vizId: 'bio_304_c3c4cam', traditions: ['vn', 'asia', 'us'], shortTitle: 'Thế Nước Tế Bào (Ψ = Ψs + Ψp), Quang Hợp C₃ – C₄ – CAM & Điểm Bù CO₂' },
  { id: 305, grade: 3, domain: 'anim', rank: 7, vizId: 'bio_305_actionpot', traditions: ['us', 'vn', 'intl'], shortTitle: 'Điện Thế Hoạt Động Thần Kinh & Đường Cong Phân Ly O₂–Hb (Hiệu Ứng Bohr)' },
  { id: 306, grade: 3, domain: 'eco', rank: 8, vizId: 'bio_306_popgrowth', traditions: ['uk_eu', 'us', 'vn'], shortTitle: 'Tăng Trưởng Quần Thể Logistic (K, r) & Bắt – Đánh Dấu – Thả Lại Lincoln–Petersen' },
  { id: 309, grade: 3, domain: 'cell', rank: 9, vizId: 'bio_309_beer_chromatog', traditions: ['us', 'uk_eu', 'intl'], shortTitle: 'Quang Phổ Hấp Phụ Beer–Lambert (A = εℓC, NADH 340 nm), Sắc Ký Sắc Tố Rf & Độ Tinh Khiết A₂₆₀' },
  { id: 310, grade: 3, domain: 'mol', rank: 10, vizId: 'bio_310_trp_sanger', traditions: ['us', 'intl', 'vn'], shortTitle: 'Operon Tryptophan (Ức Chế × Attenuation), Giải Trình Tự Sanger ddNTP, Bisulfit CpG & In Vết Igf2' },
  { id: 311, grade: 3, domain: 'anim', rank: 11, vizId: 'bio_311_nernst_sarcomere', traditions: ['us', 'intl', 'vn'], shortTitle: 'Phương Trình Nernst & Goldman–Hodgkin–Katz (GHK), Cộng Gộp EPSP–IPSP & Co Cơ Sarcomere' },
  { id: 312, grade: 3, domain: 'eco', rank: 12, vizId: 'bio_312_lotka_island', traditions: ['uk_eu', 'us', 'intl'], shortTitle: 'Cạnh Tranh Lotka–Volterra, Đảo Sinh Địa Lý MacArthur–Wilson & Bảng Sống Thủy Sinh R₀ / G' },

  /* CẤP 4 (L11–12): Hóa thẩm ATP → PCR & Bản đồ enzyme cắt → RT-qPCR, CRISPR–Cas9 & ELISA → Hardy–Weinberg & Chọn lọc → Phả hệ kép có hoán vị → Dòng khối Münch & Phytochrome → Thanh thải thận Clearance → Cây chủng loại Parsimony & Shannon H' + 4 CĐ mở rộng v6.0 */
  { id: 401, grade: 4, domain: 'cell', rank: 1, vizId: 'bio_401_atpchemi', traditions: ['us', 'intl'], shortTitle: 'Hóa Thẩm Mitchell, Chuỗi Truyền Electron Hô Hấp & Chất Tháo Ghép DNP' },
  { id: 402, grade: 4, domain: 'mol', rank: 2, vizId: 'bio_402_pcrgel', traditions: ['us', 'uk_eu', 'intl'], shortTitle: 'Khuếch Đại PCR, Bản Đồ Cắt Enzyme Giới Hạn & Điện Di Gel Agarose' },
  { id: 407, grade: 4, domain: 'mol', rank: 3, vizId: 'bio_407_qpcrelisa', traditions: ['intl', 'us', 'asia'], shortTitle: 'Định Lượng Biểu Hiện Gen RT-qPCR (2⁻ΔΔCt), Thiết Kế PAM CRISPR–Cas9 & Miễn Dịch ELISA' },
  { id: 403, grade: 4, domain: 'gen', rank: 4, vizId: 'bio_403_hardy', traditions: ['vn', 'us', 'intl'], shortTitle: 'Cân Bằng Hardy–Weinberg Đa Alen / Gen Trên X & Chọn Lọc Chống Alen Lặn' },
  { id: 405, grade: 4, domain: 'gen', rank: 5, vizId: 'bio_405_complexped', traditions: ['vn', 'intl'], shortTitle: 'Phả Hệ Hai Bệnh Kết Hợp (Có Hoán Vị Trên X) & Xác Suất Hậu Nghiệm' },
  { id: 408, grade: 4, domain: 'plant', rank: 6, vizId: 'bio_408_phytomunch', traditions: ['intl', 'eu_cont', 'ru_eu', 'vn'], shortTitle: 'Dòng Khối Mạch Rây Münch, Quang Chu Kỳ Phytochrome (Pr ⇌ Pfr), Hormone & Tắc Mạch Gỗ' },
  { id: 404, grade: 4, domain: 'anim', rank: 7, vizId: 'bio_404_renal', traditions: ['vn', 'us', 'intl'], shortTitle: 'Hệ Số Thanh Thải Thận (Clearance Inulin/PAH) & Nội Tiết Phản Hồi Âm' },
  { id: 406, grade: 4, domain: 'eco', rank: 8, vizId: 'bio_406_phylo', traditions: ['uk_eu', 'us', 'latam', 'intl'], shortTitle: 'Cây Phát Sinh Chủng Loại Tối Tiết Kiệm (Parsimony) & Đa Dạng Shannon H\'' },
  { id: 409, grade: 4, domain: 'cell', rank: 9, vizId: 'bio_409_allosteric_redox', traditions: ['us', 'intl', 'vn'], shortTitle: 'Động Học Enzyme Dị Lập Thể Hill, Ức Chế Phi Cạnh Tranh, Thế Khử ΔG°\' = −nFΔE°\' & Hằng Số kcat' },
  { id: 410, grade: 4, domain: 'gen', rank: 10, vizId: 'bio_410_wright_qtl_ld', traditions: ['us', 'intl', 'vn'], shortTitle: 'Hệ Số Cận Huyết Wright F, Nguy Cơ Bệnh Lặn Nội Phối, Chọn Giống R = h²S & Mất Cân Bằng Liên Kết LD' },
  { id: 411, grade: 4, domain: 'anim', rank: 11, vizId: 'bio_411_bicarb_starling', traditions: ['us', 'intl', 'vn'], shortTitle: 'Đệm Bicarbonat Máu Henderson–Hasselbalch, Áp Suất Lọc Mao Mạch Starling, ECG & Nguyên Lý Fick' },
  { id: 412, grade: 4, domain: 'mol', rank: 12, vizId: 'bio_412_bioinfo_clock', traditions: ['intl', 'us', 'uk_eu'], shortTitle: 'Tin Sinh Học IBO: Gióng Hàng Needleman–Wunsch, Đồng Hồ Phân Tử Jukes–Cantor & Khung Đọc ORF' }
];

window.CURRICULUM_TAXONOMY_V15 = {};
window.SUBJECT_SYLLABUS_BLUEPRINT.forEach(it => {
  window.CURRICULUM_TAXONOMY_V15[it.id] = { domain: it.domain, rank: it.rank, traditions: it.traditions };
});

/* ==========================================================================
   20 TỔ CHỨC SINH HỌC QUỐC TẾ & KHO ĐỀ / HỌC LIỆU MỞ CHÍNH THỨC TRÊN THẾ GIỚI
   ========================================================================== */
window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES = [
  {
    code: 'IBO-Official',
    region: 'Toàn Cầu • Đỉnh Cao Olympiad (1990 – nay)',
    tradition: 'intl',
    grades: [3, 4],
    name: 'International Biology Olympiad (IBO) — Official Theoretical & Practical Archive',
    host: 'Hiệp hội Olympiad Sinh học Quốc tế (khai sinh năm 1990 tại Olomouc, Tiệp Khắc)',
    officialUrl: 'https://www.ibo-info.org/en/info/papers.html',
    openResources: 'Kho đề chính thức Lý thuyết (cấu trúc cụm 4 mệnh đề Đúng/Sai dựa trên dữ liệu nghiên cứu mới) và 4 phòng Thực hành (Hóa sinh, Sinh học phân tử – Tin sinh, Giải phẫu – Sinh lý Thực vật, Sinh thái – Động vật).',
    howToUse: 'Tiêu chuẩn vàng thế giới về kỹ năng đọc biểu đồ thực nghiệm lạ: RT-qPCR, ELISA, thanh thải thận Clearance, dòng khối Münch và dựng cây phát sinh chủng loại.',
    sampleTopicIds: [401, 404, 407, 408],
    sampleExamSetId: 'bio_exam_12'
  },
  {
    code: 'RSB-UKBC',
    region: 'Vương Quốc Anh • Hội Sinh Học Hoàng Gia (RSB)',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    name: 'Royal Society of Biology & UKBC — BBO, Intermediate iBO & Biology Challenge',
    host: 'UK Biology Competitions (UKBC) & Hội Sinh học Hoàng gia Anh (London)',
    officialUrl: 'https://ukbiologycompetitions.org/',
    openResources: 'Kho đề mẫu và khung năng lực mở cho 3 bậc tuổi: Biology Challenge (Lớp 8–9), Intermediate Biology Olympiad iBO (Lớp 10–11) và British Biology Olympiad BBO (Lớp 11–12).',
    howToUse: 'Đặc biệt mạnh về sinh thái định lượng (lấy mẫu Quadrat, bắt–thả Lincoln–Petersen), kiểm định thống kê Chi-bình phương χ², hóa sinh thực phẩm và tiến hóa.',
    sampleTopicIds: [107, 108, 306, 308],
    sampleExamSetId: 'bio_exam_03'
  },
  {
    code: 'CEE-USABO',
    region: 'Hoa Kỳ • Trung Tâm Xuất Sắc Giáo Dục (CEE)',
    tradition: 'us',
    grades: [2, 3, 4],
    name: 'USA Biology Olympiad (USABO — Open Exam, Semifinal & National Finals)',
    host: 'Center for Excellence in Education (CEE, Virginia, Hoa Kỳ)',
    officialUrl: 'https://www.usabo-trc.org/',
    openResources: 'Trung tâm Tài nguyên Huấn luyện USABO (TRC), hệ thống đề Open Exam (50 câu phân tích cơ chế sâu) và Semifinal Exam (Trắc nghiệm đa ý + Đúng/Sai + Tự luận số liệu).',
    howToUse: 'Đấu trường khắc nghiệt bậc nhất Bắc Mỹ về điều hòa Operon thể lưỡng bội từng phần F\', động học enzyme Lineweaver–Burk, điện thế màng và sinh học phân tử.',
    sampleTopicIds: [301, 302, 305, 407],
    sampleExamSetId: 'bio_exam_07'
  },
  {
    code: 'UTORONTO-NBC',
    region: 'Canada • Đại Học Toronto & CBO',
    tradition: 'us',
    grades: [2, 3, 4],
    name: 'University of Toronto National Biology Competition (NBC) & Canadian CBO',
    host: 'Khoa Sinh thái & Tiến hóa, Đại học Toronto & Canadian Biology Olympiad',
    officialUrl: 'https://biocomp.utoronto.ca/past-comps/exams',
    openResources: 'Một trong những kho đề mở quý giá nhất thế giới: hơn 25 năm trọn bộ đề thi 50 câu + đáp án chính thức miễn phí 100% của Đại học Toronto.',
    howToUse: 'Bám sát 100% cấu trúc Campbell Biology với các câu hỏi tinh tế về nhóm máu ABO–Rh, di truyền quần thể Hardy–Weinberg, hô hấp tế bào và sinh lý thực vật.',
    sampleTopicIds: [205, 208, 304, 403],
    sampleExamSetId: 'bio_exam_06'
  },
  {
    code: 'HHMI-BIOINTERACTIVE',
    region: 'Hoa Kỳ & Toàn Cầu • Viện Y Học Howard Hughes',
    tradition: 'us',
    grades: [1, 2, 3, 4],
    name: 'HHMI BioInteractive — Data Points, Virtual Bacterial ID, PCR & Immunology Labs',
    host: 'Howard Hughes Medical Institute (Chevy Chase, Maryland, Hoa Kỳ)',
    officialUrl: 'https://www.biointeractive.org/',
    openResources: 'Hàng trăm bộ dữ liệu nghiên cứu thực (Data Points), phòng thí nghiệm ảo Miễn dịch ELISA, Định danh vi khuẩn 16S rRNA, CRISPR–Cas9 và Tiến hóa quần thể.',
    howToUse: 'Rèn trực tiếp kỹ năng đọc đồ thị từ các bài báo Nature / Science — định dạng câu hỏi cốt lõi của USABO Semifinal, BBO, VBO và IBO hiện đại.',
    sampleTopicIds: [106, 306, 402, 407],
    sampleExamSetId: 'bio_exam_11'
  },
  {
    code: 'HBCSE-INBO-IN',
    region: 'Ấn Độ • Viện Tata TIFR – HBCSE & IABT',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Indian National Biology Olympiad (INBO), NSEB & INJSO Official Past Papers',
    host: 'Trung tâm Giáo dục Khoa học Homi Bhabha (HBCSE – TIFR, Mumbai) & IABT',
    officialUrl: 'https://olympiads.hbcse.tifr.res.in/how-to-prepare/past-papers/',
    openResources: 'Kho đề tiếng Anh mở hoàn toàn kèm đáp án chính thức của INJSO (Khoa học trẻ U16), NSEB (Vòng 1) và INBO (Vòng 2 phân tích dữ liệu sâu từ 2008–nay).',
    howToUse: 'Đề INBO nổi tiếng kết hợp bài toán đếm khuẩn lạc vi sinh CFU/mL, khí kế Potometer, thương số hô hấp RQ, bản đồ gen và tập tính học rất chuẩn mực.',
    sampleTopicIds: [207, 303, 307, 406],
    sampleExamSetId: 'bio_exam_09'
  },
  {
    code: 'IPN-DE-BIO',
    region: 'CHLB Đức • Viện Nghiên Cứu Leibniz IPN Kiel',
    tradition: 'eu_cont',
    grades: [2, 3, 4],
    name: 'Internationale BiologieOlympiade Deutschland (IPN Kiel 4-Round Archive)',
    host: 'Viện Nghiên cứu Giáo dục Khoa học và Toán học Leibniz (IPN Kiel, CHLB Đức)',
    officialUrl: 'https://www.scienceolympiaden.de/ibo',
    openResources: 'Lưu trữ mở các bài toán thực nghiệm Vòng 1, bài lý thuyết Vòng 2 và chuyên đề huấn luyện Vòng 3–4 tuyển đội tuyển IBO CHLB Đức.',
    howToUse: 'Tuyệt vời để học cách thiết kế đối chứng thí nghiệm thực vật (quang chu kỳ Phytochrome Pr/Pfr, sắc ký sắc tố lá), enzyme và sinh lý cảm giác.',
    sampleTopicIds: [107, 207, 301, 408],
    sampleExamSetId: 'bio_exam_11'
  },
  {
    code: 'JBO-JAPAN',
    region: 'Nhật Bản • Ủy Ban Olympiad Sinh Học Nhật Bản',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Japan Biology Olympiad (JBO — Sơ Loại Phân Tích Đồ Thị & Chung Kết Thực Nghiệm)',
    host: 'Ủy ban Khoa học Olympiad Sinh học Nhật Bản (JBO Committee)',
    officialUrl: 'http://www.jbo-info.jp/',
    openResources: 'Tuyển tập đề Vòng sơ loại toàn quốc (chuyên về đọc hiểu thí nghiệm nghiên cứu dài) và Vòng chung kết thực hành tại các đại học quốc gia Nhật Bản.',
    howToUse: 'Phong cách Nhật Bản dẫn dắt thí sinh tự suy ra cơ chế mới từ bảng số liệu nuôi cấy liên tục Chemostat, đột biến khuyết dưỡng và sinh học phát triển.',
    sampleTopicIds: [202, 302, 307, 407],
    sampleExamSetId: 'bio_exam_09'
  },
  {
    code: 'CNBO-CHINA',
    region: 'Trung Quốc • Hội Động Vật & Thực Vật Học Trung Quốc',
    tradition: 'asia',
    grades: [3, 4],
    name: 'China National Biology Olympiad (CNBO — Sơ Loại Liên Tỉnh & Chung Kết Quốc Gia)',
    host: 'Hội Động vật học & Hội Thực vật học Trung Quốc phối hợp ĐH Bắc Kinh / Thanh Hoa',
    officialUrl: 'http://czs.ioz.cas.cn/',
    openResources: 'Đề thi Liên đoàn Sinh học các tỉnh và Chung kết Quốc gia CNBO — hệ thống đề có chiều sâu giải phẫu thực vật, hóa sinh và sinh học phân tử hàng đầu thế giới.',
    howToUse: 'Rèn độ chính xác cao ở các bài toán hóa thẩm ti thể – lục lạp, bản đồ cắt plasmid kép, RT-qPCR, sinh lý thận và nội tiết học.',
    sampleTopicIds: [401, 402, 404, 407, 408],
    sampleExamSetId: 'bio_exam_11'
  },
  {
    code: 'MSU-VSEROS-RU',
    region: 'Nga & Đông Âu • ĐHQG Moscow (MSU) & Vseros',
    tradition: 'ru_eu',
    grades: [2, 3, 4],
    name: 'All-Russian Biology Olympiad (Vseros) & Lomonosov Biology Olympiad (MSU)',
    host: 'Khoa Sinh học ĐHQG M.V. Lomonosov Moscow (MSU) & Hội đồng Vseros Liên bang Nga',
    officialUrl: 'https://olymp.msu.ru/',
    openResources: 'Kho đề lý thuyết đa dạng và đề thực hành 5–6 phòng lab chuyên sâu cho từng khối Lớp 9, 10, 11 của Vseros và kỳ thi Lomonosov.',
    howToUse: 'Nổi tiếng về giải phẫu hình thái thực vật – động vật không xương sống, nuôi cấy mô hormone Auxin/Cytokinin, cung phản xạ thần kinh và vi sinh vật.',
    sampleTopicIds: [203, 204, 208, 408],
    sampleExamSetId: 'bio_exam_06'
  },
  {
    code: 'CZECH-BIO-CZ',
    region: 'Cộng Hòa Séc • Cái Nôi Khai Sinh IBO (1990)',
    tradition: 'eu_cont',
    grades: [1, 2, 3, 4],
    name: 'Biologická olympiáda (Danh Mục D, C, B, A — Đại Học Charles Praha)',
    host: 'Khoa Khoa học Tự nhiên, Đại học Charles (Praha, Cộng hòa Séc — tổ chức từ 1966)',
    officialUrl: 'https://biologickaolympiada.czu.cz/',
    openResources: 'Hơn 55 năm kỷ yếu chuyên đề chuẩn bị hàng năm (Preparatory Text Booklets), khóa lưỡng phân định danh mẫu thật và đề Lý thuyết – Thực hành 4 bậc tuổi.',
    howToUse: 'Truyền thống thực địa và thực nghiệm mẫu mực của cái nôi sáng lập IBO: khóa lưỡng phân động–thực vật, sinh thái rừng – hồ và sinh lý so sánh.',
    sampleTopicIds: [108, 206, 304, 406],
    sampleExamSetId: 'bio_exam_03'
  },
  {
    code: 'POLISH-OB-PL',
    region: 'Ba Lan • Viện Hàn Lâm Khoa Học Ba Lan (PAN)',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Olimpiada Biologiczna (Ba Lan — Đề Thi Phân Tích Thống Kê & Đề Tài Nghiên Cứu Cá Nhân)',
    host: 'Ủy ban Olympiad Sinh học Ba Lan & Hiệp hội Tự nhiên học Copernicus',
    officialUrl: 'https://www.olimpiadabiologiczna.pl/',
    openResources: 'Kho đề thi Vòng vùng & Vòng trung ương kèm yêu cầu bắt buộc thực hiện và bảo vệ một đề tài nghiên cứu thực nghiệm có xử lý thống kê sinh học.',
    howToUse: 'Rèn tư duy kiểm định giả thuyết thống kê (χ², độ lệch chuẩn, cỡ mẫu tối thiểu), di truyền quần thể và tin sinh học tiến hóa.',
    sampleTopicIds: [308, 402, 403, 406],
    sampleExamSetId: 'bio_exam_09'
  },
  {
    code: 'SIBIOL-SG',
    region: 'Singapore • Viện Sinh Học Singapore & ĐH NUS',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Singapore Junior Biology Olympiad (SJBO) & Singapore Biology Olympiad (SBO)',
    host: 'Singapore Institute of Biology (SIBiol), ĐH Quốc gia Singapore (NUS) & Bộ Giáo dục Singapore',
    officialUrl: 'https://sibiol.org.sg/',
    openResources: 'Đề cương và đề luyện SJBO (dành cho học sinh THCS Lớp 8–10) và SBO (dành cho JC 1–2) tập trung mạnh vào tư duy phân tích dữ liệu sinh lý – phân tử.',
    howToUse: 'Cầu nối lý tưởng cho học sinh Lớp 8–10 làm quen với bài toán Potometer, thương số hô hấp RQ, thẩm thấu và chu trình phân bào bằng chuẩn quốc tế.',
    sampleTopicIds: [101, 201, 207, 304],
    sampleExamSetId: 'bio_exam_05'
  },
  {
    code: 'ASI-ASOE-AU',
    region: 'Úc & Châu Á – TBD • Australian Science Innovations',
    tradition: 'asia',
    grades: [1, 2, 3, 4],
    name: 'Australian Biology Olympiad (ASOE Biology) & Big Science Competition',
    host: 'Australian Science Innovations (ASI, Đại học Quốc gia Úc ANU, Canberra)',
    officialUrl: 'https://www.asi.edu.au/program/australian-science-olympiads/',
    openResources: 'Kho đề và đáp án chính thức mở miễn phí từ 2007–nay của ASOE Biology và sân chơi KHTN THCS Big Science Competition.',
    howToUse: 'Nổi bật với các bài toán sinh thái học đảo (đường cong loài–diện tích), sinh lý thực vật chịu hạn C₄/CAM và phân tích thí nghiệm ít đòi hỏi học thuộc lòng.',
    sampleTopicIds: [108, 304, 306, 406],
    sampleExamSetId: 'bio_exam_03'
  },
  {
    code: 'EOES-IJSO-BIO',
    region: 'Liên Minh Châu Âu & Quốc Tế Trẻ (U16–U17)',
    tradition: 'eu_cont',
    grades: [1, 2, 3],
    name: 'EOES (European Olympiad of Experimental Science) & IJSO Biology Archive',
    host: 'Hiệp hội EOES Châu Âu & Ủy ban Khoa học Trẻ Quốc tế IJSO',
    officialUrl: 'https://www.ijsoweb.org/',
    openResources: 'Kho đề Lý thuyết & Thực hành liên môn Sinh – Hóa – Lý của IJSO và EOES, tập trung vào hiển vi học, chuẩn độ Vitamin C DCPIP, huyết động và quang hợp.',
    howToUse: 'Giúp học sinh THCS & đầu THPT liên kết Sinh học với Hóa học (hệ đệm, đường huyết mmol/L) và Vật lí (áp suất thẩm thấu, dẫn truyền thần kinh).',
    sampleTopicIds: [105, 107, 207, 208],
    sampleExamSetId: 'bio_exam_05'
  },
  {
    code: 'OIAB-OBB-LATAM',
    region: 'Ibero-America & Brazil • Viện Nghiên Cứu Butantan',
    tradition: 'latam',
    grades: [2, 3, 4],
    name: 'Olimpiada Iberoamericana de Biología (OIAB) & Olimpíada Brasileira (OBB)',
    host: 'Hội đồng OIAB (15+ quốc gia) & Viện Sinh y học Instituto Butantan (São Paulo, Brazil)',
    officialUrl: 'https://olimpiadasdebiologia.butantan.gov.br/',
    openResources: 'Kho đề mở từ năm 2007–nay của OIAB và 3 vòng thi OBB do Viện Butantan danh tiếng biên soạn, rất giàu dữ liệu về miễn dịch học, dịch tễ, độc chất và đa dạng sinh học Amazon.',
    howToUse: 'Nguồn bài tập tuyệt hay về định lượng kháng thể/kháng nguyên ELISA, chỉ số đa dạng sinh học Shannon H\', miễn dịch nhóm máu và sinh thái nhiệt đới.',
    sampleTopicIds: [208, 306, 406, 407],
    sampleExamSetId: 'bio_exam_11'
  },
  {
    code: 'SWISS-BALTIC-BIO',
    region: 'Thụy Sĩ & Bắc Âu • SBO & Nordic–Baltic Bio',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Swiss Biology Olympiad (SBO — ibo.ch) & Nordic–Baltic Biology Competitions',
    host: 'Hiệp hội Olympiad Sinh học Thụy Sĩ (ĐH Bern / ETH Zurich) & các nước Bắc Âu',
    officialUrl: 'https://biology.olympiad.ch/',
    openResources: 'Kho đề Vòng 1 & Vòng 2 đa ngôn ngữ cùng bộ tài liệu hướng dẫn thực hành giải phẫu thực vật, vi sinh, sinh lý động vật và tin sinh học.',
    howToUse: 'Rèn kỹ năng đọc lát cắt giải phẫu thân – lá – rễ, áp suất mao dẫn tắc mạch gỗ Laplace và động học enzyme sắc gọn.',
    sampleTopicIds: [301, 305, 401, 408],
    sampleExamSetId: 'bio_exam_11'
  },
  {
    code: 'COLD-SPRING-DNALC',
    region: 'Hoa Kỳ • Phòng Thí Nghiệm Cold Spring Harbor',
    tradition: 'intl',
    grades: [2, 3, 4],
    name: 'Cold Spring Harbor Laboratory — DNA Learning Center (DNALC)',
    host: 'Cold Spring Harbor Laboratory (New York, cái nôi Sinh học Phân tử hiện đại)',
    officialUrl: 'https://dnalc.cshl.edu/',
    openResources: 'Trình mô phỏng và giao thức thực hành mở về cắt enzyme giới hạn (Restriction Digest), điện di Gel Agarose, PCR, giải trình tự Sanger và thiết kế CRISPR–Cas9.',
    howToUse: 'Làm chủ trực quan bản đồ cắt plasmid vòng/thẳng, tính xác suất vị trí nhận biết PAM 5\'-NGG-3\' và phân tích đột biến phân tử.',
    sampleTopicIds: [202, 402, 407],
    sampleExamSetId: 'bio_exam_10'
  },
  {
    code: 'NCBI-EMBL-EBI',
    region: 'Toàn Cầu • Trung Tâm Tin Sinh Học Quốc Tế',
    tradition: 'intl',
    grades: [3, 4],
    name: 'NCBI (GenBank / BLAST) & EMBL-EBI — Open Bioinformatics for IBO Practical',
    host: 'National Center for Biotechnology Information (NIH Mỹ) & Viện Tin sinh Châu Âu (Anh)',
    officialUrl: 'https://www.ebi.ac.uk/training/online/',
    openResources: 'Khóa học trực tuyến mở EMBL-EBI Training và bộ công cụ căn chỉnh trình tự (BLAST, Clustal Omega) xuất hiện thường trực trong đề thi Thực hành Tin sinh học IBO.',
    howToUse: 'Hiểu bản chất ma trận sai khác nucleotide/axit amin, đồng hồ phân tử và nguyên lý tối tiết kiệm (Maximum Parsimony) khi dựng cây chủng loại.',
    sampleTopicIds: [302, 406, 407],
    sampleExamSetId: 'bio_exam_12'
  },
  {
    code: 'VN-VBO-CHUYEN',
    region: 'Việt Nam • Hệ Thống Chuyên Sinh & Đội Tuyển VBO/TST',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    name: 'Hệ Thống Chuyên Sinh Việt Nam, Olympic 30/4, Duyên Hải & Kỳ Thi Quốc Gia VBO',
    host: 'Bộ GD&ĐT, Hội các ngành Sinh học Việt Nam & Khối THPT Chuyên (KHTN, ĐHSP, PTNK, Ams...)',
    officialUrl: 'https://vbo.edu.vn/',
    openResources: 'Tuyển tập đề thi vào 10 Chuyên Sinh, kỷ yếu Olympic 30/4, Trại hè Hùng Vương – Duyên hải Bắc Bộ và đề HSG Quốc gia VBO – Vòng 2 TST chọn đội tuyển IBO.',
    howToUse: 'Trường phái Việt Nam đặc biệt xuất sắc về tổ hợp xác suất phả hệ hai bệnh liên kết – hoán vị, quần thể đa alen và biện luận thí nghiệm sinh lý thực vật – động vật.',
    sampleTopicIds: [204, 205, 403, 404, 405],
    sampleExamSetId: 'bio_exam_10'
  }
];

/* ==========================================================================
   20 BỘ GIÁO TRÌNH & TUYỂN TẬP OLYMPIAD SINH HỌC KINH ĐIỂN TOÀN CẦU
   ========================================================================== */
window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    badge: '🌍 Kinh Thánh Sinh Học Olympiad Toàn Cầu',
    title: 'Campbell Biology (12th Edition — Bản Chuẩn Mực Cho USABO, BBO, VBO & IBO)',
    authors: 'Lisa A. Urry, Michael L. Cain, Steven A. Wasserman, Peter V. Minorsky, Rebecca B. Orr',
    tradition: 'us',
    grades: [1, 2, 3, 4],
    focus: 'Kết nối mạch lạc toàn bộ 8 chủ đề lớn từ Hóa sinh – Tế bào – Di truyền – Sinh học phân tử tới Thực vật, Động vật, Tiến hóa và Sinh thái học.',
    whyGreat: 'Cuốn sách nền tảng số 1 bắt buộc phải đọc kỹ từng sơ đồ thí nghiệm (Inquiry Figures) trước mọi kỳ thi Olympiad Sinh học trên thế giới.',
    sampleIds: [101, 202, 304, 305]
  },
  {
    badge: '🇻🇳 Tủ Sách Giáo Khoa Chuyên Sinh Việt Nam',
    title: 'Tài Liệu Giáo Khoa Chuyên Sinh Học THPT (Bộ 4 Tập) & Bồi Dưỡng HSG THCS',
    authors: 'GS. Vũ Văn Vụ, Phan Cự Nhân, Đinh Đoàn Long, Phạm Thành Hổ, Nguyễn Như Hiền',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    focus: 'Hệ thống hóa sâu sắc cơ chế phân bào – đột biến NST, quy luật di truyền định lượng, sinh lý thực vật – động vật và sinh thái nhiệt đới.',
    whyGreat: 'Cốt lõi lý thuyết và phương pháp lập luận nhân – quả chuẩn mực cho mọi học sinh Chuyên Sinh từ Lớp 8 đến đội tuyển Quốc gia.',
    sampleIds: [201, 203, 303, 404]
  },
  {
    badge: '🇻🇳 Tinh Hoa Di Truyền Toán Học & Phả Hệ Việt Nam',
    title: 'Chuyên Đề Di Truyền Học Quần Thể, Phả Hệ & Xác Suất Thống Kê Sinh Học',
    authors: 'PGS. Đinh Đoàn Long, Vũ Đức Lưu, Phan Khắc Nghệ, Huỳnh Quốc Thành',
    tradition: 'vn',
    grades: [2, 3, 4],
    focus: 'Phân tích đại số tổ hợp cho tương tác gen, hoán vị 3 điểm, lệch bội GP I/II, quần thể tự thụ – ngẫu phối chọn lọc và phả hệ kép liên kết X.',
    whyGreat: 'Đưa kỹ năng giải toán xác suất di truyền của học sinh Việt Nam lên trình độ hàng đầu quốc tế.',
    sampleIds: [204, 205, 403, 405]
  },
  {
    badge: '🇺🇸 Đỉnh Cao Hóa Sinh & Chuyển Hóa Năng Lượng',
    title: 'Lehninger Principles of Biochemistry (8th Edition)',
    authors: 'David L. Nelson, Michael M. Cox (University of Wisconsin–Madison / W.H. Freeman)',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Động học enzyme Michaelis–Menten & Lineweaver–Burk, các kiểu ức chế, chuỗi truyền điện tử hô hấp, hóa thẩm Mitchell ATP và thương số hô hấp RQ.',
    whyGreat: 'Giải thích từ gốc nhiệt động học vì sao chất tháo ghép DNP sinh nhiệt hay vì sao ức chế cạnh tranh làm tăng Km mà giữ nguyên Vmax.',
    sampleIds: [107, 207, 301, 401]
  },
  {
    badge: '🇺🇸🇬🇧 Kinh Thánh Sinh Học Phân Tử & Tế Bào',
    title: 'Molecular Biology of the Cell (7th Edition — "The Alberts")',
    authors: 'Bruce Alberts, Rebecca Heald, Alexander Johnson, David Morgan, Martin Raff, Keith Roberts, Peter Walter',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Cơ chế sao chép – sửa sai ADN, điều hòa biểu hiện gen Operon & nhiễm sắc chất, tín hiệu tế bào, chu kỳ tế bào và công nghệ RT-qPCR / CRISPR–Cas9.',
    whyGreat: 'Nguồn gốc của hàng loạt bài toán thiết kế đột biến thể lưỡng bội từng phần và đọc kết quả Blot / qPCR trong đề USABO Semifinal và IBO.',
    sampleIds: [202, 302, 402, 407]
  },
  {
    badge: '🇺🇸 Chuyên Khảo Di Truyền Học Thực Nghiệm & Thống Kê',
    title: 'Genetics: Analysis and Principles & Introduction to Genetic Analysis',
    authors: 'Robert J. Brooker & Anthony J.F. Griffiths, John Doebley, Catherine Peichel, David A. Wassarman',
    tradition: 'us',
    grades: [2, 3, 4],
    focus: 'Lập bản đồ di truyền ba điểm có nhiễu trao đổi chéo, kiểm định thống kê Chi-bình phương χ² với bậc tự do df, tương tác át chế và di truyền vi khuẩn – phage.',
    whyGreat: 'Cung cấp kho bài tập dữ liệu lai thực tế phong phú bậc nhất để rèn phản xạ phân tích di truyền không nhầm không gian mẫu.',
    sampleIds: [103, 303, 308, 405]
  },
  {
    badge: '🇺🇸🇩🇪 Chuẩn Mực Sinh Lý & Giải Phẫu Thực Vật Quốc Tế',
    title: 'Plant Physiology and Development (Taiz & Zeiger) & Raven Biology of Plants',
    authors: 'Lincoln Taiz, Eduardo Zeiger, Ian Max Møller, Angus Murphy & Ray F. Evert, Susan E. Eichhorn',
    tradition: 'us',
    grades: [2, 3, 4],
    focus: 'Thế nước Ψ = Ψs + Ψp, áp suất âm tắc mạch gỗ Laplace, dòng khối mạch rây Münch, quang hợp C₃–C₄–CAM, quang chu kỳ Phytochrome Pr/Pfr và hormone Auxin/Cytokinin.',
    whyGreat: 'Giáo trình chuẩn số 1 cho toàn bộ các câu hỏi Giải phẫu & Sinh lý Thực vật tại USABO, IPN Đức, VBO và IBO.',
    sampleIds: [104, 207, 304, 408]
  },
  {
    badge: '🇺🇸 Chuẩn Mực Sinh Lý Học Động Vật & Y Sinh',
    title: ' Vander\'s Human Physiology & Guyton and Hall Textbook of Medical Physiology',
    authors: 'Eric P. Widmaier, Hershel Raff, Kevin T. Strang & John E. Hall',
    tradition: 'us',
    grades: [2, 3, 4],
    focus: 'Điện thế màng nghỉ – hoạt động, độ trễ xináp, huyết động học tim phổi, đường cong phân ly O₂–Hb (Bohr), miễn dịch nhóm máu ABO–Rh, nội tiết và hệ số thanh thải thận Clearance.',
    whyGreat: 'Biến Sinh lý người thành hệ thống các phương trình bảo toàn dòng khối – áp suất – nồng độ cực kỳ chính xác và dễ kiểm chứng.',
    sampleIds: [105, 208, 305, 404]
  },
  {
    badge: '🇺🇸 Vi Sinh Vật Học Thực Nghiệm & Công Nghệ Lên Men',
    title: 'Brock Biology of Microorganisms (16th Edition)',
    authors: 'Michael T. Madigan, Jennifer Aiyer, Daniel H. Buckley, W. Matthew Sattley, David A. Stahl',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Động học sinh trưởng vi khuẩn (pha lag – log, thời gian thế hệ g), đếm khuẩn lạc sống CFU/mL, bình nuôi cấy liên tục Chemostat, hiệu giá phage PFU/MOI và trao đổi chất vi sinh.',
    whyGreat: 'Nền tảng trực tiếp cho các bài toán tính toán pha loãng vi sinh và sinh học phân tử procaryote ở Olympic 30/4, INBO, JBO và IBO.',
    sampleIds: [302, 307, 407]
  },
  {
    badge: '🇬🇧🇺🇸 Sinh Thái Học Định Lượng & Mô Hình Quần Thể',
    title: 'A Primer of Ecology (Gotelli) & Ecology: Concepts and Applications (Molles)',
    authors: 'Nicholas J. Gotelli (University of Vermont) & Manuel C. Molles Jr.',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    focus: 'Lấy mẫu ô tiêu chuẩn Quadrat, đường cong loài–diện tích đảo S = cAᶻ, tăng trưởng Logistic K/2, bắt–thả Lincoln–Petersen, cạnh tranh Lotka–Volterra và chỉ số đa dạng Shannon H\'.',
    whyGreat: 'Chuyển Sinh thái học từ mô tả định tính sang mô hình toán học sắc sảo — thế mạnh đặc trưng của đề thi BBO Anh Quốc và IBO.',
    sampleIds: [106, 108, 206, 306, 406]
  },
  {
    badge: '🇺🇸🇬🇧 Tiến Hóa Phân Tử & Phát Sinh Chủng Loại',
    title: 'Evolution (Futuyma & Kirkpatrick) & Evolutionary Analysis (Herron & Freeman)',
    authors: 'Douglas J. Futuyma, Mark Kirkpatrick & Jon C. Herron, Scott Freeman',
    tradition: 'uk_eu',
    grades: [3, 4],
    focus: 'Động lực học chọn lọc tự nhiên – phiêu bạt di truyền, cân bằng Hardy–Weinberg có nội phối, đồng hồ phân tử và dựng cây chủng loại tối tiết kiệm (Maximum Parsimony).',
    whyGreat: 'Giúp giải quyết nhanh gọn mọi ma trận đặc điểm hình thái / trình tự ADN trong phần Tiến hóa & Hệ thống học IBO.',
    sampleIds: [308, 403, 406]
  },
  {
    badge: '🇺🇸🇬🇧 Miễn Dịch Học & Kỹ Thuật Chẩn Đoán Phân Tử',
    title: 'Kuby Immunology & Principles and Techniques of Biochemistry and Molecular Biology',
    authors: 'Jenni Punt, Sharon Stranford, Patricia Jones, Judith Owen & Keith Wilson, John Walker',
    tradition: 'intl',
    grades: [3, 4],
    focus: 'Tương tác kháng nguyên – kháng thể, định lượng Sandwich ELISA có trừ nền Blank, sắc ký, quang phổ hấp thụ, điện di Gel và RT-qPCR.',
    whyGreat: 'Cẩm nang không thể thiếu cho bài thi Thực hành Hóa sinh – Miễn dịch – Phân tử của IBO, EOES và USABO.',
    sampleIds: [208, 402, 407]
  },
  {
    badge: '🇬🇧 Tư Duy Thực Nghiệm Sinh Học Trẻ Anh Quốc',
    title: 'Royal Society of Biology — Biology Challenge, iBO & BBO Past Paper Anthology',
    authors: 'Hội đồng UK Biology Competitions (UKBC — Royal Society of Biology)',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    focus: 'Thẩm thấu mô thực vật, chuẩn độ Vitamin C DCPIP, nhiệt lượng kế thực phẩm, khóa phân loại lưỡng phân và thống kê sinh thái.',
    whyGreat: 'Hệ thống câu hỏi giàu hình ảnh thực tế, huấn luyện tư duy kiểm soát biến độc lập – biến phụ thuộc ngay từ Lớp 6–9.',
    sampleIds: [101, 107, 108, 308]
  },
  {
    badge: '🇨🇦 Ngân Hàng Đề Chuẩn Campbell Bắc Mỹ',
    title: '25 Năm Tuyển Tập University of Toronto National Biology Competition (NBC)',
    authors: 'Hội đồng Khoa học Sinh học Đại học Toronto (Ontario, Canada)',
    tradition: 'us',
    grades: [2, 3, 4],
    focus: '50 câu hỏi trắc nghiệm đa tầng mỗi năm bao quát đều Tế bào, Di truyền, Sinh lý Thực vật – Động vật, Tiến hóa và Sinh thái.',
    whyGreat: 'Bộ đề tự kiểm tra tốc độ và độ phủ kiến thức chuẩn xác nhất trước khi bước vào vòng loại Quốc gia và USABO/BBO.',
    sampleIds: [202, 208, 304, 403]
  },
  {
    badge: '🇷🇺🇨🇿 Truyền Thống Thực Hành Đông Âu & ĐHQG Moscow',
    title: 'Tuyển Tập Thực Nghiệm Vseros (MSU Nga) & Kỷ Yếu Biologická olympiáda (Praha)',
    authors: 'Khoa Sinh học ĐHQG Lomonosov Moscow (MSU) & Đại học Charles Praha (CH Séc)',
    tradition: 'ru_eu',
    grades: [1, 2, 3, 4],
    focus: 'Hiển vi học định lượng, giải phẫu thực vật so sánh, nuôi cấy mô Skoog–Miller, cung phản xạ thần kinh và khóa phân loại thực địa.',
    whyGreat: 'Bổ sung mảng hình thái – giải phẫu – thực nghiệm cổ điển cực kỳ vững chắc vốn hay làm khó thí sinh chỉ học lý thuyết chay.',
    sampleIds: [101, 108, 208, 408]
  },
  {
    badge: '🇩🇪🇨🇭 Trường Phái Thiết Kế Thí Nghiệm Trung Âu',
    title: 'Tuyển Tập BiologieOlympiade (IPN Kiel Đức) & Swiss Biology Olympiad Guide',
    authors: 'Viện Nghiên cứu Leibniz IPN Kiel (Đức) & Hiệp hội SBO Thụy Sĩ',
    tradition: 'eu_cont',
    grades: [2, 3, 4],
    focus: 'Quang sinh học thực vật (Phytochrome, sắc tố lục lạp), động học enzyme, dẫn truyền thần kinh – cơ và sinh thái núi cao/hồ ngọt.',
    whyGreat: 'Mỗi bài toán là một thiết kế thí nghiệm hoàn chỉnh có mẫu đối chứng âm, đối chứng dương và phân tích sai số rõ ràng.',
    sampleIds: [207, 301, 305, 408]
  },
  {
    badge: '🇮🇳🇯🇵🇨🇳 Tuyển Tập Sinh Học Định Lượng Châu Á',
    title: 'HBCSE INBO Past Papers (Ấn Độ), Japan JBO & Tuyển Tập CNBO (Trung Quốc)',
    authors: 'Viện HBCSE–TIFR Mumbai, Ủy ban JBO Nhật Bản & Hội đồng CNBO Trung Quốc',
    tradition: 'asia',
    grades: [2, 3, 4],
    focus: 'Vi sinh định lượng CFU/MOI, bản đồ cắt ADN – qPCR, phả hệ phức hợp, thương số hô hấp RQ và sinh lý thận – nội tiết.',
    whyGreat: 'Rèn tốc độ tính toán định lượng chính xác dưới áp lực thời gian cao của các cường quốc huy chương Vàng IBO Châu Á.',
    sampleIds: [207, 307, 404, 407]
  },
  {
    badge: '🇸🇬🇦🇺🇪🇺 Olympiad Khoa Học Trẻ Quốc Tế',
    title: 'Tuyển Tập Sinh Học Thực Nghiệm IJSO, EOES Châu Âu, SJBO Singapore & ASOE Úc',
    authors: 'Ủy ban IJSO Quốc tế, Hội đồng EOES, Viện SIBiol Singapore & ASI Úc',
    tradition: 'asia',
    grades: [1, 2, 3],
    focus: 'Lưu lượng tim Fick, thông khí phế nang, khí kế Potometer, năng lượng khẩu phần Atwater và khuếch đại sinh học lưới thức ăn.',
    whyGreat: 'Khởi đầu hoàn hảo giúp học sinh Lớp 6–9 yêu thích Sinh học như một môn khoa học định lượng chính xác.',
    sampleIds: [104, 105, 106, 107, 207]
  },
  {
    badge: '🌎 Tinh Hoa Sinh Học Ibero-America & Viện Butantan',
    title: 'Tuyển Tập Olimpiada Iberoamericana de Biología (OIAB) & OBB Brazil',
    authors: 'Hội đồng OIAB Quốc tế & Viện Nghiên cứu Sinh y Instituto Butantan (Brazil)',
    tradition: 'latam',
    grades: [2, 3, 4],
    focus: 'Miễn dịch học ứng dụng (huyết thanh, vắc-xin, ELISA), dịch tễ học di truyền, sinh lý thích nghi nhiệt đới và đa dạng sinh học rừng mưa.',
    whyGreat: 'Mở rộng vốn bài toán thực tiễn y sinh và bảo tồn đa dạng sinh học độc đáo từ khu vực Mỹ Latinh & Bán đảo Iberia.',
    sampleIds: [208, 306, 406, 407]
  },
  {
    badge: '🌍 Đỉnh Cao Sinh Học Thế Giới (1990 – Nay)',
    title: '35+ Năm Tuyển Tập Đề Thi Lý Thuyết & Thực Hành IBO (International Biology Olympiad)',
    authors: 'IBO International Jury & Host Country Scientific Committees',
    tradition: 'intl',
    grades: [4],
    focus: 'Câu hỏi cụm 4 mệnh đề Đúng/Sai tích hợp dữ liệu Hóa sinh – Sinh học phân tử – Tin sinh học – Sinh lý Thực vật/Động vật – Tiến hóa – Sinh thái.',
    whyGreat: 'Đánh giá thuần túy năng lực suy luận khoa học từ bảng số liệu/biểu đồ nghiên cứu mới thay vì kiểm tra trí nhớ thuật ngữ.',
    sampleIds: [401, 402, 406, 407, 408]
  }
];

/* ==========================================================================
   22 KỲ THI SINH HỌC TRẺ, QUỐC GIA & QUỐC TẾ TIÊU BIỂU TRÊN KHẮP THẾ GIỚI
   ========================================================================== */
window.US_INTL_CONTEST_GUIDE = [
  {
    region: 'Vương Quốc Anh (RSB) • Lớp 7–9',
    ages: '12–15 tuổi',
    name: 'Biology Challenge (Royal Society of Biology — Vương Quốc Anh)',
    format: '2 bài thi trực tuyến × 25 phút thu hút hơn 40.000 học sinh THCS mỗi năm, phủ Sinh học tế bào, dinh dưỡng, thực vật, cơ thể người và sinh thái thực địa.',
    signature: 'Xoáy sâu vào thẩm thấu mô khoai tây, thuốc thử hóa sinh Iod/Benedict/Biuret, lấy mẫu Quadrat và khóa phân loại lưỡng phân.',
    sampleId: 107,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế & Singapore • Lớp 6–10',
    ages: '11–16 tuổi',
    name: 'Vanda International Science Competition (Phân Môn Sinh Học & Khoa Học Sự Sống)',
    format: '25 câu hỏi phân bậc từ đọc sơ đồ thí nghiệm, bảng dinh dưỡng đến các câu hỏi tự luận trả lời ngắn gắn với thực tế y sinh – môi trường.',
    signature: 'Rèn kỹ năng tính độ phóng đại kính hiển vi, tỉ số diện tích/thể tích S/V, chuỗi thức ăn và trao đổi khí ở lá.',
    sampleId: 101,
    sampleExam: 2
  },
  {
    region: 'Úc & Châu Á – TBD • Lớp 7–10',
    ages: '12–16 tuổi',
    name: 'Big Science Competition & Junior ASOE Prep (Australian Science Innovations)',
    format: '30 câu hỏi phân tích dữ liệu khoa học thực nghiệm trong 50 phút dành cho học sinh Lớp 7–10 tại Úc và các trường quốc tế.',
    signature: 'Rất ít hỏi học thuộc lòng, tập trung vào đọc đồ thị sinh thái đảo, thiết kế đối chứng thí nghiệm và di truyền Mendel cơ bản.',
    sampleId: 108,
    sampleExam: 3
  },
  {
    region: 'Singapore (SIBiol & NUS) • Lớp 8–10',
    ages: '13–16 tuổi',
    name: 'Singapore Junior Biology Olympiad (SJBO — Viện Sinh Học Singapore)',
    format: 'Vòng Lý thuyết trực tuyến 2 giờ (phân tích biểu đồ & tình huống nghiên cứu) + Vòng Thực hành nhóm tại phòng lab cho học sinh THCS.',
    signature: 'Cầu nối sắc bén giữa THCS và THPT qua các bài toán khí kế Potometer, thương số hô hấp RQ, nguyên phân – giảm phân và ADN.',
    sampleId: 207,
    sampleExam: 2
  },
  {
    region: 'Việt Nam • Lớp 8–9 THCS',
    ages: '13–15 tuổi',
    name: 'Tuyển Sinh Vào Lớp 10 Chuyên Sinh (KHTN, ĐHSP, PTNK, Hà Nội – Ams, Lam Sơn)',
    format: '5–7 câu tự luận sâu (120–150 phút): Động học NST phân bào, Nhân đôi – Dịch mã – Đột biến, Quy luật Mendel/Tương tác/Liên kết X, Phả hệ & Sinh thái.',
    signature: 'Đòi hỏi kỹ năng tổ hợp xác suất chính xác trên cây phả hệ, nhóm máu ABO–Rh và theo dõi số lượng NST/ADN qua từng kỳ phân bào.',
    sampleId: 205,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế Trẻ (50+ Nước) • Dưới 16 Tuổi',
    ages: '12–15 tuổi',
    name: 'International Junior Science Olympiad (IJSO — Phân Môn Sinh Học)',
    format: '3 bài thi (Trắc nghiệm + Lý thuyết tự luận + Thực hành hiển vi / chuẩn độ hóa sinh) tích hợp Sinh – Hóa – Lý.',
    signature: 'Gắn kết Sinh học với Vật lí – Hóa học: lưu lượng tim Fick, quy đổi đường huyết mg/dL sang mmol/L, dẫn truyền phản xạ và quang hợp.',
    sampleId: 208,
    sampleExam: 3
  },
  {
    region: 'Liên Minh Châu Âu • Dưới 17 Tuổi',
    ages: '14–16 tuổi',
    name: 'European Olympiad of Experimental Science (EOES / EUSO)',
    format: '2 ngày thi thực nghiệm nhóm 3 học sinh (4 giờ/ngày) giải quyết một hồ sơ điều tra sinh học – hóa học – vật lý thực tế của Châu Âu.',
    signature: 'Đề cao kỹ năng chuẩn độ Vitamin C bằng DCPIP, đo tốc độ thoát hơi nước Potometer, sắc ký sắc tố lá và động học enzyme.',
    sampleId: 207,
    sampleExam: 1
  },
  {
    region: 'Canada (ĐH Toronto) • Lớp 10–12',
    ages: '15–18 tuổi',
    name: 'University of Toronto National Biology Competition (NBC) & Canadian CBO',
    format: '50 câu trắc nghiệm phân tích khái niệm chuẩn xác trong 75 phút, thu hút hàng nghìn thí sinh Canada và quốc tế suốt hơn 25 năm.',
    signature: 'Bộ thước đo chuẩn mực nhất về mức độ thấu hiểu toàn diện giáo trình Campbell Biology từ tế bào đến sinh quyển.',
    sampleId: 208,
    sampleExam: 4
  },
  {
    region: 'Vương Quốc Anh (RSB) • Lớp 10–11',
    ages: '15–17 tuổi',
    name: 'Intermediate Biology Olympiad (iBO — Royal Society of Biology)',
    format: 'Bài thi 60 phút dành riêng cho học sinh năm đầu THPT (Year 12 Anh / Lớp 11), nối tiếp giữa Biology Challenge và BBO.',
    signature: 'Tập trung vào kiểm định thống kê Chi-bình phương χ², sinh thái quần thể, động học enzyme và sinh lý thực vật C₃–C₄–CAM.',
    sampleId: 308,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 10–11 Chuyên THPT',
    ages: '15–17 tuổi',
    name: 'Olympic Truyền Thống 30/4 & Trại Hè Duyên Hải – Đồng Bằng Bắc Bộ Môn Sinh',
    format: '8–10 câu tự luận chuyên sâu (180 phút) chia riêng Khối 10 (Tế bào – Hóa sinh – Vi sinh) và Khối 11 (Sinh lý Thực vật – Sinh lý Động vật).',
    signature: 'Rèn kỹ năng tính sinh trưởng vi sinh vật (pha lag–log, CFU/mL), thế nước tế bào, điểm bù CO₂ và điện thế hoạt động thần kinh.',
    sampleId: 307,
    sampleExam: 1
  },
  {
    region: 'Hoa Kỳ (CEE) • THPT Quốc Gia',
    ages: '14–18 tuổi',
    name: 'USA Biology Olympiad (USABO Open, Semifinal & National Finals)',
    format: 'Open (50 câu / 50 phút) → Semifinal (120 phút gồm Trắc nghiệm, Đúng/Sai đa mệnh đề & Tự luận dữ liệu) → Trại Chung kết Quốc gia 12 ngày.',
    signature: 'Khét tiếng với các bài toán Operon Lac/Trp đột biến kép, động học ức chế enzyme, hiệu giá phage MOI, đường cong Bohr và bản đồ cắt ADN.',
    sampleId: 302,
    sampleExam: 1
  },
  {
    region: 'Vương Quốc Anh (RSB) • Lớp 12 Đỉnh Cao',
    ages: '16–18 tuổi',
    name: 'British Biology Olympiad (BBO — Tuyển Chọn Đội Tuyển IBO Anh Quốc)',
    format: '2 bài thi × 45 phút với mật độ cao các bài toán xử lý dữ liệu nghiên cứu mới, tiếp nối bởi vòng tuyển chọn thực hành tại ĐH Warwick.',
    signature: 'Đặc biệt sắc sảo ở mảng ước lượng kích thước quần thể, cỡ mẫu tối thiểu χ², cây phát sinh chủng loại Parsimony và sinh lý so sánh.',
    sampleId: 308,
    sampleExam: 4
  },
  {
    region: 'Ấn Độ (HBCSE – TIFR) • THPT',
    ages: '15–18 tuổi',
    name: 'NSEB & Indian National Biology Olympiad (INBO — Ấn Độ)',
    format: 'NSEB sàng lọc toàn quốc → INBO (bài thi tiếng Anh 2–3 giờ kết hợp câu hỏi trắc nghiệm phức hợp và bài toán định lượng) → Trại OCSC Mumbai.',
    signature: 'Kết hợp chặt chẽ vi sinh học định lượng (CFU/mL), bản đồ liên kết 3 điểm, sinh lý thực vật và sinh thái hành vi.',
    sampleId: 307,
    sampleExam: 2
  },
  {
    region: 'Nhật Bản (JBO) & Hàn Quốc (KBO) • THPT',
    ages: '15–18 tuổi',
    name: 'Japan Biology Olympiad (JBO) & Korean Biology Olympiad (KBO)',
    format: 'Vòng sơ loại 90 phút gồm các chùm câu hỏi đọc hiểu thí nghiệm dài; Vòng chung kết 4 ngày thi Thực hành giải phẫu – hóa sinh – phân tử.',
    signature: 'Kiểm tra khả năng suy luận từ dữ liệu nuôi cấy liên tục Chemostat, RT-qPCR, tín hiệu nội bào và sinh học phát triển phôi.',
    sampleId: 307,
    sampleExam: 3
  },
  {
    region: 'CHLB Đức (IPN Kiel) & Thụy Sĩ • THPT',
    ages: '15–19 tuổi',
    name: 'Internationale BiologieOlympiade Deutschland (IPN) & Swiss SBO',
    format: '4 vòng thi lũy tiến kéo dài suốt năm học: từ bài tập thực nghiệm mở Vòng 1 đến tuần lễ thi Lý thuyết & 4 phòng Lab chuẩn IBO tại Kiel/Bern.',
    signature: 'Bậc thầy về quang sinh học thực vật (đảo chiều Phytochrome Đỏ / Đỏ xa), áp suất dòng khối Münch và hóa thẩm màng ti thể.',
    sampleId: 408,
    sampleExam: 2
  },
  {
    region: 'CH Séc & Ba Lan • Cái Nôi IBO Trung Âu',
    ages: '13–19 tuổi',
    name: 'Biologická olympiáda (CH Séc — Từ 1966) & Olimpiada Biologiczna (Ba Lan)',
    format: 'CH Séc chia 4 hạng A–B–C–D kèm phần nhận diện mẫu sống bắt buộc; Ba Lan yêu cầu thí sinh bảo vệ đề tài nghiên cứu thực nghiệm có kiểm định thống kê.',
    signature: 'Giữ vững truyền thống kết hợp sinh học thực địa, giải phẫu thực vật – động vật với thống kê sinh học χ² và tin sinh học hiện đại.',
    sampleId: 308,
    sampleExam: 3
  },
  {
    region: 'Nga & Đông Âu (MSU) • Lớp 9–11',
    ages: '14–18 tuổi',
    name: 'All-Russian Biology Olympiad (Vseros) & Lomonosov Olympiad (ĐHQG Moscow)',
    format: 'Chung kết toàn Nga gồm 1 ngày Lý thuyết chuyên sâu + 1 ngày Thực hành qua 4–5 trạm phòng thí nghiệm độc lập cho từng khối lớp.',
    signature: 'Cực mạnh về giải phẫu mạch gỗ – mạch rây, pha môi trường nuôi cấy mô Auxin/Cytokinin, vi sinh vật học và sinh lý thần kinh.',
    sampleId: 408,
    sampleExam: 3
  },
  {
    region: 'Trung Quốc (CNBO) • THPT Đỉnh Cao',
    ages: '15–18 tuổi',
    name: 'China National Biology Olympiad (CNBO — Liên Tỉnh & Chung Kết Quốc Gia)',
    format: 'Sàng lọc từ hàng chục nghìn thí sinh qua kỳ thi Liên tỉnh (120 câu đa mệnh đề độ khó cao) tới Chung kết Lý thuyết & Thực hành toàn quốc.',
    signature: 'Độ sâu Hóa sinh – Sinh học phân tử (RT-qPCR, CRISPR–Cas9, bản đồ cắt kép, hóa thẩm) và Sinh lý động vật ngang tầm nghiên cứu đại học.',
    sampleId: 407,
    sampleExam: 2
  },
  {
    region: 'Úc (ASI Canberra) • THPT Quốc Gia',
    ages: '15–18 tuổi',
    name: 'Australian Science Olympiad Exam — Biology (ASOE Biology)',
    format: 'Bài thi 120 phút bằng tiếng Anh gồm toàn bộ các tình huống nghiên cứu thực tế, mở đường vào Trại hè Quốc gia tại ĐH Quốc gia Úc (ANU).',
    signature: 'Đề cao khả năng đọc hiểu biểu đồ sinh lý thích nghi khô hạn, tắc mạch gỗ cavitation, sinh thái quần thể và tiến hóa phân tử.',
    sampleId: 408,
    sampleExam: 4
  },
  {
    region: 'Ibero-America & Brazil • 15+ Quốc Gia',
    ages: '15–18 tuổi',
    name: 'Olimpiada Iberoamericana de Biología (OIAB) & Olimpíada Brasileira (OBB — Butantan)',
    format: 'OIAB gồm 2 bài Lý thuyết + 3–4 bài Thực hành quốc tế; OBB do Viện Sinh y học Butantan tổ chức qua 3 giai đoạn trên toàn lãnh thổ Brazil.',
    signature: 'Giàu bài toán thực tế về chẩn đoán miễn dịch Sandwich ELISA, miễn dịch huyết thanh, đa dạng sinh học Shannon H\' và dịch tễ di truyền.',
    sampleId: 407,
    sampleExam: 4
  },
  {
    region: 'Việt Nam • Lớp 11–12 Đỉnh Cao Quốc Gia',
    ages: '16–18 tuổi',
    name: 'Kỳ Thi Chọn Học Sinh Giỏi Quốc Gia Sinh Học (VBO) & Vòng 2 Chọn Đội Tuyển (TST)',
    format: '2 ngày thi Lý thuyết tự luận (180 phút/ngày, 10–12 bài phân tích dữ liệu nghiên cứu) + kỳ thi Thực hành TST chọn 4 đại diện dự thi IBO.',
    signature: 'Kết hợp đỉnh cao tư duy biện luận thí nghiệm Sinh lý – Hóa sinh – Phân tử (RT-qPCR) với các bài toán Phả hệ kép & Quần thể phức hợp.',
    sampleId: 405,
    sampleExam: 1
  },
  {
    region: 'Toàn Cầu (80+ Quốc Gia) • Đỉnh Cao Thế Giới',
    ages: '16–19 tuổi',
    name: 'International Biology Olympiad (IBO)',
    format: '2 bài thi Lý thuyết (cấu trúc cụm 4 mệnh đề Đúng/Sai a–b–c–d cho mỗi hồ sơ nghiên cứu, 6 giờ) + 4 phòng thi Thực hành chuyên sâu (6 giờ).',
    signature: 'Đỉnh cao hội tụ Hóa sinh, Sinh học phân tử (qPCR/CRISPR/ELISA), Tin sinh học, Sinh lý Thực vật – Động vật, Tiến hóa và Sinh thái học hiện đại.',
    sampleId: 407,
    sampleExam: 1
  }
];

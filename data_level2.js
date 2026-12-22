/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO — CẤP ĐỘ 2 (LỚP 8–9): TUYỂN SINH VÀO 10 CHUYÊN SINH & IJSO
   6 Chuyên Đề Cốt Lõi (201..206) × 4 Bài Luyện Lũy Tiến = 24 Bài Toán Thực Chiến Chuyên Sinh
   ========================================================================== */

window.COMPILED_LEVEL_2 = [
  /* ========================================================================
     CHUYÊN ĐỀ 201: ĐỘNG HỌC NST, CROMATIT & HÀM LƯỢNG ADN QUA NGUYÊN PHÂN – GIẢM PHÂN
     ======================================================================== */
  {
    id: 201,
    grade: 2,
    domain: 'cell',
    curriculumRank: 1,
    traditions: ['vn', 'asia'],
    topic: 'Dạng 1: Động Học Số Lượng NST, Cromatit & Hàm Lượng ADN Qua Nguyên Phân – Giảm Phân',
    shortTitle: 'Động Học Số NST, Cromatit & Hàm Lượng ADN Qua Nguyên Phân – Giảm Phân',
    title: 'Tính Số NST Đơn Môi Trường Nội Bào Cung Cấp Cho Nhóm Tế Bào Nguyên Phân Liên Tiếp',
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, ĐHSP & IJSO Quốc Tế',
    stars: 3,
    vizId: 'bio_201_mitomeio',
    vizTitle: 'Mô Hình Thoi Phân Bào & Đồ Thị Động Học NST – Hàm Lượng ADN (G₁ → M → GP I/II)',
    vizGuideHtml: 'Kéo thanh trượt qua từng kỳ từ <code>G₁ → S → G₂ → Nguyên phân / Giảm phân I–II</code> để theo dõi trạng thái đơn/kép của NST, số cromatit và hàm lượng ADN.',
    answerUnit: 'NST',
    answerPlaceholder: 'Nhập tổng số NST đơn môi trường cung cấp...',
    acceptedAnswers: ['600'],
    statementHtml: `<p>Ở loài ruồi giấm (*Drosophila melanogaster*) có bộ nhiễm sắc thể lưỡng bội <code>2n = 8</code>. Tại vùng sinh sản của mô phôi, xét một nhóm gồm <code>a = 5</code> tế bào sinh dưỡng bình thường cùng tiến hành nguyên phân liên tiếp <code>k = 4</code> đợt bằng nhau (giả sử mọi tế bào con sinh ra đều tiếp tục phân chia bình thường và không xảy ra đột biến).</p><p>Tính tổng số nhiễm sắc thể (NST) đơn mới tương đương mà môi trường nội bào đã phải cung cấp cho toàn bộ quá trình nguyên phân của <code>5</code> tế bào trên.</p>`,
    hints: [
      'Một tế bào mẹ ban đầu sau <code>k = 4</code> đợt nguyên phân liên tiếp sẽ tạo ra <code>2⁴ = 16</code> tế bào con, mỗi tế bào con đều mang bộ NST <code>2n = 8</code>.',
      'Trong tổng số NST có mặt ở các tế bào con cuối cùng, toàn bộ lượng nguyên liệu của các tế bào mẹ ban đầu vẫn được bảo tồn — môi trường nội bào chỉ cung cấp phần chênh lệch tăng thêm!',
      'Áp dụng công thức bảo toàn vật chất di truyền: <code>N<sub>mt</sub> = a × 2n × (2ᵏ − 1)</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong chu kỳ tế bào nhân thực (<code>G₁ → S → G₂ → M</code>), mỗi nhiễm sắc thể (NST) đơn ở pha <code>G₁</code> chứa <code>1</code> phân tử ADN mạch kép (<code>0</code> cromatit). Bước sang pha <code>S</code> trước mỗi đợt nguyên phân, toàn bộ <code>2n</code> NST đơn tự nhân đôi thành <code>2n</code> NST kép (gồm <code>4n</code> cromatit chị em dính nhau ở tâm động), rồi phân ly đồng đều về hai tế bào con ở kỳ sau – kỳ cuối. Thay vì cộng rời rạc lượng nguyên liệu nạp vào qua từng đợt dễ nhầm cấp số nhân, định luật <b>bảo toàn vật chất di truyền đầu – cuối</b> khẳng định: tổng số NST đơn có mặt trong tất cả các tế bào con ở thế hệ cuối luôn bằng tổng số NST đơn vốn có của nhóm tế bào mẹ ban đầu cộng với tổng số NST đơn tương đương do môi trường nội bào cung cấp!</p><ol><li><b>Mở khóa 1 (Quy luật nhân đôi sĩ số tế bào qua k đợt nguyên phân):</b> Cứ <code>1</code> tế bào mẹ qua <code>k = 4</code> đợt nguyên phân liên tiếp tạo ra <code>2⁴ = 16</code> tế bào con, nên nhóm <code>a = 5</code> tế bào tạo ra <code>5 × 16 = 80</code> tế bào con lưỡng bội (mỗi tế bào mang đủ <code>2n = 8</code> NST đơn).</li><li><b>Mở khóa 2 (Tách phần gốc bảo tồn khỏi tổng sản phẩm cuối):</b> Trong tổng số <code>80 × 8 = 640</code> NST đơn ở cuối đợt phân bào thứ <code>4</code>, toàn bộ lượng nguyên liệu tương đương <code>5 × 8 = 40</code> NST đơn của <code>5</code> tế bào gốc ban đầu vẫn được giữ lại; môi trường nội bào chỉ cung cấp phần chênh lệch tăng thêm!</li><li><b>Mở khóa 3 (Phân biệt sắc bén với NST mới hoàn toàn):</b> Đề hỏi số NST đơn <i>tương đương môi trường cung cấp</i> dùng hệ số <code>(2⁴ − 1)</code>, tuyệt đối không nhầm sang câu hỏi số NST <i>cấu tạo hoàn toàn từ nguyên liệu mới</i> dùng hệ số <code>(2⁴ − 2)</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Bảo toàn Đầu – Cuối ★',
        title: 'Áp dụng định luật bảo toàn tổng số NST đơn tương đương giữa thế hệ cuối và thế hệ gốc',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Chuẩn hóa đơn vị tế bào học &amp; Thiết lập mô hình chu kỳ nguyên phân):</b></p>
<ul>
  <li><b>Đối tượng &amp; bộ NST chuẩn:</b> Loài ruồi giấm (<i>Drosophila melanogaster</i>) có bộ nhiễm sắc thể lưỡng bội ở trạng thái chưa nhân đôi (pha <code>G₁</code> hoặc tế bào con vừa kết thúc kỳ cuối) là <code>2n = 8</code> NST đơn (<code>0</code> cromatit, <code>8</code> tâm động).</li>
  <li><b>Quy mô nhóm tế bào gốc:</b> Có <code>a = 5</code> tế bào sinh dưỡng bình thường tại vùng sinh sản của mô phôi cùng xuất phát từ trạng thái lưỡng bội <code>2n = 8</code> NST đơn.</li>
  <li><b>Số đợt phân bào &amp; giả thiết lý tưởng:</b> Cả <code>5</code> tế bào cùng tiến hành nguyên phân đồng bộ liên tiếp <code>k = 4</code> đợt bằng nhau; mọi tế bào con sinh ra đều sống sót, tiếp tục phân chia bình thường và không xảy ra đột biến số lượng NST.</li>
  <li><b>Đại lượng cần tìm:</b> Tổng số NST đơn mới tương đương <code>N<sub>mt</sub></code> mà môi trường nội bào đã cung cấp cho toàn bộ quá trình nguyên phân trên.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mô hình hóa bài toán thành hệ kín bảo toàn vật chất di truyền cho <code>a = 5</code> tế bào lưỡng bội (<code>2n = 8</code> NST đơn/tế bào) qua <code>k = 4</code> chu kỳ nguyên phân liên tiếp.</p>

<p><b>Bước 2 (Áp dụng định luật bảo toàn vật chất di truyền &amp; Lập hệ thức chữ tường minh):</b></p>
<p>Vì trong suốt quá trình nguyên phân bình thường không có tế bào nào bị tiêu biến (không tạo thể cực như giảm phân cái và không có hiện tượng chết tế bào theo chương trình), toàn bộ vật chất NST của các tế bào gốc ban đầu cùng với toàn bộ nguyên liệu NST mới do môi trường nội bào cung cấp đều nằm trọn vẹn trong các tế bào con ở cuối đợt phân bào thứ <code>k</code>. Ta thiết lập hệ phương trình bảo toàn số lượng NST đơn tương đương:</p>
<div class="math-block">N<sub>tb con</sub> = a × 2<sup>k</sup> &nbsp;⇒&nbsp; N<sub>cuối</sub> = N<sub>tb con</sub> × 2n = a × 2n × 2<sup>k</sup><br/>N<sub>cuối</sub> = N<sub>đầu</sub> + N<sub>mt</sub> &nbsp;⇔&nbsp; N<sub>mt</sub> = N<sub>cuối</sub> − N<sub>đầu</sub> = a × 2n × 2<sup>k</sup> − a × 2n = a × 2n × (2<sup>k</sup> − 1)</div>
<ul>
  <li><code>N<sub>tb con</sub></code>: tổng số tế bào con thu được sau khi hoàn tất kỳ cuối của đợt nguyên phân thứ <code>k</code>.</li>
  <li><code>N<sub>đầu</sub> = a × 2n</code>: tổng số NST đơn vốn có sẵn trong <code>a</code> tế bào sinh dưỡng mẹ trước khi bước vào pha <code>S₁</code>.</li>
  <li><code>N<sub>cuối</sub> = a × 2n × 2<sup>k</sup></code>: tổng số NST đơn có mặt trong tất cả các tế bào con sau <code>k</code> đợt nguyên phân.</li>
  <li><code>N<sub>mt</sub></code>: tổng số NST đơn tương đương môi trường nội bào phải tổng hợp mới để bù đắp mức tăng trưởng từ <code>N<sub>đầu</sub></code> lên <code>N<sub>cuối</sub></code>.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập thành công phương trình chữ tường minh <code>N<sub>mt</sub> = a × 2n × (2<sup>k</sup> − 1)</code> dựa trên cân bằng vật chất NST đầu – cuối.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay lần lượt các thông số đã chuẩn hóa ở Bước 1 (<code>a = 5</code> tế bào, <code>2n = 8</code> NST đơn/tế bào, <code>k = 4</code> đợt) vào từng thành phần để kiểm soát chặt chẽ ý nghĩa sinh học của mỗi con số trung gian:</p>
<div class="math-block">N<sub>tb con</sub> = 5 × 2⁴ = 5 × 16 = 80 (tế bào con)<br/>N<sub>cuối</sub> = 80 × 8 = 640 (NST đơn) &nbsp;;&nbsp; N<sub>đầu</sub> = 5 × 8 = 40 (NST đơn)<br/>N<sub>mt</sub> = 640 − 40 = 5 × 8 × (2⁴ − 1) = 40 × (16 − 1) = 40 × 15 = 600 (NST đơn)</div>
<p>Trong đó, thừa số <code>(2⁴ − 1) = 15</code> cũng chính là tổng số lần một tế bào gốc và các hậu duệ của nó bước vào pha tự nhân đôi <code>S</code> (<code>1 + 2 + 4 + 8 = 15</code> lần nhân đôi bộ <code>2n</code> trên mỗi dòng tế bào gốc).</p>
<p>✅ <b>Chốt Bước 3:</b> Tổng lượng nguyên liệu môi trường nội bào cung cấp cho <code>5</code> tế bào ruồi giấm qua <code>4</code> đợt nguyên phân bằng đúng <code>600</code> NST đơn.</p>

<p><b>Bước 4 (Thử lại bằng cơ chế bán bảo toàn mạch đơn ADN, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
<p>Ta kiểm chứng độc lập xuống tận cấp độ phân tử ADN bán bảo toàn: ban đầu <code>5</code> tế bào mang <code>40</code> NST đơn, ứng với <code>40 × 2 = 80</code> mạch đơn polinuclêôtit gốc. Sau <code>4</code> đợt nguyên phân, <code>80</code> tế bào con chứa <code>640</code> NST đơn (<code>1280</code> mạch đơn ADN), trong đó có tối đa <code>80</code> NST chứa <code>1</code> mạch gốc cũ + <code>1</code> mạch mới, và <code>640 − 80 = 560</code> NST chứa cả <code>2</code> mạch mới hoàn toàn. Tổng số mạch đơn ADN mới do môi trường cung cấp là <code>80 × 1 + 560 × 2 = 80 + 1120 = 1200</code> mạch đơn, quy đổi tương đương chính xác <code>1200 ÷ 2 = 600</code> NST đơn! Thứ nguyên <code>(tế bào) × (NST/tế bào) = NST</code> hoàn toàn đồng nhất. Vậy đáp số chính xác là <code>600 NST</code>.</p>`
      },
      {
        tab: 'Cách 2: Tổng cấp số nhân 4 pha S',
        title: 'Theo dõi trực tiếp lượng NST đơn tổng hợp mới qua từng pha nhân đôi S₁, S₂, S₃, S₄',
        bodyHtml: `<p><b>Bước 1 (Phân tích động học nhân đôi cromatit tại từng pha S trước mỗi đợt nguyên phân):</b></p>
<p>Quá trình môi trường nội bào cung cấp nguyên liệu nuclêôtit và prôtêin histon để lắp ráp NST mới chỉ diễn ra đúng tại các <b>pha <code>S</code> của kỳ trung gian</b> ngay trước mỗi đợt phân bào. Mỗi khi một tế bào lưỡng bội (<code>2n = 8</code> NST đơn) đi qua pha <code>S</code>, mỗi NST đơn tổng hợp thêm <code>1</code> cromatit chị em gắn vào tâm động, tức môi trường phải cung cấp đúng <code>2n = 8</code> NST đơn tương đương cho mỗi tế bào tham gia pha <code>S</code> đó.</p>

<p><b>Bước 2 (Tính lượng NST cung cấp ở từng đợt và cộng tổng cấp số nhân công bội q = 2):</b></p>
<p>Theo dõi số lượng tế bào bước vào pha <code>S</code> ở từng đợt từ đợt <code>1</code> đến đợt <code>4</code>:</p>
<ul>
  <li><b>Pha <code>S₁</code> (trước đợt nguyên phân 1):</b> Có <code>5</code> tế bào nhân đôi ⇒ môi trường cung cấp <code>N₁ = 5 × 8 = 40</code> NST đơn.</li>
  <li><b>Pha <code>S₂</code> (trước đợt nguyên phân 2):</b> Có <code>5 × 2 = 10</code> tế bào nhân đôi ⇒ môi trường cung cấp <code>N₂ = 10 × 8 = 80</code> NST đơn.</li>
  <li><b>Pha <code>S₃</code> (trước đợt nguyên phân 3):</b> Có <code>10 × 2 = 20</code> tế bào nhân đôi ⇒ môi trường cung cấp <code>N₃ = 20 × 8 = 160</code> NST đơn.</li>
  <li><b>Pha <code>S₄</code> (trước đợt nguyên phân 4):</b> Có <code>20 × 2 = 40</code> tế bào nhân đôi ⇒ môi trường cung cấp <code>N₄ = 40 × 8 = 320</code> NST đơn.</li>
</ul>
<div class="math-block">N<sub>mt</sub> = N₁ + N₂ + N₃ + N₄ = 40 + 80 + 160 + 320 = 40 × <span class="m-frac"><span class="num">2⁴ − 1</span><span class="den">2 − 1</span></span> = 40 × 15 = 600 (NST đơn)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p>Hai cách giải hội tụ tuyệt đối tại <code>600</code> NST đơn. Trong phòng thi, <b>Cách 1</b> (hiệu số đầu – cuối) giúp tính nhẩm cực nhanh khi số đợt nguyên phân lớn (ví dụ <code>k = 8</code> hay <code>k = 10</code> đợt) và mọi tế bào phân chia đồng đều; ngược lại, <b>Cách 2</b> (tách từng pha <code>S</code>) là công cụ không thể thay thế trong các câu phân loại Chuyên Sinh / IJSO khi đề cài bẫy <i>"kết thúc đợt 2 có 3 tế bào bị chết hoặc chuyển sang biệt hóa ngừng phân chia, các tế bào còn lại tiếp tục nguyên phân đợt 3, đợt 4"</i>!</p>`
      }
    ],
    finalAnswerHtml: 'Môi trường nội bào cung cấp tương đương <code>600</code> NST đơn.',
    answerCalcHtml: '<code>N<sub>tb con</sub> = 5 × 2⁴ = 80 tế bào ⇒ N<sub>cuối</sub> = 80 × 8 = 640 NST; N<sub>đầu</sub> = 5 × 8 = 40 NST ⇒ N<sub>mt</sub> = 640 − 40 = 5 × 8 × (2⁴ − 1) = 600 NST</code>.',
    answerVerifyHtml: 'Kiểm chứng bán bảo toàn &amp; cấp số nhân: <code>40 (pha S₁) + 80 (pha S₂) + 160 (pha S₃) + 320 (pha S₄) = 600 NST</code> môi trường cung cấp; cộng với <code>40 NST</code> gốc của <code>5</code> tế bào ban đầu bằng đúng <code>640 NST</code> phân phối đều vào <code>80</code> tế bào con (<code>80 × 8 = 640</code>).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên trừ lượng NST gốc của 5 tế bào mẹ ban đầu):</b> Thí sinh áp nhầm công thức tổng số NST có mặt ở thế hệ cuối <code>a × 2n × 2⁴ = 5 × 8 × 16</code> (dẫn tới đáp số sai <code>640 NST</code>).</li><li><b>Bẫy 2 (Nhầm với câu hỏi số NST cấu tạo hoàn toàn từ nguyên liệu mới):</b> Áp nhầm hệ số <code>(2⁴ − 2)</code> của bài toán đánh dấu phóng xạ hai mạch gốc <code>5 × 8 × (16 − 2)</code> (dẫn tới đáp số sai <code>560 NST</code>).</li><li><b>Bẫy 3 (Đảo nhầm vai trò số tế bào a = 5 và số đợt nguyên phân k = 4):</b> Thay ngược thành <code>4 × 8 × (2⁵ − 1) = 32 × 31</code> (dẫn tới đáp số sai <code>992 NST</code>).</li></ul>`,
    mindsetHtml: `<p><b>Mở rộng lên Thoi phân bào &amp; Tâm động:</b> Cũng trong <code>4</code> đợt nguyên phân trên của <code>5</code> tế bào, tổng số thoi phân bào xuất hiện và biến mất bằng đúng tổng số lần một tế bào bước vào kỳ phân chia: <code>5 × (1 + 2 + 4 + 8) = 5 × (2⁴ − 1) = 75</code> thoi phân bào!</p>`,

    exam2: {
      title: 'Xác Định Bộ NST Lưỡng Bội 2n Từ Tổng NST Đơn Đếm Được Ở Kỳ Sau Nguyên Phân',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh PTNK, HSG Cấp Tỉnh & Singapore SJBO',
      twistSummary: 'Truy ngược bộ NST 2n dựa trên hiện tượng nhân đôi tạm thời số lượng NST đơn lên 4n trong mỗi tế bào tại Kỳ sau nguyên phân (khi tâm động tách đôi).',
      answerUnit: 'NST',
      answerPlaceholder: 'Nhập bộ NST lưỡng bội 2n của loài...',
      acceptedAnswers: ['24'],
      statementHtml: `<p>Ở một loài thực vật lưỡng bội, xét <code>4</code> tế bào sinh dưỡng ở mô phân sinh ngọn rễ cùng tiến hành nguyên phân liên tiếp <code>3</code> đợt hoàn tất tạo ra các tế bào con. Ngay sau đó, toàn bộ các tế bào con này đồng loạt bước vào đợt nguyên phân thứ <code>4</code>. Tại thời điểm tất cả các tế bào đang cùng ở <b>kỳ sau</b> của đợt nguyên phân thứ <code>4</code> (khi các cromatit chị em đã tách nhau hoàn toàn ở tâm động để tiến về hai cực tế bào), người ta đếm được tổng cộng <code>1536</code> NST đơn trong toàn bộ nhóm tế bào đó.</p><p>Xác định số lượng NST trong bộ lưỡng bội <code>2n</code> của loài thực vật này.</p>`,
      hints: [
        'Tính số lượng tế bào con được tạo ra sau <code>3</code> đợt nguyên phân đầu tiên từ <code>4</code> tế bào gốc — chính các tế bào này đang tham gia đợt nguyên phân thứ <code>4</code>!',
        'Ở <b>kỳ sau của nguyên phân</b>, mỗi NST kép trong bộ <code>2n</code> kép đã tách tâm động thành <code>2</code> NST đơn độc lập, nên trong <b>mỗi tế bào</b> lúc này có bao nhiêu NST đơn theo <code>2n</code>?',
        'Mỗi tế bào ở kỳ sau chứa <code>4n = 2 × (2n)</code> NST đơn (<code>0</code> cromatit). Giải phương trình tổng số NST đơn bằng <code>1536</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Ở kỳ đầu và kỳ giữa của nguyên phân, hai cromatit chị em vẫn được protein <i>cohesin</i> neo chặt tại một tâm động chung nên cả cấu trúc đó chỉ được đếm là <code>1</code> NST kép (trong một tế bào có <code>2n</code> NST kép, <code>0</code> NST đơn và <code>4n</code> cromatit). Đúng khoảnh khắc chuyển sang <b>kỳ sau</b>, phức hệ enzyme <i>separase</i> cắt đứt cohesin làm tâm động tách đôi hoàn toàn: mỗi cromatit lập tức trở thành một NST đơn độc lập di chuyển về hai cực, trong khi màng sinh chất và vách tế bào thực vật chưa khép lại! Vì vậy, tại kỳ sau nguyên phân, số lượng NST đơn bên trong <b>mỗi tế bào</b> tăng vọt gấp đôi lên thành <code>4n = 2 × (2n)</code> NST đơn. Nếu thay nhầm trạng thái <code>2n</code> của tế bào nghỉ hoặc đếm sai số tế bào bước vào đợt thứ <code>4</code>, bài toán sẽ lệch ngay hệ số <code>2</code>!</p><ol><li><b>Mở khóa 1 (Đếm đúng số tế bào đang thực hiện đợt nguyên phân thứ 4):</b> Nhóm <code>4</code> tế bào gốc hoàn tất <code>3</code> đợt đầu tiên tạo ra <code>4 × 2³ = 32</code> tế bào con — chính <code>32</code> tế bào này đang đồng loạt nằm ở kỳ sau của đợt phân bào thứ <code>4</code> (chưa tách thành <code>64</code> tế bào!).</li><li><b>Mở khóa 2 (Áp trạng thái 4n NST đơn cho mỗi tế bào tại Kỳ sau):</b> Tại kỳ sau, mỗi tế bào trong số <code>32</code> tế bào đó đang chứa <code>4n = 2 × (2n)</code> NST đơn (<code>0</code> NST kép, <code>0</code> cromatit).</li><li><b>Mở khóa 3 (Kiểm chứng chéo bằng bất biến Kỳ sau → Kỳ cuối):</b> Toàn bộ <code>1536</code> NST đơn ở kỳ sau đợt 4 sẽ chia nguyên vẹn không nhân đôi thêm vào <code>4 × 2⁴ = 64</code> tế bào con khi kết thúc đợt 4.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân tích trạng thái NST theo kỳ phân bào &amp; Thiết lập mô hình gốc):</b></p>
<ul>
  <li><b>Số tế bào ban đầu:</b> Nhóm gồm <code>a = 4</code> tế bào sinh dưỡng lưỡng bội bình thường tại mô phân sinh ngọn rễ (gọi bộ NST lưỡng bội chưa biết của loài thực vật này là <code>2n</code>, với <code>2n</code> là số nguyên dương chẵn).</li>
  <li><b>Lịch sử phân bào trước thời điểm quan sát:</b> Cả <code>4</code> tế bào đã hoàn tất trọn vẹn <code>3</code> đợt nguyên phân liên tiếp đầu tiên, sau đó toàn bộ các tế bào con thu được đồng loạt bước vào đợt nguyên phân thứ <code>4</code>.</li>
  <li><b>Trạng thái tế bào học tại thời điểm đếm (Kỳ sau đợt 4):</b> Mọi cromatit chị em đã tách tâm động hoàn toàn thành các NST đơn độc lập tiến về hai cực, nhưng vách ngăn tế bào chất chưa chia đôi tế bào ⇒ mỗi tế bào đang chứa <code>4n = 2 × (2n)</code> NST đơn (<code>0</code> NST kép, <code>0</code> cromatit).</li>
  <li><b>Dữ kiện định lượng:</b> Tổng số NST đơn đếm được trong toàn bộ nhóm tế bào tại thời điểm đó là <code>N<sub>đơn (KS4)</sub> = 1536</code> NST đơn.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định rõ tại kỳ sau của đợt nguyên phân thứ <code>4</code>, mỗi tế bào vẫn là một khối tế bào chất chung mang gấp đôi bộ NST đơn lưỡng bội (<code>4n = 2 × 2n</code> NST đơn).</p>

<p><b>Bước 2 (Thiết lập công thức số tế bào ở đợt thứ m &amp; Phương trình tổng số NST đơn ở Kỳ sau):</b></p>
<p>Xét một nhóm <code>a</code> tế bào gốc nguyên phân đồng bộ không đột biến: sau khi hoàn tất <code>m − 1</code> đợt nguyên phân đầu tiên, số lượng tế bào con được tạo ra và cùng bước vào tham gia đợt nguyên phân thứ <code>m</code> là:</p>
<div class="math-block">N<sub>tb (đợt m)</sub> = a × 2<sup>m − 1</sup></div>
<p>Tại kỳ sau của đợt nguyên phân thứ <code>m</code>, mỗi tế bào chứa đúng <code>2 × (2n)</code> NST đơn, nên tổng số NST đơn có mặt trong cả nhóm tế bào thỏa mãn phương trình bảo toàn:</p>
<div class="math-block">N<sub>đơn (KS, đợt m)</sub> = N<sub>tb (đợt m)</sub> × [2 × (2n)] = a × 2<sup>m − 1</sup> × 2 × (2n)</div>
<ul>
  <li><code>N<sub>tb (đợt m)</sub></code>: số tế bào thực tế đang nằm trên tiêu bản hiển vi ở đợt nguyên phân thứ <code>m</code> (với <code>m = 4</code> thì <code>m − 1 = 3</code>).</li>
  <li><code>2 × (2n)</code>: số NST đơn trong một tế bào tại kỳ sau (do <code>2n</code> NST kép vừa tách tâm động làm đôi).</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Lập được phương trình chữ chính xác <code>a × 2<sup>m − 1</sup> × 2 × (2n) = N<sub>đơn (KS, đợt m)</sub></code> gắn kết số đợt phân bào với trạng thái tách tâm động ở kỳ sau.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tìm bộ NST 2n):</b></p>
<p>Thay <code>a = 4</code> tế bào, đợt đang khảo sát <code>m = 4</code> (tức đã xong <code>m − 1 = 3</code> đợt) và <code>N<sub>đơn (KS4)</sub> = 1536</code> NST đơn vào các hệ thức vừa thiết lập:</p>
<div class="math-block">N<sub>tb (đợt 4)</sub> = 4 × 2<sup>4 − 1</sup> = 4 × 2³ = 4 × 8 = 32 (tế bào)<br/>32 × 2 × (2n) = 1536 &nbsp;⇔&nbsp; 64 × (2n) = 1536<br/>2n = <span class="m-frac"><span class="num">1536</span><span class="den">64</span></span> = <span class="m-frac"><span class="num">192</span><span class="den">8</span></span> = 24 (NST)</div>
<p>Kết quả <code>2n = 24</code> là một số nguyên dương chẵn hoàn toàn thỏa mãn điều kiện sinh học của thực vật lưỡng bội (đây chính là bộ NST đặc trưng của cây lúa nước <i>Oryza sativa</i> hoặc cây cà chua <i>Solanum lycopersicum</i>).</p>
<p>✅ <b>Chốt Bước 3:</b> Bộ nhiễm sắc thể lưỡng bội của loài thực vật đang khảo sát là <code>2n = 24</code>.</p>

<p><b>Bước 4 (Thử lại toàn bộ hành trình 4 đợt phân bào vào đề gốc &amp; Kết luận):</b></p>
<p>Thay ngược <code>2n = 24</code> vào toàn bộ tiến trình của <code>4</code> tế bào ngọn rễ để kiểm chứng: ban đầu <code>4</code> tế bào chứa <code>4 × 24 = 96</code> NST đơn; hoàn tất đợt 1 có <code>8</code> tế bào (<code>192</code> NST đơn); hoàn tất đợt 2 có <code>16</code> tế bào (<code>384</code> NST đơn); hoàn tất đợt 3 có <code>32</code> tế bào (<code>768</code> NST đơn). Bước vào đợt 4: qua pha <code>S₄</code> tạo <code>32</code> tế bào mang <code>32 × 24 = 768</code> NST kép (<code>1536</code> cromatit); tại kỳ giữa vẫn là <code>768</code> NST kép (<code>0</code> NST đơn); vừa sang <b>kỳ sau đợt 4</b>, cả <code>768</code> NST kép tách tâm động tạo đúng <code>768 × 2 = 1536</code> NST đơn trong <code>32</code> tế bào (mỗi tế bào có <code>4n = 48</code> NST đơn), khớp 100% giả thiết đề bài! Vậy đáp số là <code>2n = 24</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Thiết lập bất biến số lượng NST đơn từ Kỳ sau tới khi hoàn tất Kỳ cuối của cùng một đợt):</b></p>
<p>Quan sát dòng biến đổi vật chất di truyền từ <b>Kỳ sau đợt 4</b> sang cuối <b>Kỳ cuối đợt 4</b>: hai nhóm NST đơn (mỗi nhóm gồm <code>2n</code> chiếc) đang đi về hai cực của mỗi tế bào sẽ chỉ được bao bọc lại bởi màng nhân mới và ngăn đôi bởi vách tế bào thực vật — hoàn toàn <b>không có thêm bất kỳ lần tự nhân đôi ADN hay tách tâm động nào nữa</b>. Do đó, tổng số <code>1536</code> NST đơn đếm được ở kỳ sau đợt 4 bằng chính xác tổng số NST đơn nằm trong tất cả các tế bào con khi kết thúc trọn vẹn đợt nguyên phân thứ <code>4</code>!</p>

<p><b>Bước 2 (Chiếu thẳng về tổng số tế bào con cuối đợt 4 để giải 2n trong một phép chia):</b></p>
<p>Khi <code>4</code> tế bào gốc hoàn tất trọn vẹn cả <code>4</code> đợt nguyên phân, tổng số tế bào con lưỡng bội (mỗi tế bào mang chuẩn <code>2n</code> NST đơn) sẽ là <code>N<sub>con (cuối đợt 4)</sub> = 4 × 2⁴ = 4 × 16 = 64</code> tế bào. Áp dụng bảo toàn trực tiếp:</p>
<div class="math-block">N<sub>con (cuối đợt 4)</sub> × 2n = N<sub>đơn (KS4)</sub> &nbsp;⇔&nbsp; 64 × 2n = 1536 &nbsp;⇒&nbsp; 2n = <span class="m-frac"><span class="num">1536</span><span class="den">64</span></span> = 24 (NST)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p>Cả hai cách đều xuất hiện tích số <code>64 × (2n) = 1536</code> và cho cùng kết quả <code>2n = 24</code>. <b>Cách 2</b> (chiếu thẳng tới thế hệ tế bào con sắp sinh ra ở cuối đợt 4) là mẹo kiểm tra tốc độ 5 giây giúp triệt tiêu hoàn toàn lỗi nhầm lẫn giữa <code>2³</code> và <code>2⁴</code>; tuy nhiên, thí sinh bắt buộc phải nắm chắc <b>Cách 1</b> (<code>32</code> tế bào × <code>4n</code>) vì nếu đề thi Chuyên PTNK / SJBO hỏi xoáy <i>"tại thời điểm đó có bao nhiêu tế bào và mỗi tế bào chứa bao nhiêu NST đơn?"</i> thì chỉ Cách 1 mới trả lời chuẩn xác là <code>32</code> tế bào và <code>48</code> NST đơn/tế bào!</p>`,
      finalAnswerHtml: 'Bộ nhiễm sắc thể lưỡng bội của loài thực vật này là <code>2n = 24</code>.',
      answerCalcHtml: '<code>N<sub>tb (đợt 4)</sub> = 4 × 2³ = 32 tế bào; mỗi tế bào ở Kỳ sau chứa 4n = 2 × (2n) NST đơn ⇒ 32 × 2 × (2n) = 1536 ⇒ 2n = 1536 ÷ 64 = 24 NST</code>.',
      answerVerifyHtml: 'Thử lại với <code>2n = 24</code>: <code>32</code> tế bào đang ở Kỳ sau đợt 4 có <code>4n = 48</code> NST đơn/tế bào (<code>0</code> cromatit), tổng cộng <code>32 × 48 = 1536 NST đơn</code>; khi kết thúc Kỳ cuối đợt 4 chia đều vào <code>64</code> tế bào con mỗi tế bào <code>24 NST đơn</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đếm nhầm số tế bào đang tham gia đợt 4 thành 4 × 2⁴ = 64 tế bào):</b> Nhân tiếp <code>64</code> tế bào với <code>4n</code> thành <code>128 × (2n) = 1536</code> (dẫn tới đáp số sai <code>2n = 12</code>).</li><li><b>Bẫy 2 (Quên sự nhân đôi số lượng NST đơn lên 4n tại Kỳ sau):</b> Tưởng mỗi tế bào trong <code>32</code> tế bào ở Kỳ sau chỉ có <code>2n</code> NST đơn nên chia <code>1536 ÷ 32</code> (dẫn tới đáp số sai <code>2n = 48</code>).</li><li><b>Bẫy 3 (Lẫn lộn trạng thái Kỳ giữa với Kỳ sau):</b> Nếu đề đổi từ "Kỳ sau" thành "Kỳ giữa" mà vẫn hỏi số <i>NST đơn</i> thì đáp số số NST đơn phải bằng <code>0</code> (vì ở Kỳ giữa toàn bộ <code>768</code> NST đều đang ở trạng thái <i>NST kép</i>!).</li></ul>`
    },

    exam3: {
      title: 'Bất Đối Xứng Giảm Phân Đực – Cái, Hiệu Suất Thụ Tinh & Đếm Số Thể Cực',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh Hà Nội – Amsterdam & IJSO Quốc Tế',
      twistSummary: 'Khắc họa sự khác biệt sinh học cốt lõi giữa giảm phân đực (1 tế bào sinh tinh → 4 tinh trùng) và giảm phân cái (1 tế bào sinh trứng → 1 trứng lớn + 3 thể cực tiêu biến).',
      answerUnit: 'thể cực',
      answerPlaceholder: 'Nhập tổng số thể cực được tạo ra...',
      acceptedAnswers: ['48'],
      statementHtml: `<p>Ở một loài thú có bộ NST <code>2n = 38</code>, xét quá trình giảm phân bình thường tại vùng chín của cơ quan sinh sản ở một cá thể đực và một cá thể cái. Ở con đực có <code>25</code> tế bào sinh tinh giảm phân tạo tinh trùng; hiệu suất thụ tinh của tinh trùng đạt <code>8%</code>. Ở con cái có một nhóm tế bào sinh trứng giảm phân tạo trứng; hiệu suất thụ tinh của trứng đạt <code>50%</code>. Biết rằng tất cả các hợp tử tạo thành đều do sự thụ tinh <code>1 tinh trùng – 1 trứng</code> từ các giao tử nói trên, và các tế bào noãn bậc hai đều hoàn tất Giảm phân II kèm phân chia các thể cực.</p><p>Tính tổng số <b>thể cực (thể định hướng)</b> đã được tạo ra cùng với các tế bào trứng trong quá trình giảm phân của nhóm tế bào sinh trứng đó.</p>`,
      hints: [
        'Mỗi tế bào sinh tinh giảm phân tạo <code>4</code> tinh trùng. Từ <code>25</code> tế bào sinh tinh và hiệu suất thụ tinh tinh trùng <code>8%</code>, hãy tính số tinh trùng được thụ tinh (= số hợp tử = số trứng được thụ tinh!).',
        'Biết số trứng được thụ tinh chiếm <code>50%</code> tổng số trứng tạo ra, hãy suy ngược ra tổng số trứng (cũng chính bằng số tế bào sinh trứng ban đầu!).',
        'Mỗi <code>1</code> tế bào sinh trứng qua Giảm phân I và II đầy đủ tạo ra <code>1</code> tế bào trứng và <code>3</code> thể cực.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Tiến hóa sinh sản hữu tính ở động vật có vú tạo nên sự phân công bất đối xứng tuyệt đối giữa hai giới trong vùng chín giảm phân: ở con đực, tế bào chất chia đồng đều tạo <code>4</code> tinh trùng nhỏ gọn có đuôi bơi từ <code>1</code> tế bào sinh tinh để tối đa hóa xác suất tiếp cận trứng; ngược lại ở con cái, tế bào chất phân chia cực lệch nhằm dồn toàn bộ noãn hoàng, ti thể, ribôxôm và mARN mẹ vào <b><code>1</code> tế bào trứng duy nhất</b> để nuôi phôi, còn <code>3</code> bộ NST đơn bội dư thừa bị gói vào <b><code>3</code> thể cực (thể định hướng)</b> kích thước siêu nhỏ rồi tiêu biến! Chìa khóa nối liền số liệu bên đực với bên cái chính là định luật bảo toàn giao tử thụ tinh: trong thụ tinh đơn chuẩn <code>1 – 1</code>, số tinh trùng thụ tinh luôn bằng đúng số hợp tử và bằng đúng số trứng được thụ tinh!</p><ol><li><b>Mở khóa 1 (Từ tế bào sinh tinh sang số hợp tử):</b> Từ <code>25</code> tế bào sinh tinh nhân <code>4</code> được <code>100</code> tinh trùng; nhân tiếp hiệu suất thụ tinh <code>8%</code> chốt được chính xác <code>8</code> tinh trùng thụ tinh = <code>8</code> hợp tử!</li><li><b>Mở khóa 2 (Truy ngược qua cầu nối hợp tử sang số tế bào sinh trứng):</b> Có <code>8</code> trứng được thụ tinh ứng với hiệu suất <code>50%</code>, suy ra tổng số trứng tạo thành là <code>8 ÷ 0,5 = 16</code> trứng, tức đã có đúng <code>16</code> tế bào sinh trứng tham gia giảm phân.</li><li><b>Mở khóa 3 (Nhân hệ số bất đối xứng 1 : 3 và cảnh giác dữ kiện nhiễu 2n = 38):</b> Mỗi tế bào sinh trứng tạo <code>1</code> trứng + <code>3</code> thể cực nên tổng số thể cực là <code>16 × 3 = 48</code>; con số <code>2n = 38</code> chỉ mô tả loài thú thực tế chứ không nhân vào khi đếm <i>số tế bào thể cực</i>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác định tỉ lệ sản phẩm giảm phân hai giới &amp; Lọc dữ kiện nhiễu):</b></p>
<ul>
  <li><b>Bộ NST của loài thú:</b> <code>2n = 38</code> (<code>n = 19</code> NST đơn trong mỗi giao tử hoặc mỗi thể cực — lưu ý đề bài yêu cầu tính <b>số lượng thể cực</b> tức đếm số tế bào, không hỏi số NST trong thể cực).</li>
  <li><b>Dữ kiện giới đực (♂):</b> Có <code>a<sub>♂</sub> = 25</code> tế bào sinh tinh giảm phân bình thường (<code>1</code> tế bào sinh tinh → <code>4</code> tinh trùng); hiệu suất thụ tinh của tinh trùng là <code>H<sub>♂</sub> = 8% = 0,08</code>.</li>
  <li><b>Dữ kiện giới cái (♀):</b> Gọi số tế bào sinh trứng tham gia giảm phân là <code>a<sub>♀</sub></code>; đề xác nhận cả noãn bào bậc hai và thể cực thứ nhất đều hoàn tất Giảm phân II nên mỗi tế bào sinh trứng tạo đúng <code>1</code> tế bào trứng và <code>3</code> thể cực; hiệu suất thụ tinh của trứng là <code>H<sub>♀</sub> = 50% = 0,50</code>.</li>
  <li><b>Quy tắc thụ tinh:</b> Thụ tinh đơn <code>1 tinh trùng + 1 trứng → 1 hợp tử</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Thiết lập rõ định mức sinh giao tử (<code>1 ♂ → 4</code> tinh trùng; <code>1 ♀ → 1</code> trứng + <code>3</code> thể cực) và nhận diện <code>2n = 38</code> không tham gia vào công thức đếm số tế bào thể cực.</p>

<p><b>Bước 2 (Áp dụng định luật bảo toàn giao tử qua thụ tinh đơn &amp; Lập hệ phương trình chữ):</b></p>
<p>Trong quá trình thụ tinh sinh học bình thường ở thú (màng sáng <i>zona pellucida</i> biến đổi ngay sau khi tinh trùng đầu tiên xâm nhập để ngăn đa tinh trùng), mỗi hợp tử lưỡng bội được hình thành từ đúng <code>1</code> tinh trùng hữu thụ và <code>1</code> tế bào trứng hữu thụ. Điều đó tạo nên đẳng thức cầu nối bất biến giữa hai cơ thể đực và cái:</p>
<div class="math-block">N<sub>tt</sub> = 4 × a<sub>♂</sub> &nbsp;;&nbsp; N<sub>hợp tử</sub> = N<sub>tt thụ tinh</sub> = N<sub>tt</sub> × H<sub>♂</sub><br/>N<sub>trứng thụ tinh</sub> = N<sub>hợp tử</sub> &nbsp;⇒&nbsp; N<sub>trứng</sub> = <span class="m-frac"><span class="num">N<sub>trứng thụ tinh</sub></span><span class="den">H<sub>♀</sub></span></span> = a<sub>♀</sub> &nbsp;⇒&nbsp; N<sub>thể cực</sub> = 3 × a<sub>♀</sub></div>
<ul>
  <li><code>N<sub>tt</sub></code>: tổng số tinh trùng được sản sinh từ vùng chín của cá thể đực.</li>
  <li><code>N<sub>hợp tử</sub></code>: trạm trung chuyển bắt buộc nối số tinh trùng thụ tinh với số trứng thụ tinh.</li>
  <li><code>a<sub>♀</sub> = N<sub>trứng</sub></code>: số tế bào sinh trứng ban đầu bằng đúng tổng số tế bào trứng tạo ra.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Xây dựng chuỗi hệ thức truy ngược khép kín từ <code>a<sub>♂</sub> → N<sub>tt</sub> → N<sub>hợp tử</sub> → N<sub>trứng</sub> = a<sub>♀</sub> → N<sub>thể cực</sub></code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay lần lượt <code>a<sub>♂</sub> = 25</code> tế bào, <code>H<sub>♂</sub> = 8%</code> và <code>H<sub>♀</sub> = 50%</code> vào từng mắt xích của hệ phương trình:</p>
<div class="math-block">N<sub>tt</sub> = 4 × 25 = 100 (tinh trùng)<br/>N<sub>hợp tử</sub> = N<sub>tt thụ tinh</sub> = 100 × <span class="m-frac"><span class="num">8</span><span class="den">100</span></span> = 8 (hợp tử) &nbsp;⇒&nbsp; N<sub>trứng thụ tinh</sub> = 8 (trứng)<br/>a<sub>♀</sub> = N<sub>trứng</sub> = <span class="m-frac"><span class="num">8</span><span class="den">50%</span></span> = <span class="m-frac"><span class="num">8</span><span class="den">0,5</span></span> = 16 (tế bào sinh trứng)<br/>N<sub>thể cực</sub> = 3 × 16 = 48 (thể cực)</div>
<p>Trong <code>48</code> thể cực tạo ra này, xét chi tiết về nguồn gốc phôi sinh học: Giảm phân I của <code>16</code> tế bào sinh trứng tạo <code>16</code> noãn bào bậc hai và <code>16</code> thể cực thứ nhất; sang Giảm phân II, <code>16</code> noãn bào bậc hai tách ra <code>16</code> trứng + <code>16</code> thể cực thứ hai, đồng thời <code>16</code> thể cực thứ nhất phân đôi thành <code>32</code> thể cực thứ hai (tổng cộng <code>16 + 32 = 48</code> thể cực ở cuối Giảm phân II).</p>
<p>✅ <b>Chốt Bước 3:</b> Tổng số thể cực (thể định hướng) hình thành trong quá trình giảm phân của nhóm tế bào sinh trứng là <code>48</code> thể cực.</p>

<p><b>Bước 4 (Thử lại toàn bộ cân bằng tế bào – hiệu suất thụ tinh &amp; Kết luận):</b></p>
<p>Thử lại xuôi chiều từ <code>25</code> tế bào sinh tinh và <code>16</code> tế bào sinh trứng: bên đực sinh <code>100</code> tinh trùng, thụ tinh <code>8%</code> cho <code>8</code> tinh trùng đi vào trứng (còn <code>92</code> tinh trùng không thụ tinh); bên cái sinh <code>16</code> trứng và <code>48</code> thể cực, thụ tinh <code>50%</code> của <code>16</code> trứng cũng cho đúng <code>8</code> trứng kết hợp tạo <code>8</code> hợp tử lưỡng bội (chứa <code>8 × 38 = 304</code> NST, còn <code>48</code> thể cực mang <code>48 × 19 = 912</code> NST đơn bị tiêu biến). Mọi thông số tỷ lệ khớp tuyệt đối 100%. Vậy kết quả là <code>48 thể cực</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Thiết lập tỉ số nghịch đảo hiệu suất thụ tinh &amp; Tổng số tế bào đơn bội ở vùng chín cái):</b></p>
<p>Dù phân chia tế bào chất rất lệch, xét về mặt phân chia nhân thì <b>Giảm phân cái vẫn gồm 2 lần phân bào liên tiếp</b> giống hệt giảm phân đực: cứ <code>1</code> tế bào sinh trứng lưỡng bội sau khi hoàn tất cả Giảm phân I và Giảm phân II luôn sinh ra tổng cộng <code>2² = 4</code> tế bào con đơn bội, trong đó có <code>1</code> tế bào trứng (chiếm <code>1/4</code>) và <code>3</code> thể cực (chiếm <code>3/4</code>, tức gấp <code>3</code> lần số trứng).</p>

<p><b>Bước 2 (Rút gọn công thức tổng quát một dòng từ tỉ số H<sub>♂</sub> / H<sub>♀</sub>):</b></p>
<p>Từ bất biến <code>N<sub>trứng</sub> × H<sub>♀</sub> = N<sub>tt</sub> × H<sub>♂</sub></code>, ta biểu diễn trực tiếp tổng số tế bào đơn bội sinh ra ở con cái và trừ đi số trứng hữu thụ:</p>
<div class="math-block">N<sub>trứng</sub> = (4 × a<sub>♂</sub>) × <span class="m-frac"><span class="num">H<sub>♂</sub></span><span class="den">H<sub>♀</sub></span></span> = 100 × <span class="m-frac"><span class="num">8%</span><span class="den">50%</span></span> = 100 × <span class="m-frac"><span class="num">4</span><span class="den">25</span></span> = 16 (tế bào)<br/>N<sub>tổng tb đơn bội ♀</sub> = 4 × N<sub>trứng</sub> = 4 × 16 = 64 &nbsp;⇒&nbsp; N<sub>thể cực</sub> = 64 − 16 = 48 (thể cực)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> đi qua trạm trung chuyển <code>N<sub>hợp tử</sub> = 8</code> là lối trình bày tự luận chuẩn mực nhất, giúp kiểm tra được ngay tính nguyên dương của số hợp tử (nếu tính ra số hợp tử lẻ thập phân là biết ngay đã đọc sai đề!). <b>Cách 2</b> dùng tỉ số hiệu suất nghịch đảo <code>H<sub>♂</sub> / H<sub>♀</sub></code> và tổng <code>4 × a<sub>♀</sub></code> tế bào con đơn bội cực kỳ mạnh khi giải bài toán tham số chữ hoặc khi đề không cho biết cụ thể số hợp tử mà chỉ cho tỉ lệ giữa hai hiệu suất thụ tinh!</p>`,
      finalAnswerHtml: 'Tổng số thể cực được tạo ra là <code>48</code> thể cực.',
      answerCalcHtml: '<code>N<sub>tt</sub> = 25 × 4 = 100 ⇒ N<sub>hợp tử</sub> = 100 × 8% = 8 ⇒ N<sub>trứng</sub> = N<sub>tb sinh trứng</sub> = 8 ÷ 50% = 16 ⇒ N<sub>thể cực</sub> = 16 × 3 = 48 thể cực</code>.',
      answerVerifyHtml: 'Kiểm chứng đối xứng hai giới: <code>16</code> tế bào sinh trứng qua 2 lần phân bào tạo <code>64</code> tế bào đơn bội gồm <code>16</code> trứng (thụ tinh <code>50%</code> = <code>8</code> trứng) và <code>48</code> thể cực; khớp chính xác với <code>8%</code> của <code>100</code> tinh trùng tạo <code>8</code> hợp tử.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Bị nhiễu bởi dữ kiện bộ NST 2n = 38 của loài thú):</b> Thí sinh tính đúng <code>48</code> thể cực nhưng lại nhân thêm <code>n = 19</code> NST đơn trong mỗi thể cực (dẫn tới đáp số sai <code>912</code> — đó là tổng số NST bị tiêu biến theo thể cực chứ không phải số thể cực!).</li><li><b>Bẫy 2 (Áp nhầm quy luật 1 tế bào sinh trứng cũng tạo 4 trứng như sinh tinh):</b> Lấy <code>16 ÷ 4 = 4</code> tế bào sinh trứng rồi nhân <code>3</code> (dẫn tới đáp số sai <code>12 thể cực</code>).</li><li><b>Bẫy 3 (Tưởng thể cực thứ nhất không phân chia ở Giảm phân II):</b> Đếm mỗi tế bào sinh trứng chỉ tạo <code>2</code> thể cực thay vì <code>3</code> thể cực malgré đề đã nêu rõ hoàn tất phân chia các thể cực (dẫn tới đáp số sai <code>32 thể cực</code>).</li></ul>`
    },

    exam4: {
      title: 'Liên Hoàn Nguyên Phân Vùng Sinh Sản – Giảm Phân Vùng Chín & Hàm Lượng ADN (pg)',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, Singapore SJBO & IJSO Quốc Tế',
      twistSummary: 'Tổng hợp toàn tuyến phát sinh giao tử (vùng sinh sản → vùng sinh trưởng → vùng chín) kết hợp theo dõi hàm lượng ADN nhân theo đơn vị picogam (pg).',
      answerUnit: 'pg',
      answerPlaceholder: 'Nhập tổng hàm lượng ADN nhân trong tất cả tinh trùng (pg)...',
      acceptedAnswers: ['384'],
      statementHtml: `<p>Ở một loài động vật có bộ NST lưỡng bội <code>2n = 20</code>, hàm lượng ADN trong nhân của một tế bào sinh dưỡng bình thường ở pha <code>G₁</code> (chưa nhân đôi) là <code>2c = 6,0 pg</code> (picogam). Một tế bào mầm sinh dục đực duy nhất ở vùng sinh sản tiến hành nguyên phân liên tiếp <code>k</code> đợt tạo ra các tinh nguyên bào; sau đó toàn bộ các tế bào con này đều chuyển qua vùng sinh trưởng sang vùng chín và tiến hành giảm phân bình thường tạo tinh trùng. Biết tổng số NST đơn mà môi trường nội bào đã cung cấp cho <b>cả hai quá trình</b> (nguyên phân ở vùng sinh sản và giảm phân ở vùng chín) của dòng tế bào này là <code>1260</code> NST đơn.</p><p>Tính tổng hàm lượng ADN nhân (theo đơn vị <code>pg</code>) chứa trong toàn bộ các <b>tinh trùng</b> được tạo ra.</p>`,
      hints: [
        'Từ <code>1</code> tế bào mầm sau <code>k</code> đợt nguyên phân tạo ra <code>2ᵏ</code> tế bào sinh tinh. Quá trình nguyên phân lấy của môi trường <code>(2ᵏ − 1) × 2n</code> NST đơn.',
        'Trước khi bước vào Giảm phân I, mỗi tế bào trong số <code>2ᵏ</code> tế bào sinh tinh chỉ tự nhân đôi NST <b>đúng 1 lần duy nhất</b> (lấy thêm <code>2ᵏ × 2n</code> NST đơn của môi trường; Giảm phân II không nhân đôi thêm!).',
        'Cộng hai lượng NST cung cấp bằng <code>1260</code> để tìm <code>2ᵏ</code>, suy ra tổng số tinh trùng (<code>4 × 2ᵏ</code>) và nhân với hàm lượng ADN đơn bội <code>1c = 3,0 pg</code> của mỗi tinh trùng!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Dòng phát sinh giao tử đực từ <code>1</code> tế bào mầm sinh dục đi qua hai chặng kế tiếp: chặng 1 tại <b>vùng sinh sản</b> thực hiện <code>k</code> đợt nguyên phân liên tiếp tạo ra <code>2<sup>k</sup></code> tinh nguyên bào; chặng 2 toàn bộ <code>2<sup>k</sup></code> tế bào này lớn lên ở vùng sinh trưởng thành <code>2<sup>k</sup></code> tinh bào bậc 1 rồi bước vào <b>vùng chín</b> giảm phân tạo <code>4 × 2<sup>k</sup></code> tinh trùng. Hai mấu chốt sinh học cốt tử mà công thức máy móc hay trượt là: (1) Giảm phân gồm <b>2 lần phân chia nhân</b> nhưng chỉ có <b>đúng 1 lần nhân đôi ADN duy nhất</b> ở kỳ trung gian trước Giảm phân I (giữa GP I và GP II không có pha <code>S</code>!); (2) Tế bào sinh dưỡng pha <code>G₁</code> lưỡng bội (<code>2n</code> NST đơn) có hàm lượng ADN <code>2c = 6,0 pg</code>, nên sau giảm phân mỗi tinh trùng đơn bội (<code>n</code> NST đơn) chỉ mang hàm lượng ADN bằng một nửa là <code>1c = 3,0 pg</code>!</p><ol><li><b>Mở khóa 1 (Gộp tổng NST môi trường cung cấp cho cả hai vùng):</b> Vùng sinh sản cần <code>(2<sup>k</sup> − 1) × 2n</code> và vùng chín cần thêm đúng <code>1</code> lần nhân đôi của <code>2<sup>k</sup></code> tế bào là <code>2<sup>k</sup> × 2n</code>; tổng cộng là <code>(2 × 2<sup>k</sup> − 1) × 20 = 1260</code>, giải ra <code>2<sup>k</sup> = 32</code> (<code>k = 5</code> đợt).</li><li><b>Mở khóa 2 (Chuyển từ số tinh bào bậc 1 sang tổng hàm lượng ADN tinh trùng):</b> Từ <code>32</code> tế bào sinh tinh tạo <code>32 × 4 = 128</code> tinh trùng, mỗi tinh trùng chứa <code>1c = 3,0 pg</code> ADN nên tổng khối lượng ADN là <code>128 × 3,0 = 384 pg</code>.</li><li><b>Mở khóa 3 (Đối chứng bằng bảo toàn khối lượng ADN trực tiếp):</b> Ở giới đực không có thể cực tiêu biến nên toàn bộ ADN gốc cộng ADN môi trường cung cấp đều đi trọn vào các tinh trùng!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Quy đổi hằng số hàm lượng ADN đơn bội 1c &amp; Thiết lập sơ đồ dòng tế bào):</b></p>
<ul>
  <li><b>Thông số bộ NST &amp; hàm lượng ADN chuẩn của loài:</b> Bộ NST lưỡng bội <code>2n = 20</code> NST đơn ứng với hàm lượng ADN nhân tại pha <code>G₁</code> (chưa nhân đôi) là <code>2c = 6,0 pg</code> (picogam, với <code>1 pg = 10⁻¹² g</code>).</li>
  <li><b>Hàm lượng ADN của một giao tử đực (tinh trùng):</b> Tinh trùng là tế bào đơn bội chứa <code>n = 10</code> NST đơn nên mang hàm lượng ADN nhân bằng đúng một nửa pha <code>G₁</code> lưỡng bội: <code>1c = (2c) ÷ 2 = 6,0 ÷ 2 = 3,0 pg</code>.</li>
  <li><b>Tuyến phát triển của dòng tế bào:</b> Xuất phát từ <code>a = 1</code> tế bào mầm sinh dục đực duy nhất → nguyên phân <code>k</code> đợt ở vùng sinh sản tạo <code>2<sup>k</sup></code> tinh nguyên bào → <code>100%</code> chuyển sang vùng chín thành <code>2<sup>k</sup></code> tế bào sinh tinh giảm phân tạo tinh trùng.</li>
  <li><b>Tổng nguyên liệu môi trường cung cấp cho cả hai quá trình:</b> <code>N<sub>mt (tổng)</sub> = N<sub>mt (NP)</sub> + N<sub>mt (GP)</sub> = 1260</code> NST đơn.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Chuẩn hóa biến thiên hàm lượng ADN qua phát sinh giao tử (<code>G₁: 2c = 6,0 pg → Trước GP I: 4c = 12,0 pg → Sau GP I: 2c = 6,0 pg → Tinh trùng: 1c = 3,0 pg</code>).</p>

<p><b>Bước 2 (Thiết lập phương trình bảo toàn NST môi trường cung cấp qua Nguyên phân + Giảm phân):</b></p>
<p>Xét riêng từng giai đoạn tự nhân đôi NST ở hai vùng của ống sinh tinh:</p>
<ul>
  <li><b>Tại vùng sinh sản (<code>k</code> đợt nguyên phân từ <code>1</code> tế bào mầm):</b> Tạo ra <code>2<sup>k</sup></code> tế bào con lưỡng bội, môi trường nội bào phải cung cấp <code>N<sub>mt (NP)</sub> = (2<sup>k</sup> − 1) × 2n</code> NST đơn.</li>
  <li><b>Tại vùng chín (giảm phân của <code>2<sup>k</sup></code> tế bào sinh tinh):</b> Trước khi bước vào Giảm phân I, mỗi tế bào sinh tinh chỉ tiến hành tự nhân đôi NST <b>đúng <code>1</code> lần duy nhất</b> ở pha <code>S</code> (giữa Giảm phân I và Giảm phân II không có nhân đôi NST), nên môi trường cung cấp thêm <code>N<sub>mt (GP)</sub> = 2<sup>k</sup> × 2n</code> NST đơn.</li>
</ul>
<div class="math-block">N<sub>mt (tổng)</sub> = (2<sup>k</sup> − 1) × 2n + 2<sup>k</sup> × 2n = (2 × 2<sup>k</sup> − 1) × 2n<br/>N<sub>tt</sub> = 4 × 2<sup>k</sup> &nbsp;⇒&nbsp; M<sub>ADN (tổng tt)</sub> = N<sub>tt</sub> × 1c</div>
<p><i>(Nhận xét toán – sinh rất đẹp: biểu thức <code>2 × 2<sup>k</sup> − 1 = 2<sup>k + 1</sup> − 1</code> cho thấy <code>k</code> đợt nguyên phân cộng thêm <code>1</code> lần nhân đôi trước giảm phân tiêu thụ lượng nguyên liệu bằng hệt như <code>k + 1</code> đợt nguyên phân!).</i></p>
<p>✅ <b>Chốt Bước 2:</b> Khóa chặt hệ phương trình <code>(2 × 2<sup>k</sup> − 1) × 2n = 1260</code> và tổng khối lượng ADN tinh trùng <code>M<sub>ADN</sub> = (4 × 2<sup>k</sup>) × 1c</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự giải tìm 2<sup>k</sup> &amp; Thay số tính tổng hàm lượng ADN):</b></p>
<p>Thay <code>2n = 20</code> NST và <code>N<sub>mt (tổng)</sub> = 1260</code> NST đơn vào phương trình để giải tìm số tế bào sinh tinh <code>2<sup>k</sup></code>:</p>
<div class="math-block">(2 × 2<sup>k</sup> − 1) × 20 = 1260 &nbsp;⇔&nbsp; 2 × 2<sup>k</sup> − 1 = <span class="m-frac"><span class="num">1260</span><span class="den">20</span></span> = 63<br/>2 × 2<sup>k</sup> = 63 + 1 = 64 &nbsp;⇔&nbsp; 2<sup>k</sup> = <span class="m-frac"><span class="num">64</span><span class="den">2</span></span> = 32 &nbsp;(tức k = 5 đợt nguyên phân)<br/>N<sub>tt</sub> = 4 × 32 = 128 (tinh trùng) &nbsp;⇒&nbsp; M<sub>ADN (tổng tt)</sub> = 128 × 3,0 = 384 (pg)</div>
<p>✅ <b>Chốt Bước 3:</b> Tế bào mầm đã nguyên phân <code>k = 5</code> đợt tạo <code>32</code> tế bào sinh tinh, giảm phân cho <code>128</code> tinh trùng chứa tổng cộng <code>384 pg</code> ADN nhân.</p>

<p><b>Bước 4 (Thử lại từng vùng phân bào vào đề gốc, Kiểm tra đơn vị &amp; Kết luận):</b></p>
<p>Kiểm tra ngược với <code>k = 5</code>: tại vùng sinh sản, <code>1</code> tế bào nguyên phân <code>5</code> đợt cần <code>(2⁵ − 1) × 20 = 31 × 20 = 620</code> NST đơn; tại vùng chín, <code>32</code> tế bào sinh tinh bước vào giảm phân cần thêm <code>32 × 20 = 640</code> NST đơn; tổng hai vùng là <code>620 + 640 = 1260</code> NST đơn — khớp 100% giả thiết đề gốc! Mặt khác, <code>128</code> tinh trùng chứa <code>128 × 10 = 1280</code> NST đơn, đúng bằng <code>20</code> NST của tế bào mầm gốc cộng <code>1260</code> NST môi trường cung cấp. Thứ nguyên <code>(tinh trùng) × (pg / tinh trùng) = pg</code> hoàn toàn chuẩn xác. Vậy đáp số là <code>384 pg</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Áp dụng định luật bảo toàn trực tiếp tổng khối lượng ADN từ tế bào mầm tới toàn bộ tinh trùng):</b></p>
<p>Vì ở giới đực mọi sản phẩm của giảm phân đều trở thành tinh trùng hữu thụ (<b>không có thể cực nào bị loại bỏ</b> như ở giới cái), nên toàn bộ số NST đơn có mặt trong tất cả các tinh trùng ở cuối quá trình bằng chính <code>20</code> NST đơn sẵn có trong <code>1</code> tế bào mầm ban đầu cộng với <code>1260</code> NST đơn do môi trường nội bào cung cấp cho suốt cả hai vùng sinh sản và vùng chín — ta <b>không cần giải phương trình mũ tìm <code>k</code></b>!</p>

<p><b>Bước 2 (Quy đổi khối lượng ADN bình quân trên một NST đơn và nhân tổng số NST cuối):</b></p>
<p>Trong tế bào pha <code>G₁</code>, bộ <code>2n = 20</code> NST đơn có tổng hàm lượng ADN nhân là <code>6,0 pg</code>, nghĩa là bình quân mỗi <code>1</code> NST đơn (trạng thái chưa nhân đôi) tương ứng với lượng ADN là <code>m<sub>1 NST</sub> = 6,0 ÷ 20 = 0,30 pg/NST</code>. Tổng số NST đơn nằm trong tất cả các tinh trùng cuối cùng là <code>N<sub>cuối</sub> = N<sub>đầu</sub> + N<sub>mt (tổng)</sub> = 20 + 1260 = 1280</code> NST đơn. Suy ra ngay:</p>
<div class="math-block">M<sub>ADN (tổng tt)</sub> = N<sub>cuối</sub> × <span class="m-frac"><span class="num">2c</span><span class="den">2n</span></span> = (20 + 1260) × <span class="m-frac"><span class="num">6,0</span><span class="den">20</span></span> = 1280 × 0,30 = 384 (pg)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> là tuyệt chiêu tư duy bảo toàn vật lý – sinh học giúp tìm ra đáp số <code>384 pg</code> chỉ trong 10 giây mà không cần giải tìm <code>k = 5</code> hay đếm <code>128</code> tinh trùng! Tuy nhiên cần đặc biệt lưu ý điều kiện áp dụng: Cách 2 chỉ cho thẳng khối lượng ADN giao tử ở <b>cá thể đực</b>; nếu đề thi đổi thành <b>tế bào mầm cái</b> tạo trứng thì chỉ có <code>1/4</code> lượng NST cuối đi vào trứng (<code>96 pg</code>), còn <code>3/4</code> (<code>288 pg</code>) bị đẩy sang các thể cực — khi đó kết hợp Cách 1 và Cách 2 giúp kiểm soát không bao giờ sai!</p>`,
      finalAnswerHtml: 'Tổng hàm lượng ADN nhân trong toàn bộ <code>128</code> tinh trùng là <code>384 pg</code>.',
      answerCalcHtml: '<code>(2 × 2<sup>k</sup> − 1) × 20 = 1260 ⇒ 2<sup>k</sup> = 32 (k = 5) ⇒ N<sub>tt</sub> = 32 × 4 = 128 tinh trùng; mỗi tinh trùng chứa 1c = 3,0 pg ⇒ M<sub>ADN</sub> = 128 × 3,0 = 384 pg</code>.',
      answerVerifyHtml: 'Kiểm chứng bảo toàn NST – ADN toàn trình: <code>N<sub>mt(NP)</sub> = 31 × 20 = 620 NST</code> + <code>N<sub>mt(GP)</sub> = 32 × 20 = 640 NST</code> = <code>1260 NST</code>; tổng NST trong tinh trùng <code>1260 + 20 = 1280 NST</code> ứng với <code>1280 × (6,0 ÷ 20) = 384 pg</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Ngộ nhận Giảm phân gồm 2 lần phân bào nên nhân đôi ADN 2 lần):</b> Viết sai <code>N<sub>mt(GP)</sub> = 2 × 2<sup>k</sup> × 20</code> thành phương trình <code>(3 × 2<sup>k</sup> − 1) × 20 = 1260 ⇒ 2<sup>k</sup> = 64/3</code> không nguyên, làm bế tắc bài toán!</li><li><b>Bẫy 2 (Quên chia đôi hàm lượng ADN về mức đơn bội 1c cho tinh trùng):</b> Nhân <code>128</code> tinh trùng với hàm lượng ADN lưỡng bội <code>2c = 6,0 pg</code> thay vì <code>1c = 3,0 pg</code> (dẫn tới đáp số sai <code>768 pg</code>).</li><li><b>Bẫy 3 (Quên trừ 1 ở công thức nguyên phân vùng sinh sản):</b> Viết <code>(2<sup>k</sup> + 2<sup>k</sup>) × 20 = 1260</code> hoặc chỉ tính nguyên liệu của riêng vùng chín giảm phân mà bỏ sót vùng sinh sản.</li></ul>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 202: NHÂN ĐÔI ADN BÁN BẢO TOÀN (¹⁵N/¹⁴N), DỊCH MÃ & ĐỘT BIẾN ĐIỂM
     ======================================================================== */
  {
    id: 202,
    grade: 2,
    domain: 'mol',
    curriculumRank: 2,
    traditions: ['vn', 'us'],
    topic: 'Dạng 2: Thí Nghiệm Meselson–Stahl (¹⁵N/¹⁴N), Động Học Polyribosome & Đột Biến Điểm',
    shortTitle: 'Nhân Đôi ADN Bán Bảo Toàn (¹⁵N/¹⁴N), Dịch Mã Ribosome & Đột Biến Điểm',
    title: 'Thí Nghiệm Meselson–Stahl Đổi Ngược Môi Trường Đồng Vị ¹⁵N → ¹⁴N → ¹⁵N',
    exam: 'USABO Open, Singapore SJBO & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
    stars: 4,
    vizId: 'bio_202_replictx',
    vizTitle: 'Ống Ly Tâm Thang Tỷ Trọng CsCl (¹⁵N/¹⁴N) & Băng Chuyền Dịch Mã Polyribosome',
    vizGuideHtml: 'Chọn thế hệ nhân đôi hoặc chuyển môi trường <code>¹⁴N / ¹⁵N</code> để quan sát 3 vạch tỷ trọng ADN (Nặng – Lai – Nhẹ) trong ống ly tâm CsCl.',
    answerUnit: 'phân tử',
    answerPlaceholder: 'Nhập số phân tử ADN lai (¹⁵N/¹⁴N) cuối thí nghiệm...',
    acceptedAnswers: ['90'],
    statementHtml: `<p>Lấy <code>3</code> tế bào vi khuẩn *Escherichia coli* đã được nuôi cấy nhiều thế hệ trong môi trường đồng vị nitơ nặng sao cho cả hai mạch đơn của phân tử ADN vùng nhân trong mỗi vi khuẩn đều chỉ chứa <code>¹⁵N</code> (phân tử nặng <code>¹⁵N/¹⁵N</code>). Nhà nghiên cứu chuyển đồng thời cả <code>3</code> vi khuẩn này sang môi trường dinh dưỡng chỉ chứa đồng vị nitơ nhẹ <code>¹⁴N</code> và cho chúng phân đôi đồng bộ liên tiếp <code>4</code> thế hệ. Ngay sau đó, toàn bộ số vi khuẩn thu được lại được chuyển ngược về môi trường chỉ chứa <code>¹⁵N</code> và cho nhân đôi đồng bộ thêm đúng <code>1</code> thế hệ nữa, rồi tách chiết toàn bộ ADN vùng nhân đem ly tâm trên thang nồng độ muối <code>CsCl</code>.</p><p>Tính số lượng phân tử ADN vùng nhân nằm ở <b>vạch tỷ trọng trung gian (ADN lai <code>¹⁵N/¹⁴N</code>)</b> ở cuối thí nghiệm.</p>`,
    hints: [
      'Đừng cố nhớ vẹt công thức <code>2</code> phân tử lai — công thức đó CHỈ đúng khi vi khuẩn ở mãi trong một môi trường <code>¹⁴N</code> không đổi! Khi đổi ngược môi trường, cách duy nhất không bao giờ sai là <b>đếm số mạch đơn <code>¹⁵N</code> và số mạch đơn <code>¹⁴N</code></b>!',
      'Ban đầu <code>3</code> phân tử <code>¹⁵N/¹⁵N</code> có <code>6</code> mạch đơn <code>¹⁵N</code>. Sau <code>4</code> thế hệ trong <code>¹⁴N</code>, có <code>3 × 2⁴ = 48</code> phân tử ADN (gồm <code>96</code> mạch đơn), trong đó vẫn bảo toàn đúng <code>6</code> mạch đơn <code>¹⁵N</code> cũ và có bao nhiêu mạch đơn <code>¹⁴N</code>?',
      'Khi chuyển cả <code>96</code> mạch đơn làm khuôn này sang môi trường <code>¹⁵N</code> trong <code>1</code> thế hệ cuối, <b>mọi mạch mới tổng hợp đều là <code>¹⁵N</code></b>! Mạch khuôn nào ghép với mạch <code>¹⁵N</code> mới sẽ tạo ra phân tử lai <code>¹⁵N/¹⁴N</code>?'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong thí nghiệm lịch sử của Matthew Meselson và Franklin Stahl (1958) trên vi khuẩn <i>Escherichia coli</i>, cơ chế nhân đôi ADN theo <b>nguyên tắc bán bảo toàn (semiconservative)</b> có nghĩa là: mỗi mạch đơn polinuclêôtit khi đã tổng hợp xong là một chuỗi liên kết cộng hóa trị phosphodiester nguyên vẹn, không bao giờ bị cắt nhỏ hay tráo đổi nguyên tử nitơ với môi trường! Qua mỗi thế hệ phân đôi, hai mạch đơn của mọi phân tử ADN hiện có chỉ tách rời liên kết hiđro để mỗi mạch làm khuôn lắp ghép thêm <code>1</code> mạch đơn mới mang đồng vị nitơ của môi trường nuôi cấy <i>tại thời điểm đó</i>. Vì vậy, công thức học vẹt <code>N<sub>lai</sub> = 2a</code> lập tức phá sản ngay khi nhà nghiên cứu <b>đổi ngược môi trường từ <code>¹⁴N</code> quay về <code>¹⁵N</code></b> — cách duy nhất bất bại trước mọi kịch bản đảo môi trường là <b>đếm số lượng từng loại mạch đơn khuôn (<code>¹⁵N</code> và <code>¹⁴N</code>)</b> ngay trước lần nhân đôi cuối!</p><ol><li><b>Mở khóa 1 (Đếm tổng số mạch đơn và bảo toàn 6 mạch ¹⁵N gốc hết giai đoạn 1):</b> Ban đầu <code>3</code> phân tử <code>¹⁵N/¹⁵N</code> có <code>6</code> mạch đơn <code>¹⁵N</code>; sau <code>4</code> thế hệ trong <code>¹⁴N</code> thu được <code>3 × 2⁴ = 48</code> phân tử ADN = <code>96</code> mạch đơn, trong đó vẫn bảo tồn nguyên vẹn <code>6</code> mạch đơn <code>¹⁵N</code> gốc nên có đúng <code>96 − 6 = 90</code> mạch đơn <code>¹⁴N</code>.</li><li><b>Mở khóa 2 (Ghép khuôn trong thế hệ thứ 5 ở môi trường ¹⁵N):</b> Khi chuyển sang môi trường chỉ chứa <code>¹⁵N</code> nhân đôi <code>1</code> thế hệ, cả <code>96</code> mạch đơn trên tách ra làm khuôn và <code>100%</code> mạch mới tổng hợp đều là mạch <code>¹⁵N</code>!</li><li><b>Mở khóa 3 (Định danh phân tử lai tỷ trọng trung gian):</b> Mỗi mạch khuôn <code>¹⁴N</code> bắt cặp với <code>1</code> mạch mới <code>¹⁵N</code> tạo ra đúng <code>1</code> phân tử ADN lai <code>¹⁵N/¹⁴N</code>, nên <code>90</code> mạch khuôn <code>¹⁴N</code> tạo ra chính xác <code>90</code> phân tử ADN lai!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Bảo toàn mạch đơn khuôn ★',
        title: 'Đếm số mạch đơn ¹⁵N và ¹⁴N làm khuôn ngay trước thế hệ đảo ngược môi trường',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân loại 3 vạch tỷ trọng CsCl &amp; Thiết lập mô hình mạch đơn):</b></p>
<ul>
  <li><b>Trạng thái xuất phát (Thế hệ <code>G₀</code>):</b> Có <code>a = 3</code> tế bào vi khuẩn <i>E. coli</i>, mỗi tế bào chứa <code>1</code> phân tử ADN vùng nhân mạch kép nặng <code>¹⁵N/¹⁵N</code> ⇒ tổng số mạch đơn ban đầu gồm <code>S<sub>15 (gốc)</sub> = 3 × 2 = 6</code> mạch đơn <code>¹⁵N</code> và <code>S<sub>14 (gốc)</sub> = 0</code> mạch đơn <code>¹⁴N</code>.</li>
  <li><b>Giai đoạn 1 (trong môi trường <code>¹⁴N</code> thuần khiết):</b> Cả <code>3</code> vi khuẩn phân đôi đồng bộ liên tiếp <code>k₁ = 4</code> thế hệ (mọi mạch đơn tổng hợp mới trong giai đoạn này đều chỉ chứa <code>¹⁴N</code>).</li>
  <li><b>Giai đoạn 2 (đảo ngược về môi trường <code>¹⁵N</code> thuần khiết):</b> Toàn bộ vi khuẩn thu được chuyển về môi trường <code>¹⁵N</code> nhân đôi đồng bộ thêm <code>k₂ = 1</code> thế hệ (mọi mạch đơn tổng hợp mới ở thế hệ thứ 5 này đều chỉ chứa <code>¹⁵N</code>).</li>
  <li><b>Phân loại trên thang nồng độ <code>CsCl</code>:</b> Vạch đáy nặng là <code>¹⁵N/¹⁵N</code> (<code>~1,724 g/cm³</code>); vạch giữa trung gian là ADN lai <code>¹⁵N/¹⁴N</code> (<code>~1,717 g/cm³</code> — đại lượng đề hỏi); vạch trên nhẹ là <code>¹⁴N/¹⁴N</code> (<code>~1,710 g/cm³</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Quy toàn bộ bài toán phân tử ADN kép qua 2 lần đổi môi trường về định luật bảo toàn số lượng từng loại mạch đơn polinuclêôtit <code>¹⁵N</code> và <code>¹⁴N</code>.</p>

<p><b>Bước 2 (Áp dụng nguyên tắc bán bảo toàn &amp; Thiết lập hệ thức mạch đơn qua hai giai đoạn):</b></p>
<p>Theo nguyên tắc bán bảo toàn, các mạch đơn đã hình thành không bao giờ biến mất hay biến đổi đồng vị. Sau <code>k₁</code> thế hệ nhân đôi trong môi trường <code>¹⁴N</code> từ <code>a</code> phân tử <code>¹⁵N/¹⁵N</code>, tổng số phân tử ADN và số lượng từng loại mạch đơn có mặt trong hệ là:</p>
<div class="math-block">N<sub>pt (sau GĐ1)</sub> = a × 2<sup>k₁</sup> &nbsp;⇒&nbsp; S<sub>tổng (sau GĐ1)</sub> = 2 × a × 2<sup>k₁</sup><br/>S<sub>15 (sau GĐ1)</sub> = 2a &nbsp;;&nbsp; S<sub>14 (sau GĐ1)</sub> = S<sub>tổng (sau GĐ1)</sub> − 2a = 2a × (2<sup>k₁</sup> − 1)</div>
<p>Khi chuyển toàn bộ sang môi trường <code>¹⁵N</code> để nhân đôi thêm <code>k₂ = 1</code> thế hệ, toàn bộ <code>S<sub>tổng (sau GĐ1)</sub></code> mạch đơn tách rời nhau làm khuôn và mỗi mạch khuôn lắp ghép bổ sung với đúng <code>1</code> mạch mới hoàn toàn bằng <code>¹⁵N</code>:</p>
<ul>
  <li>Mỗi mạch khuôn <code>¹⁵N</code> ghép với <code>1</code> mạch mới <code>¹⁵N</code> → tạo <code>1</code> phân tử ADN nặng (<code>¹⁵N/¹⁵N</code>).</li>
  <li>Mỗi mạch khuôn <code>¹⁴N</code> ghép với <code>1</code> mạch mới <code>¹⁵N</code> → tạo <code>1</code> phân tử ADN lai trung gian (<code>¹⁵N/¹⁴N</code>) ⇒ <code>N<sub>lai (cuối)</sub> = S<sub>14 (sau GĐ1)</sub></code>.</li>
  <li>Không có mạch mới <code>¹⁴N</code> nào được tạo ra ở giai đoạn 2 nên không một mạch khuôn <code>¹⁴N</code> nào gặp được mạch <code>¹⁴N</code> ⇒ <code>N<sub>nhẹ (cuối)</sub> = 0</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Chứng minh được đẳng thức chìa khóa: sau <code>1</code> thế hệ quay về môi trường <code>¹⁵N</code>, số phân tử ADN lai <code>¹⁵N/¹⁴N</code> bằng chính xác tổng số mạch đơn <code>¹⁴N</code> tích lũy được ở cuối giai đoạn 1!</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số cụ thể):</b></p>
<p>Thay <code>a = 3</code> phân tử gốc, <code>k₁ = 4</code> thế hệ trong <code>¹⁴N</code> và <code>k₂ = 1</code> thế hệ trong <code>¹⁵N</code> vào các công thức ở Bước 2:</p>
<div class="math-block">N<sub>pt (sau GĐ1)</sub> = 3 × 2⁴ = 3 × 16 = 48 (phân tử ADN)<br/>S<sub>tổng (sau GĐ1)</sub> = 2 × 48 = 96 (mạch đơn) &nbsp;;&nbsp; S<sub>15 (sau GĐ1)</sub> = 2 × 3 = 6 (mạch đơn ¹⁵N)<br/>S<sub>14 (sau GĐ1)</sub> = 96 − 6 = 90 (mạch đơn ¹⁴N)<br/>⇒ Sau 1 thế hệ trong ¹⁵N: &nbsp; N<sub>nặng (¹⁵N/¹⁵N)</sub> = 6 &nbsp;;&nbsp; N<sub>lai (¹⁵N/¹⁴N)</sub> = 90 &nbsp;;&nbsp; N<sub>nhẹ (¹⁴N/¹⁴N)</sub> = 0</div>
<p>✅ <b>Chốt Bước 3:</b> Cuối thí nghiệm, tại vạch tỷ trọng trung gian trên ống ly tâm <code>CsCl</code> có đúng <code>90</code> phân tử ADN lai (<code>¹⁵N/¹⁴N</code>).</p>

<p><b>Bước 4 (Thử lại tổng bảo toàn phân tử và mạch đơn qua 5 thế hệ &amp; Kết luận):</b></p>
<p>Kiểm chứng độc lập toàn trình: qua tổng cộng <code>k₁ + k₂ = 4 + 1 = 5</code> thế hệ phân đôi từ <code>3</code> vi khuẩn ban đầu, tổng số phân tử ADN vùng nhân phải bằng <code>3 × 2⁵ = 3 × 32 = 96</code> phân tử (<code>192</code> mạch đơn). Cộng 3 vạch tỷ trọng ta vừa tìm được: <code>6 (nặng) + 90 (lai) + 0 (nhẹ) = 96</code> phân tử — khớp 100%! Đếm riêng từng loại mạch đơn ở cuối thí nghiệm: số mạch <code>¹⁴N</code> nằm trong <code>90</code> phân tử lai là <code>90 × 1 = 90</code> mạch (bảo toàn y nguyên <code>90</code> mạch <code>¹⁴N</code> của giai đoạn 1); số mạch <code>¹⁵N</code> là <code>6 × 2 + 90 × 1 = 12 + 90 = 102</code> mạch (gồm <code>6</code> mạch gốc ban đầu + <code>96</code> mạch mới tổng hợp ở thế hệ thứ 5). Vậy đáp số chính xác tuyệt đối là <code>90 phân tử</code>.</p>`
      },
      {
        tab: 'Cách 2: Phân nhánh từng nhóm ADN kép',
        title: 'Theo dõi sơ đồ nhân đôi riêng rẽ của nhóm ADN lai và nhóm ADN nhẹ từ cuối thế hệ 4 sang thế hệ 5',
        bodyHtml: `<p><b>Bước 1 (Xác định cơ cấu 2 nhóm phân tử ADN mạch kép ở cuối thế hệ thứ 4 trong môi trường ¹⁴N):</b></p>
<p>Trong suốt <code>4</code> thế hệ đầu nuôi liên tục trong cùng một môi trường <code>¹⁴N</code> không đổi, từ <code>3</code> phân tử <code>¹⁵N/¹⁵N</code> ban đầu thu được <code>3 × 2⁴ = 48</code> phân tử ADN chia làm hai nhóm rõ rệt:</p>
<ul>
  <li><b>Nhóm A (ADN lai <code>¹⁵N/¹⁴N</code>):</b> Có đúng <code>2a = 2 × 3 = 6</code> phân tử (chứa <code>6</code> mạch gốc <code>¹⁵N</code>).</li>
  <li><b>Nhóm B (ADN nhẹ <code>¹⁴N/¹⁴N</code>):</b> Có <code>48 − 6 = 42</code> phân tử còn lại.</li>
</ul>

<p><b>Bước 2 (Cho từng nhóm phân tử nhân đôi đúng 1 lần trong môi trường ¹⁵N):</b></p>
<p>Chuyển cả hai nhóm trên sang môi trường chỉ có nuclêôtit <code>¹⁵N</code> cho thế hệ thứ 5:</p>
<ul>
  <li>Mỗi phân tử lai <code>(¹⁵N/¹⁴N)</code> tách hai mạch làm khuôn trong <code>¹⁵N</code> sẽ sinh ra <code>1</code> phân tử nặng <code>(¹⁵N/¹⁵N)</code> và <code>1</code> phân tử lai <code>(¹⁵N/¹⁴N)</code> ⇒ <code>6</code> phân tử Nhóm A tạo ra <code>6</code> ADN nặng + <code>6</code> ADN lai.</li>
  <li>Mỗi phân tử nhẹ <code>(¹⁴N/¹⁴N)</code> tách hai mạch <code>¹⁴N</code> làm khuôn trong <code>¹⁵N</code> sẽ sinh ra cả <code>2</code> phân tử đều là ADN lai <code>(¹⁵N/¹⁴N)</code> ⇒ <code>42</code> phân tử Nhóm B tạo ra <code>42 × 2 = 84</code> ADN lai.</li>
</ul>
<div class="math-block">N<sub>lai (cuối)</sub> = N<sub>lai (từ Nhóm A)</sub> + N<sub>lai (từ Nhóm B)</sub> = 6 × 1 + 42 × 2 = 6 + 84 = 90 (phân tử)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> theo dõi phả hệ từng loại phân tử ADN kép giúp học sinh hình dung trực quan sự dịch chuyển của các băng sáng trên ảnh chụp ống ly tâm <code>CsCl</code> (băng nhẹ biến mất hoàn toàn, dồn toàn bộ lên băng lai, đồng thời xuất hiện lại băng nặng). Tuy nhiên khi gặp đề USABO / Chuyên KHTN đổi môi trường <code>3 – 4</code> chặng liên tiếp (ví dụ <code>¹⁵N → ¹⁴N → ¹⁵N → ¹⁴N</code>), <b>Cách 1</b> (đếm tổng mạch đơn làm khuôn) vượt trội hoàn toàn vì giải gọn trong 3 phép tính mà không bao giờ vẽ nhầm cây phân nhánh!</p>`
      }
    ],
    finalAnswerHtml: 'Cuối thí nghiệm thu được đúng <code>90</code> phân tử ADN lai tỷ trọng trung gian (<code>¹⁵N/¹⁴N</code>).',
    answerCalcHtml: '<code>Sau 4 thế hệ trong ¹⁴N: S<sub>tổng</sub> = 3 × 2⁴ × 2 = 96 mạch đơn (gồm 6 mạch ¹⁵N và 90 mạch ¹⁴N) ⇒ Nhân đôi 1 thế hệ trong ¹⁵N tạo đúng 90 phân tử lai ¹⁵N/¹⁴N</code>.',
    answerVerifyHtml: 'Tổng số phân tử ADN sau <code>5</code> thế hệ là <code>3 × 2⁵ = 96</code> phân tử, gồm <code>6</code> phân tử nặng (<code>¹⁵N/¹⁵N</code>) + <code>90</code> phân tử lai (<code>¹⁵N/¹⁴N</code>) + <code>0</code> phân tử nhẹ (<code>¹⁴N/¹⁴N</code>) = <code>96</code> phân tử (bảo toàn đúng <code>90</code> mạch đơn <code>¹⁴N</code>).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Học vẹt công thức N<sub>lai</sub> = 2a không cần nhìn môi trường):</b> Thấy <code>3</code> vi khuẩn ban đầu liền điền ngay <code>2 × 3 = 6 phân tử</code> mà quên mất thế hệ cuối đã chuyển ngược từ <code>¹⁴N</code> về <code>¹⁵N</code>!</li><li><b>Bẫy 2 (Quên cộng 6 phân tử lai sinh ra từ 6 phân tử lai cũ):</b> Chỉ tính <code>42</code> phân tử nhẹ nhân đôi trong <code>¹⁵N</code> cho <code>42 × 2</code> mà bỏ sót <code>6</code> phân tử lai (dẫn tới đáp số sai <code>84 phân tử</code>).</li><li><b>Bẫy 3 (Tính cho 1 vi khuẩn rồi quên nhân hệ số a = 3 tế bào ban đầu):</b> Tính đúng cho 1 phân tử gốc ra <code>30</code> phân tử lai nhưng quên nhân <code>3</code> (dẫn tới đáp số sai <code>30 phân tử</code>).</li></ul>`,
    mindsetHtml: `<p><b>Mở rộng kiểm chứng 3 mô hình lịch sử (1958):</b> Nếu ADN nhân đôi theo kiểu <i>bảo toàn</i> (conservative), sau thế hệ 1 trong <code>¹⁴N</code> đã xuất hiện ngay 2 vạch nặng + nhẹ mà không bao giờ có vạch lai ở giữa; còn nếu nhân đôi kiểu <i>phân tán</i> (dispersive) thì ở thế hệ 2 trong <code>¹⁴N</code> chỉ có 1 vạch duy nhất chứ không tách thành 2 vạch lai và nhẹ như Meselson – Stahl đã chứng minh!</p>`,

    exam2: {
      title: 'Động Học Trượt Của Chuỗi Polyribosome Trên Phân Tử mARN Nhân Sơ',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP, PTNK & IJSO Quốc Tế',
      twistSummary: 'Biến bài toán dịch mã thành bài toán chuyển động đều của đoàn tàu 6 ribôxôm cách đều nhau trượt dọc chiều dài vùng mã hóa mARN.',
      answerUnit: 'giây',
      answerPlaceholder: 'Nhập tổng thời gian hoàn tất lượt dịch mã (giây)...',
      acceptedAnswers: ['55'],
      statementHtml: `<p>Ở một tế bào vi khuẩn, vùng mã hóa của một phân tử <code>mARN</code> trưởng thành có chiều dài <code>L = 4590 Å</code> (tính từ ribônuclêôtit đầu tiên của bộ ba mở đầu <code>5'-AUG-3'</code> đến hết ribônuclêôtit cuối cùng của bộ ba kết thúc <code>5'-UAA-3'</code>; biết mỗi ribônuclêôtit có kích thước dọc mạch <code>3,4 Å</code>). Có một nhóm gồm <code>6</code> ribôxôm (tạo thành phức hệ polyribosome) lần lượt gắn vào <code>AUG</code> và trượt đều cùng một vận tốc không đổi <code>v = 10 bộ ba/giây</code> đi hết vùng mã hóa này một lượt rồi rời ra. Trong suốt thời gian cùng có mặt trên <code>mARN</code>, khoảng cách giữa hai ribôxôm kế tiếp nhau luôn bằng <code>Δd = 204 Å</code>.</p><p>Tính tổng thời gian (theo đơn vị <code>giây</code>) kể từ thời điểm ribôxôm thứ <code>1</code> vừa tiếp xúc với bộ ba mở đầu <code>AUG</code> cho đến khi ribôxôm cuối cùng (thứ <code>6</code>) vừa trượt hết bộ ba kết thúc <code>UAA</code>.</p>`,
      hints: [
        'Mỗi bộ ba (codon) gồm <code>3</code> ribônuclêôtit nên dài <code>3 × 3,4 = 10,2 Å</code>. Đổi vận tốc trượt <code>v = 10 bộ ba/giây</code> sang đơn vị <code>Å/giây</code>!',
        'Tính thời gian <code>t₁ = L ÷ v</code> để riêng ribôxôm thứ <code>1</code> trượt hết chiều dài vùng mã hóa <code>4590 Å</code>.',
        'Có <code>6</code> ribôxôm xếp cách đều nhau <code>Δd = 204 Å</code> thì chỉ có <code>6 − 1 = 5</code> khoảng cách giữa ribôxôm đầu và ribôxôm cuối!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Ở tế bào nhân sơ (vi khuẩn), trên một phân tử <code>mARN</code> trưởng thành thường không chỉ có một ribôxôm đơn lẻ mà có cả một đoàn gồm nhiều ribôxôm (gọi là phức hệ <b>polyribosome</b> hay <b>polysome</b>) nối đuôi nhau gắn vào bộ ba mở đầu <code>5'-AUG-3'</code> và cùng trượt đều theo chiều <code>5' → 3'</code> tới hết bộ ba kết thúc <code>5'-UAA-3'</code> để tăng tốc độ tổng hợp cùng một loại chuỗi polipeptit. Về mặt toán học – vật lý, quá trình này đẳng cấu hoàn toàn với bài toán <b>một đoàn tàu gồm <code>n = 6</code> toa đặt cách đều nhau khoảng <code>Δd</code> chạy qua một cây cầu dài <code>L</code> với vận tốc không đổi <code>v</code></b>! Sai lầm phổ biến nhất của thí sinh là không đồng bộ đơn vị giữa <code>Ångström (Å)</code>, <code>ribônuclêôtit</code> và <code>bộ ba (codon)</code> hoặc đếm nhầm <code>6</code> ribôxôm thành <code>6</code> khoảng cách!</p><ol><li><b>Mở khóa 1 (Đồng bộ hóa hệ đơn vị vận tốc trượt):</b> Mỗi ribônuclêôtit dài <code>3,4 Å</code>, mà <code>1</code> bộ ba (codon) gồm <code>3</code> ribônuclêôtit nên dài <code>3 × 3,4 = 10,2 Å</code>; do đó vận tốc <code>v = 10 bộ ba/giây</code> tương đương <code>v = 10 × 10,2 = 102 Å/giây</code>.</li><li><b>Mở khóa 2 (Quy tắc n − 1 khoảng cách giữa n ribôxôm):</b> Giữa ribôxôm đầu tiên (thứ <code>1</code>) và ribôxôm cuối cùng (thứ <code>6</code>) chỉ có <code>6 − 1 = 5</code> khoảng cách đều nhau, tổng chiều dài đoàn là <code>5 × 204 = 1020 Å</code>.</li><li><b>Mở khóa 3 (Cộng thời gian trượt chuẩn của Rb1 với độ trễ xuất phát của Rb6):</b> Tổng thời gian từ lúc Rb1 chạm đầu <code>AUG</code> tới khi Rb6 rời hết <code>UAA</code> là <code>T = (L ÷ v) + (5 × Δd ÷ v) = 45 + 10 = 55 giây</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Quy đổi đơn vị chuẩn Ångström &amp; Thiết lập mô hình động học dịch mã):</b></p>
<ul>
  <li><b>Chiều dài vùng mã hóa trên <code>mARN</code>:</b> <code>L = 4590 Å</code> (tính trọn vẹn từ ribônuclêôtit đầu tiên của bộ ba mở đầu <code>5'-AUG-3'</code> đến hết ribônuclêôtit cuối cùng của bộ ba kết thúc <code>5'-UAA-3'</code>).</li>
  <li><b>Đổi kích thước 1 bộ ba &amp; vận tốc trượt sang <code>Å/giây</code>:</b> Mỗi ribônuclêôtit chiếm kích thước dọc trục <code>l₀ = 3,4 Å</code>; mỗi bộ ba (codon) gồm <code>3</code> ribônuclêôtit liên tiếp nên dài <code>l<sub>codon</sub> = 3 × 3,4 = 10,2 Å</code>. Suy ra vận tốc trượt không gian của mỗi ribôxôm là <code>v = 10 × 10,2 = 102 Å/giây</code>.</li>
  <li><b>Cấu hình đoàn polyribosome:</b> Gồm <code>n = 6</code> ribôxôm trượt nối tiếp cùng vận tốc <code>v = 102 Å/giây</code>, khoảng cách không gian giữa hai ribôxôm kế tiếp nhau luôn ổn định bằng <code>Δd = 204 Å</code>.</li>
  <li><b>Mốc thời gian cần tìm:</b> Tổng thời gian <code>T</code> (đơn vị <code>giây</code>) từ thời điểm <code>t = 0</code> (khi Rb1 vừa chạm đầu <code>AUG</code>) đến thời điểm Rb6 vừa trượt hết bộ ba kết thúc <code>UAA</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Đưa toàn bộ chiều dài, khoảng cách và vận tốc về cùng một hệ đơn vị không gian – thời gian thống nhất (<code>L = 4590 Å</code>, <code>Δd = 204 Å</code>, <code>v = 102 Å/giây</code>).</p>

<p><b>Bước 2 (Thiết lập phương trình thời gian trượt của 1 ribôxôm &amp; Độ trễ của đoàn n ribôxôm):</b></p>
<p>Vì tất cả <code>n</code> ribôxôm đều đi qua cùng một vùng mã hóa dài <code>L</code> với cùng vận tốc đều <code>v</code> và giữ khoảng cách không đổi <code>Δd</code> giữa hai ribôxôm liên tiếp:</p>
<ul>
  <li>Thời gian để riêng một ribôxôm bất kỳ (chẳng hạn Rb1) trượt hết chiều dài vùng mã hóa từ đầu <code>AUG</code> đến hết <code>UAA</code> là <code>t₁ = L ÷ v</code>.</li>
  <li>Giữa ribôxôm thứ <code>1</code> và ribôxôm thứ <code>n</code> có đúng <code>(n − 1)</code> khoảng cách <code>Δd</code>, nghĩa là Rb thứ <code>n</code> bắt đầu gắn vào <code>AUG</code> (và do đó cũng hoàn tất việc rời khỏi <code>UAA</code>) muộn hơn Rb1 một khoảng thời gian trễ <code>Δt = [(n − 1) × Δd] ÷ v</code>.</li>
</ul>
<div class="math-block">t₁ = <span class="m-frac"><span class="num">L</span><span class="den">v</span></span> &nbsp;;&nbsp; Δt = <span class="m-frac"><span class="num">(n − 1) × Δd</span><span class="den">v</span></span> &nbsp;⇒&nbsp; T = t₁ + Δt = <span class="m-frac"><span class="num">L + (n − 1) × Δd</span><span class="den">v</span></span></div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập được công thức động học tổng quát <code>T = [L + (n − 1) × Δd] ÷ v</code> cho cả lượt trượt của phức hệ polyribosome.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay <code>L = 4590 Å</code>, <code>n = 6</code> ribôxôm, <code>Δd = 204 Å</code> và <code>v = 102 Å/giây</code> vào từng thành phần để theo dõi rõ thời gian trượt đơn lẻ và thời gian trễ:</p>
<div class="math-block">t₁ = <span class="m-frac"><span class="num">4590</span><span class="den">102</span></span> = 45 (giây)<br/>Δt = <span class="m-frac"><span class="num">(6 − 1) × 204</span><span class="den">102</span></span> = <span class="m-frac"><span class="num">5 × 204</span><span class="den">102</span></span> = <span class="m-frac"><span class="num">1020</span><span class="den">102</span></span> = 10 (giây)<br/>T = t₁ + Δt = 45 + 10 = 55 (giây)</div>
<p>Ta cũng nhận thấy khoảng cách thời gian giữa hai ribôxôm kế tiếp gắn vào bộ ba mở đầu <code>AUG</code> là <code>δt = Δd ÷ v = 204 ÷ 102 = 2 giây</code> (cứ đều đặn mỗi <code>2 giây</code> có thêm một ribôxôm mới bắt đầu dịch mã).</p>
<p>✅ <b>Chốt Bước 3:</b> Tổng thời gian để cả phức hệ <code>6</code> ribôxôm hoàn tất lượt dịch mã trên phân tử <code>mARN</code> là <code>55 giây</code>.</p>

<p><b>Bước 4 (Lập bảng lịch trình thời gian thực của cả 6 ribôxôm để thử lại &amp; Kết luận):</b></p>
<p>Đối chiếu trên trục thời gian thực <code>t (giây)</code>: Rb1 vào <code>AUG</code> lúc <code>0 s</code> và rời <code>UAA</code> lúc <code>0 + 45 = 45 s</code>; Rb2 vào lúc <code>2 s</code>, rời lúc <code>47 s</code>; Rb3 vào lúc <code>4 s</code>, rời lúc <code>49 s</code>; Rb4 vào lúc <code>6 s</code>, rời lúc <code>51 s</code>; Rb5 vào lúc <code>8 s</code>, rời lúc <code>53 s</code>; Rb6 vào <code>AUG</code> lúc <code>10 s</code> (khi đó Rb1 đã đi được <code>10 × 102 = 1020 Å = 5 × 204 Å</code>) và Rb6 trượt hết <code>4590 Å</code> để rời <code>UAA</code> đúng tại thời điểm <code>t = 10 + 45 = 55 giây</code>! Thứ nguyên <code>Å ÷ (Å/giây) = giây</code> khớp hoàn toàn. Vậy đáp số là <code>55 giây</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Quy chuẩn hóa mọi kích thước về đơn vị sinh học tự nhiên là "Số bộ ba / Codon"):</b></p>
<p>Vì vận tốc trượt của ribôxôm đã được đề cho sẵn theo đơn vị <code>v = 10 bộ ba/giây</code>, thay vì nhân vận tốc với <code>10,2 Å</code>, ta chia mọi chiều dài không gian cho <code>l<sub>codon</sub> = 3 × 3,4 = 10,2 Å/bộ ba</code> để đưa toàn bộ bài toán về trục tọa độ <b>số bộ ba</b> (khử sạch hoàn toàn số thập phân!):</p>
<ul>
  <li>Tổng số bộ ba của vùng mã hóa <code>mARN</code>: <code>N<sub>codon</sub> = 4590 ÷ 10,2 = 450</code> bộ ba (từ bộ ba <code>#1 AUG</code> đến bộ ba <code>#450 UAA</code>).</li>
  <li>Khoảng cách giữa hai ribôxôm kế tiếp theo đơn vị bộ ba: <code>Δc = 204 ÷ 10,2 = 20</code> bộ ba.</li>
</ul>

<p><b>Bước 2 (Tính tổng hành trình theo bộ ba và chia trực tiếp cho vận tốc 10 bộ ba/giây):</b></p>
<p>Khoảng cách từ ribôxôm thứ <code>1</code> đến ribôxôm thứ <code>6</code> bằng <code>(6 − 1) × 20 = 100</code> bộ ba. Tổng quãng đường tương đương để cả đoàn <code>6</code> ribôxôm đi qua trọn vẹn vùng <code>450</code> bộ ba là:</p>
<div class="math-block">C<sub>tổng</sub> = N<sub>codon</sub> + (n − 1) × Δc = 450 + 5 × 20 = 550 (bộ ba) &nbsp;⇒&nbsp; T = <span class="m-frac"><span class="num">550</span><span class="den">10</span></span> = 55 (giây)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (hệ tọa độ bộ ba) đặc biệt ưu việt trong các đề thi Chuyên ĐHSP / PTNK có câu hỏi phụ nâng cao như: <i>"Tại thời điểm t = 15 giây kể từ khi Rb1 bắt đầu dịch mã, cả 6 ribôxôm đã gắn được tổng cộng bao nhiêu axit amin?"</i> — khi đã đổi sang <code>bộ ba</code> và biết chu kỳ <code>2 giây / 20 bộ ba</code>, ta đọc ra ngay số bộ ba mà từng ribôxôm đã đi qua chỉ bằng phép cộng cấp số cộng số nguyên mà không bao giờ vướng sai số làm tròn của <code>3,4 Å</code>!</p>`,
      finalAnswerHtml: 'Tổng thời gian hoàn tất lượt dịch mã của cả 6 ribôxôm là <code>55 giây</code>.',
      answerCalcHtml: '<code>1 bộ ba = 3 × 3,4 = 10,2 Å ⇒ v = 10 × 10,2 = 102 Å/s; t₁ = 4590 ÷ 102 = 45 s; Δt = (6 − 1) × 204 ÷ 102 = 10 s ⇒ T = 45 + 10 = 55 giây</code>.',
      answerVerifyHtml: 'Kiểm chứng theo hệ đơn vị bộ ba: vùng mã hóa gồm <code>4590 ÷ 10,2 = 450</code> bộ ba, khoảng cách giữa Rb1 và Rb6 là <code>5 × (204 ÷ 10,2) = 100</code> bộ ba; với tốc độ <code>10 bộ ba/giây</code> cần đúng <code>(450 + 100) ÷ 10 = 55 giây</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên nhân hệ số 3 ribônuclêôtit trong một bộ ba):</b> Đổi nhầm vận tốc <code>10 bộ ba/giây</code> thành <code>10 × 3,4 = 34 Å/giây</code> thay vì <code>102 Å/giây</code> (dẫn tới đáp số sai gấp 3 lần là <code>165 giây</code>).</li><li><b>Bẫy 2 (Lỗi trồng cây hai đầu — nhân 6 khoảng cách cho 6 ribôxôm):</b> Lấy <code>6 × 204 = 1224 Å</code> chia cho <code>102 Å/giây</code> được độ trễ <code>12 giây</code> thay vì <code>5</code> khoảng cách ứng với <code>10 giây</code> (dẫn tới đáp số sai <code>57 giây</code>).</li><li><b>Bẫy 3 (Trừ đi 1 bộ ba kết thúc UAA khi tính thời gian trượt):</b> Dù bộ ba kết thúc <code>UAA</code> không mã hóa axit amin, ribôxôm vẫn phải trượt qua trọn vẹn <code>UAA</code> để yếu tố giải phóng <code>RF</code> gắn vào tách chuỗi (nếu lấy <code>449</code> bộ ba sẽ ra số lẻ sai <code>54,9 giây</code>).</li></ul>`
    },

    exam3: {
      title: 'Nhận Diện Dạng Đột Biến Điểm Từ Lượng Guanin Môi Trường Cung Cấp Cho Cặp Gen Bb',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, Hà Nội – Amsterdam & HSG Cấp Tỉnh',
      twistSummary: 'Phối hợp nhân đôi đồng thời cặp alen dị hợp Bb với dữ kiện chiều dài không đổi để định danh chính xác dạng thay thế cặp A–T bằng G–X.',
      answerUnit: 'liên kết',
      answerPlaceholder: 'Nhập tổng số liên kết hiđro của alen đột biến b...',
      acceptedAnswers: ['2881'],
      statementHtml: `<p>Ở một loài thực vật, alen bình thường <code>B</code> có cấu trúc mạch kép gồm <code>1200</code> cặp nuclêôtit và có số nuclêôtit loại Ađênin (<code>A</code>) chiếm <code>30%</code> tổng số nuclêôtit của gen. Alen <code>B</code> xảy ra một đột biến điểm tạo thành alen lặn <code>b</code> có chiều dài không thay đổi so với alen <code>B</code>. Trong một tế bào mang kiểu gen dị hợp <code>Bb</code>, khi cặp gen <code>Bb</code> này cùng tự nhân đôi liên tiếp <code>3</code> đợt, môi trường nội bào đã cung cấp tổng cộng <code>6727</code> nuclêôtit tự do loại Guanin (<code>G</code>) cho cả hai alen <code>B</code> và <code>b</code>.</p><p>Xác định tổng số liên kết hiđro <code>H<sub>b</sub></code> của alen đột biến <code>b</code>.</p>`,
      hints: [
        'Từ <code>1200</code> cặp nuclêôtit suy ra tổng số nuclêôtit của alen <code>B</code> là <code>N<sub>B</sub> = 2400</code>. Với <code>%A = 30%</code>, tính ngay <code>A<sub>B</sub></code> và <code>G<sub>B</sub></code>.',
        'Khi cặp gen <code>Bb</code> cùng nhân đôi <code>3</code> lần, lượng nuclêôtit loại <code>G</code> môi trường cung cấp cho cả cặp là <code>(2³ − 1) × (G<sub>B</sub> + G<sub>b</sub>) = 6727</code>.',
        'Giải phương trình tìm <code>G<sub>b</sub></code>, dùng dữ kiện chiều dài không đổi (<code>N<sub>b</sub> = 2400</code>) để suy ra <code>A<sub>b</sub></code> và tổng liên kết hiđro <code>H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub></code>!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong nhân của một tế bào sinh dưỡng lưỡng bội mang kiểu gen dị hợp tử <code>Bb</code>, cả hai alen tương đồng — alen bình thường <code>B</code> trên chiếc NST này và alen đột biến <code>b</code> trên chiếc NST tương đồng kia — đều đồng thời bước vào pha <code>S</code> để tự nhân đôi cùng số đợt <code>k = 3</code>! Do đó, con số <code>6727</code> nuclêôtit tự do loại Guanin (<code>G</code>) mà môi trường nội bào cung cấp là <b>tổng nguyên liệu cấp chung cho cả hai alen <code>B</code> và <code>b</code></b>, chứ không phải cho riêng alen đột biến <code>b</code>! Đồng thời, vì đề cho biết đây là <i>đột biến điểm</i> (chỉ biến đổi tại <code>1</code> cặp nuclêôtit) và alen <code>b</code> có <i>chiều dài không đổi</i> so với <code>B</code> (<code>N<sub>b</sub> = N<sub>B</sub></code>), nên đột biến chắc chắn thuộc dạng <b>thay thế 1 cặp nuclêôtit này bằng 1 cặp nuclêôtit khác</b>!</p><ol><li><b>Mở khóa 1 (Giải cấu trúc nuclêôtit của alen gốc B):</b> Gen <code>B</code> có <code>1200</code> cặp nuclêôtit ⇒ <code>N<sub>B</sub> = 2400</code> nuclêôtit; từ <code>%A = 30%</code> suy ra <code>%G = 50% − 30% = 20%</code>, tìm được <code>A<sub>B</sub> = 720</code> và <code>G<sub>B</sub> = 480</code>.</li><li><b>Mở khóa 2 (Tách số nuclêôtit G<sub>b</sub> từ tổng nguyên liệu cung cấp cho cặp Bb):</b> Qua <code>3</code> đợt nhân đôi, hệ số nhân nguyên liệu là <code>2³ − 1 = 7</code>, nên <code>G<sub>B</sub> + G<sub>b</sub> = 6727 ÷ 7 = 961 ⇒ G<sub>b</sub> = 961 − 480 = 481</code>.</li><li><b>Mở khóa 3 (Định danh dạng thay thế A–T → G–X và tính tổng liên kết hiđro H<sub>b</sub>):</b> Tổng nuclêôtit vẫn là <code>N<sub>b</sub> = 2400</code> nên <code>A<sub>b</sub> = 719</code>, suy ra <code>H<sub>b</sub> = 2A<sub>b</sub> + 3G<sub>b</sub> = 2881</code> liên kết hiđro.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Giải thông số cấu trúc của alen bình thường B &amp; Điều kiện chiều dài):</b></p>
<ul>
  <li><b>Tổng số nuclêôtit của alen gốc <code>B</code>:</b> Phân tử ADN mạch kép có <code>1200</code> cặp nuclêôtit ⇒ tổng số nuclêôtit trên cả hai mạch là <code>N<sub>B</sub> = 2 × 1200 = 2400</code> nuclêôtit.</li>
  <li><b>Số lượng từng loại nuclêôtit của alen <code>B</code>:</b> Theo quy tắc bổ sung Chargaff trên ADN mạch kép (<code>A = T</code>, <code>G = X</code>, <code>%A + %G = 50%</code>), với <code>%A<sub>B</sub> = 30%</code> ta có <code>%G<sub>B</sub> = 50% − 30% = 20%</code>. Suy ra: <code>A<sub>B</sub> = T<sub>B</sub> = 30% × 2400 = 720</code> nuclêôtit; <code>G<sub>B</sub> = X<sub>B</sub> = 20% × 2400 = 480</code> nuclêôtit.</li>
  <li><b>Điều kiện chiều dài của alen đột biến điểm <code>b</code>:</b> Chiều dài không đổi (<code>L<sub>b</sub> = L<sub>B</sub> = 1200 × 3,4 = 4080 Å</code>) ⇒ tổng số nuclêôtit không đổi: <code>N<sub>b</sub> = N<sub>B</sub> = 2400</code> nuclêôtit (tức <code>A<sub>b</sub> + G<sub>b</sub> = 1200</code>).</li>
  <li><b>Dữ kiện nhân đôi cặp gen <code>Bb</code>:</b> Cặp alen <code>Bb</code> cùng tự nhân đôi liên tiếp <code>k = 3</code> đợt, môi trường nội bào cung cấp tổng cộng <code>G<sub>mt (Bb)</sub> = 6727</code> nuclêôtit loại <code>G</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định đầy đủ cấu trúc nền của alen <code>B</code> (<code>N<sub>B</sub> = 2400, A<sub>B</sub> = 720, G<sub>B</sub> = 480</code>) và ràng buộc bảo toàn tổng cặp của alen <code>b</code> (<code>A<sub>b</sub> + G<sub>b</sub> = 1200</code>).</p>

<p><b>Bước 2 (Áp dụng bảo toàn nguyên liệu nhân đôi ADN cho cặp dị hợp Bb &amp; Công thức liên kết hiđro):</b></p>
<p>Trong tế bào dị hợp <code>Bb</code>, khi nhân tế bào trải qua <code>k = 3</code> đợt nhân đôi ADN liên tiếp, alen <code>B</code> tự nhân đôi <code>3</code> lần tạo <code>2³</code> bản sao alen <code>B</code> và đồng thời alen <code>b</code> cũng tự nhân đôi <code>3</code> lần tạo <code>2³</code> bản sao alen <code>b</code>. Do đó, tổng số nuclêôtit tự do loại <code>G</code> môi trường phải cung cấp cho cả cặp gen và tổng liên kết hiđro của alen <code>b</code> được biểu diễn bởi:</p>
<div class="math-block">G<sub>mt (Bb)</sub> = (2<sup>k</sup> − 1) × G<sub>B</sub> + (2<sup>k</sup> − 1) × G<sub>b</sub> = (2<sup>k</sup> − 1) × (G<sub>B</sub> + G<sub>b</sub>)<br/>A<sub>b</sub> = <span class="m-frac"><span class="num">N<sub>b</sub></span><span class="den">2</span></span> − G<sub>b</sub> &nbsp;⇒&nbsp; H<sub>b</sub> = 2A<sub>b</sub> + 3G<sub>b</sub></div>
<ul>
  <li><code>2<sup>k</sup> − 1</code>: hệ số nhân nguyên liệu mới sau <code>k</code> đợt tự nhân đôi từ <code>1</code> bản sao gen gốc (với <code>k = 3</code> thì <code>2³ − 1 = 7</code>).</li>
  <li><code>2A<sub>b</sub> + 3G<sub>b</sub></code>: tổng số liên kết hiđro của alen <code>b</code> (mỗi cặp <code>A–T</code> liên kết bằng <code>2</code> liên kết hiđro, mỗi cặp <code>G–X</code> liên kết bằng <code>3</code> liên kết hiđro).</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình giải <code>G<sub>b</sub></code> từ tổng <code>(2³ − 1) × (G<sub>B</sub> + G<sub>b</sub>) = 6727</code> và hàm mục tiêu <code>H<sub>b</sub> = 2A<sub>b</sub> + 3G<sub>b</sub></code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Định danh chính xác dạng đột biến điểm):</b></p>
<p>Thay <code>k = 3</code> (<code>2³ − 1 = 7</code>), <code>G<sub>B</sub> = 480</code>, <code>G<sub>mt (Bb)</sub> = 6727</code> và <code>N<sub>b</sub> ÷ 2 = 1200</code> vào hệ phương trình:</p>
<div class="math-block">7 × (480 + G<sub>b</sub>) = 6727 &nbsp;⇔&nbsp; 480 + G<sub>b</sub> = <span class="m-frac"><span class="num">6727</span><span class="den">7</span></span> = 961 &nbsp;⇔&nbsp; G<sub>b</sub> = 961 − 480 = 481 (nuclêôtit)<br/>A<sub>b</sub> = 1200 − G<sub>b</sub> = 1200 − 481 = 719 (nuclêôtit)<br/>H<sub>b</sub> = 2 × 719 + 3 × 481 = 1438 + 1443 = 2881 (liên kết hiđro)</div>
<p>Đối chiếu với alen gốc <code>B</code> (<code>A<sub>B</sub> = 720, G<sub>B</sub> = 480</code>), alen <code>b</code> có <code>A<sub>b</sub> = 719</code> (giảm <code>1</code> cặp <code>A–T</code>) và <code>G<sub>b</sub> = 481</code> (tăng <code>1</code> cặp <code>G–X</code>): đây chính xác là đột biến điểm dạng <b>thay thế <code>1</code> cặp <code>A–T</code> bằng <code>1</code> cặp <code>G–X</code></b>!</p>
<p>✅ <b>Chốt Bước 3:</b> Tổng số liên kết hiđro của alen đột biến <code>b</code> là <code>H<sub>b</sub> = 2881</code> liên kết.</p>

<p><b>Bước 4 (Thử lại vào đề gốc, Kiểm chứng điều kiện đột biến điểm &amp; Kết luận):</b></p>
<p>Thử lại trực tiếp vào quá trình nhân đôi <code>3</code> đợt: alen <code>B</code> lấy của môi trường <code>7 × 480 = 3360</code> nuclêôtit loại <code>G</code>; alen <code>b</code> lấy của môi trường <code>7 × 481 = 3367</code> nuclêôtit loại <code>G</code>; cộng lại bằng đúng <code>3360 + 3367 = 6727</code> nuclêôtit loại <code>G</code>! Tổng số nuclêôtit của alen <code>b</code> là <code>2 × (719 + 481) = 2400 = N<sub>B</sub></code> (chiều dài không đổi), và mức biến đổi đúng <code>1</code> cặp nuclêôtit thỏa mãn tuyệt đối định nghĩa đột biến điểm. Vậy kết quả là <code>2881 liên kết</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Chứng minh đẳng thức bất biến cấu trúc ADN mạch kép H = N + G):</b></p>
<p>Trên mọi phân tử ADN mạch kép tuân theo nguyên tắc bổ sung Watson – Crick (<code>A = T</code> và <code>G = X</code>), ta luôn có tổng số nuclêôtit là <code>N = 2A + 2G</code> và tổng số liên kết hiđro là <code>H = 2A + 3G</code>. Tách <code>3G = 2G + G</code>, ta thu được đẳng thức bất biến cực đẹp không phụ thuộc vào số nuclêôtit loại <code>A</code>: <code>H = (2A + 2G) + G = N + G</code>!</p>

<p><b>Bước 2 (Áp dụng thẳng bất biến H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub> hoặc độ biến thiên ΔH = +1):</b></p>
<p>Sau khi chia <code>G<sub>B</sub> + G<sub>b</sub> = 6727 ÷ 7 = 961</code> để tìm ra <code>G<sub>b</sub> = 961 − 480 = 481</code>, không cần tính <code>A<sub>b</sub></code>, ta thay trực tiếp <code>N<sub>b</sub> = 2400</code> và <code>G<sub>b</sub> = 481</code> vào đẳng thức bất biến:</p>
<div class="math-block">H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub> = 2400 + 481 = 2881 (liên kết hiđro)<br/>(Hoặc qua độ lệch: H<sub>B</sub> = N<sub>B</sub> + G<sub>B</sub> = 2400 + 480 = 2880 &nbsp;;&nbsp; ΔH = G<sub>b</sub> − G<sub>B</sub> = +1 &nbsp;⇒&nbsp; H<sub>b</sub> = 2880 + 1 = 2881)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> với bất biến <code>H = N + G</code> cắt giảm một nửa số phép tính số học và loại bỏ hoàn toàn nguy cơ bấm máy nhầm hệ số <code>2A + 3G</code> thành <code>3A + 2G</code> dưới áp lực thời gian phòng thi! Đặc biệt, công thức độ lệch <code>ΔH = ΔN + ΔG</code> của Cách 2 cho phép đọc ngay trong 2 giây: chiều dài không đổi (<code>ΔN = 0</code>) thì độ biến thiên liên kết hiđro bằng đúng độ biến thiên số nuclêôtit loại Guanin (<code>ΔH = ΔG = +1</code>)!</p>`,
      finalAnswerHtml: 'Alen đột biến <code>b</code> có tổng cộng <code>H<sub>b</sub> = 2881</code> liên kết hiđro.',
      answerCalcHtml: '<code>N<sub>B</sub> = 2400 ⇒ G<sub>B</sub> = 20% × 2400 = 480; G<sub>B</sub> + G<sub>b</sub> = 6727 ÷ (2³ − 1) = 961 ⇒ G<sub>b</sub> = 481 ⇒ H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub> = 2400 + 481 = 2881 liên kết</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng nguyên liệu môi trường: <code>(2³ − 1) × (480 + 481) = 7 × 961 = 6727</code> nuclêôtit loại <code>G</code>; thay thế <code>1</code> cặp <code>A–T</code> (<code>2</code> lk H) bằng <code>1</code> cặp <code>G–X</code> (<code>3</code> lk H) làm tăng đúng <code>+1</code> liên kết so với <code>H<sub>B</sub> = 2880</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên alen bình thường B cùng tự nhân đôi trong tế bào dị hợp Bb):</b> Viết phương trình sai <code>7 × G<sub>b</sub> = 6727 ⇒ G<sub>b</sub> = 961</code> (dẫn tới đáp số sai <code>3361 liên kết</code> và mâu thuẫn hoàn toàn với giả thiết đột biến điểm 1 cặp nuclêôtit!).</li><li><b>Bẫy 2 (Nhầm 1200 cặp nuclêôtit thành tổng số nuclêôtit N = 1200):</b> Quên nhân <code>2</code> mạch đơn nên tính <code>G<sub>B</sub> = 240</code>, làm sai lệch toàn bộ kết quả phía sau.</li><li><b>Bẫy 3 (Nhầm chiều thay thế cặp làm trừ 1 thay vì cộng 1 liên kết hiđro):</b> Xác định được đột biến thay thế 1 cặp nhưng lấy <code>H<sub>B</sub> − 1 = 2880 − 1</code> (dẫn tới đáp số sai <code>2879 liên kết</code>).</li></ul>`
    },

    exam4: {
      title: 'Đột Biến Điểm Vô Nghĩa (Nonsense) Xuất Hiện Bộ Ba Kết Thúc Sớm & Độ Ngắn Đi Của Prôtêin',
      exam: 'USABO Open, Singapore SJBO & Đề Tuyển Sinh Vào 10 Chuyên Sinh Hà Nội – Amsterdam',
      twistSummary: 'Theo dõi dòng thông tin Mạch gốc ADN → mARN → Chuỗi polipeptit hoàn chỉnh (sau khi cắt axit amin mở đầu) khi xuất hiện bộ ba kết thúc sớm ở giữa gen.',
      answerUnit: 'axit amin',
      answerPlaceholder: 'Nhập số axit amin bị giảm đi của prôtêin đột biến...',
      acceptedAnswers: ['115'],
      statementHtml: `<p>Ở một loài vi khuẩn, vùng mã hóa liên tục (không phân mảnh) trên mạch gốc (<code>3' → 5'</code>) của một gen cấu trúc gồm đúng <code>900</code> nuclêôtit, tính từ bộ ba mở đầu <code>3'-TAX-5'</code> (bộ ba thứ <code>1</code>) đến hết bộ ba kết thúc <code>3'-ATT-5'</code>. Một đột biến điểm dạng thay thế <code>1</code> cặp nuclêôtit xảy ra ngay tại bộ ba thứ <code>185</code> của vùng mã hóa (tính từ đầu mở đầu là bộ ba số <code>1</code>), làm bộ ba tương ứng trên <code>mARN</code> biến thành bộ ba kết thúc <code>5'-UAG-3'</code>. Biết rằng ở cả alen bình thường và alen đột biến, sau khi dịch mã xong thì axit amin mở đầu (<code>fMet</code>) đều bị enzyme cắt bỏ để tạo phân tử prôtêin hoàn chỉnh.</p><p>Hỏi phân tử prôtêin hoàn chỉnh do alen đột biến tổng hợp bị <b>giảm đi</b> bao nhiêu axit amin so với phân tử prôtêin hoàn chỉnh của alen bình thường?</p>`,
      hints: [
        'Tính tổng số bộ ba trên <code>mARN</code> của gen bình thường: <code>900 ÷ 3 = 300</code> bộ ba (bộ ba số <code>1</code> là mở đầu <code>AUG</code>, các bộ ba từ số <code>2</code> đến số <code>299</code> mã hóa axit amin chính thức, bộ ba số <code>300</code> là kết thúc <code>UAA</code> không mã hóa axit amin).',
        'Khi cắt bỏ axit amin mở đầu (bộ ba số <code>1</code>), số axit amin trong prôtêin hoàn chỉnh luôn bằng <code>(Vị trí bộ ba kết thúc) − 2</code>!',
        'Tính số axit amin của prôtêin hoàn chỉnh bình thường (kết thúc ở bộ ba <code>300</code>) và của prôtêin hoàn chỉnh đột biến (kết thúc sớm ngay tại bộ ba <code>185</code>) rồi lấy hiệu số.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Theo Học thuyết Trung tâm ở sinh vật nhân sơ, vùng mã hóa liên tục từ bộ ba mở đầu <code>3'-TAX-5'</code> đến bộ ba kết thúc <code>3'-ATT-5'</code> trên mạch gốc ADN (<code>3' → 5'</code>) được phiên mã thành các bộ ba tương ứng trên <code>mARN</code> (<code>5' → 3'</code>). Khi xảy ra <b>đột biến vô nghĩa (nonsense mutation)</b> biến bộ ba thứ <code>185</code> thành bộ ba kết thúc sớm <code>5'-UAG-3'</code>, ngay lúc ribôxôm trượt tới vị trí <code>#185</code>, không có bất kỳ phân tử <code>tARN</code> mang axit amin nào khớp vào được mà yếu tố giải phóng prôtêin (<i>Release Factor RF1</i>) lập tức gắn vào trung tâm A cắt đứt liên kết este, giải phóng chuỗi polipeptit dừng lại ở bộ ba thứ <code>184</code>! Nếu thí sinh không phân biệt rõ ranh giới giữa bộ ba mở đầu (bị cắt <code>fMet</code> sau dịch mã), bộ ba kết thúc sớm <code>#185</code> (không gắn axit amin) và bộ ba kết thúc gốc <code>#300</code> (vốn cũng không gắn axit amin), đáp số sẽ lệch ngay <code>±1</code> hoặc <code>±2</code> axit amin!</p><ol><li><b>Mở khóa 1 (Giải mã bản đồ 300 bộ ba của alen bình thường):</b> Vùng mã hóa trên mạch gốc có <code>900</code> nuclêôtit ⇒ trên <code>mARN</code> có <code>900 ÷ 3 = 300</code> bộ ba; sau khi trừ <code>1</code> bộ ba kết thúc <code>#300</code> và cắt bỏ <code>1</code> axit amin mở đầu <code>fMet</code> ở <code>#1</code>, prôtêin hoàn chỉnh gốc có <code>300 − 2 = 298</code> axit amin.</li><li><b>Mở khóa 2 (Áp cùng quy luật cho alen đột biến dừng tại bộ ba #185):</b> Bộ ba <code>#185</code> trở thành bộ ba kết thúc mới nên prôtêin hoàn chỉnh đột biến chỉ còn <code>185 − 2 = 183</code> axit amin (ứng với các bộ ba từ <code>#2</code> đến <code>#184</code>).</li><li><b>Mở khóa 3 (Đối chứng bằng phép đếm đoạn bộ ba bị mất mã hóa):</b> Lấy hiệu số <code>298 − 183 = 115</code> axit amin (chính là dãy <code>115</code> bộ ba từ <code>#185</code> đến <code>#299</code> bị mất chức năng mã hóa axit amin!).</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Lập bản đồ đánh số bộ ba trên mARN &amp; Phân tích cơ chế cắt fMet):</b></p>
<ul>
  <li><b>Số nuclêôtit trên mạch gốc vùng mã hóa:</b> Mạch khuôn gốc ADN (<code>3' → 5'</code>) có đúng <code>N<sub>mạch gốc</sub> = 900</code> nuclêôtit liên tục (vi khuẩn không có intron) ⇒ vùng mã hóa trên <code>mARN</code> (<code>5' → 3'</code>) có <code>N<sub>mARN</sub> = 900</code> ribônuclêôtit, tương ứng tổng số bộ ba là <code>C<sub>gốc</sub> = 900 ÷ 3 = 300</code> bộ ba (đánh số thứ tự từ <code>#1</code> đến <code>#300</code>).</li>
  <li><b>Vai trò từng vùng trên <code>mARN</code> bình thường:</b> Bộ ba <code>#1</code> là <code>5'-AUG-3'</code> (đối bổ sung với <code>3'-TAX-5'</code>) mã hóa axit amin mở đầu <code>fMet</code>; các bộ ba từ <code>#2</code> đến <code>#299</code> mã hóa các axit amin chính thức; bộ ba <code>#300</code> là <code>5'-UAA-3'</code> (đối bổ sung với <code>3'-ATT-5'</code>) là bộ ba kết thúc không mã hóa axit amin.</li>
  <li><b>Tác động của đột biến điểm tại bộ ba <code>#185</code>:</b> Bộ ba thứ <code>185</code> biến thành bộ ba kết thúc sớm <code>5'-UAG-3'</code> ⇒ quá trình dịch mã của alen đột biến kết thúc ngay tại vị trí <code>C<sub>đb</sub> = 185</code> (không có axit amin nào được gắn tại vị trí <code>#185</code>).</li>
  <li><b>Chế biến sau dịch mã:</b> Ở cả hai alen, axit amin mở đầu <code>fMet</code> (ứng với bộ ba <code>#1</code>) đều bị enzyme cắt bỏ để tạo phân tử prôtêin hoàn chỉnh.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Định vị chính xác bộ ba kết thúc của alen bình thường ở vị trí <code>C<sub>gốc</sub> = 300</code> và bộ ba kết thúc sớm của alen đột biến ở vị trí <code>C<sub>đb</sub> = 185</code>.</p>

<p><b>Bước 2 (Thiết lập công thức tổng quát tính số axit amin của prôtêin hoàn chỉnh theo vị trí bộ ba kết thúc):</b></p>
<p>Xét một vùng mã hóa liên tục mà quá trình dịch mã bắt đầu từ bộ ba mở đầu <code>#1</code> và dừng lại tại bộ ba kết thúc đầu tiên gặp phải ở vị trí thứ <code>C</code>:</p>
<ul>
  <li>Tổng số axit amin được ribôxôm lắp ghép vào chuỗi polipeptit sơ khai (từ bộ ba <code>#1</code> đến hết bộ ba <code>#(C − 1)</code>, vì bộ ba kết thúc thứ <code>C</code> không mã hóa axit amin) là <code>(C − 1)</code> axit amin.</li>
  <li>Sau khi cắt bỏ <code>1</code> axit amin mở đầu (<code>fMet</code> ở vị trí <code>#1</code>), số axit amin còn lại trong phân tử <b>prôtêin hoàn chỉnh</b> là <code>(C − 1) − 1 = C − 2</code> axit amin.</li>
</ul>
<div class="math-block">N<sub>aa (gốc)</sub> = C<sub>gốc</sub> − 2 &nbsp;;&nbsp; N<sub>aa (đb)</sub> = C<sub>đb</sub> − 2<br/>ΔN<sub>aa</sub> = N<sub>aa (gốc)</sub> − N<sub>aa (đb)</sub> = (C<sub>gốc</sub> − 2) − (C<sub>đb</sub> − 2)</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức chuẩn xác <code>N<sub>aa (hoàn chỉnh)</sub> = (Vị trí bộ ba kết thúc) − 2</code> cho cả alen bình thường và alen đột biến vô nghĩa.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số cụ thể):</b></p>
<p>Thay <code>C<sub>gốc</sub> = 300</code> bộ ba và <code>C<sub>đb</sub> = 185</code> bộ ba vào hệ thức ở Bước 2:</p>
<div class="math-block">N<sub>aa (gốc)</sub> = 300 − 2 = 298 (axit amin)<br/>N<sub>aa (đb)</sub> = 185 − 2 = 183 (axit amin)<br/>ΔN<sub>aa</sub> = N<sub>aa (gốc)</sub> − N<sub>aa (đb)</sub> = 298 − 183 = 115 (axit amin)</div>
<p>Như vậy, phân tử prôtêin hoàn chỉnh của alen đột biến chỉ giữ lại đoạn đầu N gồm <code>183</code> axit amin (mã hóa bởi các bộ ba từ <code>#2</code> đến <code>#184</code>) và bị cắt cụt mất đoạn đầu C dài <code>115</code> axit amin.</p>
<p>✅ <b>Chốt Bước 3:</b> Phân tử prôtêin hoàn chỉnh do alen đột biến tổng hợp bị giảm đi đúng <code>115</code> axit amin so với bình thường.</p>

<p><b>Bước 4 (Thử lại bằng kiểm kê phân hoạch đủ 300 bộ ba trên phân tử mARN &amp; Kết luận):</b></p>
<p>Ta kiểm kê cộng tổng tất cả các phân đoạn bộ ba trên phân tử <code>mARN</code> dài <code>300</code> bộ ba để đảm bảo không sót hay trùng dù chỉ <code>1</code> bộ ba: <code>1</code> bộ ba mở đầu (<code>#1</code>, mã hóa <code>fMet</code> bị cắt) + <code>183</code> bộ ba giữ nguyên trong prôtêin đột biến (<code>#2 .. #184</code>) + <code>1</code> bộ ba tại điểm đột biến biến thành <code>UAG</code> dừng sớm (<code>#185</code>) + <code>114</code> bộ ba phía sau không được dịch mã (<code>#186 .. #299</code>) + <code>1</code> bộ ba kết thúc gốc (<code>#300</code>, vốn là <code>UAA</code>) = <code>1 + 183 + 1 + 114 + 1 = 300</code> bộ ba! Số axit amin bị mất đi chính là <code>1 (tại #185) + 114 (từ #186 đến #299) = 115</code> axit amin. Vậy đáp số chính xác 100% là <code>115 axit amin</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Nhận xét tính bất biến của độ giảm số axit amin đối với quá trình cắt bỏ fMet):</b></p>
<p>So sánh quá trình dịch mã của hai alen từ đầu <code>5'</code>: trên toàn bộ đoạn từ bộ ba <code>#1</code> đến hết bộ ba <code>#184</code>, trình tự ribônuclêôtit của alen đột biến và alen bình thường giống hệt nhau 100%, và cả hai chuỗi đều bị cắt bỏ <code>1</code> axit amin <code>fMet</code> ở đầu như nhau. Vì vậy, phần đầu <code>#1 .. #184</code> (kể cả việc có cắt hay không cắt <code>fMet</code>) bị <b>triệt tiêu hoàn toàn</b> khi tính hiệu số axit amin bị giảm đi!</p>

<p><b>Bước 2 (Đếm trực tiếp số phần tử của tập chỉ số bộ ba bị mất chức năng mã hóa axit amin):</b></p>
<p>Ở gen bình thường, các bộ ba thực sự mã hóa axit amin nằm phía từ vị trí <code>#185</code> về cuối gen là dãy các bộ ba liên tiếp bắt đầu từ <b><code>#185</code></b> và kết thúc tại <b><code>#299</code></b> (vì bộ ba <code>#300</code> vốn dĩ đã là bộ ba kết thúc <code>UAA</code> không mã hóa axit amin). Khi bộ ba <code>#185</code> biến thành <code>UAG</code>, toàn bộ dãy <code>[#185 .. #299]</code> đều không còn mã hóa được axit amin nào nữa. Áp dụng công thức đếm số nguyên liên tiếp từ <code>a</code> đến <code>b</code> là <code>(b − a + 1)</code>:</p>
<div class="math-block">ΔN<sub>aa</sub> = (C<sub>gốc</sub> − 1) − C<sub>đb</sub> + 1 = 299 − 185 + 1 = 115 (axit amin)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p>Hai cách cho cùng đáp số <code>115</code> axit amin. <b>Cách 1</b> rất cần thiết khi đề bài hỏi đồng thời số axit amin cụ thể của prôtêin đột biến (<code>183</code> axit amin) hoặc số liên kết peptit bị giảm (<code>297 − 182 = 115</code> liên kết peptit); trong khi <b>Cách 2</b> rút gọn thẳng thành <code>C<sub>gốc</sub> − C<sub>đb</sub> = 300 − 185 = 115</code> chỉ trong 3 giây nhẩm và miễn nhiễm hoàn toàn trước bẫy "chuỗi sơ khai hay prôtêin hoàn chỉnh"!</p>`,
      finalAnswerHtml: 'Phân tử prôtêin hoàn chỉnh bị giảm đi <code>115</code> axit amin.',
      answerCalcHtml: '<code>Tổng bộ ba = 900 ÷ 3 = 300 ⇒ N<sub>aa(gốc)</sub> = 300 − 2 = 298 aa; N<sub>aa(đb)</sub> = 185 − 2 = 183 aa ⇒ Độ giảm ΔN<sub>aa</sub> = 298 − 183 = 115 axit amin</code>.',
      answerVerifyHtml: 'Kiểm chứng trên trục chỉ số bộ ba: prôtêin đột biến giữ nguyên <code>183</code> axit amin (<code>#2..#184</code>) và mất trọn dãy <code>#185..#299</code> gồm <code>299 − 185 + 1 = 115</code> axit amin (bộ ba <code>#1</code> bị cắt <code>fMet</code>, bộ ba <code>#300</code> là <code>UAA</code> gốc); tổng <code>1 + 183 + 115 + 1 = 300</code> bộ ba.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đếm nhầm cả bộ ba kết thúc gốc #300 như một axit amin bị mất):</b> Lấy <code>300 − 185 + 1</code> (dẫn tới đáp số sai lệch +1 là <code>116 axit amin</code>).</li><li><b>Bẫy 2 (Tưởng bộ ba #185 vẫn kịp gắn axit amin rồi mới dừng ở bộ ba #186):</b> Lấy <code>299 − 185</code> (dẫn tới đáp số sai lệch −1 là <code>114 axit amin</code> — nhớ rằng ngay tại <code>#185</code> đã là <code>UAG</code> nên không có axit amin thứ <code>185</code>!).</li><li><b>Bẫy 3 (Đọc lướt "900 nuclêôtit trên mạch gốc" thành tổng hai mạch của gen N = 900):</b> Chia nhầm <code>900 ÷ 6 = 150</code> bộ ba (mâu thuẫn ngay vì nhỏ hơn vị trí đột biến <code>185</code>!).</li></ul>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 203: ĐỘT BIẾN LỆCH BỘI & KHÔNG PHÂN LY NST Ở GIẢM PHÂN I vs. II
     ======================================================================== */
  {
    id: 203,
    grade: 2,
    domain: 'mol',
    curriculumRank: 3,
    traditions: ['vn', 'ru_eu'],
    topic: 'Dạng 3: Đột Biến Lệch Bội (2n+1, 2n−1), Không Phân Ly Ở Giảm Phân I vs. II & Lai Thể Ba',
    shortTitle: 'Đột Biến Lệch Bộ & Không Phân Ly NST Ở Giảm Phân I vs. Giảm Phân II',
    title: 'Nguyên Phân Tế Bào Sinh Dưỡng Đột Biến Thể Ba Đơn (2n + 1) Ở Cà Độc Dược',
    exam: 'HSG Sinh Học 9, Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & ĐHSP',
    stars: 3,
    vizId: 'bio_203_aneuploid',
    vizTitle: 'Cây Phân Nhánh Không Phân Ly NST Ở Giảm Phân I vs. Giảm Phân II',
    vizGuideHtml: 'Chuyển đổi giữa chế độ <code>Bình thường</code>, <code>Rối loạn Giảm phân I</code> và <code>Rối loạn Giảm phân II</code> để đối chiếu bộ NST của 4 giao tử tạo thành.',
    answerUnit: 'NST',
    answerPlaceholder: 'Nhập số NST đơn môi trường cung cấp cho tế bào 2n+1...',
    acceptedAnswers: ['175'],
    statementHtml: `<p>Ở loài cà độc dược (*Datura stramonium*), bộ nhiễm sắc thể lưỡng bội bình thường là <code>2n = 24</code>. Trong một dòng đột biến lệch bội dạng <b>thể ba đơn</b> (<code>2n + 1</code>, trong tế bào sinh dưỡng có một cặp NST tương đồng chứa <code>3</code> chiếc, các cặp còn lại đều chứa <code>2</code> chiếc bình thường), người ta theo dõi <code>1</code> tế bào sinh dưỡng ở đỉnh sinh trưởng tiến hành nguyên phân bình thường liên tiếp <code>3</code> đợt.</p><p>Tính tổng số nhiễm sắc thể (NST) đơn mà môi trường nội bào phải cung cấp cho quá trình nguyên phân nói trên của tế bào thể ba này.</p>`,
    hints: [
      'Xác định chính xác số lượng NST có trong một tế bào sinh dưỡng của thể ba đơn: <code>2n + 1 = 24 + 1 = 25</code> NST!',
      'Khi tế bào đột biến lệch bội tiến hành <b>nguyên phân bình thường</b>, chiếc NST thừa thứ 25 vẫn tự nhân đôi và phân ly đều về hai cực giống hệt 24 chiếc còn lại.',
      'Thay số lượng NST của tế bào (<code>25</code> thay cho <code>24</code>!) vào công thức <code>(2³ − 1) × (2n + 1)</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Ở loài cà độc dược (<i>Datura stramonium</i>, <code>2n = 24</code> gồm <code>12</code> cặp NST tương đồng — đối tượng kinh điển mà Albert Blakeslee dùng để phát hiện trọn bộ <code>12</code> dạng quả thể ba!), đột biến lệch bội <b>thể ba đơn (trisomy, <code>2n + 1</code>)</b> có nghĩa là trong tế bào sinh dưỡng chỉ có <i>đúng 1 cặp NST tương đồng dư thêm 1 chiếc thành 3 chiếc</i>, còn <code>11</code> cặp kia vẫn có <code>2</code> chiếc bình thường (tổng cộng <code>24 + 1 = 25</code> NST). Điểm sinh học then chốt là: khác với giảm phân (nơi <code>3</code> chiếc tương đồng phân ly rối loạn <code>2 – 1</code>), khi tế bào thể ba <code>2n + 1</code> tiến hành <b>nguyên phân bình thường</b> ở đỉnh sinh trưởng, cả <code>25</code> chiếc NST kép đều xếp độc lập thành một hàng trên mặt phẳng xích đạo ở kỳ giữa và tách tâm động chia đều <code>25</code> NST đơn về mỗi tế bào con! Chỉ cần nhầm thuật ngữ "thể ba" (<code>2n + 1 = 25</code>) với "thể tam bội" (<code>3n = 36</code>), toàn bộ phép tính sẽ sụp đổ!</p><ol><li><b>Mở khóa 1 (Chốt sĩ số NST trong một tế bào sinh dưỡng thể ba đơn):</b> Tế bào thể ba đơn của loài <code>2n = 24</code> chứa chính xác <code>M = 2n + 1 = 24 + 1 = 25</code> NST đơn ở pha <code>G₁</code>.</li><li><b>Mở khóa 2 (Áp cơ chế sao chép trung thành qua k = 3 đợt nguyên phân):</b> Từ <code>a = 1</code> tế bào mang <code>25</code> NST nguyên phân bình thường <code>3</code> đợt tạo ra <code>2³ = 8</code> tế bào con thể ba (<code>25</code> NST/tế bào), hệ số nhân nguyên liệu môi trường là <code>2³ − 1 = 7</code>.</li><li><b>Mở khóa 3 (Đối chứng bằng phương pháp tách nền lưỡng bội 2n + 1 chiếc NST thừa):</b> Có thể tách thành nguyên liệu cho <code>24</code> chiếc nền (<code>168</code> NST) cộng nguyên liệu cho <code>1</code> chiếc dư (<code>7</code> NST) để kiểm tra chéo!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Động học tế bào lệch bội ★',
        title: 'Xác định sĩ số bộ NST thể ba đơn (2n + 1 = 25) và áp dụng bảo toàn nguyên phân',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân biệt thuật ngữ lệch bội vs. đa bội &amp; Xác định số NST của tế bào gốc):</b></p>
<ul>
  <li><b>Bộ NST lưỡng bội chuẩn của cà độc dược:</b> <code>2n = 24</code> NST (<code>n = 12</code> cặp NST tương đồng).</li>
  <li><b>Cấu trúc bộ NST của tế bào đột biến thể ba đơn (<code>2n + 1</code>):</b> Có <code>11</code> cặp NST bình thường (<code>11 × 2 = 22</code> chiếc) và <code>1</code> cặp NST tương đồng chứa <code>3</code> chiếc ⇒ tổng số NST đơn trong <code>1</code> tế bào sinh dưỡng ở pha <code>G₁</code> là <code>M = 2n + 1 = 24 + 1 = 25</code> NST đơn (khác hoàn toàn với thể tam bội <code>3n = 36</code> NST hay thể ba kép <code>2n + 1 + 1 = 26</code> NST!).</li>
  <li><b>Thông số quá trình phân bào:</b> Số tế bào ban đầu <code>a = 1</code> tế bào đỉnh sinh trưởng; tiến hành nguyên phân bình thường liên tiếp <code>k = 3</code> đợt.</li>
  <li><b>Đại lượng cần tìm:</b> Tổng số NST đơn tương đương <code>N<sub>mt</sub></code> mà môi trường nội bào cung cấp cho <code>3</code> đợt nguyên phân đó.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tế bào sinh dưỡng thể ba đơn của cà độc dược mang bộ NST <code>M = 2n + 1 = 25</code> NST đơn và truyền nguyên vẹn bộ <code>25</code> NST này cho mọi tế bào con qua nguyên phân.</p>

<p><b>Bước 2 (Kiểm tra cơ chế nguyên phân của tế bào lệch bội &amp; Lập phương trình bảo toàn NST):</b></p>
<p>Trong quá trình nguyên phân của tế bào thực vật đỉnh sinh trưởng, các NST tương đồng không bắt cặp tiếp hợp với nhau: ở pha <code>S</code>, cả <code>M = 2n + 1</code> chiếc NST đơn đều tự nhân đôi thành <code>2n + 1</code> NST kép; ở kỳ giữa cả <code>2n + 1</code> NST kép xếp thành 1 hàng trên mặt phẳng xích đạo; ở kỳ sau mỗi NST kép tách tâm động làm đôi đưa <code>2n + 1</code> NST đơn về mỗi cực. Do đó, sau <code>k</code> đợt nguyên phân bình thường từ <code>a</code> tế bào thể ba đơn, ta có hệ thức bảo toàn:</p>
<div class="math-block">N<sub>tb con</sub> = a × 2<sup>k</sup> &nbsp;⇒&nbsp; N<sub>cuối</sub> = a × (2n + 1) × 2<sup>k</sup><br/>N<sub>mt</sub> = N<sub>cuối</sub> − N<sub>đầu</sub> = a × (2n + 1) × (2<sup>k</sup> − 1)</div>
<ul>
  <li><code>N<sub>đầu</sub> = a × (2n + 1)</code>: số NST đơn vốn có trong tế bào thể ba ban đầu.</li>
  <li><code>N<sub>cuối</sub></code>: tổng số NST đơn có mặt trong <code>a × 2<sup>k</sup></code> tế bào con thể ba sau <code>k</code> đợt nguyên phân.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức tổng quát cho nguyên phân của thể ba đơn: <code>N<sub>mt</sub> = a × (2n + 1) × (2<sup>k</sup> − 1)</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay <code>a = 1</code> tế bào, <code>2n + 1 = 25</code> NST đơn/tế bào và <code>k = 3</code> đợt nguyên phân vào biểu thức:</p>
<div class="math-block">N<sub>tb con</sub> = 1 × 2³ = 8 (tế bào con thể ba)<br/>N<sub>cuối</sub> = 8 × 25 = 200 (NST đơn) &nbsp;;&nbsp; N<sub>đầu</sub> = 1 × 25 = 25 (NST đơn)<br/>N<sub>mt</sub> = 200 − 25 = 1 × 25 × (2³ − 1) = 25 × 7 = 175 (NST đơn)</div>
<p>✅ <b>Chốt Bước 3:</b> Môi trường nội bào đã cung cấp tổng cộng <code>175</code> NST đơn cho <code>1</code> tế bào thể ba đơn cà độc dược nguyên phân <code>3</code> đợt.</p>

<p><b>Bước 4 (Thử lại qua từng đợt nguyên phân liên tiếp &amp; Kết luận):</b></p>
<p>Kiểm chứng trực tiếp theo từng đợt nhân đôi ở pha <code>S</code>: đợt 1 (<code>1</code> tế bào nhân đôi) lấy <code>1 × 25 = 25</code> NST; đợt 2 (<code>2</code> tế bào nhân đôi) lấy <code>2 × 25 = 50</code> NST; đợt 3 (<code>4</code> tế bào nhân đôi) lấy <code>4 × 25 = 100</code> NST. Cộng cả 3 đợt: <code>25 + 50 + 100 = 175</code> NST đơn! Cộng thêm <code>25</code> NST gốc được <code>200</code> NST chia đều cho <code>8</code> tế bào con (mỗi tế bào đủ <code>25</code> NST). Vậy đáp số chính xác là <code>175 NST</code>.</p>`
      },
      {
        tab: 'Cách 2: Tách nền 2n + NST dư',
        title: 'Phân tách tuyến tính lượng nguyên liệu cho bộ lưỡng bội nền (2n = 24) và 1 chiếc NST thừa (+1)',
        bodyHtml: `<p><b>Bước 1 (Tách hệ NST trong tế bào thể ba đơn thành hai thành phần sao chép độc lập):</b></p>
<p>Vì mỗi chiếc NST trong nhân tự nhân đôi độc lập tại các điểm khởi đầu sao chép (<i>ori</i>) riêng của nó trong pha <code>S</code>, ta có thể tách <code>25</code> chiếc NST của tế bào thể ba đơn thành hai phần cộng tính: (1) bộ lưỡng bội nền bình thường gồm <code>2n = 24</code> chiếc NST và (2) phần đột biến lệch bội dư thêm gồm <code>ΔM = +1</code> chiếc NST thừa.</p>

<p><b>Bước 2 (Tính riêng nguyên liệu môi trường cung cấp cho từng phần qua 3 đợt rồi cộng lại):</b></p>
<p>Qua <code>k = 3</code> đợt nguyên phân từ <code>1</code> tế bào, hệ số nhân nguyên liệu mới của mọi chiếc NST đều là <code>2³ − 1 = 7</code>:</p>
<div class="math-block">N<sub>mt (nền 2n)</sub> = 24 × (2³ − 1) = 24 × 7 = 168 (NST đơn)<br/>N<sub>mt (1 NST thừa)</sub> = (+1) × (2³ − 1) = 1 × 7 = 7 (NST đơn)<br/>⇒ N<sub>mt (thể ba)</sub> = N<sub>mt (nền 2n)</sub> + N<sub>mt (1 NST thừa)</sub> = 168 + 7 = 175 (NST đơn)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p>Hai cách hoàn toàn tương đương theo tính chất phân phối <code>(24 + 1) × 7 = 24 × 7 + 1 × 7 = 175</code>. Tuy nhiên, <b>Cách 2</b> phát huy sức mạnh vượt trội trong các bài toán <b>mô khảm sinh dưỡng</b> của đề thi Chuyên Sinh (ví dụ: <i>"từ 10 tế bào cà độc dược nguyên phân 3 đợt cần tổng cộng 1694 NST môi trường cung cấp, biết trong nhóm có một số tế bào đột biến thể ba 2n + 1, tìm số tế bào thể ba"</i> — dùng Cách 2 lấy phần dư <code>(1694 − 10 × 168) ÷ 7 = 14 ÷ 7 = 2</code> tế bào thể ba chỉ trong 5 giây!).</p>`
      }
    ],
    finalAnswerHtml: 'Môi trường nội bào cung cấp <code>175</code> NST đơn cho tế bào thể ba đơn.',
    answerCalcHtml: '<code>M<sub>thể ba</sub> = 2n + 1 = 24 + 1 = 25 NST ⇒ Qua 3 đợt nguyên phân từ 1 tế bào: N<sub>mt</sub> = 1 × 25 × (2³ − 1) = 25 × 7 = 175 NST đơn</code>.',
    answerVerifyHtml: 'Kiểm chứng phân tách tuyến tính &amp; tổng tế bào cuối: <code>168 NST</code> (cho bộ nền <code>2n = 24</code>) + <code>7 NST</code> (cho <code>1</code> chiếc NST thừa) = <code>175 NST</code>; cộng <code>25 NST</code> gốc = <code>200 NST</code> trong <code>8</code> tế bào con thể ba.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Nhầm "thể ba đơn 2n + 1" với "thể tam bội 3n"):</b> Tính bộ NST của tế bào là <code>3n = 3 × 12 = 36</code> rồi nhân <code>36 × 7</code> (dẫn tới đáp số sai <code>252 NST</code>).</li><li><b>Bẫy 2 (Nhầm với "thể ba kép 2n + 1 + 1" hoặc quên cộng 1 NST thừa):</b> Nếu lấy <code>2n + 2 = 26</code> nhân <code>7</code> ra <code>182 NST</code>; nếu quên cộng <code>1</code> tính theo tế bào bình thường <code>24 × 7</code> ra <code>168 NST</code>.</li><li><b>Bẫy 3 (Quên trừ 1 trong hệ số nguyên liệu môi trường cung cấp):</b> Tính tổng số NST ở 8 tế bào con <code>25 × 2³</code> thay vì lượng môi trường cung cấp (dẫn tới đáp số sai <code>200 NST</code>).</li></ul>`,
    mindsetHtml: `<p><b>Mở rộng thực nghiệm Blakeslee trên Cà độc dược:</b> Vì cà độc dược có <code>2n = 24</code> gồm <code>12</code> cặp NST tương đồng khác nhau, Blakeslee đã tìm thấy đúng <code>n = 12</code> dạng quả cà độc dược thể ba đơn (<code>2n + 1</code>) có hình dạng gai và kích thước bầu quả khác biệt đặc trưng cho từng cặp NST!</p>`,

    exam2: {
      title: 'So Sánh Tỉ Lệ Tinh Trùng Đột Biến Giữa Không Phân Ly Cặp XY Ở Giảm Phân I vs. Giảm Phân II',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, PTNK & Singapore SJBO',
      twistSummary: 'Phân biệt bản chất: rối loạn 1 cặp NST ở Giảm phân I làm hỏng 4/4 giao tử, còn rối loạn 1 tế bào con ở Giảm phân II chỉ làm hỏng 2/4 giao tử!',
      answerUnit: '%',
      answerPlaceholder: 'Nhập tỉ lệ % tinh trùng lệch bội...',
      acceptedAnswers: ['15'],
      statementHtml: `<p>Ở người (<code>2n = 46</code>), xét một nhóm gồm <code>10</code> tế bào sinh tinh bình thường có cặp nhiễm sắc thể giới tính <code>XY</code> cùng tiến hành giảm phân tạo tinh trùng. Quá trình phân ly của <code>22</code> cặp NST thường diễn ra hoàn toàn bình thường ở mọi tế bào, riêng cặp NST giới tính có sự phân hóa như sau:</p><p>• Có <code>8</code> tế bào sinh tinh giảm phân hoàn toàn bình thường ở cả hai lần phân bào.</p><p>• Có <code>1</code> tế bào sinh tinh bị rối loạn không phân ly cặp <code>XY</code> ở <b>Giảm phân I</b> (Giảm phân II diễn ra bình thường).</p><p>• Có <code>1</code> tế bào sinh tinh có Giảm phân I bình thường, nhưng ở <b>Giảm phân II</b> hai cromatit của NST <code>X</code> không phân ly (trong khi tế bào con chứa NST <code>Y</code> kép vẫn phân ly Giảm phân II bình thường).</p><p>Tính tỉ lệ phần trăm (<code>%</code>) số tinh trùng mang <b>đột biến lệch bội</b> trong tổng số tinh trùng được tạo ra từ <code>10</code> tế bào sinh tinh trên.</p>`,
      hints: [
        'Mỗi tế bào sinh tinh (dù phân ly bình thường hay không phân ly 1 cặp NST) sau Giảm phân II vẫn tạo ra đủ <code>4</code> tinh trùng ⇒ Tổng không gian mẫu là <code>10 × 4 = 40</code> tinh trùng.',
        'Ở tế bào rối loạn <b>Giảm phân I</b>: cả cặp <code>X</code> kép và <code>Y</code> kép cùng đi về 1 cực (cực kia không nhận chiếc nào <code>O</code>), nên sau Giảm phân II tạo ra <code>2</code> tinh trùng <code>XY</code> (<code>24</code> NST) và <code>2</code> tinh trùng <code>O</code> (<code>22</code> NST) — cả <code>4</code> tinh trùng đều đột biến!',
        'Ở tế bào rối loạn <b>Giảm phân II</b> tại nhánh <code>X</code>: Giảm phân I đã tách thành <code>1</code> tế bào chứa <code>X</code> kép và <code>1</code> tế bào chứa <code>Y</code> kép. Tế bào <code>Y</code> kép phân ly bình thường cho <code>2</code> tinh trùng <code>Y</code> bình thường, chỉ có tế bào <code>X</code> kép cho <code>1</code> tinh trùng <code>XX</code> và <code>1</code> tinh trùng <code>O</code>!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Để không bao giờ nhầm tỉ lệ giao tử đột biến, hãy nhìn giảm phân như một <b>cây phân nhánh nhị phân 2 tầng</b> từ <code>1</code> tế bào sinh tinh gốc (<code>44A + XY</code>): tầng 1 (<b>Giảm phân I</b>) tách hai chiếc NST kép tương đồng <code>X</code> kép và <code>Y</code> kép về hai tế bào con (tinh bào bậc hai); tầng 2 (<b>Giảm phân II</b>) diễn ra hoàn toàn độc lập bên trong từng tinh bào bậc hai để tách hai cromatit chị em. Vì Giảm phân I nằm ngay ở nút gốc của cây, nếu cặp <code>XY</code> không phân ly ở <b>Giảm phân I</b> thì cả hai tinh bào bậc hai đều bị lệch bội (một bên thừa thành <code>XY</code> kép, một bên thiếu thành <code>O</code>), kéo theo <b>cả <code>4/4</code> (<code>100%</code>) tinh trùng của tế bào đó đều đột biến</b>! Trái lại, nếu Giảm phân I diễn ra bình thường thì <code>X</code> kép và <code>Y</code> kép đã cách ly sang hai tế bào riêng biệt; do đó khi chỉ nhánh <code>X</code> kép không phân ly ở <b>Giảm phân II</b>, nhánh <code>Y</code> kép bên kia vẫn phân ly bình thường tạo <code>2</code> tinh trùng <code>Y</code> chuẩn, nên tế bào đó <b>chỉ tạo ra <code>2/4</code> (<code>50%</code>) tinh trùng đột biến</b>!</p><ol><li><b>Mở khóa 1 (Xác định tổng không gian mẫu tinh trùng):</b> Mỗi tế bào sinh tinh luôn tạo đủ <code>4</code> tinh trùng nên <code>10</code> tế bào sinh tinh tạo ra tổng cộng <code>10 × 4 = 40</code> tinh trùng.</li><li><b>Mở khóa 2 (Đếm chính xác sản phẩm lệch bội của từng nhóm tế bào):</b> <code>8</code> tế bào bình thường cho <code>0</code> tinh trùng đột biến; <code>1</code> tế bào lỗi cặp <code>XY</code> ở GP I cho <code>4</code> tinh trùng đột biến (<code>2 XY + 2 O</code>); <code>1</code> tế bào lỗi nhánh <code>X</code> ở GP II chỉ cho <code>2</code> tinh trùng đột biến (<code>1 XX + 1 O</code>) và <code>2</code> tinh trùng <code>Y</code> bình thường!</li><li><b>Mở khóa 3 (Lập tỉ số phần trăm trên toàn bể 40 tinh trùng):</b> Tổng tinh trùng lệch bội là <code>4 + 2 = 6</code> trên <code>40</code> tinh trùng, đạt đúng <code>15%</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác định tổng không gian mẫu giao tử &amp; Phân nhóm 10 tế bào sinh tinh):</b></p>
<ul>
  <li><b>Đối tượng &amp; bộ NST chuẩn:</b> Tế bào sinh tinh ở người mang bộ NST lưỡng bội <code>2n = 46</code> (<code>44</code> NST thường + cặp NST giới tính <code>XY</code>); ở mọi tế bào, cả <code>22</code> cặp NST thường đều phân ly bình thường tạo bộ đơn bội nền <code>22A</code> trong mỗi tinh trùng.</li>
  <li><b>Tổng số tinh trùng tạo thành:</b> Dù có không phân ly ở <code>1</code> cặp NST giới tính, sự phân chia tế bào chất qua 2 lần giảm phân vẫn tạo ra đủ <code>4</code> tinh trùng từ mỗi tế bào sinh tinh ⇒ tổng số tinh trùng thu được là <code>N<sub>tổng</sub> = 10 × 4 = 40</code> tinh trùng.</li>
  <li><b>Cấu trúc 3 nhóm tế bào sinh tinh:</b> Nhóm 1 gồm <code>8</code> tế bào giảm phân hoàn toàn bình thường; Nhóm 2 gồm <code>1</code> tế bào không phân ly cặp <code>XY</code> ở Giảm phân I (Giảm phân II bình thường); Nhóm 3 gồm <code>1</code> tế bào Giảm phân I bình thường, nhưng ở Giảm phân II hai cromatit của NST <code>X</code> không phân ly (tế bào con chứa <code>Y</code> kép vẫn phân ly bình thường).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khóa chặt không gian mẫu gồm <code>40</code> tinh trùng; tinh trùng bình thường phải mang đúng <code>n = 23</code> NST (<code>22A + X</code> hoặc <code>22A + Y</code>), mọi loại khác (<code>n + 1 = 24</code> hoặc <code>n − 1 = 22</code>) đều là tinh trùng đột biến lệch bội.</p>

<p><b>Bước 2 (Phân tích cơ chế phân ly NST qua GP I – GP II &amp; Xác định sản phẩm giao tử từng nhóm):</b></p>
<p>Theo dõi chi tiết hành trình của cặp NST giới tính <code>XY</code> (sau pha <code>S</code> đã nhân đôi thành <code>X<sub>kép</sub></code> và <code>Y<sub>kép</sub></code>) ở từng nhóm tế bào:</p>
<ul>
  <li><b>Nhóm 1 (<code>8</code> tế bào bình thường):</b> GP I tách thành <code>(22A<sub>kép</sub> + X<sub>kép</sub>)</code> và <code>(22A<sub>kép</sub> + Y<sub>kép</sub>)</code> → GP II tạo <code>8 × 2 = 16</code> tinh trùng <code>(22A + X)</code> và <code>8 × 2 = 16</code> tinh trùng <code>(22A + Y)</code> ⇒ có <code>0</code> tinh trùng lệch bội.</li>
  <li><b>Nhóm 2 (<code>1</code> tế bào lỗi cặp <code>XY</code> ở GP I, GP II bình thường):</b> Kết thúc GP I tạo <code>1</code> tinh bào bậc hai nhận cả <code>(22A<sub>kép</sub> + X<sub>kép</sub>Y<sub>kép</sub>)</code> và <code>1</code> tinh bào bậc hai chỉ có <code>(22A<sub>kép</sub> + O)</code>. Sang GP II tách tâm động bình thường tạo <code>2</code> tinh trùng thừa NST <code>(22A + XY, n + 1 = 24 NST)</code> và <code>2</code> tinh trùng thiếu NST <code>(22A + O, n − 1 = 22 NST)</code> ⇒ cả <b><code>4</code></b> tinh trùng đều lệch bội.</li>
  <li><b>Nhóm 3 (<code>1</code> tế bào GP I bình thường, lỗi nhánh <code>X</code> ở GP II):</b> Kết thúc GP I tạo <code>1</code> tinh bào bậc hai <code>(22A<sub>kép</sub> + X<sub>kép</sub>)</code> và <code>1</code> tinh bào bậc hai <code>(22A<sub>kép</sub> + Y<sub>kép</sub>)</code>. Ở GP II: tinh bào mang <code>Y<sub>kép</sub></code> phân ly bình thường tạo <code>2</code> tinh trùng <code>(22A + Y, n = 23 NST)</code> bình thường; tinh bào mang <code>X<sub>kép</sub></code> không phân ly hai cromatit tạo <code>1</code> tinh trùng <code>(22A + XX, n + 1 = 24 NST)</code> và <code>1</code> tinh trùng <code>(22A + O, n − 1 = 22 NST)</code> ⇒ có đúng <b><code>2</code></b> tinh trùng lệch bội.</li>
</ul>
<div class="math-block">N<sub>lệch bội</sub> = N<sub>lệch bội (Nhóm 1)</sub> + N<sub>lệch bội (Nhóm 2)</sub> + N<sub>lệch bội (Nhóm 3)</sub><br/>%Lệch bội = <span class="m-frac"><span class="num">N<sub>lệch bội</sub></span><span class="den">N<sub>tổng</sub></span></span> × 100%</div>
<p>✅ <b>Chốt Bước 2:</b> Định lượng chính xác: tế bào lỗi GP I sinh <code>4</code> giao tử lệch bội, còn tế bào lỗi 1 nhánh ở GP II chỉ sinh <code>2</code> giao tử lệch bội.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính tỉ lệ phần trăm):</b></p>
<p>Thay số lượng tinh trùng lệch bội của từng nhóm và tổng số <code>N<sub>tổng</sub> = 40</code> tinh trùng vào biểu thức:</p>
<div class="math-block">N<sub>lệch bội</sub> = 0 + 4 + 2 = 6 (tinh trùng lệch bội)<br/>%Lệch bội = <span class="m-frac"><span class="num">6</span><span class="den">40</span></span> × 100% = <span class="m-frac"><span class="num">3</span><span class="den">20</span></span> × 100% = 0,15 × 100% = 15%</div>
<p>Trong <code>6</code> tinh trùng lệch bội này có đúng một nửa (<code>3</code> tinh trùng: <code>2 XY + 1 XX</code>, chiếm <code>7,5%</code>) thuộc loại thừa 1 NST (<code>n + 1 = 24</code>) và một nửa (<code>3</code> tinh trùng <code>O</code>, chiếm <code>7,5%</code>) thuộc loại thiếu 1 NST (<code>n − 1 = 22</code>).</p>
<p>✅ <b>Chốt Bước 3:</b> Tỉ lệ tinh trùng mang đột biến lệch bội trong tổng số tinh trùng tạo ra là <code>15%</code>.</p>

<p><b>Bước 4 (Kiểm kê bảng thành phần đầy đủ cả 40 tinh trùng để thử lại &amp; Kết luận):</b></p>
<p>Kiểm chứng sự bảo toàn tổng số giao tử và tổng số chiếc NST giới tính trong toàn bộ <code>40</code> tinh trùng: tinh trùng bình thường gồm <code>16</code> tinh trùng <code>X</code> + <code>(16 + 2) = 18</code> tinh trùng <code>Y</code> = <code>34</code> tinh trùng bình thường (<code>34 ÷ 40 = 85%</code>); tinh trùng lệch bội gồm <code>2 XY + 1 XX + 3 O = 6</code> tinh trùng lệch bội (<code>6 ÷ 40 = 15%</code>); cộng lại <code>85% + 15% = 100%</code>! Đếm tổng số chiếc NST <code>X</code> trong cả <code>40</code> tinh trùng là <code>16×1 + 2×1 + 1×2 = 20</code> chiếc <code>X</code>, và tổng số chiếc NST <code>Y</code> là <code>18×1 + 2×1 = 20</code> chiếc <code>Y</code> — đúng bằng <code>10 × 2 = 20</code> chiếc mỗi loại sau khi <code>10</code> tế bào <code>XY</code> nhân đôi! Vậy đáp số chính xác là <code>15%</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp trọng số xác suất tế bào không cần nhân ra số lượng tinh trùng tuyệt đối):</b></p>
<p>Vì mỗi tế bào trong <code>10</code> tế bào sinh tinh đều đóng góp số lượng giao tử ngang nhau (<code>4</code> tinh trùng/tế bào), nên mỗi tế bào chiếm trọng số đóng góp đúng bằng <code>w = 1/10 = 10%</code> vào bể tinh trùng chung. Khi đó tỉ lệ tinh trùng đột biến toàn bể bằng tổng các tích <code>(Tỉ lệ tế bào nhóm i) × (Hệ số sinh giao tử đột biến nội bộ α<sub>i</sub>)</code>.</p>

<p><b>Bước 2 (Nhân trọng số với hệ số rối loạn đặc trưng α<sub>BT</sub> = 0, α<sub>GPI</sub> = 1, α<sub>GPII (1 nhánh)</sub> = 1/2):</b></p>
<p>Một tế bào rối loạn 1 cặp NST ở GP I có hệ số đột biến <code>α<sub>GPI</sub> = 4/4 = 1</code> (<code>100%</code>); một tế bào chỉ rối loạn 1 trong 2 tế bào con ở GP II có hệ số đột biến <code>α<sub>GPII (1 nhánh)</sub> = 2/4 = 1/2</code> (<code>50%</code>). Tính trực tiếp theo phần trăm:</p>
<div class="math-block">%Lệch bội = <span class="m-frac"><span class="num">8</span><span class="den">10</span></span> × 0% + <span class="m-frac"><span class="num">1</span><span class="den">10</span></span> × 100% + <span class="m-frac"><span class="num">1</span><span class="den">10</span></span> × 50% = 0% + 10% + 5% = 15%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (nhân trọng số phần trăm) giúp nhẩm ra ngay <code>10% + 5% = 15%</code> chỉ trong 3 giây và hoạt động hoàn hảo ngay cả khi đề thi Chuyên KHTN / SJBO không cho số tế bào cụ thể mà cho dưới dạng tần số quần thể tế bào (như ở ngay Bài 3 tiếp theo: <i>"20% số tế bào bị rối loạn 1 nhánh ở GP II"</i>!). Còn <b>Cách 1</b> giúp xác định rành mạch từng kiểu giao tử <code>XY</code>, <code>XX</code>, <code>O</code> khi đề hỏi xác suất sinh con mắc hội chứng Klinefelter (<code>XXY</code>) hay Siêu nữ (<code>XXX</code>).</p>`,
      finalAnswerHtml: 'Tỉ lệ tinh trùng mang đột biến lệch bội là <code>15%</code>.',
      answerCalcHtml: '<code>Tổng tinh trùng = 10 × 4 = 40; Lỗi GP I (1 tb) → 4 tt lệch bội (2 XY + 2 O); Lỗi nhánh X ở GP II (1 tb) → 2 tt lệch bội (1 XX + 1 O) ⇒ %Lệch bội = [(4 + 2) ÷ 40] × 100% = 15%</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng giao tử và bảo toàn NST giới tính: <code>34</code> tinh trùng bình thường (<code>16 X + 18 Y = 85%</code>) + <code>6</code> tinh trùng lệch bội (<code>2 XY + 1 XX + 3 O = 15%</code>) = <code>40</code> tinh trùng (<code>100%</code>), bảo toàn đủ <code>20</code> NST <code>X</code> và <code>20</code> NST <code>Y</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đánh đồng lỗi 1 nhánh ở Giảm phân II với lỗi Giảm phân I):</b> Thấy có <code>2</code> trong <code>10</code> tế bào bị rối loạn giảm phân liền kết luận <code>2/10 = 20%</code> tinh trùng đột biến (quên rằng nhánh <code>Y</code> ở tế bào thứ 10 vẫn tạo <code>2</code> tinh trùng <code>Y</code> bình thường!).</li><li><b>Bẫy 2 (Bỏ sót các tinh trùng thiếu NST loại O cũng là giao tử lệch bội n − 1):</b> Chỉ đếm các tinh trùng thừa NST (<code>2 XY + 1 XX = 3</code> tinh trùng) rồi chia cho <code>40</code> (dẫn tới đáp số sai một nửa là <code>7,5%</code>).</li><li><b>Bẫy 3 (Nhầm lẫn dấu vân tay di truyền giữa lỗi GP I và lỗi GP II):</b> Tưởng không phân ly ở GP I tạo tinh trùng <code>XX</code> và <code>YY</code> (thực tế GP I lỗi tạo <code>XY</code>, còn GP II lỗi mới tạo <code>XX</code> hoặc <code>YY</code>!).</li></ul>`
    },

    exam3: {
      title: 'Phép Lai Aa × Aa Có Rối Loạn Không Phân Ly Ở Giảm Phân II Bên Bố',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP, All-Russian Olympiad & IJSO',
      twistSummary: 'Lập bảng tần số giao tử định lượng (A, a, AA, aa, O) khi có 20% tế bào sinh hạt phấn rối loạn 1 nhánh ở Giảm phân II, sau đó tính hợp tử thể ba thân cao.',
      answerUnit: '%',
      answerTolerance: {"value":3.75,"relTol":0.005,"absTol":0.01},
      answerPlaceholder: 'Nhập tỉ lệ % hợp tử thể ba (2n+1) thân cao...',
      acceptedAnswers: ['3.75', '3,75'],
      statementHtml: `<p>Ở một loài thực vật lưỡng bội, alen <code>A</code> quy định thân cao trội hoàn toàn so với alen <code>a</code> quy định thân thấp. Tiến hành phép lai giữa cây bố thân cao dị hợp (<code>Aa</code>) với cây mẹ thân cao dị hợp (<code>Aa</code>). Ở cây mẹ, toàn bộ tế bào sinh noãn đều giảm phân bình thường. Ở cây bố, có <code>80%</code> số tế bào sinh hạt phấn giảm phân bình thường, còn <code>20%</code> số tế bào sinh hạt phấn có Giảm phân I bình thường nhưng ở <b>Giảm phân II</b> bị rối loạn: trong hai tế bào con sinh ra từ Giảm phân I, có <b>một tế bào</b> không phân ly hai cromatit chị em (tế bào con còn lại vẫn phân ly Giảm phân II bình thường; xác suất rối loạn xảy ra ở tế bào mang <code>A</code> hay mang <code>a</code> là ngang nhau). Biết mọi loại giao tử đực và cái tạo ra đều thụ tinh bình thường với xác suất ngang nhau.</p><p>Tính tỉ lệ phần trăm (<code>%</code>) hợp tử ở đời <code>F₁</code> vừa thuộc dạng đột biến <b>thể ba (<code>2n + 1</code>)</b> vừa có kiểu hình <b>thân cao</b>.</p>`,
      hints: [
        'Cây mẹ <code>Aa</code> giảm phân bình thường tạo giao tử cái: <code>50% A : 50% a</code> (toàn bộ đều là giao tử đơn bội <code>n</code>).',
        'Xét nhóm <code>20%</code> tế bào sinh hạt phấn bị lỗi 1 nhánh ở GP II: một nửa (<code>10%</code> số tế bào) lỗi ở nhánh <code>AA</code> tạo tỉ lệ <code>(1 AA : 1 O : 2 a)</code>; nửa kia (<code>10%</code> số tế bào) lỗi ở nhánh <code>aa</code> tạo tỉ lệ <code>(1 aa : 1 O : 2 A)</code>. Hãy tính chính xác tỉ lệ <code>%AA</code> và <code>%aa</code> trong bể hạt phấn!',
        'Hợp tử thể ba (<code>2n + 1</code>) chỉ hình thành khi hạt phấn <code>(n + 1)</code> (gồm <code>AA</code> và <code>aa</code>) thụ tinh với noãn <code>(n)</code> (gồm <code>A</code> và <code>a</code>) — nhớ trừ trường hợp hợp tử thể ba thân thấp <code>aaa</code>!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán kết hợp giữa <b>động học rối loạn Giảm phân II ở mức quần thể tế bào</b> với <b>quy luật tổ hợp kiểu hình Mendel – lệch bội</b>! Cây mẹ <code>♀ Aa</code> giảm phân bình thường <code>100%</code> nên chỉ tạo noãn đơn bội <code>(n)</code> gồm <code>50% A : 50% a</code>. Muốn hợp tử ở đời <code>F₁</code> thuộc dạng đột biến <b>thể ba (<code>2n + 1</code>)</b>, nó bắt buộc phải được thụ tinh giữa noãn <code>(n)</code> của mẹ với <b>hạt phấn thừa NST <code>(n + 1)</code> của bố</b>! Ở cây bố <code>♂ Aa</code>, vì Giảm phân I diễn ra bình thường nên alen <code>A</code> kép và alen <code>a</code> kép đã tách về hai tế bào con khác nhau trước khi bước vào Giảm phân II; do đó rối loạn không phân ly ở Giảm phân II <b>chỉ có thể tạo ra hạt phấn <code>(n + 1)</code> đồng hợp <code>AA</code> hoặc <code>aa</code> (tuyệt đối không có hạt phấn <code>Aa</code>!)</b>. Và cuối cùng, trong các hợp tử thể ba <code>2n + 1</code> tạo thành, ta phải lọc giữ các hợp tử có ít nhất <code>1</code> alen trội <code>A</code> (thân cao: <code>AAA, AAa, Aaa</code>) và loại bỏ hợp tử đồng hợp lặn <code>aaa</code> (thân thấp)!</p><ol><li><b>Mở khóa 1 (Định lượng tần số hạt phấn AA và aa trong bể giao tử đực):</b> Có <code>20%</code> tế bào sinh hạt phấn lỗi 1 nhánh ở GP II; mỗi tế bào như vậy tạo ra <code>1/4</code> giao tử <code>(n + 1)</code>, nên tổng hạt phấn <code>(n + 1)</code> là <code>20% × (1/4) = 5,0%</code>, chia đều đối xứng thành <code>2,5% AA</code> và <code>2,5% aa</code>.</li><li><b>Mở khóa 2 (Ghép hạt phấn n + 1 với noãn 50% A : 50% a của cây mẹ):</b> Hạt phấn <code>2,5% AA</code> ghép với bất kỳ noãn nào (<code>A</code> hay <code>a</code>) cũng cho thể ba thân cao (<code>2,5%</code>); hạt phấn <code>2,5% aa</code> chỉ khi ghép với noãn <code>50% A</code> mới cho thể ba thân cao <code>Aaa</code> (<code>1,25%</code>).</li><li><b>Mở khóa 3 (Tổng hợp và kiểm tra phần bù thể ba thân thấp aaa):</b> Cộng <code>2,5% + 1,25% = 3,75%</code> (khớp với <code>5,0%</code> tổng thể ba trừ đi <code>1,25% aaa</code> thân thấp!).</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác định giao tử cái &amp; Phân chia 3 phân nhóm tế bào sinh hạt phấn bên bố):</b></p>
<ul>
  <li><b>Quy ước gen &amp; phép lai:</b> Alen <code>A</code> (thân cao) trội hoàn toàn so với alen <code>a</code> (thân thấp); phép lai <code>P: ♂ Aa × ♀ Aa</code>. Một hợp tử thể ba (<code>2n + 1</code>) có kiểu hình thân cao khi mang ít nhất <code>1</code> alen <code>A</code> (gồm <code>AAA</code>, <code>AAa</code>, <code>Aaa</code>), còn kiểu gen <code>aaa</code> biểu hiện thân thấp.</li>
  <li><b>Bể giao tử cái (noãn của <code>♀ Aa</code>):</b> Giảm phân bình thường <code>100%</code> ⇒ chỉ tạo noãn đơn bội <code>(n)</code> với tần số: <code>♀: 50% A (0,5 A) : 50% a (0,5 a)</code>.</li>
  <li><b>Phân chia bể tế bào sinh hạt phấn của cây bố <code>♂ Aa</code>:</b> Gồm <code>80%</code> tế bào giảm phân hoàn toàn bình thường và <code>20%</code> tế bào có GP I bình thường nhưng rối loạn không phân ly <code>1</code> trong <code>2</code> tế bào con ở GP II. Vì xác suất lỗi xảy ra ở tế bào con mang <code>A<sub>kép</sub></code> hay tế bào con mang <code>a<sub>kép</sub></code> là ngang nhau, nhóm <code>20%</code> này tách đều thành <code>10%</code> tế bào lỗi nhánh <code>A</code> và <code>10%</code> tế bào lỗi nhánh <code>a</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định mọi hợp tử thể ba (<code>2n + 1</code>) ở <code>F₁</code> đều phải hình thành từ sự kết hợp giữa hạt phấn thừa NST <code>(n + 1)</code> của bố và noãn đơn bội <code>(n)</code> của mẹ.</p>

<p><b>Bước 2 (Thiết lập vectơ tần số đầy đủ 5 loại hạt phấn của cây bố ♂ Aa):</b></p>
<p>Tính tỉ lệ đóng góp của từng phân nhóm tế bào sinh hạt phấn vào bể giao tử đực chung:</p>
<ul>
  <li><b>Phân nhóm 1 (<code>80%</code> tế bào bình thường):</b> Tạo <code>40% A + 40% a</code>.</li>
  <li><b>Phân nhóm 2 (<code>10%</code> tế bào lỗi GP II tại nhánh <code>A<sub>kép</sub></code>, nhánh <code>a<sub>kép</sub></code> bình thường):</b> Mỗi tế bào sinh <code>4</code> hạt phấn theo tỉ lệ <code>1/4 AA : 1/4 O : 2/4 a</code> ⇒ đóng góp vào toàn bể: <code>10% × (1/4) = 2,5% AA</code>; <code>10% × (1/4) = 2,5% O</code>; <code>10% × (2/4) = 5,0% a</code>.</li>
  <li><b>Phân nhóm 3 (<code>10%</code> tế bào lỗi GP II tại nhánh <code>a<sub>kép</sub></code>, nhánh <code>A<sub>kép</sub></code> bình thường):</b> Mỗi tế bào sinh <code>4</code> hạt phấn theo tỉ lệ <code>1/4 aa : 1/4 O : 2/4 A</code> ⇒ đóng góp vào toàn bể: <code>10% × (1/4) = 2,5% aa</code>; <code>10% × (1/4) = 2,5% O</code>; <code>10% × (2/4) = 5,0% A</code>.</li>
</ul>
<div class="math-block">♂ Aa → 45% A : 45% a : 2,5% AA : 2,5% aa : 5,0% O &nbsp;(Tổng = 100%)<br/>P(2n + 1, Thân cao) = P(♂ AA) × [P(♀ A) + P(♀ a)] + P(♂ aa) × P(♀ A)</div>
<p>✅ <b>Chốt Bước 2:</b> Lập xong bảng tần số chuẩn của cả <code>5</code> loại hạt phấn, trong đó hai loại hạt phấn thừa NST <code>(n + 1)</code> là <code>2,5% AA</code> và <code>2,5% aa</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính tỉ lệ hợp tử thể ba thân cao):</b></p>
<p>Do mọi giao tử đực và cái thụ tinh ngẫu nhiên với xác suất ngang nhau, ta nhân tần số các hạt phấn <code>(n + 1)</code> với tần số các noãn <code>(50% A : 50% a)</code> tạo ra kiểu hình thân cao:</p>
<div class="math-block">• Hợp tử AAA = 2,5% (♂ AA) × 50% (♀ A) = 1,25% (thể ba, thân cao)<br/>• Hợp tử AAa = 2,5% (♂ AA) × 50% (♀ a) = 1,25% (thể ba, thân cao)<br/>• Hợp tử Aaa = 2,5% (♂ aa) × 50% (♀ A) = 1,25% (thể ba, thân cao)<br/>⇒ P(2n + 1, Thân cao) = 1,25% + 1,25% + 1,25% = 3,75%</div>
<p><i>(Tổ hợp thể ba thứ tư là <code>2,5% (♂ aa) × 50% (♀ a) = 1,25% aaa</code> mang kiểu hình thân thấp nên không được cộng vào kết quả).</i></p>
<p>✅ <b>Chốt Bước 3:</b> Tỉ lệ hợp tử ở đời <code>F₁</code> vừa thuộc dạng thể ba (<code>2n + 1</code>) vừa có kiểu hình thân cao bằng đúng <code>3,75%</code>.</p>

<p><b>Bước 4 (Kiểm chứng phân bố toàn diện 100% hợp tử F₁ &amp; Kết luận):</b></p>
<p>Kiểm tra tổng xác suất của toàn bộ đời con <code>F₁</code>: nhóm hạt phấn đơn bội <code>(45% A + 45% a = 90%)</code> thụ tinh với noãn <code>(n)</code> tạo <code>90,0%</code> hợp tử lưỡng bội bình thường <code>2n</code> (gồm <code>67,5%</code> cao + <code>22,5%</code> thấp); nhóm hạt phấn thiếu NST <code>(5,0% O)</code> thụ tinh với noãn <code>(n)</code> tạo <code>5,0%</code> hợp tử thể một <code>2n − 1</code> (<code>2,5% AO</code> cao + <code>2,5% aO</code> thấp); nhóm hạt phấn thừa NST <code>(5,0%)</code> tạo <code>5,0%</code> hợp tử thể ba <code>2n + 1</code> (gồm <code>3,75%</code> thể ba thân cao + <code>1,25%</code> thể ba thân thấp <code>aaa</code>). Cộng tất cả các lớp: <code>90,0% + 5,0% + 3,75% + 1,25% = 100,0%</code>! Vậy đáp số chính xác là <code>3,75%</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Khai thác tính đối xứng A ↔ a để tìm nhanh tổng giao tử n + 1 không cần xét nhóm 80%):</b></p>
<p>Ta nhận xét: toàn bộ <code>80%</code> tế bào giảm phân bình thường của bố không tạo ra bất kỳ hạt phấn <code>(n + 1)</code> nào nên có thể bỏ qua ngay từ đầu! Trong mỗi tế bào thuộc nhóm <code>20%</code> rối loạn <code>1</code> nhánh ở GP II, luôn có <code>2/4</code> giao tử bình thường <code>(n)</code>, <code>1/4</code> giao tử thiếu <code>(n − 1)</code> và <b>đúng <code>1/4</code> giao tử thừa <code>(n + 1)</code></b>. Vậy tổng tần số hạt phấn <code>(n + 1)</code> của cây bố là <code>20% × (1/4) = 5,0%</code>; nhờ vai trò hoàn toàn đối xứng giữa <code>A</code> và <code>a</code>, lượng này chia đôi thành <code>2,5% AA</code> và <code>2,5% aa</code>.</p>

<p><b>Bước 2 (Dùng phương pháp phần bù trừ đi hợp tử thể ba thân thấp duy nhất aaa):</b></p>
<p>Vì <code>100%</code> noãn của cây mẹ là giao tử đơn bội <code>(n)</code>, tổng tỉ lệ mọi hợp tử thể ba (<code>2n + 1</code>) ở <code>F₁</code> bằng đúng tổng tỉ lệ hạt phấn <code>(n + 1)</code> nhân <code>100%</code>, tức bằng <code>5,0%</code>. Trong đó chỉ có duy nhất một tổ hợp thể ba mang kiểu hình thân thấp là <code>aaa</code>:</p>
<div class="math-block">P(Tổng thể ba 2n + 1) = 5,0% × 100% = 5,0% &nbsp;;&nbsp; P(aaa) = 2,5% (♂ aa) × 50% (♀ a) = 1,25%<br/>⇒ P(2n + 1, Thân cao) = P(Tổng thể ba) − P(aaa) = 5,0% − 1,25% = 3,75%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (đối xứng + phần bù) cho phép giải gọn bài toán phân loại HSG trong chưa đầy 15 giây mà không tốn thời gian cộng gộp tần số giao tử bình thường <code>45% A, 45% a</code>. Ngược lại, <b>Cách 1</b> (lập vectơ đầy đủ <code>5</code> loại hạt phấn) là chìa khóa bắt buộc nếu đề thi Chuyên Sinh ĐHSP hỏi mở rộng <i>"Trong tổng số các cây thân cao ở F₁ (gồm cả 2n, 2n+1, 2n−1), cây thể ba chiếm tỉ lệ bao nhiêu?"</i> (khi đó có sẵn mẫu số <code>67,5% + 3,75% + 2,5% = 73,75%</code> từ Cách 1!).</p>`,
      finalAnswerHtml: 'Tỉ lệ hợp tử thể ba (<code>2n + 1</code>) có kiểu hình thân cao ở <code>F₁</code> là <code>3,75%</code>.',
      answerCalcHtml: '<code>Hạt phấn (n+1) = 20% × (1/4) = 5,0% (gồm 2,5% AA và 2,5% aa); ghép với noãn (50% A : 50% a) ⇒ %Thể ba thân cao = 5,0% − (2,5% × 50%) = 5,0% − 1,25% = 3,75%</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng các lớp thể ba <code>F₁</code>: <code>1,25% AAA + 1,25% AAa + 1,25% Aaa = 3,75%</code> (thân cao) cộng với <code>1,25% aaa</code> (thân thấp) = <code>5,0%</code> tổng thể ba; cộng <code>5,0%</code> thể một và <code>90,0%</code> lưỡng bội = <code>100%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên lọc điều kiện kiểu hình "thân cao", trả lời tổng tỉ lệ mọi hợp tử thể ba):</b> Tính đúng tổng hợp tử <code>2n + 1</code> là <code>5%</code> nhưng quên trừ đi <code>1,25%</code> cây thể ba thân thấp <code>aaa</code> (dẫn tới đáp số sai <code>5%</code>).</li><li><b>Bẫy 2 (Nhầm 50% giao tử đột biến của tế bào lỗi GP II đều là giao tử thừa n + 1):</b> Quên rằng trong <code>2/4</code> giao tử lệch bội thì chỉ có <code>1/4</code> là <code>(n + 1)</code> còn <code>1/4</code> kia là <code>O (n − 1)</code>, nên tính gấp đôi hạt phấn <code>(n + 1)</code> thành <code>10%</code> (dẫn tới đáp số sai <code>7,5%</code>).</li><li><b>Bẫy 3 (Tưởng rối loạn GP II từ Aa tạo ra hạt phấn dị hợp Aa):</b> Nhầm sang cơ chế rối loạn GP I! Nếu tưởng bố tạo <code>5% Aa</code> thì ghép với mọi noãn của mẹ đều có alen <code>A</code> nên ra toàn bộ <code>5%</code> thân cao (sai bản chất giảm phân!).</li></ul>`
    },

    exam4: {
      title: 'Phép Lai Hai Cây Thể Ba (♀ AAa × ♂ Aaa) Khi Hạt Phấn Thừa NST (n + 1) Bất Thụ',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, ĐHSP & Singapore SJBO',
      twistSummary: 'Quy tắc tam giác giảm phân 6 cạnh của thể ba kết hợp hiện tượng sinh lý thực vật thực tế: hạt phấn lệch bội (n + 1) không mọc được ống phấn nên bất thụ!',
      answerUnit: '',
      answerPlaceholder: 'Nhập tỉ lệ cây con quả vàng ở F₁ (phân số tối giản a/b)...',
      acceptedAnswers: ['1/9'],
      statementHtml: `<p>Ở cây cà chua, alen <code>A</code> quy định quả đỏ trội hoàn toàn so với alen <code>a</code> quy định quả vàng. Nhà di truyền học thực hiện phép lai có hướng: lấy cây <b>mẹ</b> thể ba quả đỏ có kiểu gen <code>AAa</code> thụ phấn từ cây <b>bố</b> thể ba quả đỏ có kiểu gen <code>Aaa</code>. Biết rằng các cây thể ba giảm phân bình thường theo quy tắc phân ly ngẫu nhiên <code>3</code> chiếc NST tương đồng về hai cực (một cực nhận <code>2</code> chiếc tạo giao tử <code>n + 1</code>, cực kia nhận <code>1</code> chiếc tạo giao tử <code>n</code>). Tuy nhiên ở thực vật hạt kín này, toàn bộ các <b>hạt phấn (giao tử đực) dư NST (<code>n + 1</code>) đều bất thụ</b> (không nảy mầm ống phấn được), trong khi mọi loại <b>noãn (giao tử cái <code>n</code> và <code>n + 1</code>)</b> đều hữu thụ bình thường và mọi hợp tử tạo thành đều sống sót.</p><p>Tính tỉ lệ cây con cho kiểu hình <b>quả vàng</b> ở đời lai <code>F₁</code> (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>`,
      hints: [
        'Vẽ sơ đồ tam giác cho cây mẹ <code>AAa</code> (đỉnh <code>A₁, A₂, a</code>): tạo ra <code>6</code> phần giao tử cái đều hữu thụ gồm <code>(1 AA : 2 Aa : 2 A : 1 a)</code>. Tỉ lệ noãn lặn (không chứa <code>A</code>) là <code>1/6 a</code>.',
        'Vẽ sơ đồ tam giác cho cây bố <code>Aaa</code> (đỉnh <code>A, a₁, a₂</code>): tạo ra <code>(1 A : 2 a : 2 Aa : 1 aa)</code>. NHƯNG các hạt phấn <code>(n + 1)</code> gồm <code>2 Aa</code> và <code>1 aa</code> bị chết bất thụ!',
        'Chuẩn hóa lại tỉ lệ trong nhóm hạt phấn <b>còn hữu thụ</b> <code>(1 A : 2 a)</code> trước khi nhân xác suất với noãn lặn <code>1/6 a</code>!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán hội tụ hai nguyên lý đỉnh cao của Di truyền học thực vật: thứ nhất là <b>quy tắc tam giác 6 phần giao tử của thể ba (<code>2n + 1</code>)</b> — ba chiếc NST tương đồng trong giảm phân phân ly ngẫu nhiên theo kiểu <code>2 chiếc về một cực (giao tử n + 1) – 1 chiếc về cực đối diện (giao tử n)</code> theo <code>3</code> cách đồng khả năng tạo <code>6</code> phần giao tử bằng nhau; thứ hai là <b>hiện tượng chọn lọc bất đối xứng giao tử đực – cái ở thực vật hạt kín</b>: hạt phấn dư NST <code>(n + 1)</code> bị rối loạn cân bằng liều lượng gen làm ống phấn không nảy mầm hoặc mọc quá chậm không tới được túi phôi nên <b>bất thụ <code>100%</code></b>, trong khi noãn cái nằm yên trong bầu nhụy được cơ thể mẹ nuôi dưỡng nên cả noãn <code>(n)</code> và noãn <code>(n + 1)</code> đều hữu thụ bình thường! Điểm gãy chí mạng khiến đa số thí sinh mất điểm là khi loại bỏ các hạt phấn <code>(n + 1)</code> bất thụ của cây bố <code>♂ Aaa</code>, họ <b>quên chuẩn hóa lại mẫu số không gian mẫu của các hạt phấn đơn bội <code>(n)</code> còn sống sót từ <code>6</code> về <code>3</code></b>!</p><ol><li><b>Mở khóa 1 (Dựng tam giác giảm phân cho cây mẹ ♀ AAa):</b> Đánh dấu <code>A₁, A₂, a</code> ở 3 đỉnh tam giác thu được <code>6</code> phần noãn đều hữu thụ <code>(1 AA : 2 Aa : 2 A : 1 a)</code>, trong đó noãn lặn không chứa <code>A</code> chiếm đúng <code>1/6 a</code>.</li><li><b>Mở khóa 2 (Dựng tam giác và chuẩn hóa lại hạt phấn hữu thụ của cây bố ♂ Aaa):</b> Cây bố <code>Aaa</code> giảm phân ban đầu cho <code>(1 A : 2 a : 2 Aa : 1 aa)</code>; gạch bỏ toàn bộ nhóm <code>(n + 1)</code> bất thụ <code>(2 Aa + 1 aa)</code> chỉ còn lại nhóm hạt phấn đơn bội hữu thụ <code>(1 A : 2 a)</code> — chuẩn hóa lại thành <code>1/3 A : 2/3 a</code>!</li><li><b>Mở khóa 3 (Tổ hợp kiểu hình lặn quả vàng ở F₁):</b> Cây con chỉ có quả vàng khi không nhận alen <code>A</code> từ cả mẹ lẫn bố: <code>(1/6) × (2/3) = 2/18 = 1/9</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Quy ước kiểu hình &amp; Điều kiện hữu thụ bất đối xứng giữa noãn và hạt phấn):</b></p>
<ul>
  <li><b>Quy ước alen:</b> Ở cà chua, <code>A</code> quy định quả đỏ trội hoàn toàn so với <code>a</code> quy định quả vàng ⇒ cây con đời <code>F₁</code> có kiểu hình <b>quả vàng</b> khi và chỉ khi trong kiểu gen hoàn toàn không có mặt alen trội <code>A</code> (chỉ mang toàn alen <code>a</code>, như <code>aa</code> hoặc <code>aaa</code>).</li>
  <li><b>Hướng của phép lai:</b> Phép lai có hướng xác định rõ cây mẹ là thể ba <code>♀ AAa</code> (quả đỏ) và cây bố là thể ba <code>♂ Aaa</code> (quả đỏ).</li>
  <li><b>Cơ chế giảm phân &amp; khả năng thụ tinh:</b> Cả hai cây thể ba đều phân ly ngẫu nhiên <code>3</code> chiếc NST tương đồng theo kiểu <code>(2 chiếc : 1 chiếc)</code> về hai cực; ở bên mẹ <b>mọi loại noãn <code>(n)</code> và <code>(n + 1)</code> đều hữu thụ <code>100%</code></b>; ở bên bố <b>toàn bộ hạt phấn thừa NST <code>(n + 1)</code> đều bất thụ (<code>0%</code> thụ tinh)</b>, chỉ các hạt phấn đơn bội <code>(n)</code> mới hữu thụ bình thường.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Nhận diện đây là phép lai bất đối xứng giới tính (phép lai thuận và phép lai nghịch sẽ cho kết quả khác hẳn nhau do chỉ hạt phấn <code>n + 1</code> bị bất thụ!).</p>

<p><b>Bước 2 (Áp dụng quy tắc tam giác giảm phân &amp; Phép chuẩn hóa xác suất có điều kiện cho hạt phấn hữu thụ):</b></p>
<p>Ta ký hiệu phân biệt <code>3</code> chiếc NST tương đồng ở mỗi cây thể ba làm <code>3</code> đỉnh của một tam giác đều; mỗi cách phân ly <code>2 – 1</code> tách <code>1</code> cạnh (giao tử <code>n + 1</code> gồm 2 đỉnh) đi về một cực và <code>1</code> đỉnh đối diện (giao tử <code>n</code>) đi về cực kia:</p>
<ul>
  <li><b>Giao tử cái của mẹ <code>♀ AAa</code> (3 đỉnh <code>A₁, A₂, a</code>):</b> Ba cách phân ly đồng khả năng tạo ra <code>(A₁A₂ + a)</code>, <code>(A₁a + A₂)</code>, <code>(A₂a + A₁)</code>, gom lại thành <code>6</code> phần noãn đều hữu thụ bình thường.</li>
  <li><b>Giao tử đực của bố <code>♂ Aaa</code> (3 đỉnh <code>A, a₁, a₂</code>):</b> Ba cách phân ly đồng khả năng tạo ra <code>6</code> phần hạt phấn sơ cấp gồm <code>(1 A : 2 a : 2 Aa : 1 aa)</code>. Vì toàn bộ <code>3</code> phần hạt phấn <code>(n + 1)</code> là <code>(2 Aa + 1 aa)</code> đều chết bất thụ không tham gia thụ tinh, không gian mẫu hạt phấn thực sự đi vào túi phôi thu hẹp về đúng <code>3</code> phần hạt phấn đơn bội <code>(1 A : 2 a)</code>!</li>
</ul>
<div class="math-block">♀ AAa (hữu thụ cả 6 phần) → <span class="m-frac"><span class="num">1</span><span class="den">6</span></span> AA : <span class="m-frac"><span class="num">2</span><span class="den">6</span></span> Aa : <span class="m-frac"><span class="num">2</span><span class="den">6</span></span> A : <span class="m-frac"><span class="num">1</span><span class="den">6</span></span> a<br/>♂ Aaa (chuẩn hóa trên 3 phần phấn n hữu thụ) → <span class="m-frac"><span class="num">1</span><span class="den">1 + 2</span></span> A : <span class="m-frac"><span class="num">2</span><span class="den">1 + 2</span></span> a = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> A : <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> a</div>
<p>✅ <b>Chốt Bước 2:</b> Tỉ lệ noãn không mang alen <code>A</code> là <code>P<sub>♀</sub>(a) = 1/6</code>; tỉ lệ hạt phấn hữu thụ không mang alen <code>A</code> sau chuẩn hóa là <code>P<sub>♂</sub>(a | hữu thụ) = 2/3</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Tính tỉ lệ cây con quả vàng ở F₁):</b></p>
<p>Do sự kết hợp giữa các noãn hữu thụ và các hạt phấn hữu thụ là hoàn toàn ngẫu nhiên độc lập, hợp tử quả vàng (không chứa <code>A</code>) chỉ xuất hiện khi noãn lặn <code>a</code> của mẹ gặp hạt phấn lặn hữu thụ <code>a</code> của bố tạo kiểu gen lưỡng bội <code>aa</code>:</p>
<div class="math-block">P(Quả vàng ở F₁) = P<sub>♀</sub>(a) × P<sub>♂</sub>(a | hữu thụ) = <span class="m-frac"><span class="num">1</span><span class="den">6</span></span> × <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">18</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">9</span></span></div>
<p>Phân số <code>1/9</code> có <code>ƯCLN(1, 9) = 1</code> nên đã là phân số tối giản chuẩn xác.</p>
<p>✅ <b>Chốt Bước 3:</b> Tỉ lệ cây cà chua con cho kiểu hình quả vàng ở đời <code>F₁</code> bằng đúng <code>1/9</code>.</p>

<p><b>Bước 4 (Thử lại bằng cách tính độc lập tỉ lệ cây quả đỏ để kiểm tra tổng xác suất bằng 1 &amp; Kết luận):</b></p>
<p>Ta tính riêng xác suất cây con cho kiểu hình quả đỏ ở <code>F₁</code>: (1) Nếu nhận noãn mang <code>A</code> từ mẹ (<code>1/6 AA + 2/6 Aa + 2/6 A = 5/6</code>) kết hợp với bất kỳ hạt phấn hữu thụ nào của bố (<code>100% = 1</code>) đều cho quả đỏ chiếm <code>(5/6) × 1 = 5/6 = 15/18</code>; (2) Nếu nhận noãn <code>a (1/6)</code> từ mẹ kết hợp với hạt phấn hữu thụ <code>A (1/3)</code> từ bố tạo thêm cây quả đỏ <code>Aa</code> chiếm <code>(1/6) × (1/3) = 1/18</code>. Tổng tỉ lệ cây quả đỏ là <code>15/18 + 1/18 = 16/18 = 8/9</code>. Cộng với tỉ lệ cây quả vàng <code>1/9</code> ta được <code>8/9 + 1/9 = 9/9 = 1</code> (tỉ lệ phân ly <code>8 quả đỏ : 1 quả vàng</code>)! Vậy đáp số chính xác là <code>1/9</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Thiết lập đa thức tổ hợp trực tiếp trên hệ số nguyên của các giao tử thực sự hữu thụ):</b></p>
<p>Để không bao giờ mắc lỗi quên chuẩn hóa phân số, ta giữ nguyên <b>số phần nguyên đồng khả năng</b> của các giao tử thực sự sống sót đi tới thụ tinh: bên mẹ <code>♀ AAa</code> có <code>6</code> phần noãn đồng khả năng <code>(1 AA + 2 Aa + 2 A + 1 a)</code>; bên bố <code>♂ Aaa</code> sau khi loại bỏ hoàn toàn các hạt phấn <code>(2 Aa + 1 aa)</code> đã chết từ trên đầu nhụy thì chỉ còn <code>3</code> phần hạt phấn đồng khả năng <code>(1 A + 2 a)</code>.</p>

<p><b>Bước 2 (Khai triển tích đa thức 6 × 3 = 18 phần hợp tử sống sót đồng khả năng ở F₁):</b></p>
<p>Nhân đa thức giao tử cái (<code>6</code> phần) với đa thức giao tử đực hữu thụ (<code>3</code> phần) để thu được toàn bộ phổ kiểu gen của <code>18</code> phần hợp tử ở đời con <code>F₁</code>:</p>
<div class="math-block">(1 AA + 2 Aa + 2 A + 1 a) × (1 A + 2 a) = 1 AAA + 4 AAa + 4 Aaa + 2 AA + 5 Aa + 2 aa<br/>⇒ Tỉ lệ cây quả vàng (chỉ có 2 phần aa trên tổng 18 phần hợp tử) = <span class="m-frac"><span class="num">2</span><span class="den">18</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">9</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> nhân hai xác suất giao tử lặn <code>(1/6) × (2/3) = 1/9</code> cực kỳ nhanh gọn khi chỉ hỏi tỉ lệ kiểu hình lặn. Trong khi đó, phép nhân đa thức nguyên <code>6 × 3 = 18</code> phần của <b>Cách 2</b> vừa tự động miễn nhiễm lỗi quên chuẩn hóa mẫu số, vừa phơi bày trọn vẹn toàn bộ cấu trúc di truyền của <code>F₁</code> để trả lời ngay mọi câu hỏi mở rộng của đề Chuyên KHTN (như: có <code>9/18 = 50%</code> cây con là thể ba quả đỏ và <code>9/18 = 50%</code> cây con trở về dạng lưỡng bội bình thường <code>2 AA : 5 Aa : 2 aa</code>!).</p>`,
      finalAnswerHtml: 'Tỉ lệ cây con có kiểu hình quả vàng ở đời <code>F₁</code> là <code>1/9</code>.',
      answerCalcHtml: '<code>♀ AAa cho 1/6 noãn a; ♂ Aaa bỏ hạt phấn (n+1) bất thụ còn (1 A : 2 a) chuẩn hóa thành 2/3 phấn a ⇒ P(Quả vàng aa) = (1/6) × (2/3) = 2/18 = 1/9</code>.',
      answerVerifyHtml: 'Khai triển <code>(1 AA + 2 Aa + 2 A + 1 a) × (1 A + 2 a)</code> tạo <code>18</code> phần hợp tử gồm <code>16</code> phần quả đỏ (<code>1 AAA + 4 AAa + 4 Aaa + 2 AA + 5 Aa</code>) và <code>2</code> phần quả vàng (<code>2 aa</code>); tỉ lệ <code>2/18 = 1/9</code>, tổng <code>8/9 + 1/9 = 1</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Lỗi kinh điển nhất — Quên chuẩn hóa lại mẫu số hạt phấn từ 6 về 3):</b> Thí sinh nhớ gạch bỏ hạt phấn <code>1/6 aa</code> bất thụ nhưng vẫn giữ tỉ lệ hạt phấn <code>a</code> là <code>2/6</code> rồi nhân <code>(1/6) × (2/6)</code> (dẫn tới đáp số sai một nửa là <code>1/18</code>, và tổng xác suất toàn đời con chỉ còn <code>50%</code>!).</li><li><b>Bẫy 2 (Đọc lướt bỏ sót dữ kiện hạt phấn thừa NST n + 1 bất thụ):</b> Tính tổng giao tử lặn của bố <code>♂ Aaa</code> là <code>(2 a + 1 aa)/6 = 3/6 = 1/2</code> rồi nhân <code>(1/6) × (1/2)</code> (dẫn tới đáp số sai <code>1/12</code>).</li><li><b>Bẫy 3 (Đảo ngược vai trò bố – mẹ thành phép lai nghịch ♀ Aaa × ♂ AAa):</b> Nếu nhầm cây mẹ là <code>Aaa</code> (cho <code>3/6</code> noãn lặn) và cây bố là <code>AAa</code> (cho <code>1/3</code> phấn <code>a</code> hữu thụ) sẽ tính ra đáp số sai của phép lai nghịch là <code>(3/6) × (1/3) = 1/6</code>!</li></ul>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 204: TƯƠNG TÁC GEN (9:7, 9:6:1, CỘNG GỘP) & LIÊN KẾT GIỚI TÍNH X
     ======================================================================== */
  {
    id: 204,
    grade: 2,
    domain: 'gen',
    curriculumRank: 4,
    traditions: ['vn', 'ru_eu'],
    topic: 'Dạng 4: Tương Tác Gen Không Alen (9:7, 9:6:1, Cộng Gộp Đa Gen) & Di Truyền Liên Kết Giới Tính X',
    shortTitle: 'Tương Tác Gen (9:7, 9:6:1, Cộng Gộp) & Di Truyền Liên Kết Giới Tính X',
    title: 'Xác Suất Cây Hoa Trắng Thuần Chủng Trong Tương Tác Bổ Sung 9 : 7 Ở Đậu Thơm',
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, ĐHSP & Campbell Biology Olympiad',
    stars: 3,
    vizId: 'bio_204_interact',
    vizTitle: 'Bản Đồ Màu Tương Tác Gen 4×4 (9:7 • 9:6:1 • Cộng Gộp) & Di Truyền Chéo Trên X',
    vizGuideHtml: 'Chuyển đổi cơ chế tương tác <code>9:7</code>, <code>9:6:1</code> hoặc <code>Cộng gộp</code> để quan sát bản đồ 16 ô Punnett <code>AaBb × AaBb</code> đổi màu theo con đường hóa sinh.',
    answerUnit: '',
    answerPlaceholder: 'Nhập xác suất hoa trắng thuần chủng (phân số tối giản a/b)...',
    acceptedAnswers: ['3/7'],
    statementHtml: `<p>Ở loài đậu thơm (*Lathyrus odoratus*), màu sắc cánh hoa do hai cặp gen không alen (<code>A, a</code> và <code>B, b</code>) nằm trên hai cặp nhiễm sắc thể thường khác nhau cùng quy định theo cơ chế tương tác bổ sung hai bước enzyme (<code>Tiền chất trắng 1 —[Enzyme A]→ Tiền chất trắng 2 —[Enzyme B]→ Sắc tố đỏ thẫm Anthocyanin</code>): kiểu gen có mặt đồng thời cả hai alen trội (<code>A–B–</code>) cho kiểu hình <b>hoa đỏ thẫm</b>, còn tất cả các kiểu gen thiếu một hoặc cả hai alen trội (<code>A–bb</code>, <code>aaB–</code>, <code>aabb</code>) đều cho kiểu hình <b>hoa trắng</b>. Cho cây <code>F₁</code> dị hợp hai cặp gen (<code>AaBb</code>) tự thụ phấn thu được đời <code>F₂</code>. Chọn ngẫu nhiên <code>1</code> cây có kiểu hình <b>hoa trắng</b> ở <code>F₂</code>.</p><p>Tính xác suất để cây hoa trắng được chọn mang kiểu gen <b>thuần chủng</b> (đồng hợp tử về cả hai cặp gen) (nhập phân số tối giản <code>a/b</code>).</p>`,
    hints: [
      'Trong <code>16</code> phần tổ hợp của phép lai hai cặp gen phân ly độc lập <code>AaBb × AaBb</code>, nhóm <code>A–B–</code> chiếm <code>9</code> phần (hoa đỏ thẫm), còn toàn bộ nhóm hoa trắng chiếm <code>16 − 9 = 7</code> phần.',
      'Hãy liệt kê rõ <code>7</code> phần cây hoa trắng đó gồm những kiểu gen nào với hệ số bao nhiêu!',
      'Trong cả khung Punnett <code>16</code> ô chỉ có <code>4</code> dòng thuần chủng (<code>1 AABB, 1 AAbb, 1 aaBB, 1 aabb</code> nằm trên đường chéo chính), trong đó bao nhiêu dòng nằm trong nhóm <code>7</code> phần hoa trắng?'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Ở loài đậu thơm (<i>Lathyrus odoratus</i>), sự hình thành sắc tố đỏ thẫm Anthocyanin đòi hỏi hai bước chuyển hóa enzyme nối tiếp nhau do hai gen không alen trên hai cặp NST thường khác nhau điều khiển (<code>Tiền chất trắng 1 —[Enzyme A]→ Tiền chất trắng 2 —[Enzyme B]→ Anthocyanin đỏ thẫm</code>). Chỉ cần thiếu alen trội <code>A</code>, hoặc thiếu alen trội <code>B</code>, hoặc thiếu cả hai, con đường hóa sinh lập tức bị đứt gãy làm cánh hoa giữ màu trắng — gộp ba lớp kiểu hình Mendel <code>(3 A–bb + 3 aaB– + 1 aabb)</code> thành <b><code>7</code> phần hoa trắng</b> bên cạnh <b><code>9</code> phần hoa đỏ thẫm (<code>A–B–</code>)</b>! Sai lầm sơ đẳng nhất của học sinh là tưởng "hoa trắng thuần chủng chỉ có đồng hợp lặn <code>aabb</code>", quên mất rằng theo định nghĩa Di truyền học, một cá thể <b>thuần chủng (đồng hợp tử ở tất cả các cặp gen)</b> về hoa trắng ở đây bao gồm cả ba dòng <code>AAbb</code>, <code>aaBB</code> và <code>aabb</code>!</p><ol><li><b>Mở khóa 1 (Thu hẹp không gian mẫu có điều kiện về nhóm 7 phần hoa trắng ở F₂):</b> Khi đề bài nói <i>"Chọn ngẫu nhiên 1 cây có kiểu hình hoa trắng ở F₂"</i>, mẫu số của xác suất có điều kiện không còn là <code>16</code> phần của cả <code>F₂</code> nữa mà chỉ là <code>7/16</code> phần cây hoa trắng!</li><li><b>Mở khóa 2 (Khai triển đủ 5 kiểu gen nằm trong nhóm hoa trắng):</b> Nhóm <code>7/16</code> hoa trắng gồm <code>1/16 AAbb + 2/16 Aabb + 1/16 aaBB + 2/16 aaBb + 1/16 aabb</code>.</li><li><b>Mở khóa 3 (Đếm các phần đồng hợp tử cả hai cặp gen trên mẫu số 7):</b> Cả <code>3</code> kiểu gen đồng hợp tử <code>AAbb</code> (<code>1</code> phần), <code>aaBB</code> (<code>1</code> phần) và <code>aabb</code> (<code>1</code> phần) đều là hoa trắng thuần chủng, cho xác suất đúng bằng <code>3/7</code>!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Xác suất có điều kiện nhóm 7 trắng ★',
        title: 'Khai triển tường minh cấu trúc di truyền nhóm 7/16 hoa trắng và lọc các kiểu gen đồng hợp tử hai cặp',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Sơ đồ hóa sinh tương tác bổ sung 9 : 7 &amp; Xác định biến cố có điều kiện):</b></p>
<ul>
  <li><b>Quy luật di truyền &amp; vị trí gen:</b> Hai cặp gen (<code>A, a</code> và <code>B, b</code>) nằm trên <code>2</code> cặp NST thường khác nhau ⇒ phân ly độc lập hoàn toàn trong giảm phân và tổ hợp tự do trong thụ tinh.</li>
  <li><b>Ánh xạ kiểu gen – kiểu hình theo chuỗi enzyme hai bước:</b> Kiểu gen có đồng thời cả hai alen trội (<code>A–B–</code>) tổng hợp đủ cả Enzyme A và Enzyme B nên cho <b>hoa đỏ thẫm</b>; các kiểu gen thiếu một hoặc cả hai loại alen trội (<code>A–bb</code>, <code>aaB–</code>, <code>aabb</code>) đều cho <b>hoa trắng</b>.</li>
  <li><b>Phép lai &amp; điều kiện chọn mẫu:</b> Cho <code>F₁</code> dị hợp hai cặp gen (<code>AaBb</code>) tự thụ phấn (<code>AaBb × AaBb</code>) thu được <code>F₂</code>. Biến cố điều kiện đã biết <code>E<sub>trắng</sub></code>: cây được chọn ở <code>F₂</code> nở hoa trắng; biến cố cần tính <code>E<sub>TC</sub></code>: cây đó mang kiểu gen thuần chủng (đồng hợp tử ở cả hai locus <code>A</code> và <code>B</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Định vị bài toán xác suất có điều kiện <code>P(E<sub>TC</sub> | E<sub>trắng</sub>)</code>, trong đó cá thể thuần chủng phải không chứa bất kỳ cặp alen dị hợp nào.</p>

<p><b>Bước 2 (Tách tích hai phép lai đơn phân ly độc lập &amp; Lập biểu thức xác suất có điều kiện):</b></p>
<p>Vì hai cặp gen phân ly độc lập, phép tự thụ phấn <code>AaBb × AaBb</code> được tách thành tích của hai phép lai một cặp gen <code>(Aa × Aa) × (Bb × Bb) = (1/4 AA : 2/4 Aa : 1/4 aa) × (1/4 BB : 2/4 Bb : 1/4 bb)</code>. Tỉ lệ kiểu hình hoa đỏ thẫm là <code>P(A–B–) = (3/4) × (3/4) = 9/16</code>, suy ra tổng tỉ lệ nhóm cây hoa trắng ở <code>F₂</code> và công thức xác suất có điều kiện là:</p>
<div class="math-block">P(E<sub>trắng</sub>) = 1 − P(A–B–) = 1 − <span class="m-frac"><span class="num">9</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">7</span><span class="den">16</span></span><br/>P(E<sub>TC</sub> | E<sub>trắng</sub>) = <span class="m-frac"><span class="num">P(E<sub>TC</sub> ∩ E<sub>trắng</sub>)</span><span class="den">P(E<sub>trắng</sub>)</span></span></div>
<ul>
  <li><code>P(E<sub>trắng</sub>) = 7/16</code>: gồm ba lớp <code>P(A–bb) = (3/4)×(1/4) = 3/16</code>, <code>P(aaB–) = (1/4)×(3/4) = 3/16</code> và <code>P(aabb) = (1/4)×(1/4) = 1/16</code>.</li>
  <li><code>P(E<sub>TC</sub> ∩ E<sub>trắng</sub>)</code>: tổng tỉ lệ ở <code>F₂</code> của các kiểu gen vừa cho kiểu hình hoa trắng vừa đồng hợp tử về cả hai cặp gen.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức xác suất có điều kiện chuẩn mực với mẫu số đã thu hẹp về không gian <code>7/16</code> cây hoa trắng.</p>

<p><b>Bước 3 (Khai triển chi tiết 5 kiểu gen hoa trắng &amp; Thay số tính xác suất):</b></p>
<p>Tách từng lớp kiểu gen bên trong nhóm <code>7/16</code> cây hoa trắng ở <code>F₂</code>:</p>
<ul>
  <li>Lớp <code>A–bb (3/16)</code> gồm: <code>1/16 AAbb</code> (thuần chủng) và <code>2/16 Aabb</code> (dị hợp cặp A).</li>
  <li>Lớp <code>aaB– (3/16)</code> gồm: <code>1/16 aaBB</code> (thuần chủng) và <code>2/16 aaBb</code> (dị hợp cặp B).</li>
  <li>Lớp <code>aabb (1/16)</code> gồm: <code>1/16 aabb</code> (thuần chủng).</li>
</ul>
<div class="math-block">P(E<sub>TC</sub> ∩ E<sub>trắng</sub>) = P(AAbb) + P(aaBB) + P(aabb) = <span class="m-frac"><span class="num">1</span><span class="den">16</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">16</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span><br/>⇒ P(E<sub>TC</sub> | E<sub>trắng</sub>) = <span class="m-frac"><span class="num">3/16</span><span class="den">7/16</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">7</span></span></div>
<p>✅ <b>Chốt Bước 3:</b> Xác suất để một cây hoa trắng chọn ngẫu nhiên ở <code>F₂</code> mang kiểu gen thuần chủng là <code>3/7</code>.</p>

<p><b>Bước 4 (Thử lại bằng phép tự thụ phấn kiểm định độ thuần chủng sang đời F₃ &amp; Kết luận):</b></p>
<p>Kiểm chứng sinh học: nếu đem từng dòng trong <code>3</code> dòng <code>AAbb</code>, <code>aaBB</code>, <code>aabb</code> tự thụ phấn riêng rẽ sang đời <code>F₃</code>, cả <code>3</code> dòng đều cho <code>100%</code> đời con đồng nhất hoa trắng không phân tính (chứng tỏ cả ba đều thuần chủng 100%). Trong khi đó, <code>4</code> phần còn lại trong nhóm hoa trắng gồm <code>2/16 Aabb + 2/16 aaBb = 4/16</code> chiếm tỉ lệ <code>(4/16) ÷ (7/16) = 4/7</code> là các cây hoa trắng không thuần chủng; tổng hai biến cố đối lập trên không gian hoa trắng là <code>3/7 + 4/7 = 7/7 = 1</code>! Vậy đáp số chính xác là <code>3/7</code>.</p>`
      },
      {
        tab: 'Cách 2: Định lý đường chéo chính khung 4×4',
        title: 'Sử dụng quy luật 4 đỉnh đồng hợp tử trên đường chéo chính của bảng Punnett 16 ô',
        bodyHtml: `<p><b>Bước 1 (Phát biểu quy luật đường chéo chính cho mọi phép tự thụ phấn dị hợp n cặp gen độc lập):</b></p>
<p>Trong bảng Punnett <code>4 × 4 = 16</code> ô của phép lai <code>AaBb × AaBb</code> (xếp 4 loại giao tử đực và 4 loại giao tử cái theo cùng thứ tự <code>AB, Ab, aB, ab</code>), hợp tử thuần chủng chỉ xuất hiện khi giao tử đực có kiểu gen giống hệt giao tử cái — tức chỉ nằm trên <b><code>4</code> ô thuộc đường chéo chính</b>: <code>{1 AABB, 1 AAbb, 1 aaBB, 1 aabb}</code>, mỗi kiểu gen thuần chủng luôn có trọng số đúng bằng <code>1</code> ô (<code>1/16</code>)!</p>

<p><b>Bước 2 (Loại trừ trực tiếp ô AABB khỏi 4 ô thuần chủng trên mẫu số 7 ô hoa trắng):</b></p>
<p>Kiểm tra kiểu hình của đúng <code>4</code> ô trên đường chéo chính: chỉ có duy nhất <code>1</code> ô <code>AABB</code> có đủ hai alen trội cho màu hoa đỏ thẫm, còn lại cả <code>4 − 1 = 3</code> ô thuần chủng kia (<code>AAbb, aaBB, aabb</code>) đều nở hoa trắng! Chia cho tổng số <code>16 − 9 = 7</code> ô hoa trắng của bảng Punnett:</p>
<div class="math-block">P(Thuần chủng | Hoa trắng) = <span class="m-frac"><span class="num">Số ô thuần chủng hoa trắng</span><span class="den">Tổng số ô hoa trắng</span></span> = <span class="m-frac"><span class="num">4 − 1</span><span class="den">16 − 9</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">7</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (quy tắc đường chéo chính) là vũ khí tối thượng giúp nhẩm chính xác trong 3 giây cho <i>mọi quy luật tương tác gen</i> ở <code>F₂</code>, thậm chí mở rộng lên <code>3</code> cặp gen tương tác bổ sung <code>27 đỏ : 37 trắng</code> (<code>AaBbDd × AaBbDd</code> có <code>2³ = 8</code> dòng thuần chủng mỗi dòng <code>1/64</code>, trừ <code>1</code> dòng <code>AABBDD</code> đỏ còn ngay <code>7/37</code> hoa trắng thuần chủng mà không cần liệt kê hàng chục kiểu gen như Cách 1!).</p>`
      }
    ],
    finalAnswerHtml: 'Xác suất cây hoa trắng ở <code>F₂</code> mang kiểu gen thuần chủng là <code>3/7</code>.',
    answerCalcHtml: '<code>F₂ (AaBb × AaBb): P(Hoa trắng) = 1 − 9/16 = 7/16; Hoa trắng thuần chủng gồm 1/16 AAbb + 1/16 aaBB + 1/16 aabb = 3/16 ⇒ Xác suất = (3/16) ÷ (7/16) = 3/7</code>.',
    answerVerifyHtml: 'Kiểm chứng phân hoạch <code>7</code> phần hoa trắng ở <code>F₂</code>: gồm <code>3</code> phần thuần chủng (<code>1 AAbb + 1 aaBB + 1 aabb</code>, chiếm <code>3/7</code>) và <code>4</code> phần dị hợp 1 cặp gen (<code>2 Aabb + 2 aaBb</code>, chiếm <code>4/7</code>); tổng <code>3/7 + 4/7 = 1</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Ngộ nhận hoa trắng thuần chủng chỉ có duy nhất kiểu gen đồng hợp lặn aabb):</b> Bỏ quên hai dòng hoa trắng thuần chủng <code>AAbb</code> và <code>aaBB</code> nên chỉ lấy <code>1</code> chia <code>7</code> (dẫn tới đáp số sai kinh điển <code>1/7</code>).</li><li><b>Bẫy 2 (Quên thu hẹp không gian mẫu có điều kiện về nhóm cây hoa trắng):</b> Đếm đúng <code>3</code> phần hoa trắng thuần chủng nhưng lại chia cho toàn bộ <code>16</code> phần của <code>F₂</code> thay vì <code>7</code> phần hoa trắng (dẫn tới đáp số sai <code>3/16</code>).</li><li><b>Bẫy 3 (Gán nhầm hệ số 2/16 cho kiểu gen đồng hợp AAbb và aaBB):</b> Nhầm hệ số của <code>AAbb</code> với <code>Aabb</code> nên cộng <code>(2 + 2 + 1) ÷ 7</code> (dẫn tới đáp số sai <code>5/7</code>).</li></ul>`,
    mindsetHtml: `<p><b>Mở rộng kiểm tra nhanh:</b> Ngược lại, nếu chọn ngẫu nhiên <code>1</code> cây <b>hoa đỏ thẫm</b> ở <code>F₂</code> (<code>9/16 A–B–</code>), xác suất nó thuần chủng (<code>AABB</code>) chỉ là <code>1/9</code>!</p>`,

    exam2: {
      title: 'Tương Tác Bổ Sung 9 : 6 : 1 Quy Định Hình Dạng Quả Bí Ngô Trong Phép Lai Khác Dòng',
      exam: 'HSG Sinh Học 9, Đề Tuyển Sinh Vào 10 Chuyên Sinh PTNK & Singapore SJBO',
      twistSummary: 'Tách tích hai phép lai đơn độc lập (Aa × Aa) × (Bb × bb) để giải siêu tốc tương tác 9 : 6 : 1 mà không cần kẻ bảng 8 ô.',
      answerUnit: 'quả',
      answerPlaceholder: 'Nhập số lượng quả bí tròn thu hoạch được...',
      acceptedAnswers: ['160'],
      statementHtml: `<p>Ở cây bí ngô (*Cucurbita pepo*), hình dạng quả do hai cặp gen không alen (<code>A, a</code> và <code>B, b</code>) phân ly độc lập tương tác bổ sung theo kiểu <code>9 : 6 : 1</code>: kiểu gen có cả hai loại alen trội (<code>A–B–</code>) quy định <b>quả dẹt</b>; kiểu gen chỉ có mặt đúng một trong hai loại alen trội (<code>A–bb</code> hoặc <code>aaB–</code>) đều quy định <b>quả tròn</b>; còn kiểu gen đồng hợp lặn (<code>aabb</code>) quy định <b>quả dài</b>. Người ta đem giao phấn một cây bí quả dẹt dị hợp hai cặp gen (<code>AaBb</code>) với một cây bí quả tròn có kiểu gen <code>Aabb</code>, đời con thu hoạch được tổng cộng <code>320</code> quả bí.</p><p>Hỏi theo lý thuyết, trong số <code>320</code> quả bí thu được có bao nhiêu <b>quả bí tròn</b>?</p>`,
      hints: [
        'Vì hai cặp gen phân ly độc lập, hãy tách phép lai <code>AaBb × Aabb</code> thành tích của hai phép lai một cặp gen: <code>(Aa × Aa)</code> và <code>(Bb × bb)</code>!',
        'Ở cặp thứ nhất <code>Aa × Aa</code> cho <code>3/4 A– : 1/4 aa</code>; ở cặp thứ hai <code>Bb × bb</code> cho <code>1/2 B– : 1/2 bb</code>.',
        'Cộng tỉ lệ của hai nhóm kiểu gen cho quả tròn là <code>P(A–bb) + P(aaB–)</code> rồi nhân với tổng số <code>320</code> quả.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong tương tác bổ sung kiểu <code>9 : 6 : 1</code> quy định hình dạng quả bí ngô (<i>Cucurbita pepo</i>), hai gen không alen <code>A</code> và <code>B</code> đóng góp hai yếu tố phát triển mô bầu quả đối xứng nhau: khi có mặt đồng thời cả hai loại alen trội (<code>A–B–</code>) quả phát triển theo chiều ngang tạo <b>quả dẹt</b>; khi chỉ có mặt đúng một trong hai loại alen trội (<code>A–bb</code> <i>hoặc</i> <code>aaB–</code>) quả phát triển đẳng hướng tạo <b>quả tròn</b>; khi thiếu cả hai loại alen trội (<code>aabb</code>) quả kéo dài theo trục dọc tạo <b>quả dài</b>. Nguyên tắc đại số vàng giúp giải siêu tốc mọi phép lai khác dòng (như <code>AaBb × Aabb</code>) mà không bao giờ phải vẽ khung giao tử <code>4 × 2 = 8</code> ô là: vì hai cặp gen phân ly độc lập, ta <b>tách phép lai thành tích của hai phép lai một cặp gen độc lập <code>(Aa × Aa)</code> và <code>(Bb × bb)</code></b> rồi ghép hai lớp kiểu gen quả tròn lại!</p><ol><li><b>Mở khóa 1 (Tách riêng kết quả phân ly của từng locus A và B):</b> Phép lai <code>Aa × Aa</code> cho <code>(3/4 A– : 1/4 aa)</code>; phép lai <code>Bb × bb</code> cho <code>(1/2 B– : 1/2 bb)</code>.</li><li><b>Mở khóa 2 (Gom đủ cả hai nhánh xung khắc tạo kiểu hình quả tròn):</b> Quả tròn gồm cả nhánh chỉ trội A (<code>A–bb = 3/4 × 1/2 = 3/8</code>) VÀ nhánh chỉ trội B (<code>aaB– = 1/4 × 1/2 = 1/8</code>), tổng tỉ lệ bằng <code>4/8 = 1/2</code>!</li><li><b>Mở khóa 3 (Quy đổi ra số lượng quả thu hoạch thực tế):</b> Nhân xác suất lý thuyết <code>1/2</code> với tổng cỡ mẫu <code>320</code> quả thu được chính xác <code>160</code> quả bí tròn.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Ánh xạ kiểu gen – kiểu hình 9 : 6 : 1 &amp; Xác định phép lai):</b></p>
<ul>
  <li><b>Quy ước tương tác bổ sung ở bí ngô:</b> Hai cặp gen (<code>A, a</code> và <code>B, b</code>) phân ly độc lập cùng quy định hình dạng quả: <code>A–B–</code> → <b>quả dẹt</b>; <code>A–bb</code> hoặc <code>aaB–</code> → <b>quả tròn</b>; <code>aabb</code> → <b>quả dài</b>.</li>
  <li><b>Kiểu gen hai cây bố mẹ đem giao phấn:</b> Cây bí quả dẹt dị hợp hai cặp gen <code>AaBb</code> × cây bí quả tròn có kiểu gen <code>Aabb</code>.</li>
  <li><b>Quy mô thu hoạch đời con:</b> Tổng số quả bí thu được ở đời lai là <code>N = 320</code> quả (giả thiết sức sống các giao tử và hợp tử ngang nhau theo lý thuyết Mendel).</li>
  <li><b>Đại lượng cần tìm:</b> Số lượng quả bí có kiểu hình <b>quả tròn</b> <code>N<sub>tròn</sub></code> trong <code>320</code> quả trên.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định tập hợp kiểu gen quy định quả tròn là hợp của hai nhóm rời nhau (xung khắc từng đôi): <code>Quả tròn = (A–bb) ∪ (aaB–)</code>.</p>

<p><b>Bước 2 (Áp dụng định luật phân ly độc lập tách tích từng cặp gen &amp; Lập biểu thức xác suất):</b></p>
<p>Do hai cặp gen <code>(A, a)</code> và <code>(B, b)</code> nằm trên hai cặp NST tương đồng khác nhau nên sự phân ly và tổ hợp của cặp này hoàn toàn độc lập với cặp kia. Ta tách phép lai <code>AaBb × Aabb</code> thành hai phép lai đơn:</p>
<ul>
  <li><b>Xét riêng cặp gen thứ nhất:</b> <code>Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa</code> ⇒ <code>P(A–) = 3/4</code> và <code>P(aa) = 1/4</code>.</li>
  <li><b>Xét riêng cặp gen thứ hai:</b> <code>Bb × bb → 1/2 Bb : 1/2 bb</code> ⇒ <code>P(B–) = 1/2</code> và <code>P(bb) = 1/2</code>.</li>
</ul>
<div class="math-block">P(Quả tròn) = P(A–bb) + P(aaB–) = P(A–) × P(bb) + P(aa) × P(B–)<br/>N<sub>tròn</sub> = N × P(Quả tròn)</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức xác suất tổng của hai biến cố xung khắc <code>P(A–)·P(bb) + P(aa)·P(B–)</code> không cần lập bảng Punnett.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính số quả bí tròn):</b></p>
<p>Thay các xác suất thành phần ở Bước 2 và tổng số quả <code>N = 320</code> vào hệ thức:</p>
<div class="math-block">P(A–bb) = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> &nbsp;;&nbsp; P(aaB–) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span><br/>P(Quả tròn) = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span><br/>N<sub>tròn</sub> = 320 × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 160 (quả)</div>
<p>Trong <code>160</code> quả bí tròn này, có <code>3/8 × 320 = 120</code> quả mang kiểu gen dạng <code>A–bb</code> (<code>40 AAbb + 80 Aabb</code>) và <code>1/8 × 320 = 40</code> quả mang kiểu gen <code>aaBb</code>.</p>
<p>✅ <b>Chốt Bước 3:</b> Theo lý thuyết, đời con thu hoạch được đúng <code>160</code> quả bí tròn.</p>

<p><b>Bước 4 (Thử lại bằng cách tính đầy đủ cả 3 lớp kiểu hình Dẹt – Tròn – Dài &amp; Kết luận):</b></p>
<p>Kiểm chứng tổng số quả của cả <code>3</code> loại hình dạng ở đời con: số quả bí dẹt (<code>A–B–</code>) là <code>(3/4) × (1/2) × 320 = (3/8) × 320 = 120</code> quả; số quả bí tròn (<code>A–bb + aaB–</code>) là <code>160</code> quả; số quả bí dài (<code>aabb</code>) là <code>(1/4) × (1/2) × 320 = (1/8) × 320 = 40</code> quả. Cộng ba nhóm kiểu hình: <code>120 + 160 + 40 = 320</code> quả (tỉ lệ phân ly kiểu hình <code>3 dẹt : 4 tròn : 1 dài</code>, tổng tỉ lệ <code>3/8 + 4/8 + 1/8 = 1</code>)! Vậy đáp số chính xác 100% là <code>160 quả</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp trừ phần bù hai kiểu hình biên đơn giản Quả dẹt và Quả dài):</b></p>
<p>Nhìn vào cấu trúc 3 kiểu hình của tương tác <code>9 : 6 : 1</code>: trong khi kiểu hình trung gian <b>quả tròn</b> bị chẻ làm hai cụm kiểu gen (<code>A–bb</code> và <code>aaB–</code>), thì hai kiểu hình ở hai đầu mút là <b>quả dẹt (<code>A–B–</code>)</b> và <b>quả dài (<code>aabb</code>)</b> mỗi loại chỉ ứng với duy nhất <code>1</code> biểu thức tích đơn giản! Vì một quả bí ở đời con chắc chắn phải thuộc một trong ba hình dạng <code>{dẹt, tròn, dài}</code>, ta tính phần bù từ <code>1</code>.</p>

<p><b>Bước 2 (Tính tỉ lệ quả dẹt, quả dài rồi lấy hiệu số nhân 320 quả):</b></p>
<p>Từ <code>(3/4 A– : 1/4 aa) × (1/2 B– : 1/2 bb)</code>, ta tính nhanh hai đầu mút:</p>
<div class="math-block">P(Quả dẹt A–B–) = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> &nbsp;;&nbsp; P(Quả dài aabb) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span><br/>⇒ P(Quả tròn) = 1 − <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> &nbsp;⇒&nbsp; N<sub>tròn</sub> = 320 × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 160 (quả)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p>Ở bài <code>2</code> cặp gen, hai cách nhanh ngang nhau và bổ trợ kiểm tra chéo hoàn hảo (tránh bẫy bỏ quên nhánh <code>aaBb</code>!). Khi đề thi HSG / SJBO nâng cấp lên <b>tương tác 3 cặp gen</b> (ví dụ: <i>"có đủ 3 alen trội A–B–D– cho hoa đỏ; đồng hợp lặn aabbdd cho hoa trắng; còn lại có 1 hoặc 2 loại alen trội đều cho hoa hồng"</i>), <b>Cách 2</b> (trừ phần bù <code>1 − P(A–B–D–) − P(aabbdd)</code>) giải xong trong 10 giây thay vì phải cộng <code>6</code> cụm kiểu gen rời rạc như Cách 1!</p>`,
      finalAnswerHtml: 'Số lượng quả bí tròn thu hoạch được theo lý thuyết là <code>160 quả</code>.',
      answerCalcHtml: '<code>AaBb × Aabb = (Aa × Aa)(Bb × bb) ⇒ P(Quả tròn) = P(A–bb) + P(aaB–) = (3/4)(1/2) + (1/4)(1/2) = 4/8 = 1/2 ⇒ N<sub>tròn</sub> = 320 × 1/2 = 160 quả</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng thu hoạch 3 kiểu hình ở đời con: <code>120</code> quả dẹt (<code>3/8 A–B–</code>) + <code>160</code> quả tròn (<code>3/8 A–bb + 1/8 aaB–</code>) + <code>40</code> quả dài (<code>1/8 aabb</code>) = đúng <code>320</code> quả (tỉ lệ <code>3 : 4 : 1</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Bỏ sót lớp kiểu gen aaBb cũng quy định quả tròn):</b> Thấy cây đem lai <code>Aabb</code> chỉ mang trội <code>A</code> nên chỉ tính <code>P(A–bb) = 3/8</code> và nhân <code>320</code> (dẫn tới đáp số sai thiếu mất 40 quả là <code>120 quả</code>).</li><li><b>Bẫy 2 (Áp máy móc tỉ lệ 6/16 của phép tự thụ phấn F₂ AaBb × AaBb):</b> Không đọc kỹ kiểu gen cây thứ hai là <code>Aabb</code> chứ không phải <code>AaBb</code>, lấy luôn <code>(6/16) × 320</code> (cũng dẫn tới đáp số sai <code>120 quả</code>!).</li><li><b>Bẫy 3 (Cộng nhầm quả tròn với quả dài như tương tác 9 : 7):</b> Gộp luôn <code>1/8 aabb</code> vào nhóm <code>4/8</code> thành <code>(5/8) × 320</code> (dẫn tới đáp số sai <code>200 quả</code>).</li></ul>`
    },

    exam3: {
      title: 'Tương Tác Cộng Gộp Định Lượng 3 Cặp Gen Quy Định Chiều Cao Cây Ngô',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, Lomonosov Olympiad & IJSO Quốc Tế',
      twistSummary: 'Ứng dụng phân phối nhị thức tổ hợp C(2n, k) / 4ⁿ cho tính trạng số lượng đa gen (Polygenic Inheritance) của Nilsson-Ehle.',
      answerUnit: '',
      answerPlaceholder: 'Nhập tỉ lệ cây cao 150 cm ở F₂ (phân số tối giản a/b)...',
      acceptedAnswers: ['5/16'],
      statementHtml: `<p>Ở một giống ngô, chiều cao thân cây là tính trạng số lượng do <code>3</code> cặp gen không alen (<code>A, a</code>; <code>B, b</code>; <code>D, d</code>) nằm trên <code>3</code> cặp nhiễm sắc thể thường khác nhau tác động theo kiểu <b>cộng gộp</b> đều nhau: cây có kiểu gen đồng hợp lặn hoàn toàn (<code>aabbdd</code>, có <code>0</code> alen trội) cao <code>120 cm</code>; cứ có mặt thêm mỗi <code>1</code> alen trội bất kỳ (<code>A</code>, <code>B</code> hoặc <code>D</code>) trong kiểu gen thì thân cây cao thêm <code>10 cm</code>. Đem giao phấn cây ngô cao nhất thuần chủng với cây ngô thấp nhất thu được <code>F₁</code>, sau đó cho <code>F₁</code> tự thụ phấn thu được đời <code>F₂</code>.</p><p>Tính tỉ lệ cây ngô có chiều cao đúng bằng <code>150 cm</code> ở đời <code>F₂</code> (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>`,
      hints: [
        'Cây cao nhất thuần chủng là <code>AABBDD</code> (<code>6</code> alen trội, cao <code>180 cm</code>) lai với cây thấp nhất <code>aabbdd</code> (<code>120 cm</code>) cho <code>F₁: 100% AaBbDd</code>.',
        'Muốn cây ở <code>F₂</code> đạt chiều cao <code>150 cm</code>, kiểu gen của nó cần chứa đúng bao nhiêu alen trội? (<code>120 + 10k = 150 ⇒ k = 3</code> alen trội trong tổng số <code>6</code> vị trí alen!).',
        'Trong phép lai <code>AaBbDd × AaBbDd</code>, tại mỗi vị trí trong <code>6</code> alen của hợp tử (3 từ bố, 3 từ mẹ), xác suất nhận alen trội hay lặn đều độc lập bằng <code>1/2</code>! Hãy dùng số tổ hợp <code>C(6, 3) ÷ 2⁶</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Các tính trạng số lượng trong nông học và nhân trắc học (chiều cao thân ngô, khối lượng bắp, màu da người, sản lượng sữa) thường do nhiều cặp gen không alen cùng tác động theo cơ chế <b>cộng gộp (additive polygenic inheritance)</b> như công trình kinh điển của Herman Nilsson-Ehle (1909): không còn ranh giới trội – lặn tuyệt đối, mà mỗi alen trội (bất kể là <code>A</code>, <code>B</code> hay <code>D</code>) đều đóng góp một lượng hiệu ứng cộng thêm cố định <code>Δh = +10 cm</code> trên nền cơ sở <code>H₀ = 120 cm</code> của kiểu gen đồng hợp lặn <code>aabbdd</code>! Nếu học sinh cố kẻ bảng Punnett <code>8 × 8 = 64</code> ô cho phép lai <code>AaBbDd × AaBbDd</code> ở <code>F₂</code>, sẽ hết sạch giờ làm bài! Chìa khóa toán – sinh đột phá là nhận ra: hợp tử lưỡng bội ở <code>F₂</code> được lắp ghép từ <code>2n = 6</code> vị trí alen độc lập (<code>3</code> alen từ hạt phấn + <code>3</code> alen từ noãn), mà tại mỗi vị trí của <code>AaBbDd</code> xác suất truyền alen trội hay alen lặn đều đúng bằng <code>1/2</code> — tương đương hoàn toàn với bài toán <b>tung <code>6</code> đồng xu cân đối độc lập</b> tuân theo phân phối nhị thức Pascal <code>C(6, k) ÷ 2⁶</code>!</p><ol><li><b>Mở khóa 1 (Xác định kiểu gen F₁ từ hai dòng cực trị ở P):</b> Cây cao nhất thuần chủng <code>AABBDD</code> (<code>6</code> alen trội, cao <code>180 cm</code>) × cây thấp nhất <code>aabbdd</code> (<code>0</code> alen trội, cao <code>120 cm</code>) cho <code>100% F₁</code> dị hợp cả 3 cặp gen <code>AaBbDd</code>.</li><li><b>Mở khóa 2 (Giải phương trình bậc nhất tìm số alen trội k cần có):</b> Cây cao <code>150 cm</code> thỏa mãn <code>120 + 10k = 150 ⇒ k = 3</code> alen trội trong tổng số <code>6</code> alen của kiểu gen.</li><li><b>Mở khóa 3 (Áp công thức tổ hợp nhị thức Bernoulli C(6, 3) / 2⁶):</b> Có <code>C(6, 3) = 20</code> cách chọn <code>3</code> vị trí alen trội trong <code>6</code> vị trí trên tổng không gian <code>4³ = 2⁶ = 64</code> tổ hợp giao tử, rút gọn được <code>20/64 = 5/16</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Thiết lập hàm chiều cao tuyến tính &amp; Xác định phép lai F₁ × F₁):</b></p>
<ul>
  <li><b>Số cặp gen &amp; quy luật phân ly:</b> Có <code>n = 3</code> cặp gen không alen (<code>A, a</code>; <code>B, b</code>; <code>D, d</code>) nằm trên <code>3</code> cặp NST thường khác nhau ⇒ phân ly hoàn toàn độc lập; một kiểu gen lưỡng bội chứa tổng cộng <code>2n = 6</code> alen.</li>
  <li><b>Mô hình định lượng cộng gộp:</b> Kiểu gen không có alen trội nào (<code>aabbdd</code>, <code>k = 0</code>) có chiều cao nền <code>H₀ = 120 cm</code>; cứ thêm <code>1</code> alen trội bất kỳ (<code>A</code>, <code>B</code> hoặc <code>D</code>) chiều cao tăng thêm <code>Δh = 10 cm</code> ⇒ hàm chiều cao theo tổng số alen trội <code>k</code> (<code>0 ≤ k ≤ 6</code>) là <code>H(k) = 120 + 10k (cm)</code>.</li>
  <li><b>Sơ đồ lai từ <code>P</code> đến <code>F₂</code>:</b> Thế hệ <code>P</code> lai cây cao nhất thuần chủng <code>AABBDD</code> (<code>k = 6</code>, cao <code>180 cm</code>) với cây thấp nhất <code>aabbdd</code> (<code>k = 0</code>, cao <code>120 cm</code>) thu được <code>F₁: 100% AaBbDd</code>. Cho <code>F₁</code> tự thụ phấn: <code>AaBbDd × AaBbDd → F₂</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Đưa bài toán về việc tính tỉ lệ cá thể ở đời <code>F₂</code> (từ phép lai <code>AaBbDd × AaBbDd</code>) mang đúng số lượng alen trội <code>k</code> sao cho <code>H(k) = 150 cm</code>.</p>

<p><b>Bước 2 (Chứng minh quy luật phân phối nhị thức C(2n, k) / 4<sup>n</sup> cho phép tự thụ phấn đa gen):</b></p>
<p>Trong phép lai <code>AaBbDd × AaBbDd</code>, giao tử đực mang <code>3</code> vị trí locus (<code>A/a</code>, <code>B/b</code>, <code>D/d</code>) và giao tử cái cũng mang <code>3</code> vị trí locus tương ứng, hợp lại thành <code>2n = 6</code> vị trí alen độc lập trong hợp tử <code>F₂</code>. Tại mỗi một vị trí trong <code>6</code> vị trí đó, xác suất nhận được alen trội là <code>p = 1/2</code> và nhận được alen lặn là <code>q = 1/2</code>. Theo công thức xác suất nhị thức Bernoulli, tỉ lệ hợp tử mang đúng <code>k</code> alen trội (và <code>2n − k</code> alen lặn) ở <code>F₂</code> là:</p>
<div class="math-block">k = <span class="m-frac"><span class="num">H − H₀</span><span class="den">Δh</span></span> &nbsp;;&nbsp; P(k alen trội) = C(2n, k) × <span class="m-frac"><span class="num">1</span><span class="den">2<sup>2n</sup></span></span> = <span class="m-frac"><span class="num">C(2n, k)</span><span class="den">4<sup>n</sup></span></span></div>
<ul>
  <li><code>C(2n, k) = (2n)! ÷ [k! × (2n − k)!]</code>: số cách chọn <code>k</code> vị trí mang alen trội trong tổng số <code>2n</code> vị trí alen của hợp tử.</li>
  <li><code>4<sup>n</sup> = 2<sup>2n</sup></code>: tổng số kiểu tổ hợp giao tử đồng khả năng ở <code>F₂</code> (với <code>n = 3</code> thì <code>2³ × 2³ = 8 × 8 = 64</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức tổ hợp tổng quát <code>P(k) = C(6, k) ÷ 64</code> cho phép tự thụ phấn dị hợp <code>3</code> cặp gen cộng gộp.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số rút gọn phân số tối giản):</b></p>
<p>Thay <code>H = 150 cm</code>, <code>H₀ = 120 cm</code>, <code>Δh = 10 cm</code> và <code>2n = 6</code> vào hệ thức để tính tuần tự <code>k</code>, <code>C(6, 3)</code> và tỉ lệ <code>P(Cao 150 cm)</code>:</p>
<div class="math-block">k = <span class="m-frac"><span class="num">150 − 120</span><span class="den">10</span></span> = <span class="m-frac"><span class="num">30</span><span class="den">10</span></span> = 3 (alen trội)<br/>C(6, 3) = <span class="m-frac"><span class="num">6 × 5 × 4</span><span class="den">1 × 2 × 3</span></span> = <span class="m-frac"><span class="num">120</span><span class="den">6</span></span> = 20 &nbsp;;&nbsp; 4³ = 64<br/>P(Cao 150 cm) = <span class="m-frac"><span class="num">20</span><span class="den">64</span></span> = <span class="m-frac"><span class="num">20 ÷ 4</span><span class="den">64 ÷ 4</span></span> = <span class="m-frac"><span class="num">5</span><span class="den">16</span></span></div>
<p>✅ <b>Chốt Bước 3:</b> Tỉ lệ cây ngô có chiều cao đúng bằng <code>150 cm</code> ở đời <code>F₂</code> là <code>5/16</code>.</p>

<p><b>Bước 4 (Kiểm chứng bằng tổng toàn bộ phân bố chuông Gauss trên hàng bậc 6 Tam giác Pascal &amp; Kết luận):</b></p>
<p>Liệt kê đầy đủ tỉ lệ của cả <code>7</code> mức chiều cao có thể có ở <code>F₂</code> theo hàng bậc 6 của Tam giác Pascal (<code>C(6, 0)</code> đến <code>C(6, 6)</code>): <code>120 cm (1/64)</code>, <code>130 cm (6/64)</code>, <code>140 cm (15/64)</code>, <code>150 cm (20/64)</code>, <code>160 cm (15/64)</code>, <code>170 cm (6/64)</code>, <code>180 cm (1/64)</code>. Cộng toàn bộ không gian mẫu: <code>(1 + 6 + 15 + 20 + 15 + 6 + 1) ÷ 64 = 64/64 = 1</code>! Hơn nữa, mức <code>150 cm</code> nằm chính tâm đối xứng của dãy <code>[120 cm .. 180 cm]</code> nên đạt đỉnh xác suất cực đại <code>20/64 = 5/16</code> là hoàn toàn hợp quy luật thống kê sinh học. Vậy đáp số chính xác là <code>5/16</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phân hoạch trực tiếp các họ kiểu gen Mendel mang tổng cộng 3 alen trội không dùng công thức tổ hợp):</b></p>
<p>Xét từng cặp gen trong <code>(Aa × Aa)(Bb × Bb)(Dd × Dd)</code>: mỗi cặp gen ở <code>F₂</code> có thể nhận <code>2</code> alen trội (đồng hợp trội <code>1/4</code>), <code>1</code> alen trội (dị hợp <code>2/4</code>) hoặc <code>0</code> alen trội (đồng hợp lặn <code>1/4</code>). Để tổng số alen trội của cả 3 cặp bằng <code>3</code>, chỉ có đúng <b>hai cách phân tích số <code>3</code> thành tổng của 3 số tự nhiên thuộc <code>{0, 1, 2}</code></b> là <code>3 = 1 + 1 + 1</code> và <code>3 = 2 + 1 + 0</code>!</p>

<p><b>Bước 2 (Tính xác suất của hai họ kiểu gen rồi cộng tổng):</b></p>
<ul>
  <li><b>Họ kiểu gen thứ nhất <code>(1 + 1 + 1)</code> — Dị hợp cả 3 cặp gen:</b> Chỉ có duy nhất <code>1</code> kiểu gen là <code>AaBbDd</code>, chiếm tỉ lệ <code>(2/4) × (2/4) × (2/4) = 8/64</code>.</li>
  <li><b>Họ kiểu gen thứ hai <code>(2 + 1 + 0)</code> — Gồm 1 cặp đồng hợp trội, 1 cặp dị hợp, 1 cặp đồng hợp lặn:</b> Có <code>3! = 6</code> kiểu gen hoán vị vai trò giữa 3 locus (<code>AABbdd, AAbbDd, AaBBdd, aaBBDd, AabbDD, aaBbDD</code>); mỗi kiểu gen chiếm <code>(1/4) × (2/4) × (1/4) = 2/64</code>, nên cả họ chiếm <code>6 × (2/64) = 12/64</code>.</li>
</ul>
<div class="math-block">P(Cao 150 cm) = P(Họ 1+1+1) + P(Họ 2+1+0) = <span class="m-frac"><span class="num">8</span><span class="den">64</span></span> + <span class="m-frac"><span class="num">12</span><span class="den">64</span></span> = <span class="m-frac"><span class="num">20</span><span class="den">64</span></span> = <span class="m-frac"><span class="num">5</span><span class="den">16</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p>Khi hai bên bố mẹ đối xứng (như <code>AaBbDd × AaBbDd</code>), <b>Cách 1</b> dùng tổ hợp nhị thức <code>C(6, 3) ÷ 64</code> cho kết quả nhanh gấp 4 lần. Nhưng <b>Cách 2</b> (phân hoạch họ kiểu gen) lại là chìa khóa duy nhất giải được hai dạng câu hỏi hóc búa hơn trong đề Chuyên KHTN / Lomonosov: (1) <i>"Ở F₂ có bao nhiêu kiểu gen khác nhau cùng quy định chiều cao 150 cm?"</i> (đọc ngay từ Cách 2: <code>1 + 6 = 7</code> kiểu gen!) và (2) các phép lai lệch không đối xứng như <code>AaBbDd × AABbdd</code>!</p>`,
      finalAnswerHtml: 'Tỉ lệ cây ngô cao <code>150 cm</code> ở đời <code>F₂</code> là <code>5/16</code>.',
      answerCalcHtml: '<code>k = (150 − 120) ÷ 10 = 3 alen trội trong 2n = 6 vị trí alen ⇒ P(Cao 150 cm) = C(6, 3) ÷ 4³ = 20 ÷ 64 = 5/16</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng hàng bậc 6 Tam giác Pascal (từ <code>0</code> đến <code>6</code> alen trội): <code>(1 + 6 + 15 + 20 + 15 + 6 + 1) ÷ 64 = 64/64 = 1</code>; khớp với tổng 2 họ kiểu gen <code>8/64 (AaBbDd) + 12/64 (6 kiểu gen 2 trội – 1 dị – 1 lặn) = 20/64 = 5/16</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Nhầm số vị trí alen trong hợp tử lưỡng bội là n = 3 thay vì 2n = 6):</b> Thấy <code>3</code> cặp gen liền viết <code>C(3, 3) ÷ 2³ = 1/8</code> (quên rằng <code>C(3, k) ÷ 2³</code> là phân bố alen trong <i>giao tử đơn bội</i> hoặc phép lai phân tích, còn hợp tử <code>F₂</code> có tới <code>6</code> alen!).</li><li><b>Bẫy 2 (Đếm thiếu các hoán vị kiểu gen nếu giải thủ công không dùng tổ hợp):</b> Nhớ được kiểu gen <code>AaBbDd (8/64)</code> nhưng chỉ đếm <code>3</code> kiểu gen dạng <code>AABbdd</code> thay vì <code>3! = 6</code> kiểu gen (dẫn tới đáp số sai <code>14/64 = 7/32</code>).</li><li><b>Bẫy 3 (Quên tối giản phân số trước khi điền đáp án):</b> Để nguyên <code>20/64</code> hoặc <code>10/32</code> thay vì rút gọn chia cả tử và mẫu cho <code>4</code> về <code>5/16</code>.</li></ul>`
    },

    exam4: {
      title: 'Phối Hợp Gen Trên NST Thường Với Gen Liên Kết Giới Tính X Ở Ruồi Giấm Morgan',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP, USABO Open & Singapore SJBO',
      twistSummary: 'Phối hợp quy luật Mendel trên NST thường (Aa × Aa) với sự di truyền chéo trên NST giới tính X của Thomas Hunt Morgan (XᵂXʷ × XᵂY).',
      answerUnit: '%',
      answerTolerance: {"value":18.75,"relTol":0.005,"absTol":0.02},
      answerPlaceholder: 'Nhập tỉ lệ % ruồi đực thân xám, mắt trắng ở F₁...',
      acceptedAnswers: ['18.75', '18,75'],
      statementHtml: `<p>Ở ruồi giấm (*Drosophila melanogaster*, con cái có cặp NST giới tính <code>XX</code>, con đực có cặp NST giới tính <code>XY</code>): xét gen thứ nhất nằm trên NST thường có alen <code>A</code> quy định thân xám trội hoàn toàn so với alen <code>a</code> quy định thân đen; xét gen thứ hai nằm trên vùng không tương đồng của NST giới tính <code>X</code> (không có alen tương ứng trên <code>Y</code>) có alen <code>W</code> quy định mắt đỏ trội hoàn toàn so với alen <code>w</code> quy định mắt trắng. Đem giao phối ruồi cái thân xám, mắt đỏ có kiểu gen <code>Aa X<sup>W</sup>X<sup>w</sup></code> với ruồi đực thân xám, mắt đỏ có kiểu gen <code>Aa X<sup>W</sup>Y</code> thu được đời con <code>F₁</code>.</p><p>Tính tỉ lệ phần trăm (<code>%</code>) cá thể <b>ruồi đực thân xám, mắt trắng</b> trong <b>tổng số ruồi con thu được ở <code>F₁</code></b>.</p>`,
      hints: [
        'Cặp NST thường và cặp NST giới tính phân ly hoàn toàn độc lập với nhau trong giảm phân, nên ta tách thành hai phép lai riêng rẽ!',
        'Xét tính trạng màu thân trên NST thường: <code>Aa × Aa</code> cho tỉ lệ thân xám (<code>A–</code>) bằng bao nhiêu?',
        'Xét tính trạng màu mắt và giới tính: <code>X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y</code> tạo ra <code>4</code> tổ hợp đồng khả năng <code>(1/4 X<sup>W</sup>X<sup>W</sup> : 1/4 X<sup>W</sup>X<sup>w</sup> : 1/4 X<sup>W</sup>Y : 1/4 X<sup>w</sup>Y)</code> — ruồi đực mắt trắng chiếm mấy phần trong tổng số con?'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Năm 1910, Thomas Hunt Morgan khám phá ra quy luật di truyền liên kết giới tính nhờ quan sát đột biến mắt trắng trên ruồi giấm <i>Drosophila melanogaster</i> (<code>♀ XX, ♂ XY</code>): vì gen màu mắt (<code>W</code> đỏ > <code>w</code> trắng) nằm trên vùng không tương đồng của NST <code>X</code> mà không có alen tương ứng trên NST <code>Y</code>, con đực chỉ cần nhận <b><code>1</code> alen lặn duy nhất <code>X<sup>w</sup></code> từ mẹ</b> cùng với NST <code>Y</code> từ bố là đã biểu hiện ngay kiểu hình mắt trắng (trạng thái <b>bán hợp tử — hemizygous <code>X<sup>w</sup>Y</code></b>), trong khi mọi con cái trong phép lai <code>♀ X<sup>W</sup>X<sup>w</sup> × ♂ X<sup>W</sup>Y</code> đều nhận <code>X<sup>W</sup></code> từ bố nên <code>100%</code> mắt đỏ! Khi phối hợp thêm cặp gen màu thân (<code>A</code> xám > <code>a</code> đen) nằm trên NST thường, hai cặp NST này phân ly độc lập hoàn toàn. Cái bẫy nguy hiểm nhất ở đây là <b>nhân trùng hai lần hệ số giới tính <code>1/2</code></b> hoặc chia nhầm mẫu số cho riêng giới đực!</p><ol><li><b>Mở khóa 1 (Tách riêng phép lai tính trạng màu thân trên NST thường):</b> Phép lai <code>Aa × Aa</code> cho tỉ lệ thân xám (<code>A–</code>) bằng <code>3/4</code> (<code>75%</code>), phân bố đều ở cả hai giới.</li><li><b>Mở khóa 2 (Giải khung lai giới tính cho màu mắt trên tổng số con F₁):</b> Phép lai <code>♀ X<sup>W</sup>X<sup>w</sup> × ♂ X<sup>W</sup>Y</code> sinh ra <code>4</code> tổ hợp đồng khả năng <code>(1/4 X<sup>W</sup>X<sup>W</sup> : 1/4 X<sup>W</sup>X<sup>w</sup> : 1/4 X<sup>W</sup>Y : 1/4 X<sup>w</sup>Y)</code>, trong đó cá thể <b>đực mắt trắng (<code>X<sup>w</sup>Y</code>) chiếm đúng <code>1/4</code> tổng số ruồi <code>F₁</code></b> (con số <code>1/4</code> này ĐÃ BAO GỒM xác suất giới tính đực!).</li><li><b>Mở khóa 3 (Nhân hai biến cố độc lập và quy đổi phần trăm):</b> Tích <code>(3/4) × (1/4) = 3/16 = 18,75%</code> tổng số ruồi <code>F₁</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác định vị trí hai locus gen &amp; Không gian mẫu cần tính):</b></p>
<ul>
  <li><b>Cơ chế xác định giới tính ở ruồi giấm:</b> Con cái đồng giao tử <code>XX</code>, con đực dị giao tử <code>XY</code>.</li>
  <li><b>Locus 1 (trên NST thường):</b> Alen <code>A</code> quy định thân xám trội hoàn toàn so với alen <code>a</code> quy định thân đen.</li>
  <li><b>Locus 2 (trên vùng không tương đồng của NST <code>X</code>, không có alen trên <code>Y</code>):</b> Alen <code>W</code> quy định mắt đỏ trội hoàn toàn so với alen <code>w</code> quy định mắt trắng.</li>
  <li><b>Phép lai &amp; yêu cầu không gian mẫu:</b> <code>P: ♀ Aa X<sup>W</sup>X<sup>w</sup> × ♂ Aa X<sup>W</sup>Y → F₁</code>. Cần tính tỉ lệ phần trăm cá thể <b>ruồi đực thân xám, mắt trắng</b> (tập kiểu gen <code>A– X<sup>w</sup>Y</code>) tính trên <b>tổng số ruồi con thu được ở <code>F₁</code> (gồm cả đực và cái)</b>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khẳng định cặp NST thường mang <code>(A, a)</code> và cặp NST giới tính <code>(X, Y)</code> phân ly hoàn toàn độc lập; không gian mẫu là <code>100%</code> tổng số cá thể <code>F₁</code>.</p>

<p><b>Bước 2 (Thiết lập sơ đồ phân ly riêng rẽ cho cặp NST thường và cặp NST giới tính):</b></p>
<p>Áp dụng định luật phân ly độc lập của hai cặp NST khác nhau:</p>
<ul>
  <li><b>Xét sự di truyền màu thân (trên NST thường):</b> <code>Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa</code> ⇒ xác suất kiểu hình thân xám là <code>P(A–) = 3/4</code>, thân đen là <code>P(aa) = 1/4</code>.</li>
  <li><b>Xét sự di truyền màu mắt gắn liền giới tính (trên cặp <code>XX, XY</code>):</b> Ruồi cái <code>X<sup>W</sup>X<sup>w</sup></code> tạo giao tử <code>(1/2 X<sup>W</sup> : 1/2 X<sup>w</sup>)</code>; ruồi đực <code>X<sup>W</sup>Y</code> tạo giao tử <code>(1/2 X<sup>W</sup> : 1/2 Y)</code>. Tổ hợp tự do tạo <code>4</code> nhóm hợp tử đồng khả năng trên tổng đời con:</li>
</ul>
<div class="math-block">X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y → <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>W</sup>X<sup>W</sup> (♀ đỏ) : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>W</sup>X<sup>w</sup> (♀ đỏ) : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>W</sup>Y (♂ đỏ) : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>w</sup>Y (♂ trắng)<br/>⇒ P(♂ Thân xám, mắt trắng trên tổng F₁) = P(A–) × P(X<sup>w</sup>Y)</div>
<p>✅ <b>Chốt Bước 2:</b> Trên tổng số ruồi <code>F₁</code>, xác suất bắt gặp tổ hợp đực mắt trắng <code>X<sup>w</sup>Y</code> là <code>1/4</code> (đã hàm chứa cả điều kiện giới tính đực lẫn kiểu hình mắt trắng).</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Đổi sang đơn vị phần trăm):</b></p>
<p>Thay <code>P(A–) = 3/4</code> và <code>P(X<sup>w</sup>Y) = 1/4</code> vào công thức tích hai biến cố độc lập:</p>
<div class="math-block">P(A– X<sup>w</sup>Y) = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span><br/>% (♂ Thân xám, mắt trắng) = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span> × 100% = 0,1875 × 100% = 18,75%</div>
<p>Trong nhóm <code>3/16</code> ruồi đực thân xám, mắt trắng này gồm <code>1/16 AA X<sup>w</sup>Y</code> và <code>2/16 Aa X<sup>w</sup>Y</code>.</p>
<p>✅ <b>Chốt Bước 3:</b> Cá thể ruồi đực thân xám, mắt trắng chiếm đúng <code>18,75%</code> tổng số ruồi con ở <code>F₁</code>.</p>

<p><b>Bước 4 (Kiểm chứng bảng phân bố toàn diện cả 6 lớp Giới tính – Kiểu hình ở F₁ &amp; Kết luận):</b></p>
<p>Kiểm tra tổng phần trăm toàn bộ các lớp cá thể xuất hiện ở <code>F₁</code>: (1) Ruồi cái thân xám, mắt đỏ <code>A– X<sup>W</sup>X<sup>–</sup> = (3/4)×(2/4) = 6/16 = 37,50%</code>; (2) Ruồi đực thân xám, mắt đỏ <code>A– X<sup>W</sup>Y = (3/4)×(1/4) = 3/16 = 18,75%</code>; (3) Ruồi đực thân xám, mắt trắng <code>A– X<sup>w</sup>Y = 3/16 = 18,75%</code>; (4) Ruồi cái thân đen, mắt đỏ <code>aa X<sup>W</sup>X<sup>–</sup> = (1/4)×(2/4) = 2/16 = 12,50%</code>; (5) Ruồi đực thân đen, mắt đỏ <code>aa X<sup>W</sup>Y = (1/4)×(1/4) = 1/16 = 6,25%</code>; (6) Ruồi đực thân đen, mắt trắng <code>aa X<sup>w</sup>Y = (1/4)×(1/4) = 1/16 = 6,25%</code> (không có ruồi cái mắt trắng: <code>0%</code>). Cộng toàn bộ: <code>37,50% + 18,75% + 18,75% + 12,50% + 6,25% + 6,25% = 100,00%</code>! Vậy đáp số chính xác là <code>18,75%</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp không gian giao tử hai cặp NST trực tiếp 4 trứng × 4 tinh trùng = 16 ô):</b></p>
<p>Để tránh tuyệt đối mọi nhầm lẫn về hệ số giới tính <code>1/2</code> hay <code>1/4</code>, ta liệt kê thẳng các loại giao tử hai cặp NST đồng khả năng của bố và mẹ: ruồi cái <code>♀ Aa X<sup>W</sup>X<sup>w</sup></code> giảm phân tạo <code>4</code> loại trứng bằng nhau <code>{1/4 A X<sup>W</sup>, 1/4 A X<sup>w</sup>, 1/4 a X<sup>W</sup>, 1/4 a X<sup>w</sup>}</code>; ruồi đực <code>♂ Aa X<sup>W</sup>Y</code> giảm phân tạo <code>4</code> loại tinh trùng bằng nhau <code>{1/4 A X<sup>W</sup>, 1/4 A Y, 1/4 a X<sup>W</sup>, 1/4 a Y}</code>.</p>

<p><b>Bước 2 (Đếm trực tiếp số ô giao thoa sinh ra hợp tử A– X<sup>w</sup>Y trên khung Punnett 16 ô):</b></p>
<p>Trong bảng <code>4 × 4 = 16</code> ô tổ hợp đồng khả năng (mỗi ô chiếm đúng <code>1/16</code> tổng số ruồi <code>F₁</code>), hợp tử <code>A– X<sup>w</sup>Y</code> chỉ hình thành khi trứng mang <code>X<sup>w</sup></code> (<code>2</code> loại trứng: <code>A X<sup>w</sup>, a X<sup>w</sup></code>) gặp tinh trùng mang <code>Y</code> (<code>2</code> loại tinh trùng: <code>A Y, a Y</code>) trừ đi cặp lặn cả hai bên <code>(a X<sup>w</sup> × a Y = aa X<sup>w</sup>Y)</code>:</p>
<div class="math-block">Số ô (A– X<sup>w</sup>Y) = 2 × 2 − 1 = 3 ô &nbsp;(gồm: AA X<sup>w</sup>Y, Aa X<sup>w</sup>Y, aA X<sup>w</sup>Y)<br/>⇒ % (♂ Thân xám, mắt trắng) = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span> × 100% = 18,75%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> (tách tích từng cặp NST) giải cực nhanh cho bài toán nhiều cặp NST thường + <code>1</code> cặp NST giới tính. Trong khi đó, tư duy ghép trực tiếp giao tử mang <code>X<sup>w</sup></code> với giao tử mang <code>Y</code> của <b>Cách 2</b> là nền tảng sống còn khi bước lên Cấp độ 3 với bài toán <b>hai gen cùng liên kết và hoán vị trên NST giới tính <code>X</code></b> (ví dụ <code>X<sup>AB</sup>X<sup>ab</sup> × X<sup>Ab</sup>Y</code>), đồng thời giúp kiểm soát rõ ràng không bao giờ nhân dư <code>1/2</code>!</p>`,
      finalAnswerHtml: 'Ruồi đực thân xám, mắt trắng chiếm <code>18,75%</code> (<code>3/16</code>) tổng số ruồi <code>F₁</code>.',
      answerCalcHtml: '<code>NST thường (Aa × Aa) cho P(A–) = 3/4; NST giới tính (X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y) cho P(X<sup>w</sup>Y) = 1/4 trên tổng F₁ ⇒ P = (3/4) × (1/4) = 3/16 = 18,75%</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng tỉ lệ 4 kiểu hình chung ở <code>F₁</code>: Xám – Đỏ <code>9/16 (56,25%)</code> + Xám – Trắng (toàn bộ là đực) <code>3/16 (18,75%)</code> + Đen – Đỏ <code>3/16 (18,75%)</code> + Đen – Trắng (toàn bộ là đực) <code>1/16 (6,25%)</code> = <code>100%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Nhân trùng hai lần xác suất giới tính đực 1/2):</b> Đã lấy <code>P(X<sup>w</sup>Y) = 1/4</code> nhưng thấy chữ "ruồi đực" trong câu hỏi lại nhân thêm <code>1/2</code> một lần nữa thành <code>(3/4) × (1/4) × (1/2) = 3/32</code> (dẫn tới đáp số sai một nửa là <code>9,375%</code>).</li><li><b>Bẫy 2 (Đổi nhầm mẫu số từ "tổng số ruồi F₁" sang "trong số các ruồi đực ở F₁"):</b> Tính xác suất mắt trắng trong riêng giới đực là <code>1/2</code> rồi nhân <code>(3/4) × (1/2)</code> (dẫn tới đáp số sai gấp đôi là <code>37,5%</code>).</li><li><b>Bẫy 3 (Quên đối chiếu kiểu NST giới tính khi đề đổi loài sinh vật):</b> Ở ruồi giấm và thú thì con đực là <code>XY</code>; nhưng nếu đề thi ĐHSP / USABO đổi sang <b>gà, chim, bướm, tằm</b> thì con đực là <code>ZZ (XX)</code> còn con cái mới là <code>ZW (XY)</code>!</li></ul>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 205: PHÂN TÍCH CÂY PHẢ HỆ NGƯỜI & XÁC SUẤT SINH CON DI TRUYỀN
     ======================================================================== */
  {
    id: 205,
    grade: 2,
    domain: 'gen',
    curriculumRank: 5,
    traditions: ['vn', 'us'],
    topic: 'Dạng 5: Biện Luận Quy Luật Cây Phả Hệ Người, Xác Suất Mang Gen Dị Hợp & Tư Vấn Di Truyền',
    shortTitle: 'Phân Tích Cây Phả Hệ Người & Xác Suất Sinh Con Mang Bệnh Di Truyền',
    title: 'Phả Hệ Bệnh Bạch Tạng Lặn NST Thường Khi Cả Vợ Và Chồng Đều Có Em Ruột Mắc Bệnh',
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, ĐHSP & Hà Nội – Amsterdam',
    stars: 4,
    vizId: 'bio_205_pedigree',
    vizTitle: 'Cây Phả Hệ 3 Thế Hệ (I → II → III) & Máy Tính Xác Suất Mang Gen Bệnh',
    vizGuideHtml: 'Bấm vào từng cá thể trên cây phả hệ (<code>I-1..III-1</code>) hoặc chuyển chế độ bệnh trên NST thường / NST giới tính <code>X</code> để soi phân bố xác suất kiểu gen.',
    answerUnit: '',
    answerPlaceholder: 'Nhập xác suất sinh con gái bị bạch tạng (phân số tối giản a/b)...',
    acceptedAnswers: ['1/18'],
    statementHtml: `<p>Ở người, bệnh bạch tạng do một alen lặn <code>a</code> nằm trên nhiễm sắc thể thường quy định; alen trội <code>A</code> quy định da và tóc có sắc tố melanin bình thường. Khảo sát phả hệ của hai gia đình không có quan hệ họ hàng với nhau:</p><p>• <b>Gia đình bên chồng:</b> Bố mẹ chồng (<code>I-1</code> và <code>I-2</code>) đều có da bình thường, nhưng sinh được một người em gái (<code>II-1</code>) mắc bệnh bạch tạng và người chồng (<code>II-2</code>) có da bình thường.<br/>• <b>Gia đình bên vợ:</b> Bố mẹ vợ (<code>I-3</code> và <code>I-4</code>) đều có da bình thường, nhưng sinh được người vợ (<code>II-3</code>) có da bình thường và một người em trai (<code>II-4</code>) mắc bệnh bạch tạng.</p><p>Cặp vợ chồng <code>II-2</code> và <code>II-3</code> đến phòng tư vấn di truyền trước khi sinh đứa con đầu lòng (<code>III-1</code>).</p><p>Tính xác suất để đứa con đầu lòng của họ là một <b>bé gái mắc bệnh bạch tạng</b> (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>`,
    hints: [
      'Bố mẹ bình thường sinh ra con bị bệnh lặn (<code>aa</code>) chứng tỏ cả hai bố mẹ đều chắc chắn có kiểu gen dị hợp <code>Aa × Aa</code>!',
      'Người chồng <code>II-2</code> và người vợ <code>II-3</code> đều có kiểu hình da bình thường (đã loại trừ kiểu gen <code>aa</code>!), vậy xác suất mỗi người mang kiểu gen dị hợp <code>Aa</code> là <code>2/3</code> (không phải <code>2/4</code>!).',
      'Con đầu lòng chỉ bị bệnh bạch tạng khi <b>đồng thời</b> xảy ra: Chồng là <code>Aa</code> (<code>2/3</code>) × Vợ là <code>Aa</code> (<code>2/3</code>) × Hai người truyền <code>aa</code> (<code>1/4</code>) × Đứa trẻ mang giới tính nữ (<code>1/2</code>).'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Cốt lõi của mọi bài toán Tư vấn Di truyền trên Cây Phả hệ Người nằm ở phép <b>cập nhật xác suất có điều kiện khi đã quan sát thấy kiểu hình thực tế</b>! Ở một phép lai Mendel giữa hai bố mẹ dị hợp <code>Aa × Aa</code>, trước khi đứa trẻ chào đời, phân bố xác suất tiền nghiệm của hợp tử là <code>1/4 AA : 2/4 Aa : 1/4 aa</code>. Nhưng đối với người chồng <code>II-2</code> (và người vợ <code>II-3</code>), họ đã trưởng thành và bác sĩ quan sát trực tiếp thấy họ <b>có làn da sắc tố melanin bình thường (tức chắc chắn <code>≠ aa</code>!)</b>. Khi ô <code>1/4 aa</code> bị xóa bỏ khỏi không gian mẫu, chỉ còn lại <code>3</code> phần đồng khả năng <code>(1 AA : 2 Aa)</code>, nên xác suất người chồng mang gen dị hợp <code>Aa</code> bắt buộc phải là <b><code>2/3</code> (chứ tuyệt đối không phải <code>2/4 = 1/2</code>!)</b>. Cuối cùng, vì gen bạch tạng nằm trên NST thường nên sự kiện mắc bệnh và sự kiện sinh con gái độc lập hoàn toàn với nhau!</p><ol><li><b>Mở khóa 1 (Chốt cứng kiểu gen Aa × Aa của cả hai cặp ông bà thế hệ I):</b> Bố mẹ bình thường sinh con bị bệnh bạch tạng (<code>II-1 = aa</code> và <code>II-4 = aa</code>) chứng tỏ cả <code>4</code> người ở thế hệ I (<code>I-1, I-2, I-3, I-4</code>) đều chắc chắn <code>100%</code> mang kiểu gen dị hợp <code>Aa</code>.</li><li><b>Mở khóa 2 (Xác định phân bố xác suất có điều kiện 2/3 Aa cho chồng II-2 và vợ II-3):</b> Cả <code>II-2</code> và <code>II-3</code> đều có kiểu hình bình thường sinh ra từ <code>Aa × Aa</code> nên mỗi người độc lập có xác suất mang gen bệnh là <code>P(Aa) = 2/3</code>.</li><li><b>Mở khóa 3 (Nhân chuỗi 4 điều kiện độc lập cho đứa con đầu lòng III-1):</b> Để sinh bé gái bị bạch tạng cần đồng thời: chồng là <code>Aa (2/3)</code> × vợ là <code>Aa (2/3)</code> × truyền tổ hợp <code>aa (1/4)</code> × giới tính nữ <code>(1/2)</code> = <code>1/18</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Xác suất kiểu gen bố mẹ ★',
        title: 'Biện luận từ thế hệ I xuống phân bố có điều kiện (1/3 AA : 2/3 Aa) ở thế hệ II rồi nhân xác suất sinh con',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt cây phả hệ 3 thế hệ &amp; Chốt cứng kiểu gen chắc chắn 100% ở Thế hệ I):</b></p>
<ul>
  <li><b>Quy luật bệnh di truyền:</b> Bệnh bạch tạng do alen lặn <code>a</code> nằm trên <b>NST thường</b> quy định; alen trội <code>A</code> quy định da bình thường (sự di truyền bệnh hoàn toàn độc lập với cặp NST giới tính <code>XX / XY</code>).</li>
  <li><b>Phân tích gia đình bên chồng (không họ hàng với bên vợ):</b> Ông bà nội <code>I-1</code> và <code>I-2</code> đều bình thường (<code>A–</code>) nhưng sinh con gái <code>II-1</code> bị bạch tạng (<code>aa</code>). Để sinh con <code>aa</code>, mỗi người bố và mẹ phải truyền <code>1</code> alen <code>a</code> ⇒ chốt chắc chắn <code>100%</code>: <code>I-1 = Aa</code> và <code>I-2 = Aa</code>.</li>
  <li><b>Phân tích gia đình bên vợ:</b> Ông bà ngoại <code>I-3</code> và <code>I-4</code> đều bình thường (<code>A–</code>) nhưng sinh con trai <code>II-4</code> bị bạch tạng (<code>aa</code>) ⇒ chốt chắc chắn <code>100%</code>: <code>I-3 = Aa</code> và <code>I-4 = Aa</code>.</li>
  <li><b>Mục tiêu tư vấn di truyền:</b> Tính xác suất đứa con đầu lòng <code>III-1</code> của cặp vợ chồng bình thường <code>II-2 × II-3</code> là <b>bé gái mắc bệnh bạch tạng</b>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khóa cứng cả hai phép lai ở thế hệ ông bà (<code>I-1 × I-2</code> và <code>I-3 × I-4</code>) đều là <code>Aa × Aa</code>.</p>

<p><b>Bước 2 (Tính xác suất có điều kiện mang gen dị hợp của chồng II-2, vợ II-3 &amp; Lập công thức sinh con):</b></p>
<p>Từ phép lai <code>Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa</code>, nhóm cá thể có kiểu hình da bình thường (<code>A–</code>) chiếm <code>3/4</code> (gồm <code>1/4 AA</code> và <code>2/4 Aa</code>). Vì cả người chồng <code>II-2</code> lẫn người vợ <code>II-3</code> đều đã được quan sát có da bình thường (loại trừ hoàn toàn trường hợp <code>aa</code>), xác suất có điều kiện để mỗi người mang kiểu gen dị hợp <code>Aa</code> là:</p>
<div class="math-block">P(II-2 = Aa | A–) = <span class="m-frac"><span class="num">2/4</span><span class="den">3/4</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> &nbsp;;&nbsp; P(II-3 = Aa | A–) = <span class="m-frac"><span class="num">2/4</span><span class="den">3/4</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span></div>
<p>Để đứa con đầu lòng <code>III-1</code> mắc bệnh bạch tạng (<code>aa</code>), điều kiện cần và đủ về kiểu gen bố mẹ là <b>cả chồng <code>II-2</code> và vợ <code>II-3</code> đều phải là <code>Aa</code></b> (vì nếu một trong hai người là <code>AA</code> thì xác suất sinh con <code>aa</code> bằng <code>0</code>!). Khi cả hai cùng là <code>Aa</code>, xác suất sinh con <code>aa</code> là <code>1/4</code>, và xác suất đứa trẻ là con gái là <code>1/2</code>:</p>
<div class="math-block">P(III-1 là bé gái bạch tạng) = P(II-2 = Aa) × P(II-3 = Aa) × P(aa | Aa × Aa) × P(♀)</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập tích 4 xác suất thành phần độc lập cho biến cố sinh con đầu lòng vừa là nữ vừa đồng hợp lặn <code>aa</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số rút gọn phân số tối giản):</b></p>
<p>Thay từng giá trị xác suất đã chứng minh ở Bước 2 vào biểu thức:</p>
<div class="math-block">P(III-1 bị bạch tạng aa) = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">36</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">9</span></span><br/>P(III-1 là bé gái bạch tạng) = <span class="m-frac"><span class="num">1</span><span class="den">9</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">18</span></span></div>
<p>Phân số <code>1/18</code> có tử số bằng <code>1</code> nên đã tối giản tuyệt đối.</p>
<p>✅ <b>Chốt Bước 3:</b> Xác suất để đứa con đầu lòng của cặp vợ chồng là một bé gái mắc bệnh bạch tạng bằng <code>1/18</code>.</p>

<p><b>Bước 4 (Kiểm chứng bảng phân hoạch đầy đủ 4 kết cục của đứa con đầu lòng III-1 &amp; Kết luận):</b></p>
<p>Ta kiểm tra tổng xác suất của toàn bộ <code>4</code> kết cục xung khắc đôi một có thể xảy ra ở lần sinh con đầu lòng <code>III-1</code>: xác suất con mắc bệnh bạch tạng là <code>1/9</code> (chia đều thành Bé trai bạch tạng <code>= 1/18</code> và Bé gái bạch tạng <code>= 1/18</code>); xác suất con có da bình thường là <code>1 − 1/9 = 8/9</code> (chia đều thành Bé trai bình thường <code>= 8/18</code> và Bé gái bình thường <code>= 8/18</code>). Cộng cả <code>4</code> kết cục: <code>1/18 + 1/18 + 8/18 + 8/18 = 18/18 = 1</code>! Vậy kết quả chính xác 100% là <code>1/18</code>.</p>`
      },
      {
        tab: 'Cách 2: Tần số truyền giao tử lặn q',
        title: 'Tính trực tiếp xác suất truyền một giao tử lặn a của từng bên bố và mẹ cho bài toán 1 người con',
        bodyHtml: `<p><b>Bước 1 (Tính xác suất truyền giao tử mang alen bệnh a của người chồng II-2 và người vợ II-3):</b></p>
<p>Xét riêng quá trình phát sinh giao tử của người chồng <code>II-2</code> mang phân bố kiểu gen <code>(1/3 AA : 2/3 Aa)</code>: nếu chồng là <code>AA</code> thì tạo <code>0</code> giao tử <code>a</code>; nếu chồng là <code>Aa</code> (xác suất <code>2/3</code>) thì giảm phân tạo <code>1/2</code> giao tử <code>a</code>. Vậy xác suất tổng hợp để một tinh trùng ngẫu nhiên của chồng mang alen <code>a</code> là <code>q<sub>♂</sub> = (1/3) × 0 + (2/3) × (1/2) = 1/3</code> (và tinh trùng mang <code>A</code> là <code>p<sub>♂</sub> = 2/3</code>). Hoàn toàn đối xứng, xác suất một tế bào trứng của vợ <code>II-3</code> mang alen <code>a</code> cũng là <code>q<sub>♀</sub> = (2/3) × (1/2) = 1/3</code> (và trứng mang <code>A</code> là <code>p<sub>♀</sub> = 2/3</code>).</p>

<p><b>Bước 2 (Tổ hợp tinh trùng × trứng × giới tính cho đứa con đầu lòng duy nhất III-1):</b></p>
<p>Khi chỉ xét <b>đúng <code>1</code> người con duy nhất</b> (<code>III-1</code>), nguồn gốc tinh trùng từ họ nội và nguồn gốc trứng từ họ ngoại là hoàn toàn độc lập nhau, đồng thời giới tính nữ chiếm <code>1/2</code>:</p>
<div class="math-block">P(III-1 là bé gái aa) = q<sub>♂</sub> × q<sub>♀</sub> × P(♀) = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">18</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (tần số giao tử cá nhân <code>p, q</code>) giúp rút ngắn đáng kể thời gian tính toán khi phả hệ kết hợp với quần thể cân bằng Hardy – Weinberg (ví dụ vợ lấy chồng đến từ quần thể có tần số alen <code>q</code>) và chỉ hỏi cho <b><code>1</code> đứa trẻ</b>! Tuy nhiên phải khắc cốt ghi tâm ranh giới toán học: khi đề hỏi biến cố của <b><code>2</code> anh chị em ruột trở lên</b> (như Bài 3 ngay phía sau), tuyệt đối KHÔNG được luỹ thừa <code>(1 − q<sub>♂</sub>q<sub>♀</sub>)²</code> mà bắt buộc phải dùng phân trường hợp kiểu gen bố mẹ của <b>Cách 1</b>!</p>`
      }
    ],
    finalAnswerHtml: 'Xác suất sinh con đầu lòng là bé gái mắc bệnh bạch tạng bằng <code>1/18</code>.',
    answerCalcHtml: '<code>I-1×I-2 và I-3×I-4 đều là Aa×Aa ⇒ P(II-2 = Aa) = 2/3, P(II-3 = Aa) = 2/3 ⇒ P(Con gái bạch tạng) = (2/3) × (2/3) × (1/4) × (1/2) = 1/18</code>.',
    answerVerifyHtml: 'Phân hoạch đầy đủ 4 kết cục của <code>III-1</code>: Trai da bình thường (<code>8/18</code>) + Gái da bình thường (<code>8/18</code>) + Trai bạch tạng (<code>1/18</code>) + Gái bạch tạng (<code>1/18</code>) = <code>18/18 = 1</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Dùng xác suất tiền nghiệm 2/4 = 1/2 thay vì xác suất có điều kiện 2/3 cho kiểu gen Aa):</b> Quên loại trừ ô <code>aa</code> đã bị bác bỏ bởi kiểu hình bình thường của <code>II-2</code> và <code>II-3</code>, tính <code>(1/2) × (1/2) × (1/4) × (1/2)</code> (dẫn tới đáp số sai <code>1/32</code>).</li><li><b>Bẫy 2 (Đọc sót yêu cầu giới tính "bé gái" ở câu hỏi cuối):</b> Tính đúng xác suất sinh con bị bạch tạng <code>(2/3) × (2/3) × (1/4) = 1/9</code> rồi điền luôn mà quên nhân <code>1/2</code> (dẫn tới đáp số sai gấp đôi là <code>1/9</code>).</li><li><b>Bẫy 3 (Bị nhiễu bởi giới tính của hai người em mắc bệnh II-1 nữ, II-4 nam):</b> Tưởng bệnh liên kết NST giới tính! Thực tế con gái <code>II-1</code> bị bệnh mà bố đẻ <code>I-1</code> bình thường là bằng chứng sắt đá khẳng định gen bệnh lặn nằm trên NST thường!</li></ul>`,
    mindsetHtml: `<p><b>Lưu ý cực kỳ quan trọng về Phương pháp giao tử (Cách 2):</b> Phương pháp nhân hai tần số giao tử <code>q<sub>chồng</sub> × q<sub>vợ</sub></code> cho kết quả đúng tuyệt đối khi xét <b>1 đứa con</b>, nhưng tuyệt đối KHÔNG được lấy <code>(1 − q<sub>chồng</sub>q<sub>vợ</sub>)²</code> khi xét <b>2 đứa con cùng cặp bố mẹ</b> chưa rõ kiểu gen (sẽ được phơi bày ngay ở Bài 3 bên dưới!).</p>`,

    exam2: {
      title: 'Phả Hệ Bệnh Máu Khó Đông (Hemophilia) Liên Kết Gen Lặn Trên NST Giới Tính X',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh PTNK, USABO Open & Singapore SJBO',
      twistSummary: 'So sánh đối xứng với Bài 1: khi gen bệnh nằm trên NST X, chị gái bình thường của nam bệnh nhân có xác suất mang gen bệnh là 1/2 (chứ không phải 2/3!).',
      answerUnit: '',
      answerPlaceholder: 'Nhập xác suất con đầu lòng mắc máu khó đông (a/b)...',
      acceptedAnswers: ['1/8'],
      statementHtml: `<p>Ở người, bệnh máu khó đông (Hemophilia A) do alen lặn <code>h</code> nằm trên vùng không tương đồng của nhiễm sắc thể giới tính <code>X</code> quy định; alen trội <code>H</code> quy định máu đông bình thường (trên NST <code>Y</code> không có alen tương ứng). Một người phụ nữ (<code>II-2</code>) có kiểu hình đông máu hoàn toàn bình thường; bố đẻ (<code>I-1</code>) và mẹ đẻ (<code>I-2</code>) của cô ấy cũng đều bình thường, nhưng cô có một người anh trai ruột (<code>II-1</code>) mắc bệnh máu khó đông từ nhỏ. Người phụ nữ <code>II-2</code> kết hôn với một người đàn ông (<code>II-3</code>) khỏe mạnh có máu đông bình thường.</p><p>Tính xác suất để đứa con đầu lòng (<code>III-1</code>, chưa biết trước giới tính) của cặp vợ chồng <code>II-2 × II-3</code> mắc <b>bệnh máu khó đông</b> (nhập phân số tối giản <code>a/b</code>).</p>`,
      hints: [
        'Người đàn ông khỏe mạnh chỉ có duy nhất 1 kiểu gen là <code>X<sup>H</sup>Y</code> ⇒ cả bố đẻ <code>I-1</code> lẫn chồng <code>II-3</code> đều chắc chắn <code>100%</code> là <code>X<sup>H</sup>Y</code>!',
        'Người anh trai <code>II-1</code> bị máu khó đông (<code>X<sup>h</sup>Y</code>) nhận <code>Y</code> từ bố <code>I-1</code> nên chắc chắn đã nhận <code>X<sup>h</sup></code> từ mẹ <code>I-2</code> ⇒ mẹ <code>I-2</code> bình thường bắt buộc có kiểu gen <code>X<sup>H</sup>X<sup>h</sup></code>!',
        'Từ phép lai <code>I-1 (X<sup>H</sup>Y) × I-2 (X<sup>H</sup>X<sup>h</sup>)</code>, mọi con gái sinh ra đều bình thường với tỉ lệ <code>1/2 X<sup>H</sup>X<sup>H</sup> : 1/2 X<sup>H</sup>X<sup>h</sup></code>! Hãy ghép trường hợp <code>II-2</code> là <code>X<sup>H</sup>X<sup>h</sup></code> với chồng <code>X<sup>H</sup>Y</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đặt Bài 2 (bệnh máu khó đông Hemophilia A lặn trên NST giới tính <code>X</code>) cạnh Bài 1 (bệnh bạch tạng lặn trên NST thường) sẽ phơi bày sự khác biệt tinh tế bậc nhất của Di truyền học phả hệ: vì sao chị gái bình thường của bệnh nhân bạch tạng có xác suất mang gen bệnh là <b><code>2/3</code></b>, nhưng chị gái bình thường (<code>II-2</code>) của nam bệnh nhân máu khó đông (<code>II-1</code>) lại có xác suất mang gen bệnh là <b><code>1/2</code></b>?! Câu trả lời nằm ở ông bố <code>I-1</code>: vì bố <code>I-1</code> khỏe mạnh mang kiểu gen <code>X<sup>H</sup>Y</code> nên ông truyền alen trội <code>X<sup>H</sup></code> cho <b>mọi đứa con gái</b> của mình! Trong phép lai <code>I-1 (X<sup>H</sup>Y) × I-2 (X<sup>H</sup>X<sup>h</sup>)</code>, <code>100%</code> con gái sinh ra vốn dĩ đã khỏe mạnh (<code>1/2 X<sup>H</sup>X<sup>H</sup> : 1/2 X<sup>H</sup>X<sup>h</sup></code>) — <b>không có bất kỳ ô con gái bị bệnh <code>X<sup>h</sup>X<sup>h</sup></code> nào tồn tại để bị loại trừ khỏi không gian mẫu cả</b>! Do đó mẫu số của giới nữ giữ nguyên bằng <code>2</code> chứ không bị cắt thành <code>3</code>!</p><ol><li><b>Mở khóa 1 (Truy nguồn gốc alen X<sup>h</sup> từ anh trai II-1 lên mẹ I-2):</b> Anh trai <code>II-1</code> bị máu khó đông (<code>X<sup>h</sup>Y</code>) nhận <code>Y</code> từ bố <code>I-1 (X<sup>H</sup>Y)</code> nên chắc chắn nhận <code>X<sup>h</sup></code> từ mẹ <code>I-2</code> ⇒ mẹ <code>I-2</code> bình thường chắc chắn <code>100%</code> là <code>X<sup>H</sup>X<sup>h</sup></code>.</li><li><b>Mở khóa 2 (Chốt xác suất mang gen 1/2 cho người phụ nữ II-2):</b> Từ <code>X<sup>H</sup>Y × X<sup>H</sup>X<sup>h</sup></code>, người con gái bình thường <code>II-2</code> có phân bố kiểu gen <code>1/2 X<sup>H</sup>X<sup>H</sup> : 1/2 X<sup>H</sup>X<sup>h</sup></code>.</li><li><b>Mở khóa 3 (Tổ hợp với người chồng khỏe mạnh II-3 = X<sup>H</sup>Y cho con đầu lòng chưa biết giới tính):</b> Nếu <code>II-2</code> là <code>X<sup>H</sup>X<sup>h</sup> (1/2)</code> lấy chồng <code>X<sup>H</sup>Y</code>, trong <code>4</code> tổ hợp con đồng khả năng chỉ có <code>1/4</code> là <code>X<sup>h</sup>Y</code> mắc bệnh ⇒ xác suất bằng <code>(1/2) × (1/4) = 1/8</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt phả hệ bệnh liên kết NST X &amp; Xác định kiểu gen chắc chắn của nam giới và Thế hệ I):</b></p>
<ul>
  <li><b>Quy ước gen liên kết giới tính:</b> Trên vùng không tương đồng của NST <code>X</code> (NST <code>Y</code> không mang alen tương ứng), alen trội <code>H</code> quy định máu đông bình thường, alen lặn <code>h</code> quy định bệnh máu khó đông (Hemophilia A).</li>
  <li><b>Chốt kiểu gen trực tiếp từ kiểu hình của cả 3 người nam trong phả hệ:</b> Nam giới chỉ có <code>1</code> NST <code>X</code> nên kiểu hình chỉ định duy nhất kiểu gen: bố đẻ <code>I-1</code> bình thường là <code>X<sup>H</sup>Y</code>; anh trai ruột <code>II-1</code> bị máu khó đông là <code>X<sup>h</sup>Y</code>; chồng <code>II-3</code> khỏe mạnh bình thường là <code>X<sup>H</sup>Y</code>.</li>
  <li><b>Biện luận kiểu gen của mẹ đẻ <code>I-2</code>:</b> Anh trai <code>II-1 (X<sup>h</sup>Y)</code> nhận NST <code>Y</code> từ bố <code>I-1</code> nên bắt buộc đã nhận NST <code>X<sup>h</sup></code> từ mẹ <code>I-2</code>; kết hợp với giả thiết mẹ <code>I-2</code> có máu đông bình thường (mang <code>X<sup>H</sup></code>) ⇒ chắc chắn <code>100%</code> mẹ <code>I-2</code> có kiểu gen dị hợp <code>X<sup>H</sup>X<sup>h</sup></code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khóa cứng phép lai thế hệ ông bà ngoại là <code>I-1 (X<sup>H</sup>Y) × I-2 (X<sup>H</sup>X<sup>h</sup>)</code> và kiểu gen người chồng là <code>II-3 = X<sup>H</sup>Y</code>.</p>

<p><b>Bước 2 (Xác định phân bố xác suất kiểu gen của người vợ II-2 &amp; Điều kiện sinh con mắc bệnh ở III-1):</b></p>
<p>Viết sơ đồ phân ly kiểu gen theo giới tính của phép lai ông bà ngoại <code>I-1 (X<sup>H</sup>Y) × I-2 (X<sup>H</sup>X<sup>h</sup>)</code>:</p>
<div class="math-block">I-1 (X<sup>H</sup>Y) × I-2 (X<sup>H</sup>X<sup>h</sup>) → Giới nữ: <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> X<sup>H</sup>X<sup>H</sup> (BT) : <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> X<sup>H</sup>X<sup>h</sup> (BT mang gen)</div>
<p>Vì cả hai kiểu gen nữ <code>X<sup>H</sup>X<sup>H</sup></code> và <code>X<sup>H</sup>X<sup>h</sup></code> đều biểu hiện máu đông bình thường (không có kiểu gen nữ bệnh <code>X<sup>h</sup>X<sup>h</sup></code> nào bị loại bỏ), nên người phụ nữ bình thường <code>II-2</code> có xác suất mang gen bệnh là <code>P(II-2 = X<sup>H</sup>X<sup>h</sup>) = 1/2</code> (và <code>P(II-2 = X<sup>H</sup>X<sup>H</sup>) = 1/2</code>). Khi kết hôn với chồng <code>II-3 (X<sup>H</sup>Y)</code>:</p>
<ul>
  <li>Nếu <code>II-2 = X<sup>H</sup>X<sup>H</sup></code> (xác suất <code>1/2</code>): phép lai <code>X<sup>H</sup>X<sup>H</sup> × X<sup>H</sup>Y</code> cho <code>100%</code> con khỏe mạnh (xác suất sinh con bệnh = <code>0</code>).</li>
  <li>Nếu <code>II-2 = X<sup>H</sup>X<sup>h</sup></code> (xác suất <code>1/2</code>): phép lai <code>X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y</code> sinh ra <code>4</code> tổ hợp đồng khả năng trên tổng số con chưa biết trước giới tính <code>(1/4 X<sup>H</sup>X<sup>H</sup> : 1/4 X<sup>H</sup>X<sup>h</sup> : 1/4 X<sup>H</sup>Y : 1/4 X<sup>h</sup>Y)</code>, trong đó chỉ có <code>1/4</code> là <code>X<sup>h</sup>Y</code> mắc bệnh máu khó đông.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức xác suất toàn phần cho đứa con đầu lòng chưa biết giới tính: <code>P(III-1 bệnh) = P(II-2 = X<sup>H</sup>X<sup>h</sup>) × P(X<sup>h</sup>Y | X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y)</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số cụ thể):</b></p>
<p>Thay <code>P(II-2 = X<sup>H</sup>X<sup>h</sup>) = 1/2</code> và <code>P(X<sup>h</sup>Y | X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y) = 1/4</code> vào công thức:</p>
<div class="math-block">P(III-1 mắc máu khó đông) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × 0 + <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span></div>
<p>Lưu ý sinh học – y khoa rất quan trọng: vì người chồng <code>II-3 (X<sup>H</sup>Y)</code> luôn truyền <code>X<sup>H</sup></code> cho mọi con gái, nên <code>0%</code> con gái của họ mắc bệnh; biến cố <code>1/8</code> mắc bệnh ở trên thực chất toàn bộ rơi vào trường hợp sinh con trai <code>X<sup>h</sup>Y</code>!</p>
<p>✅ <b>Chốt Bước 3:</b> Xác suất để đứa con đầu lòng (chưa biết trước giới tính) của cặp vợ chồng mắc bệnh máu khó đông bằng <code>1/8</code>.</p>

<p><b>Bước 4 (Kiểm chứng phân bố đầy đủ cả 4 nhóm kết cục của thai nhi III-1 &amp; Kết luận):</b></p>
<p>Kiểm tra tổng xác suất của mọi khả năng ở lần sinh <code>III-1</code>: (1) Sinh bé gái khỏe mạnh (gồm cả trường hợp mẹ đồng hợp và mẹ dị hợp): <code>(1/2) × (1/2) + (1/2) × (2/4) = 1/4 + 1/4 = 1/2 = 4/8</code>; (2) Sinh bé gái mắc bệnh: <code>0</code>; (3) Sinh bé trai khỏe mạnh (<code>X<sup>H</sup>Y</code>): <code>(1/2) × (1/2) + (1/2) × (1/4) = 2/8 + 1/8 = 3/8</code>; (4) Sinh bé trai mắc bệnh máu khó đông (<code>X<sup>h</sup>Y</code>): <code>1/8</code>. Cộng toàn bộ không gian mẫu: <code>4/8 + 0 + 3/8 + 1/8 = 8/8 = 1</code>! Vậy đáp số chính xác tuyệt đối là <code>1/8</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp truy vết đường truyền đơn chiếc của nhiễm sắc thể X<sup>h</sup> qua 3 thế hệ):</b></p>
<p>Ta nhìn bài toán dưới góc độ hành trình vật lý của một chiếc nhiễm sắc thể mang alen bệnh: cả ông ngoại <code>I-1 (X<sup>H</sup>Y)</code> và người chồng <code>II-3 (X<sup>H</sup>Y)</code> đều không sở hữu bất kỳ alen bệnh <code>h</code> nào. Do đó, đứa trẻ <code>III-1</code> chỉ có thể mắc bệnh máu khó đông nếu xảy ra liên tiếp <b>chuỗi 3 phép truyền giao tử độc lập</b> đưa chính chiếc NST <code>X<sup>h</sup></code> duy nhất của bà ngoại <code>I-2 (X<sup>H</sup>X<sup>h</sup>)</code> đi tới <code>III-1</code> ở trạng thái không bị che lấp bởi <code>X<sup>H</sup></code>!</p>

<p><b>Bước 2 (Nhân chuỗi 3 xác suất truyền giao tử Mendel độc lập 1/2 × 1/2 × 1/2):</b></p>
<ul>
  <li><b>Chặng 1 (<code>I-2 → II-2</code>):</b> Bà ngoại <code>I-2 (X<sup>H</sup>X<sup>h</sup>)</code> truyền chiếc <code>X<sup>h</sup></code> (thay vì <code>X<sup>H</sup></code>) cho con gái <code>II-2</code> với xác suất <code>p₁ = 1/2</code>.</li>
  <li><b>Chặng 2 (<code>II-2 → III-1</code>):</b> Khi mẹ <code>II-2</code> đã mang <code>X<sup>H</sup>X<sup>h</sup></code>, mẹ tiếp tục truyền chính chiếc <code>X<sup>h</sup></code> đó vào tế bào trứng thụ tinh tạo <code>III-1</code> với xác suất <code>p₂ = 1/2</code>.</li>
  <li><b>Chặng 3 (<code>II-3 → III-1</code>):</b> Để alen lặn <code>X<sup>h</sup></code> biểu hiện thành bệnh, bố <code>II-3 (X<sup>H</sup>Y)</code> bắt buộc phải truyền tinh trùng mang <code>Y</code> (thay vì <code>X<sup>H</sup></code>) với xác suất <code>p₃ = 1/2</code>.</li>
</ul>
<div class="math-block">P(III-1 mắc máu khó đông) = p₁ × p₂ × p₃ = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (truy vết chuỗi truyền nhiễm sắc thể <code>(1/2)<sup>m</sup></code>) là phương pháp nhẩm thần tốc trong các đề thi USABO / Chuyên PTNK có phả hệ bệnh Hemophilia hoặc mù màu Dalton kéo dài <code>4 – 5</code> đời theo dòng nữ (ví dụ từ cụ cố ngoại → bà ngoại → mẹ → con gái → chắt trai chỉ cần đếm số bước truyền nhân <code>(1/2)⁴ = 1/16</code> ngay lập tức mà không bao giờ mắc bẫy nhầm sang <code>2/3</code>!).</p>`,
      finalAnswerHtml: 'Xác suất đứa con đầu lòng mắc bệnh máu khó đông là <code>1/8</code> (và nếu mắc bệnh thì chắc chắn là bé trai!).',
      answerCalcHtml: '<code>I-1 (X<sup>H</sup>Y) × I-2 (X<sup>H</sup>X<sup>h</sup>) ⇒ P(II-2 = X<sup>H</sup>X<sup>h</sup>) = 1/2; kết hôn với II-3 (X<sup>H</sup>Y) sinh con bệnh X<sup>h</sup>Y (1/4) ⇒ P = (1/2) × (1/4) = 1/8</code>.',
      answerVerifyHtml: 'Kiểm chứng toàn bộ không gian kết cục của <code>III-1</code>: Con gái khỏe mạnh <code>4/8</code> + Con trai khỏe mạnh <code>3/8</code> + Con trai mắc bệnh máu khó đông <code>1/8</code> = <code>8/8 = 1</code> (khớp với tích 3 chặng truyền NST <code>1/2 × 1/2 × 1/2 = 1/8</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Áp nhầm hệ số 2/3 của bệnh lặn trên NST thường vào người chị gái II-2):</b> Không chú ý bệnh nằm trên NST <code>X</code> không có ô nữ bệnh bị loại trừ, tính <code>(2/3) × (1/4)</code> (dẫn tới đáp số sai <code>1/6</code>).</li><li><b>Bẫy 2 (Nhân thừa thêm 1/2 giới tính nam vào tỉ số 1/4 của tổ hợp X<sup>h</sup>Y):</b> Lấy <code>(1/2) × (1/4) × (1/2)</code> vì nghĩ phải nhân thêm xác suất sinh con trai (dẫn tới đáp số sai <code>1/16</code> — quên rằng <code>1/4 X<sup>h</sup>Y</code> đã tính trên tổng cả trai và gái!).</li><li><b>Bẫy 3 (Lẫn lộn giữa "đứa con đầu lòng chưa biết giới tính" với "đứa con trai đầu lòng"):</b> Nếu đề nói <i>"đã siêu âm biết thai nhi là bé trai, tính xác suất bé trai đó mắc bệnh"</i> thì đáp số mới là <code>(1/2) × (1/2) = 1/4</code>; còn đề hỏi đứa con đầu lòng chưa biết giới tính thì đáp số bắt buộc là <code>1/8</code>!</li></ul>`
    },

    exam3: {
      title: 'Xác Suất Sinh Hai Người Con Liên Tiếp Đều Bình Thường Khi Kiểu Gen Bố Chưa Chắc Chắn',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh Hà Nội – Amsterdam, KHTN & Chọn Đội Tuyển VBO',
      twistSummary: 'Đỉnh cao tư duy xác suất toàn phần trong Phả hệ: hai đứa con sinh ra từ cùng một cặp bố mẹ KHÔNG độc lập biên khi kiểu gen của bố hoặc mẹ còn là biến ngẫu nhiên!',
      answerUnit: '',
      answerPlaceholder: 'Nhập xác suất cả 2 con đều bình thường (phân số tối giản a/b)...',
      acceptedAnswers: ['17/24'],
      statementHtml: `<p>Bệnh Phenylketon niệu (PKU — rối loạn chuyển hóa axit amin phenylalanin) ở người do alen lặn <code>a</code> trên nhiễm sắc thể thường quy định; alen trội <code>A</code> quy định chuyển hóa bình thường. Xét phả hệ 3 thế hệ sau:</p><p>• <b>Bên nội:</b> Ông bà nội (<code>I-1</code> và <code>I-2</code>) đều bình thường, sinh ra một người cô ruột (<code>II-1</code>) mắc bệnh PKU và người bố (<code>II-2</code>) hoàn toàn bình thường.<br/>• <b>Bên ngoại:</b> Ông ngoại (<code>I-3</code>) mắc bệnh PKU, kết hôn với bà ngoại (<code>I-4</code>) bình thường và sinh được người mẹ (<code>II-3</code>) hoàn toàn bình thường.</p><p>Cặp vợ chồng <code>II-2</code> và <code>II-3</code> dự định sinh <b><code>2</code> người con</b> (<code>III-1</code> và <code>III-2</code>, ở hai lần sinh độc lập, không phải sinh đôi cùng trứng).</p><p>Tính xác suất để <b>cả hai người con</b> của họ đều không mắc bệnh PKU (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>`,
      hints: [
        'Biện luận kiểu gen của hai bố mẹ: Người bố <code>II-2</code> bình thường có em gái bị bệnh (<code>aa</code>) từ bố mẹ bình thường nên có phân bố <code>1/3 AA : 2/3 Aa</code>. Còn người mẹ <code>II-3</code> bình thường nhưng có bố đẻ <code>I-3</code> bị bệnh (<code>aa</code>) nên chắc chắn <code>100%</code> mang kiểu gen <code>Aa</code>!',
        'CẢNH BÁO BẪY LỚN: Không được tính xác suất 1 con bình thường (<code>5/6</code>) rồi bình phương lên <code>(5/6)² = 25/36</code>! Vì cả hai đứa trẻ đều là con của <b>cùng một người bố <code>II-2</code></b> (nếu <code>II-2</code> là <code>AA</code> thì cả hai con chắc chắn <code>100%</code> bình thường!).',
        'Hãy chia thành <b>2 trường hợp xung khắc của kiểu gen cặp vợ chồng</b>: Trường hợp 1 là <code>(AA × Aa)</code> với trọng số <code>1/3</code>; Trường hợp 2 là <code>(Aa × Aa)</code> với trọng số <code>2/3</code>. Tính xác suất cả 2 con bình thường trong từng trường hợp rồi cộng lại!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là câu hỏi phân loại đẳng cấp nhất giữa một thí sinh nắm vững lý thuyết Xác suất Thống kê Di truyền học với một thí sinh giải theo thói quen cơ học! Hai người con <code>III-1</code> và <code>III-2</code> được sinh ra ở hai lần sinh khác nhau, nhưng cả hai đều là con đẻ của <b>cùng một người bố <code>II-2</code> duy nhất</b>! Kiểu gen thực sự của người bố <code>II-2</code> chỉ được quyết định <i>một lần duy nhất</i> từ lúc ông bố thụ thai (ông ấy hoặc là <code>AA</code> với xác suất <code>1/3</code>, hoặc là <code>Aa</code> với xác suất <code>2/3</code> — ông ấy không thể ở lần sinh con thứ nhất mang kiểu gen <code>AA</code> rồi sang lần sinh con thứ hai lại đổi thành <code>Aa</code>!). Trong toán xác suất, hai biến cố <code>{III-1 bình thường}</code> và <code>{III-2 bình thường}</code> <b>chỉ độc lập có điều kiện bên trong từng trường hợp kiểu gen cố định của bố mẹ</b>, chứ <b>tuyệt đối KHÔNG độc lập biên</b>! Vì vậy nếu ai tính xác suất <code>1</code> con bình thường là <code>5/6</code> rồi bình phương <code>(5/6)² = 25/36</code> là sập bẫy ngay lập tức — bắt buộc phải áp dụng <b>Công thức Xác suất Toàn phần</b> phân tách theo <code>2</code> trường hợp kiểu gen của cặp bố mẹ!</p><ol><li><b>Mở khóa 1 (Định danh chính xác phân bố kiểu gen của bố II-2 và mẹ II-3):</b> Bố <code>II-2</code> bình thường có cô ruột <code>II-1</code> bị PKU (<code>aa</code>) từ ông bà nội bình thường nên bố có phân bố <code>(1/3 AA : 2/3 Aa)</code>; còn mẹ <code>II-3</code> bình thường nhưng có ông ngoại <code>I-3</code> bị PKU (<code>aa</code>) nên mẹ chắc chắn <code>100%</code> là <code>Aa</code>!</li><li><b>Mở khóa 2 (Tách 2 trường hợp xung khắc của cặp bố mẹ để áp dụng Xác suất Toàn phần):</b> Trường hợp <code>H₁</code> (trọng số <code>1/3</code>) là <code>♂ AA × ♀ Aa</code> cho cả 2 con đều bình thường với xác suất <code>1² = 1</code>; Trường hợp <code>H₂</code> (trọng số <code>2/3</code>) là <code>♂ Aa × ♀ Aa</code> cho cả 2 con đều bình thường với xác suất <code>(3/4)² = 9/16</code>.</li><li><b>Mở khóa 3 (Tổng hợp hai nhánh toàn phần và kiểm chứng Bayes):</b> Cộng <code>(1/3) × 1 + (2/3) × (9/16) = 1/3 + 3/8 = 17/24</code> (lớn hơn con số sai <code>25/36</code> đúng một lượng hiệp phương sai dương <code>+1/72</code>!).</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt phả hệ 3 thế hệ &amp; Biện luận phân bố kiểu gen của bố II-2 và mẹ II-3):</b></p>
<ul>
  <li><b>Quy luật bệnh di truyền:</b> Bệnh Phenylketon niệu (PKU) do alen lặn <code>a</code> trên NST thường quy định; alen trội <code>A</code> quy định chuyển hóa bình thường.</li>
  <li><b>Xác định phân bố kiểu gen của người bố <code>II-2</code> (bên nội):</b> Ông bà nội <code>I-1</code> và <code>I-2</code> đều bình thường nhưng sinh người cô ruột <code>II-1</code> mắc PKU (<code>aa</code>) ⇒ <code>I-1 × I-2</code> là <code>Aa × Aa</code>. Vì người bố <code>II-2</code> có kiểu hình bình thường (<code>≠ aa</code>), phân bố xác suất kiểu gen của <code>II-2</code> là: <code>P(II-2 = AA) = 1/3</code> và <code>P(II-2 = Aa) = 2/3</code>.</li>
  <li><b>Xác định kiểu gen chắc chắn của người mẹ <code>II-3</code> (bên ngoại):</b> Ông ngoại <code>I-3</code> mắc PKU có kiểu gen <code>aa</code> nên truyền bắt buộc <code>1</code> alen <code>a</code> cho mọi người con; vì người mẹ <code>II-3</code> hoàn toàn bình thường (có alen <code>A</code> từ bà ngoại <code>I-4</code>) ⇒ người mẹ <code>II-3</code> chắc chắn <code>100%</code> có kiểu gen dị hợp <code>Aa</code> (<code>P(II-3 = Aa) = 1</code>).</li>
  <li><b>Biến cố mục tiêu <code>E</code>:</b> Cặp vợ chồng <code>II-2 × II-3</code> sinh <code>2</code> người con (<code>III-1</code> và <code>III-2</code> ở hai lần sinh khác nhau) mà <b>cả hai người con đều bình thường</b> (không mắc PKU).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Người mẹ chắc chắn là <code>Aa (100%)</code>, còn người bố mang phân bố <code>(1/3 AA : 2/3 Aa)</code> cố định xuyên suốt cả hai lần sinh con.</p>

<p><b>Bước 2 (Thiết lập hệ đầy đủ các trường hợp kiểu gen bố mẹ &amp; Công thức Xác suất Toàn phần):</b></p>
<p>Vì hai lần giảm phân – thụ tinh sinh <code>III-1</code> và <code>III-2</code> chỉ độc lập với nhau <i>sau khi kiểu gen của cặp bố mẹ đã được xác định cố định</i>, ta chia không gian mẫu thành hệ đầy đủ gồm <code>2</code> giả thiết xung khắc đôi một <code>H₁</code> và <code>H₂</code> về kiểu gen thực của cặp vợ chồng <code>II-2 × II-3</code>:</p>
<ul>
  <li><b>Giả thiết <code>H₁</code> — Cặp vợ chồng có kiểu gen <code>(♂ AA × ♀ Aa)</code>:</b> Xảy ra với xác suất <code>P(H₁) = (1/3) × 1 = 1/3</code>. Trong trường hợp này, người bố luôn truyền alen trội <code>A</code> nên mỗi lần sinh con đều cho con bình thường với xác suất <code>1</code> ⇒ xác suất cả <code>2</code> con đều bình thường là <code>P(E | H₁) = 1 × 1 = 1</code>.</li>
  <li><b>Giả thiết <code>H₂</code> — Cặp vợ chồng có kiểu gen <code>(♂ Aa × ♀ Aa)</code>:</b> Xảy ra với xác suất <code>P(H₂) = (2/3) × 1 = 2/3</code>. Trong trường hợp này, mỗi lần sinh con có xác suất bình thường (<code>A–</code>) là <code>3/4</code> độc lập nhau ⇒ xác suất cả <code>2</code> con đều bình thường là <code>P(E | H₂) = (3/4) × (3/4) = 9/16</code>.</li>
</ul>
<div class="math-block">P(E) = P(H₁) × P(E | H₁) + P(H₂) × P(E | H₂)</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập chặt chẽ Công thức Xác suất Toàn phần <code>P(E) = P(H₁)·1² + P(H₂)·(3/4)²</code> tuyệt đối không vi phạm tính phụ thuộc chung gốc bố mẹ.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Quy đồng rút gọn phân số tối giản):</b></p>
<p>Thay <code>P(H₁) = 1/3</code>, <code>P(E | H₁) = 1</code>, <code>P(H₂) = 2/3</code> và <code>P(E | H₂) = 9/16</code> vào biểu thức toàn phần:</p>
<div class="math-block">P(E) = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> × 1 + <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">9</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> + <span class="m-frac"><span class="num">18</span><span class="den">48</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> + <span class="m-frac"><span class="num">3</span><span class="den">8</span></span><br/>P(E) = <span class="m-frac"><span class="num">8 + 9</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">17</span><span class="den">24</span></span></div>
<p>Vì <code>17</code> là số nguyên tố không chia hết cho ước nguyên tố nào của <code>24</code> nên <code>17/24</code> là phân số tối giản.</p>
<p>✅ <b>Chốt Bước 3:</b> Xác suất để cả hai người con của cặp vợ chồng đều không mắc bệnh PKU là <code>17/24</code>.</p>

<p><b>Bước 4 (Kiểm chứng bằng tổng phân phối đầy đủ số con mắc bệnh X ∈ {0, 1, 2} &amp; Kết luận):</b></p>
<p>Ta tính xác suất của tất cả các kết cục về số lượng con mắc bệnh PKU trong <code>2</code> người con để kiểm tra tổng xác suất bằng <code>1</code>: (1) Có <code>0</code> con mắc bệnh (cả <code>2</code> bình thường): <code>P(X = 0) = 17/24</code>; (2) Có đúng <code>1</code> con mắc bệnh và <code>1</code> con bình thường (chỉ xảy ra ở nhánh <code>H₂: Aa × Aa</code> với 2 thứ tự con đầu/con sau): <code>P(X = 1) = (2/3) × [2 × (3/4) × (1/4)] = (2/3) × (6/16) = 1/4 = 6/24</code>; (3) Cả <code>2</code> con đều mắc bệnh PKU (chỉ xảy ra ở nhánh <code>H₂</code>): <code>P(X = 2) = (2/3) × [(1/4) × (1/4)] = 1/24</code>. Cộng cả ba biến cố: <code>17/24 + 6/24 + 1/24 = 24/24 = 1</code>! Vậy đáp số chính xác 100% là <code>17/24</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp Biến cố Đối &amp; Góc nhìn Cập nhật Hậu nghiệm Bayes qua từng lần sinh):</b></p>
<p>Xét biến cố đối <code>Ē</code> của <code>E</code> là: <i>"Trong 2 người con sinh ra có ít nhất 1 người con mắc bệnh PKU"</i>. Ta nhận thấy ngay: nếu người bố <code>II-2</code> mang kiểu gen <code>AA</code> (trường hợp <code>H₁</code>) thì xác suất có con mắc bệnh bằng <code>0</code> tuyệt đối! Do đó biến cố đối <code>Ē</code> <b>chỉ có thể phát sinh duy nhất từ trường hợp <code>H₂ (♂ Aa × ♀ Aa, trọng số 2/3)</code></b>!</p>

<p><b>Bước 2 (Tính nhanh xác suất biến cố đối P(Ē) và đối chứng với chuỗi xác suất có điều kiện Bayes):</b></p>
<p>Trong phép lai <code>Aa × Aa</code>, xác suất có ít nhất 1 trong 2 con bị bệnh là <code>1 − (3/4)² = 7/16</code>. Lấy phần bù từ <code>1</code> (đồng thời đối chiếu với tích Bayes <code>P(C₁) × P(C₂ | C₁)</code>: con đầu bình thường có <code>P(C₁) = 1 − (2/3)(1/4) = 5/6</code>; biết <code>C₁</code> bình thường thì xác suất hậu nghiệm bố là <code>Aa</code> giảm xuống <code>[(2/3)(3/4)] ÷ (5/6) = 3/5</code> nên <code>P(C₂ | C₁) = 1 − (3/5)(1/4) = 17/20</code>):</p>
<div class="math-block">P(Ē) = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">7</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">7</span><span class="den">24</span></span> &nbsp;⇒&nbsp; P(E) = 1 − <span class="m-frac"><span class="num">7</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">17</span><span class="den">24</span></span> &nbsp;&nbsp;(Khớp Bayes: <span class="m-frac"><span class="num">5</span><span class="den">6</span></span> × <span class="m-frac"><span class="num">17</span><span class="den">20</span></span> = <span class="m-frac"><span class="num">17</span><span class="den">24</span></span>)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 2</b> (biến cố đối chỉ nằm trong nhánh dị hợp <code>Aa × Aa</code>) cực kỳ sắc bén giúp nhẩm ra <code>1 − (2/3)(7/16) = 17/24</code> chỉ trong 10 giây khi một trong hai trường hợp kiểu gen không thể sinh con bệnh! Đặc biệt, phép kiểm chứng Bayes <code>(5/6) × (17/20) = 17/24</code> giải thích tận gốc bản chất nhận thức luận: việc đứa con đầu tiên chào đời khỏe mạnh là bằng chứng thực nghiệm làm <i>giảm</i> xác suất bố mang gen bệnh từ <code>2/3 (66,7%)</code> xuống còn <code>3/5 (60%)</code>, nhờ đó đứa con thứ hai có cơ hội khỏe mạnh cao hơn (<code>17/20 > 5/6</code>)!</p>`,
      finalAnswerHtml: 'Xác suất để cả hai người con sinh ra đều không mắc bệnh PKU là <code>17/24</code>.',
      answerCalcHtml: '<code>Bố II-2: (1/3 AA : 2/3 Aa), Mẹ II-3: 100% Aa ⇒ P(Cả 2 con BT) = (1/3) × 1² + (2/3) × (3/4)² = 1/3 + 9/24 = 17/24</code>.',
      answerVerifyHtml: 'Kiểm chứng hệ đầy đủ số con mắc bệnh trong 2 lần sinh: <code>P(0 bệnh) = 17/24</code> + <code>P(1 bệnh) = (2/3)×2×(3/4)(1/4) = 6/24</code> + <code>P(2 bệnh) = (2/3)×(1/16) = 1/24</code>; tổng <code>(17 + 6 + 1)/24 = 1</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Bẫy kinh điển nhất Chuyên Sinh — Nhân độc lập biên hai đứa con (5/6)²):</b> Tính xác suất <code>1</code> con bình thường là <code>1 − (2/3)(1/4) = 5/6</code> rồi lấy <code>(5/6) × (5/6)</code> (dẫn tới đáp số sai <code>25/36 = 50/72</code>, lệch mất <code>1/72</code> so với đáp số đúng <code>17/24 = 51/72</code>!).</li><li><b>Bẫy 2 (Gán nhầm hệ số 2/3 Aa cho người mẹ II-3 bên ngoại):</b> Không để ý ông ngoại <code>I-3</code> mắc bệnh <code>aa</code> đã truyền bắt buộc alen <code>a</code> làm mẹ <code>II-3</code> chắc chắn <code>100% Aa</code>.</li><li><b>Bẫy 3 (Quên cộng nhánh trường hợp 1/3 bố mang kiểu gen đồng hợp AA):</b> Chỉ tính mỗi nhánh bố mẹ dị hợp <code>(2/3) × (9/16)</code> mà bỏ quên nhánh <code>(1/3) × 1</code> (dẫn tới đáp số sai <code>3/8</code>).</li></ul>`
    },

    exam4: {
      title: 'Phả Hệ Phối Hợp Đa Alen Nhóm Máu ABO (Iᴬ, Iᴮ, Iᴼ) & Bệnh Bạch Tạng',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, ĐHSP Nâng Cao & IJSO Quốc Tế',
      twistSummary: 'Tích hợp hệ đa alen đồng trội nhóm máu ABO (Iᴬ = Iᴮ > Iᴼ) trên cặp NST số 9 với gen bệnh bạch tạng (A > a) trên cặp NST số 11.',
      answerUnit: '',
      answerPlaceholder: 'Nhập xác suất con đầu lòng máu AB, da bình thường (a/b)...',
      acceptedAnswers: ['3/16'],
      statementHtml: `<p>Ở người, nhóm máu hệ <code>ABO</code> do một gen có <code>3</code> alen (<code>I<sup>A</sup></code>, <code>I<sup>B</sup></code>, <code>I<sup>O</sup></code>) nằm trên NST thường số 9 quy định, trong đó <code>I<sup>A</sup></code> và <code>I<sup>B</sup></code> đồng trội với nhau và cả hai đều trội hoàn toàn so với <code>I<sup>O</sup></code> (nhóm máu <code>A</code>: <code>I<sup>A</sup>I<sup>A</sup></code> hoặc <code>I<sup>A</sup>I<sup>O</sup></code>; nhóm máu <code>B</code>: <code>I<sup>B</sup>I<sup>B</sup></code> hoặc <code>I<sup>B</sup>I<sup>O</sup></code>; nhóm máu <code>AB</code>: <code>I<sup>A</sup>I<sup>B</sup></code>; nhóm máu <code>O</code>: <code>I<sup>O</sup>I<sup>O</sup></code>). Bệnh bạch tạng do alen lặn <code>a</code> nằm trên NST thường số 11 quy định (<code>A</code> quy định da bình thường). Xét một cặp vợ chồng:</p><p>• Người chồng có <b>nhóm máu A và da bình thường</b>, nhưng có bố đẻ mang <b>nhóm máu O và bị bệnh bạch tạng</b>.</p><p>• Người vợ có <b>nhóm máu B và da bình thường</b>, nhưng có mẹ đẻ mang <b>nhóm máu O và bị bệnh bạch tạng</b>.</p><p>Tính xác suất để đứa con đầu lòng của cặp vợ chồng này có <b>nhóm máu AB và da bình thường</b> (nhập dưới dạng phân số tối giản <code>a/b</code>).</p>`,
      hints: [
        'Bố đẻ của người chồng có nhóm máu O và bị bạch tạng nên có kiểu gen đồng hợp lặn duy nhất là <code>I<sup>O</sup>I<sup>O</sup> aa</code> ⇒ chắc chắn đã truyền giao tử <code>(I<sup>O</sup> a)</code> cho người chồng!',
        'Kết hợp với kiểu hình của chồng (nhóm máu A, da bình thường) và tương tự cho người vợ (nhóm máu B, da bình thường có mẹ <code>I<sup>O</sup>I<sup>O</sup> aa</code>), ta chốt được kiểu gen chính xác <code>100%</code> của cả hai vợ chồng!',
        'Hai gen nằm trên hai cặp NST số 9 và số 11 khác nhau nên phân ly độc lập: nhân xác suất sinh con nhóm máu <code>AB</code> với xác suất sinh con da bình thường.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán tích hợp hai cơ chế di truyền kinh điển trên hai cặp NST thường khác nhau ở người: (1) Hệ nhóm máu <b>đa alen và đồng trội <code>ABO</code></b> của Karl Landsteiner trên cặp NST số 9 (<code>I<sup>A</sup></code> tổng hợp enzyme gắn đường N-acetylgalactosamine, <code>I<sup>B</sup></code> gắn đường galactose lên bề mặt hồng cầu nên <code>I<sup>A</sup>I<sup>B</sup></code> biểu hiện cả hai kháng nguyên tạo nhóm máu <code>AB</code>, còn <code>I<sup>O</sup></code> bất hoạt nên <code>I<sup>O</sup>I<sup>O</sup></code> là nhóm máu <code>O</code> lặn hoàn toàn) và (2) Gen tyrosinase tổng hợp sắc tố da (<code>A</code> bình thường > <code>a</code> bạch tạng) trên cặp NST số 11. Tuyệt kỹ nhận diện nhanh của bài này là: khác với Bài 1–3 phải nhân hệ số xác suất <code>2/3</code>, ở đây bố đẻ của chồng và mẹ đẻ của vợ đều mang <b>kiểu hình lặn hoàn toàn về cả hai tính trạng (nhóm máu O và bạch tạng: <code>I<sup>O</sup>I<sup>O</sup> aa</code>)</b>, nên đã truyền bắt buộc giao tử lặn kép <code>(I<sup>O</sup> a)</code>, khóa cứng <b><code>100%</code> kiểu gen dị hợp kép</b> cho cả người chồng (<code>I<sup>A</sup>I<sup>O</sup> Aa</code>) lẫn người vợ (<code>I<sup>B</sup>I<sup>O</sup> Aa</code>)!</p><ol><li><b>Mở khóa 1 (Chốt cứng 100% kiểu gen của chồng và vợ từ bố/mẹ đồng hợp lặn):</b> Chồng máu A, da bình thường nhận <code>(I<sup>O</sup> a)</code> từ bố đẻ máu O bạch tạng ⇒ chồng chắc chắn là <code>I<sup>A</sup>I<sup>O</sup> Aa</code>; tương tự vợ máu B, da bình thường có mẹ đẻ máu O bạch tạng ⇒ vợ chắc chắn là <code>I<sup>B</sup>I<sup>O</sup> Aa</code>.</li><li><b>Mở khóa 2 (Tách tích hai cặp NST thường số 9 và số 11 phân ly độc lập):</b> Trên NST số 9, <code>I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup></code> cho <code>1/4</code> nhóm máu <code>AB (I<sup>A</sup>I<sup>B</sup>)</code>; trên NST số 11, <code>Aa × Aa</code> cho <code>3/4</code> da bình thường (<code>A–</code>).</li><li><b>Mở khóa 3 (Nhân hai xác suất độc lập và kiểm tra yêu cầu giới tính):</b> Đề không yêu cầu giới tính của đứa con đầu lòng nên xác suất bằng đúng <code>(1/4) × (3/4) = 3/16</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện đa alen ABO – Bạch tạng &amp; Khóa cứng kiểu gen 100% của cặp vợ chồng):</b></p>
<ul>
  <li><b>Quy ước hệ nhóm máu <code>ABO</code> (NST thường số 9):</b> Ba alen <code>I<sup>A</sup> = I<sup>B</sup> &gt; I<sup>O</sup></code> quy định 4 nhóm máu: máu <code>A</code> (<code>I<sup>A</sup>I<sup>A</sup>, I<sup>A</sup>I<sup>O</sup></code>); máu <code>B</code> (<code>I<sup>B</sup>I<sup>B</sup>, I<sup>B</sup>I<sup>O</sup></code>); máu <code>AB</code> (<code>I<sup>A</sup>I<sup>B</sup></code>); máu <code>O</code> (<code>I<sup>O</sup>I<sup>O</sup></code>).</li>
  <li><b>Quy ước sắc tố da (NST thường số 11):</b> Alen <code>A</code> (da bình thường) trội hoàn toàn so với alen <code>a</code> (bạch tạng); hai gen nằm trên hai cặp NST số 9 và số 11 khác nhau nên phân ly độc lập hoàn toàn.</li>
  <li><b>Chốt kiểu gen người chồng:</b> Bố đẻ của chồng có nhóm máu O và bị bạch tạng nên mang kiểu gen duy nhất <code>I<sup>O</sup>I<sup>O</sup> aa</code>, luôn truyền giao tử <code>(I<sup>O</sup> a)</code> cho con. Kết hợp chồng có nhóm máu A (mang <code>I<sup>A</sup></code>) và da bình thường (mang <code>A</code>) ⇒ kiểu gen của chồng chắc chắn <code>100%</code> là <code>I<sup>A</sup>I<sup>O</sup> Aa</code>.</li>
  <li><b>Chốt kiểu gen người vợ:</b> Mẹ đẻ của vợ có nhóm máu O và bị bạch tạng (<code>I<sup>O</sup>I<sup>O</sup> aa</code>) luôn truyền giao tử <code>(I<sup>O</sup> a)</code> cho vợ. Kết hợp vợ có nhóm máu B (mang <code>I<sup>B</sup></code>) và da bình thường (mang <code>A</code>) ⇒ kiểu gen của vợ chắc chắn <code>100%</code> là <code>I<sup>B</sup>I<sup>O</sup> Aa</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Phép lai của cặp vợ chồng được xác định chính xác tuyệt đối với xác suất <code>100%</code> là <code>♂ I<sup>A</sup>I<sup>O</sup> Aa × ♀ I<sup>B</sup>I<sup>O</sup> Aa</code> (không xuất hiện bất kỳ hệ số không chắc chắn <code>2/3</code> hay <code>1/2</code> nào!).</p>

<p><b>Bước 2 (Tách riêng hai phép lai độc lập trên cặp NST số 9 và cặp NST số 11):</b></p>
<p>Vì cặp NST số 9 và cặp NST số 11 phân ly độc lập trong giảm phân, ta xét riêng từng tính trạng:</p>
<ul>
  <li><b>Phép lai nhóm máu (trên NST số 9):</b> <code>I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup></code> tạo ra đủ cả <code>4</code> nhóm máu đồng khả năng: <code>1/4 I<sup>A</sup>I<sup>B</sup></code> (nhóm máu <code>AB</code>) : <code>1/4 I<sup>A</sup>I<sup>O</sup></code> (nhóm máu <code>A</code>) : <code>1/4 I<sup>B</sup>I<sup>O</sup></code> (nhóm máu <code>B</code>) : <code>1/4 I<sup>O</sup>I<sup>O</sup></code> (nhóm máu <code>O</code>) ⇒ <code>P(Máu AB) = 1/4</code>.</li>
  <li><b>Phép lai sắc tố da (trên NST số 11):</b> <code>Aa × Aa → 1/4 AA : 2/4 Aa : 1/4 aa</code> ⇒ xác suất sinh con có da bình thường (<code>A–</code>) là <code>P(Da bình thường) = 3/4</code>.</li>
</ul>
<div class="math-block">P(Con đầu lòng máu AB, da bình thường) = P(I<sup>A</sup>I<sup>B</sup>) × P(A–)</div>
<p>✅ <b>Chốt Bước 2:</b> Đưa bài toán về phép nhân hai xác suất độc lập <code>P(I<sup>A</sup>I<sup>B</sup>) = 1/4</code> và <code>P(A–) = 3/4</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số rút gọn):</b></p>
<p>Thay hai giá trị xác suất vừa tìm được vào biểu thức (lưu ý đề bài hỏi <i>"đứa con đầu lòng"</i> không quy định trai hay gái nên không nhân hệ số giới tính):</p>
<div class="math-block">P(Máu AB, da bình thường) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span></div>
<p>Trong <code>3/16</code> khả năng này bao gồm <code>1/16</code> đứa trẻ đồng hợp <code>I<sup>A</sup>I<sup>B</sup> AA</code> (không mang gen bạch tạng) và <code>2/16</code> đứa trẻ dị hợp <code>I<sup>A</sup>I<sup>B</sup> Aa</code> (da bình thường nhưng mang alen lặn bạch tạng).</p>
<p>✅ <b>Chốt Bước 3:</b> Xác suất để đứa con đầu lòng của cặp vợ chồng có nhóm máu AB và da bình thường là <code>3/16</code>.</p>

<p><b>Bước 4 (Kiểm chứng toàn bộ 8 lớp kiểu hình có thể xuất hiện ở đời con &amp; Kết luận):</b></p>
<p>Cặp vợ chồng <code>I<sup>A</sup>I<sup>O</sup> Aa × I<sup>B</sup>I<sup>O</sup> Aa</code> là trường hợp đặc biệt thú vị trong y học di truyền vì có thể sinh con mang đủ cả <code>4</code> nhóm máu <code>AB, A, B, O</code>! Với mỗi nhóm máu trong <code>4</code> nhóm đó, đều có <code>3/16</code> xác suất da bình thường và <code>1/16</code> xác suất bị bạch tạng. Cộng toàn bộ <code>8</code> lớp kiểu hình: <code>4 × (3/16) + 4 × (1/16) = 12/16 + 4/16 = 16/16 = 1</code>! Vậy kết quả chính xác là <code>3/16</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Thiết lập ma trận tổ hợp giao tử hai cặp NST 4 tinh trùng × 4 trứng = 16 ô Punnett):</b></p>
<p>Xét trực tiếp các giao tử hai cặp NST do từng người tạo ra: người chồng <code>I<sup>A</sup>I<sup>O</sup> Aa</code> giảm phân tạo <code>4</code> loại tinh trùng ngang nhau <code>{1/4 I<sup>A</sup>A, 1/4 I<sup>A</sup>a, 1/4 I<sup>O</sup>A, 1/4 I<sup>O</sup>a}</code>; người vợ <code>I<sup>B</sup>I<sup>O</sup> Aa</code> giảm phân tạo <code>4</code> loại trứng ngang nhau <code>{1/4 I<sup>B</sup>A, 1/4 I<sup>B</sup>a, 1/4 I<sup>O</sup>A, 1/4 I<sup>O</sup>a}</code>.</p>

<p><b>Bước 2 (Khoanh vùng khối con 2 × 2 tạo nhóm máu AB trên lưới 16 ô đồng khả năng):</b></p>
<p>Trong bảng <code>4 × 4 = 16</code> ô tổ hợp đồng khả năng, để hợp tử mang nhóm máu <code>AB (I<sup>A</sup>I<sup>B</sup>)</code> thì bắt buộc phải lấy một trong <code>2</code> loại tinh trùng đầu mang <code>I<sup>A</sup></code> (<code>I<sup>A</sup>A, I<sup>A</sup>a</code>) kết hợp với một trong <code>2</code> loại trứng đầu mang <code>I<sup>B</sup></code> (<code>I<sup>B</sup>A, I<sup>B</sup>a</code>), tạo thành khối con gồm <code>2 × 2 = 4</code> ô. Trong <code>4</code> ô máu <code>AB</code> này chỉ có duy nhất <code>1</code> ô bị bạch tạng là <code>(♂ I<sup>A</sup>a × ♀ I<sup>B</sup>a → I<sup>A</sup>I<sup>B</sup> aa)</code>:</p>
<div class="math-block">P(Máu AB, da bình thường) = <span class="m-frac"><span class="num">2 × 2 − 1</span><span class="den">4 × 4</span></span> = <span class="m-frac"><span class="num">4 − 1</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> (tách tích từng cặp NST số 9 và số 11) giúp nhân nhẩm trong 5 giây và mở rộng dễ dàng khi kết hợp thêm hệ nhóm máu <code>Rh (D, d)</code> trên NST số 1 hoặc nhóm máu <code>MN</code> trên NST số 4! <b>Cách 2</b> (khối giao tử <code>2 × 2</code>) giúp kiểm chứng trực quan số lượng kiểu gen thành phần và chuyển tiếp mượt mà sang các bài toán liên kết gen thật sự ở Cấp độ 3 (như hội chứng loạn sản móng – xương bánh chè liên kết trực tiếp với locus nhóm máu <code>ABO</code> trên cùng NST số 9!).</p>`,
      finalAnswerHtml: 'Xác suất sinh con đầu lòng có nhóm máu AB và da bình thường là <code>3/16</code>.',
      answerCalcHtml: '<code>Chồng chắc chắn I<sup>A</sup>I<sup>O</sup> Aa, Vợ chắc chắn I<sup>B</sup>I<sup>O</sup> Aa ⇒ P(Máu AB) = 1/4, P(Da bình thường A–) = 3/4 ⇒ P = (1/4) × (3/4) = 3/16</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng cả 8 lớp kiểu hình đời con: mỗi nhóm máu trong 4 nhóm (<code>AB, A, B, O</code>) đều có <code>3/16</code> da bình thường + <code>1/16</code> bạch tạng; tổng cộng <code>4 × (3/16 + 1/16) = 16/16 = 1</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Áp quán tính máy móc hệ số 2/3 vào kiểu gen dị hợp của chồng hoặc vợ):</b> Quen tay từ các bài có anh/em ruột mắc bệnh nên nhân thêm <code>(2/3)</code> cho chồng hoặc vợ (dẫn tới đáp số sai <code>1/8</code> hoặc <code>1/12</code> — quên rằng khi chính <i>bố/mẹ đẻ</i> là đồng hợp lặn <code>I<sup>O</sup>I<sup>O</sup> aa</code> thì con kiểu hình trội chắc chắn <code>100%</code> dị hợp!).</li><li><b>Bẫy 2 (Nhân dư hệ số 1/2 giới tính dù đề không hỏi trai hay gái):</b> Đề chỉ hỏi <i>"đứa con đầu lòng"</i> nhưng thí sinh tự ý nhân thêm <code>1/2</code> (dẫn tới đáp số sai <code>3/32</code>).</li><li><b>Bẫy 3 (Quên khả năng xuất hiện alen I<sup>O</sup> ở bố mẹ nên tưởng A × B tạo 100% máu AB):</b> Tưởng chồng máu A là <code>I<sup>A</sup>I<sup>A</sup></code> và vợ máu B là <code>I<sup>B</sup>I<sup>B</sup></code> nên tính <code>1 × (3/4)</code> (dẫn tới đáp số sai <code>3/4</code>).</li></ul>`
    }
  },

  /* ========================================================================
     CHUYÊN ĐỀ 206: THÁP NĂNG LƯỢNG SINH THÁI, HIỆU SUẤT 10% & CHU TRÌNH C–N
     ======================================================================== */
  {
    id: 206,
    grade: 2,
    domain: 'eco',
    curriculumRank: 6,
    traditions: ['vn', 'uk_eu'],
    topic: 'Dạng 6: Tháp Năng Lượng Lindeman, Ngân Sách Đồng Hóa (I = A + F, A = P + R) & Chu Trình C–N',
    shortTitle: 'Tháp Năng Lượng Sinh Thái, Hiệu Suất Sinh Thái & Chu Trình Cacbon – Nitơ',
    title: 'Tính Hiệu Suất Sinh Thái Giữa Các Bậc Dinh Dưỡng Trên Tháp Năng Lượng Đồng Cỏ',
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, British Biology Olympiad (BBO) & IJSO',
    stars: 3,
    vizId: 'bio_206_energy10',
    vizTitle: 'Tháp Năng Lượng Sinh Thái (kcal/m²/năm), Hiệu Suất Từng Bậc & Chu Trình Nitơ',
    vizGuideHtml: 'Điều chỉnh hiệu suất đồng hóa hoặc chuyển sang tab ngân sách năng lượng để quan sát dòng thất thoát hô hấp <code>R</code>, bài tiết <code>F</code> và dòng chuyển bậc.',
    answerUnit: '%',
    answerTolerance: {"value":12.5,"relTol":0.005,"absTol":0.02},
    answerPlaceholder: 'Nhập hiệu suất sinh thái H (%)...',
    acceptedAnswers: ['12.5', '12,5'],
    statementHtml: `<p>Khi nghiên cứu dòng năng lượng chảy qua một hệ sinh thái đồng cỏ tự nhiên trong vòng 1 năm (đơn vị <code>kcal/m²/năm</code>), các nhà sinh thái học đo được mức năng lượng đồng hóa ở <code>3</code> mắt xích kế tiếp nhau như sau: <b>Sinh vật sản xuất</b> (thảm cỏ) tích lũy được <code>E₁ = 2,0 × 10⁶ kcal/m²/năm</code>; <b>Sinh vật tiêu thụ bậc 1</b> (côn trùng ăn cỏ) đồng hóa được <code>E₂ = 2,4 × 10⁵ kcal/m²/năm</code>; và <b>Sinh vật tiêu thụ bậc 2</b> (chim ăn côn trùng) đồng hóa được <code>E₃ = 3,0 × 10⁴ kcal/m²/năm</code>.</p><p>Tính hiệu suất sinh thái <code>H</code> của <b>bậc dinh dưỡng cấp 3</b> so với <b>bậc dinh dưỡng cấp 2</b> trong hệ sinh thái này (theo đơn vị <code>%</code>).</p>`,
    hints: [
      'Đọc cực kỳ cẩn thận thuật ngữ Sinh thái học: "Bậc dinh dưỡng cấp 1" là Sinh vật sản xuất; "Bậc dinh dưỡng cấp 2" là Sinh vật tiêu thụ bậc 1; còn "Bậc dinh dưỡng cấp 3" chính là Sinh vật tiêu thụ bậc 2!',
      'Vậy năng lượng của bậc dinh dưỡng cấp 2 là <code>E₂ = 2,4 × 10⁵ = 240 000</code> và của bậc dinh dưỡng cấp 3 là <code>E₃ = 3,0 × 10⁴ = 30 000</code>.',
      'Áp dụng công thức hiệu suất sinh thái Lindeman: <code>H = (E₃ ÷ E₂) × 100%</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Theo Định luật Nhiệt động lực học và mô hình dòng năng lượng hệ sinh thái của Raymond Lindeman (1942), năng lượng chảy qua quần xã theo một chiều duy nhất: tại mỗi bậc dinh dưỡng, khoảng <code>85% – 92%</code> năng lượng bị tiêu hao không hồi phục dưới dạng nhiệt hô hấp (<code>R</code>), rơi rụng và chất bài tiết (<code>F</code>), chỉ còn khoảng <code>8% – 15%</code> chuyển lên tích lũy đồng hóa ở bậc dinh dưỡng kế tiếp (tạo nên hình tháp năng lượng luôn đáy rộng đỉnh nhọn, không bao giờ bị đảo ngược!). Tuy nhiên, chiếc bẫy làm hàng loạt thí sinh giỏi sẩy chân ngay câu mở đầu không nằm ở phép chia, mà nằm ở <b>độ lệch chỉ số <code>+1</code> giữa hai hệ danh pháp sinh thái học</b>: <b>Sinh vật sản xuất</b> là <i>Bậc dinh dưỡng cấp 1</i>, nên <b>Sinh vật tiêu thụ bậc <code>m</code></b> luôn thuộc <b>Bậc dinh dưỡng cấp <code>(m + 1)</code></b>!</p><ol><li><b>Mở khóa 1 (Lập bảng ánh xạ chuẩn xác từ mắt xích thức ăn sang cấp bậc dinh dưỡng):</b> Thảm cỏ (SV sản xuất) = Bậc dinh dưỡng cấp 1 (<code>E₁ = 2,0 × 10⁶</code>); Côn trùng ăn cỏ (SV tiêu thụ bậc 1) = <b>Bậc dinh dưỡng cấp 2</b> (<code>E₂ = 2,4 × 10⁵</code>); Chim ăn côn trùng (SV tiêu thụ bậc 2) = <b>Bậc dinh dưỡng cấp 3</b> (<code>E₃ = 3,0 × 10⁴</code>).</li><li><b>Mở khóa 2 (Áp đúng tỉ số hiệu suất sinh thái H<sub>3/2</sub> của cấp 3 so với cấp 2):</b> Phải lấy năng lượng đồng hóa của bậc dinh dưỡng cấp 3 chia cho bậc dinh dưỡng cấp 2 (<code>E₃ ÷ E₂</code>), tuyệt đối không lấy <code>E₂ ÷ E₁</code>!</li><li><b>Mở khóa 3 (Đồng bộ hóa lũy thừa cơ số 10 trước khi chia):</b> Quy đổi về cùng đơn vị hoặc rút gọn mũ <code>10⁴ ÷ 10⁵ = 0,1</code> để tìm chính xác <code>(30 000 ÷ 240 000) × 100% = 12,5%</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Quy đổi cùng bậc đơn vị ★',
        title: 'Ánh xạ chuẩn cấp bậc dinh dưỡng và quy đổi năng lượng về số nguyên chuẩn kcal/m²/năm',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Đổi ký hiệu lũy thừa 10 ra số nguyên &amp; Ánh xạ cấp bậc dinh dưỡng):</b></p>
<ul>
  <li><b>Đơn vị đo dòng năng lượng đồng hóa chuẩn:</b> Toàn bộ ba mắt xích đều đã được đo trên cùng đơn vị diện tích và thời gian là <code>kcal/m²/năm</code> (tương đương <code>kcal·m⁻²·năm⁻¹</code>).</li>
  <li><b>Bậc dinh dưỡng cấp 1</b> (Sinh vật sản xuất — thảm cỏ): <code>E₁ = 2,0 × 10⁶ = 2 000 000 kcal/m²/năm</code>.</li>
  <li><b>Bậc dinh dưỡng cấp 2</b> (Sinh vật tiêu thụ bậc 1 — côn trùng ăn cỏ): <code>E₂ = 2,4 × 10⁵ = 240 000 kcal/m²/năm</code>.</li>
  <li><b>Bậc dinh dưỡng cấp 3</b> (Sinh vật tiêu thụ bậc 2 — chim ăn côn trùng): <code>E₃ = 3,0 × 10⁴ = 30 000 kcal/m²/năm</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Khóa chặt cặp đại lượng cần so sánh theo yêu cầu đề bài: tử số là bậc dinh dưỡng cấp 3 (<code>E₃ = 30 000 kcal/m²/năm</code>) và mẫu số là bậc dinh dưỡng cấp 2 (<code>E₂ = 240 000 kcal/m²/năm</code>).</p>

<p><b>Bước 2 (Phát biểu công thức Hiệu suất sinh thái Lindeman &amp; Kiểm tra điều kiện áp dụng):</b></p>
<p>Trong một chuỗi thức ăn ở trạng thái cân bằng động theo chu kỳ năm, <b>hiệu suất sinh thái</b> (<i>Ecological / Trophic Transfer Efficiency</i>) của bậc dinh dưỡng cấp <code>k</code> so với bậc dinh dưỡng đứng ngay trước nó là cấp <code>(k − 1)</code> được định nghĩa bằng tỉ lệ phần trăm giữa năng lượng đồng hóa ở bậc <code>k</code> và năng lượng đồng hóa ở bậc <code>(k − 1)</code>:</p>
<div class="math-block">H<sub>k / (k − 1)</sub> = <span class="m-frac"><span class="num">E<sub>k</sub></span><span class="den">E<sub>k − 1</sub></span></span> × 100% &nbsp;&nbsp;(với k = 3 &nbsp;⇒&nbsp; H<sub>3/2</sub> = <span class="m-frac"><span class="num">E₃</span><span class="den">E₂</span></span> × 100%)</div>
<ul>
  <li><code>E₃</code>: năng lượng đồng hóa thực tế của mắt xích chim ăn côn trùng (bậc dinh dưỡng cấp 3).</li>
  <li><code>E₂</code>: năng lượng đồng hóa thực tế của mắt xích côn trùng ăn cỏ (bậc dinh dưỡng cấp 2).</li>
  <li>Theo Định luật II Nhiệt động lực học, hiệu suất sinh thái luôn phải thỏa mãn bất đẳng thức vật lý nghiêm ngặt <code>0% &lt; H &lt; 100%</code> (thực tế phổ biến quanh ngưỡng <code>5% – 20%</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập đúng biểu thức <code>H<sub>3/2</sub> = (E₃ ÷ E₂) × 100%</code> cùng ngưỡng kiểm định nhiệt động lực học.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính kết quả):</b></p>
<p>Thay <code>E₃ = 30 000 kcal/m²/năm</code> và <code>E₂ = 240 000 kcal/m²/năm</code> vào công thức và rút gọn phân số từng bước:</p>
<div class="math-block">H<sub>3/2</sub> = <span class="m-frac"><span class="num">30 000</span><span class="den">240 000</span></span> × 100% = <span class="m-frac"><span class="num">30</span><span class="den">240</span></span> × 100% = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> × 100% = 0,125 × 100% = 12,5%</div>
<p>✅ <b>Chốt Bước 3:</b> Hiệu suất sinh thái của bậc dinh dưỡng cấp 3 so với bậc dinh dưỡng cấp 2 trong hệ sinh thái đồng cỏ này bằng <code>12,5%</code>.</p>

<p><b>Bước 4 (Thử lại vào đề gốc, Phân tích tính hợp lý sinh lý học so với bậc dưới &amp; Kết luận):</b></p>
<p>Thử lại trực tiếp: lấy <code>E₂ × H<sub>3/2</sub> = (2,4 × 10⁵) × 12,5% = 240 000 × (1/8) = 30 000 = 3,0 × 10⁴ kcal/m²/năm = E₃</code> — khớp chính xác 100%! Đối chiếu thêm với hiệu suất chuyển bậc ở tầng dưới từ bậc 1 sang bậc 2 là <code>H<sub>2/1</sub> = (2,4 × 10⁵ ÷ 2,0 × 10⁶) × 100% = 12,0%</code>: ta thấy <code>H<sub>3/2</sub> (12,5%) &gt; H<sub>2/1</sub> (12,0%)</code> hoàn toàn phù hợp với quy luật sinh lý tiêu hóa thực nghiệm (động vật ăn thịt ở bậc 3 tiêu hóa thức ăn giàu prôtêin/lipit từ mô côn trùng dễ dàng hơn so với côn trùng ở bậc 2 ăn mô lá cỏ chứa nhiều vách xenlulozơ khó phân giải!). Đơn vị trên tử và dưới mẫu triệt tiêu sạch sẽ cho kết quả không thứ nguyên <code>12,5%</code>.</p>`
      },
      {
        tab: 'Cách 2: Đại số lũy thừa cơ số 10',
        title: 'Tách thương số phần hệ số định trị và phần mũ 10⁴ / 10⁵ kết hợp kiểm chứng hiệu suất gộp',
        bodyHtml: `<p><b>Bước 1 (Tách riêng phần hệ số thập phân và phần lũy thừa cơ số 10 không cần viết dãy chữ số 0):</b></p>
<p>Trong các đề thi BBO / IJSO quốc tế, năng lượng sinh quyển thường được cho tới bậc <code>10⁹ – 10¹⁵ J</code>; nếu viết bung ra các chữ số <code>0</code> rất dễ đếm sót một số <code>0</code>! Thay vào đó, ta giữ nguyên chuẩn ký hiệu khoa học <code>E₃ = 3,0 × 10⁴</code> và <code>E₂ = 2,4 × 10⁵</code> rồi áp dụng quy tắc chia hai lũy thừa cùng cơ số <code>10<sup>m</sup> ÷ 10<sup>n</sup> = 10<sup>m − n</sup></code>.</p>

<p><b>Bước 2 (Rút gọn biểu thức mũ và đối chiếu qua tính chất bắc cầu H<sub>3/1</sub> = H<sub>2/1</sub> × H<sub>3/2</sub>):</b></p>
<div class="math-block">H<sub>3/2</sub> = <span class="m-frac"><span class="num">3,0</span><span class="den">2,4</span></span> × 10<sup>4 − 5</sup> × 100% = <span class="m-frac"><span class="num">5</span><span class="den">4</span></span> × 10⁻¹ × 100% = 1,25 × 10% = 12,5%<br/>(Đối chứng bắc cầu: H<sub>3/1</sub> = <span class="m-frac"><span class="num">3,0 × 10⁴</span><span class="den">2,0 × 10⁶</span></span> = 0,015 &nbsp;;&nbsp; H<sub>2/1</sub> = 0,12 &nbsp;⇒&nbsp; H<sub>3/2</sub> = <span class="m-frac"><span class="num">0,015</span><span class="den">0,12</span></span> × 100% = 12,5%)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> rất trực quan, dễ đọc với các con số vừa phải dưới <code>10⁶</code>. Trong khi đó, <b>Cách 2</b> (tách định trị – số mũ và hằng đẳng thức nhân hiệu suất chuỗi <code>H<sub>n/1</sub> = H<sub>2/1</sub> × H<sub>3/2</sub> × ... × H<sub>n/(n−1)</sub></code>) là kỹ năng chuẩn mực bắt buộc để xử lý nhanh, không sai lệch dấu phẩy thập phân trước các bảng dữ liệu hệ sinh thái thực địa nhiều bậc dinh dưỡng!</p>`
      }
    ],
    finalAnswerHtml: 'Hiệu suất sinh thái của bậc dinh dưỡng cấp 3 so với cấp 2 là <code>12,5%</code>.',
    answerCalcHtml: '<code>Bậc DD cấp 2 (SVTT bậc 1): E₂ = 2,4 × 10⁵; Bậc DD cấp 3 (SVTT bậc 2): E₃ = 3,0 × 10⁴ ⇒ H<sub>3/2</sub> = (3,0 × 10⁴ ÷ 2,4 × 10⁵) × 100% = (1/8) × 100% = 12,5%</code>.',
    answerVerifyHtml: 'Kiểm chứng nhân ngược và bắc cầu 3 bậc: <code>E₂ × 12,5% = 240 000 × 0,125 = 30 000 = E₃</code>; đồng thời <code>H<sub>2/1</sub> × H<sub>3/2</sub> = 12,0% × 12,5% = 1,5% = E₃ ÷ E₁</code> khớp tuyệt đối.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đánh đồng "Bậc dinh dưỡng cấp k" với "Sinh vật tiêu thụ bậc k"):</b> Nhầm bậc dinh dưỡng cấp 2 là cỏ và cấp 3 là côn trùng nên lấy <code>E₂ ÷ E₁ = (2,4 × 10⁵ ÷ 2,0 × 10⁶) × 100%</code> (dẫn tới đáp số sai <code>12%</code>).</li><li><b>Bẫy 2 (Sai số mũ lũy thừa cơ số 10 khi rút gọn 10⁴ ÷ 10⁵):</b> Quên nhân <code>10⁻¹ = 0,1</code> nên viết <code>(3,0 ÷ 2,4) × 100%</code> (dẫn tới đáp số sai phi vật lý <code>125%</code> — hiệu suất sinh thái không bao giờ vượt quá <code>100%</code>!).</li><li><b>Bẫy 3 (Tính nhầm hiệu suất tổng của bậc 3 so với bậc 1 gốc):</b> Lấy <code>E₃ ÷ E₁ = (3,0 × 10⁴ ÷ 2,0 × 10⁶) × 100%</code> (dẫn tới đáp số sai <code>1,5%</code>).</li></ul>`,
    mindsetHtml: `<p><b>Mở rộng quy tắc giới hạn chiều dài chuỗi thức ăn:</b> Chính vì mỗi bậc chỉ giữ lại được khoảng <code>10%</code> năng lượng, nên tới bậc dinh dưỡng cấp 5 hoặc cấp 6 năng lượng còn lại chỉ bằng <code>10⁻⁴ – 10⁻⁵</code> năng lượng ban đầu, không đủ duy trì một quần thể vật ăn thịt có kích thước tối thiểu tồn tại bền vững — đó là lý do các chuỗi thức ăn trên cạn hiếm khi vượt quá <code>4 – 5</code> mắt xích!</p>`,

    exam2: {
      title: 'Ngân Sách Phân Bổ Năng Lượng Ở Quần Thể Sâu Ăn Lá: Ăn Vào (I), Đồng Hóa (A) & Sản Lượng (P)',
      exam: 'USABO Open, British Biology Olympiad (BBO) & Đề Chuyên Sinh KHTN',
      twistSummary: 'Đi sâu vào bên trong một bậc dinh dưỡng: tách năng lượng ăn vào I = A + F (phân thải không tiêu hóa) và năng lượng đồng hóa A = P (sinh khối mới) + R (hô hấp).',
      answerUnit: '%',
      answerPlaceholder: 'Nhập hiệu suất sản xuất ròng P/A (%)...',
      acceptedAnswers: ['20'],
      statementHtml: `<p>Trong một khu rừng sồi ôn đới, nghiên cứu ngân sách năng lượng của quần thể sâu bướm ăn lá trong một mùa sinh trưởng ghi nhận: tổng năng lượng chứa trong lượng lá sồi mà quần thể sâu đã ăn vào là <code>I = 4000 kcal/m²</code>. Trong đó, phần năng lượng không tiêu hóa được bị thải ra ngoài trực tiếp theo phân là <code>F = 2400 kcal/m²</code> (chủ yếu là xenlulozơ và lignin), phần còn lại được hấp thu qua thành ruột vào máu và tế bào gọi là năng lượng <b>đồng hóa</b> (<code>A</code>). Tiếp đó, quần thể sâu đã tiêu hao <code>R = 1280 kcal/m²</code> dưới dạng nhiệt qua quá trình hô hấp tế bào để duy trì hoạt động sống; phần năng lượng đồng hóa còn dư mới được tích lũy thành sinh khối tăng trưởng và sinh sản mới của sâu (sản lượng thứ cấp <code>P</code>).</p><p>Tính <b>hiệu suất sản xuất ròng</b> (tỉ lệ phần trăm năng lượng tích lũy thành sản lượng mới <code>P</code> so với năng lượng đã <b>đồng hóa</b> <code>A</code>: <code>NPE = P / A × 100%</code>) của quần thể sâu này (theo đơn vị <code>%</code>).</p>`,
      hints: [
        'Năng lượng thải qua phân <code>F = 2400 kcal/m²</code> chưa từng đi vào nội môi tế bào sâu nên KHÔNG thuộc phần năng lượng đồng hóa! Hãy tính năng lượng đồng hóa <code>A = I − F</code> trước.',
        'Từ năng lượng đồng hóa <code>A</code>, trừ đi năng lượng đốt cháy cho hô hấp tế bào <code>R = 1280 kcal/m²</code> để tìm sản lượng sinh khối mới <code>P = A − R</code>.',
        'Chia sản lượng mới <code>P</code> cho năng lượng đồng hóa <code>A</code> rồi nhân <code>100%</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Để hiểu thấu ngân sách năng lượng bên trong <i>một</i> bậc dinh dưỡng dị dưỡng (như quần thể sâu bướm ăn lá sồi, <i>Campbell Biology</i> Chương 55), ta phải phân biệt rạch ròi hai ranh giới giải phẫu – sinh lý nối tiếp nhau: ranh giới thứ nhất là <b>thành biểu mô ống tiêu hóa</b> — lòng ruột thực chất vẫn thông với môi trường ngoài nên phần thức ăn không tiêu hóa được thải ra theo phân (<code>F = 2400 kcal/m²</code>, chủ yếu là sợi xenlulozơ và lignin cứng) <b>chưa bao giờ đi vào nội môi tế bào sâu</b>, do đó chỉ phần năng lượng thấm qua thành ruột là <code>A = I − F</code> mới được gọi là <b>năng lượng đồng hóa (Assimilation)</b>! Ranh giới thứ hai nằm bên trong <b>tế bào và ti thể</b>: năng lượng đồng hóa <code>A</code> được chia làm hai ngả là đốt cháy giải phóng nhiệt qua hô hấp tế bào để duy trì sự sống (<code>R = 1280 kcal/m²</code>) và kết tinh thành mô cơ thể mới / trứng mới gọi là <b>sản lượng thứ cấp (<code>P = A − R</code>)</b>. Nếu chia nhầm <code>P</code> cho tổng thức ăn ăn vào <code>I</code> thay vì chia cho năng lượng đã đồng hóa <code>A</code>, ta sẽ nhầm sang một chỉ số hoàn toàn khác!</p><ol><li><b>Mở khóa 1 (Lọc bỏ phần phân thải F khỏi thức ăn ăn vào I để tìm năng lượng đồng hóa A):</b> Áp dụng phương trình tại ống tiêu hóa <code>I = A + F ⇒ A = 4000 − 2400 = 1600 kcal/m²</code>.</li><li><b>Mở khóa 2 (Trừ chi phí hô hấp tế bào R khỏi A để tìm sản lượng sinh khối mới P):</b> Áp dụng phương trình chuyển hóa nội bào <code>A = P + R ⇒ P = 1600 − 1280 = 320 kcal/m²</code>.</li><li><b>Mở khóa 3 (Tính hiệu suất sản xuất ròng NPE = P / A × 100%):</b> Lập tỉ số giữa sản lượng sinh khối mới <code>P</code> và năng lượng đồng hóa <code>A</code>: <code>(320 ÷ 1600) × 100% = 20%</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện ngân sách năng lượng &amp; Phân biệt chuẩn 3 chỉ số hiệu suất sinh lý – sinh thái):</b></p>
<ul>
  <li><b>Tổng năng lượng ăn vào (Ingestion):</b> <code>I = 4000 kcal/m²</code> (tổng hóa năng chứa trong sinh khối lá sồi mà quần thể sâu bướm đã gặm nuốt trong mùa sinh trưởng).</li>
  <li><b>Năng lượng không tiêu hóa thải qua phân (Feces):</b> <code>F = 2400 kcal/m²</code> (chất xơ xenlulozơ, lignin đi xuyên qua ống ruột ra ngoài mà không hấp thu vào tế bào sâu).</li>
  <li><b>Năng lượng tiêu hao qua hô hấp tế bào (Respiration):</b> <code>R = 1280 kcal/m²</code> (hóa năng đã đồng hóa bị oxi hóa trong ti thể để tạo ATP và tỏa nhiệt duy trì hoạt động sống).</li>
  <li><b>Đại lượng cần tìm:</b> Hiệu suất sản xuất ròng (<i>Net Production Efficiency</i>) tính trên năng lượng đã <b>đồng hóa</b>: <code>NPE = (P ÷ A) × 100%</code> (phân biệt rạch ròi với hiệu suất đồng hóa <code>AE = A / I</code> và hiệu suất sản xuất thô <code>GPE = P / I</code>!).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định đúng mẫu số của hiệu suất sản xuất ròng <code>NPE</code> là năng lượng đồng hóa <code>A</code> chứ không phải tổng năng lượng ăn vào <code>I</code>.</p>

<p><b>Bước 2 (Áp dụng Định luật I Nhiệt động lực học thiết lập hai phương trình cân bằng năng lượng nối tiếp):</b></p>
<p>Theo định luật bảo toàn năng lượng áp dụng cho hệ quần thể sâu bướm trong một mùa sinh trưởng khép kín:</p>
<ul>
  <li><b>Phương trình cân bằng tiêu hóa – hấp thu (tại thành ống tiêu hóa):</b> Toàn bộ năng lượng thức ăn ăn vào <code>I</code> chỉ đi theo hai con đường là hấp thu vào nội môi (đồng hóa <code>A</code>) hoặc thải ra theo phân <code>F</code>.</li>
  <li><b>Phương trình cân bằng chuyển hóa nội bào (bên trong mô cơ thể):</b> Toàn bộ năng lượng đã đồng hóa <code>A</code> chỉ phân bổ cho hai mục đích là tiêu hao hô hấp <code>R</code> và tích lũy thành sản lượng sinh khối thứ cấp mới <code>P</code>.</li>
</ul>
<div class="math-block">I = A + F &nbsp;⇒&nbsp; A = I − F<br/>A = P + R &nbsp;⇒&nbsp; P = A − R = I − F − R &nbsp;⇒&nbsp; NPE = <span class="m-frac"><span class="num">P</span><span class="den">A</span></span> × 100% = <span class="m-frac"><span class="num">I − F − R</span><span class="den">I − F</span></span> × 100%</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập hệ phương trình bảo toàn hai bậc cho phép xác định tường minh cả tử số <code>P</code> và mẫu số <code>A</code> từ ba số đo thực nghiệm <code>I, F, R</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay <code>I = 4000 kcal/m²</code>, <code>F = 2400 kcal/m²</code> và <code>R = 1280 kcal/m²</code> vào từng phương trình để tính tuần tự <code>A</code>, <code>P</code> và <code>NPE</code>:</p>
<div class="math-block">A = 4000 − 2400 = 1600 (kcal/m²)<br/>P = 1600 − 1280 = 320 (kcal/m²)<br/>NPE = <span class="m-frac"><span class="num">320</span><span class="den">1600</span></span> × 100% = <span class="m-frac"><span class="num">32</span><span class="den">160</span></span> × 100% = <span class="m-frac"><span class="num">1</span><span class="den">5</span></span> × 100% = 20%</div>
<p>✅ <b>Chốt Bước 3:</b> Hiệu suất sản xuất ròng trên năng lượng đồng hóa của quần thể sâu bướm ăn lá là <code>NPE = 20%</code>.</p>

<p><b>Bước 4 (Thử lại cân bằng năng lượng toàn cục, Đối chiếu quy tắc nhân hiệu suất &amp; Kết luận):</b></p>
<p>Kiểm chứng tổng bảo toàn năng lượng đầu vào: <code>F + R + P = 2400 + 1280 + 320 = 4000 kcal/m² = I</code> — cân bằng khép kín 100% không thiếu một kilocalo nào! Đồng thời kiểm tra hằng đẳng thức nhân hiệu suất: hiệu suất đồng hóa <code>AE = A / I = 1600 ÷ 4000 = 40%</code> nhân với hiệu suất sản xuất ròng <code>NPE = 20%</code> cho ra <code>40% × 20% = 8%</code>, đúng bằng hiệu suất sản xuất thô <code>GPE = P / I = 320 ÷ 4000 = 8%</code>! Giá trị <code>NPE = 20%</code> cũng hoàn toàn đặc trưng cho động vật biến nhiệt (côn trùng không tốn năng lượng điều nhiệt sưởi ấm cơ thể nên đạt <code>NPE ≈ 15% – 40%</code>, cao gấp ~10 lần thú đẳng nhiệt!). Vậy đáp số chính xác là <code>20%</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp chuẩn hóa trực tiếp ngân sách đồng hóa A về 100% qua tỷ trọng hô hấp R / A):</b></p>
<p>Sau khi tìm được năng lượng đồng hóa <code>A = I − F = 4000 − 2400 = 1600 kcal/m²</code>, ta chia thẳng cả hai vế của phương trình nội bào <code>P + R = A</code> cho <code>A</code> để thu được đẳng thức phân bổ tỷ trọng không thứ nguyên: <code>(P / A) + (R / A) = 1</code> (tức <code>NPE + %Hô hấp trên đồng hóa = 100%</code>).</p>

<p><b>Bước 2 (Tính tỷ lệ năng lượng đồng hóa tiêu hao cho hô hấp rồi lấy phần bù 100%):</b></p>
<p>Không cần tính giá trị trung gian <code>P</code> theo <code>kcal/m²</code>, ta tính thẳng phần trăm năng lượng đồng hóa bị đốt cháy thành nhiệt hô hấp:</p>
<div class="math-block">%Chi phí hô hấp = <span class="m-frac"><span class="num">R</span><span class="den">A</span></span> × 100% = <span class="m-frac"><span class="num">1280</span><span class="den">1600</span></span> × 100% = <span class="m-frac"><span class="num">4</span><span class="den">5</span></span> × 100% = 80%<br/>⇒ NPE = 100% − %Chi phí hô hấp = 100% − 80% = 20%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> cung cấp con số tuyệt đối của sản lượng thứ cấp <code>P = 320 kcal/m²</code> (rất cần khi đề hỏi tiếp năng lượng tối đa chim ăn sâu có thể khai thác từ quần thể sâu!). Trong khi đó, <b>Cách 2</b> làm nổi bật bản chất sinh lý học so sánh trong các đề USABO / BBO: chỉ cần nhìn tỷ lệ chi phí hô hấp <code>R / A = 80%</code> (động vật biến nhiệt) so với <code>R / A = 98%</code> (chim, thú đẳng nhiệt) là đọc ra ngay <code>NPE = 20%</code> so với <code>NPE = 2%</code> chỉ bằng một phép trừ nhẩm!</p>`,
      finalAnswerHtml: 'Hiệu suất sản xuất ròng trên năng lượng đồng hóa của quần thể sâu là <code>NPE = 20%</code>.',
      answerCalcHtml: '<code>A = I − F = 4000 − 2400 = 1600 kcal/m²; P = A − R = 1600 − 1280 = 320 kcal/m² ⇒ NPE = (P ÷ A) × 100% = (320 ÷ 1600) × 100% = 20%</code>.',
      answerVerifyHtml: 'Kiểm chứng bảo toàn năng lượng &amp; hằng đẳng thức hiệu suất: <code>F (2400) + R (1280) + P (320) = 4000 kcal/m² = I</code>; đồng thời <code>AE (40%) × NPE (20%) = 8% = P ÷ I (320 ÷ 4000)</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Chia nhầm sản lượng mới P cho năng lượng ăn vào I = 4000 thay vì đồng hóa A = 1600):</b> Lấy <code>(320 ÷ 4000) × 100%</code> — đó là <i>hiệu suất sản xuất thô</i> <code>P / I</code> chứ không phải hiệu suất sản xuất ròng <code>NPE = P / A</code> mà đề yêu cầu (dẫn tới đáp số sai <code>8%</code>).</li><li><b>Bẫy 2 (Dừng lại ở bước tính hiệu suất đồng hóa AE = A / I):</b> Tính <code>A = 1600</code> rồi chia cho <code>I = 4000</code> và kết luận vội vàng (dẫn tới đáp số sai <code>40%</code>).</li><li><b>Bẫy 3 (Quên trừ phân thải F khi tính P hoặc lấy nhầm R / A làm NPE):</b> Nếu lấy <code>R ÷ A = 1280 ÷ 1600</code> mà quên trừ khỏi <code>100%</code> sẽ điền nhầm tỷ lệ thất thoát nhiệt hô hấp là <code>80%</code>!</li></ul>`
    },

    exam3: {
      title: 'Dòng Năng Lượng Từ Bức Xạ Quang Hợp Hữu Hiệu (PAR) Qua GPP, NPP Tới Gia Súc',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, Singapore SJBO & IJSO Quốc Tế',
      twistSummary: 'Nối liền toàn chuỗi từ Mặt Trời → Năng suất sơ cấp thô (GPP) → Năng suất sơ cấp tinh (NPP = GPP − Ra) → Năng lượng đồng hóa của đàn bò.',
      answerUnit: 'triệu kcal',
      answerTolerance: {"value":1.6,"relTol":0.005,"absTol":0.01},
      answerPlaceholder: 'Nhập năng lượng đàn bò đồng hóa (triệu kcal)...',
      acceptedAnswers: ['1.6', '1,6'],
      statementHtml: `<p>Trong một vụ canh tác trên diện tích <code>1 ha</code>, một cánh đồng ngô nhận được tổng năng lượng bức xạ mặt trời thuộc dải bước sóng quang hợp hữu hiệu (<code>PAR</code>, từ <code>400 nm</code> đến <code>700 nm</code>) là <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal</code> (tức <code>1250 triệu kcal</code>). Quần thể ngô quang hợp chuyển hóa được <code>2,0%</code> nguồn năng lượng <code>PAR</code> này thành tổng năng lượng hóa học trong chất hữu cơ tổng hợp được (gọi là <b>năng suất sơ cấp thô <code>GPP</code></b>). Để duy trì hoạt động sống của rễ, thân, lá suốt vụ mùa, bản thân cây ngô đã sử dụng hết <code>36%</code> năng lượng <code>GPP</code> cho hô hấp tự dưỡng (<code>R<sub>a</sub></code>); phần còn lại tích lũy thành sinh khối cây ngô gọi là <b>năng suất sơ cấp tinh <code>NPP</code></b>. Toàn bộ sinh khối <code>NPP</code> này được thu làm thức ăn ủ chua nuôi đàn bò thịt với hiệu suất đồng hóa của đàn bò đạt <code>10%</code> so với <code>NPP</code>.</p><p>Tính tổng năng lượng mà đàn bò thịt đồng hóa được từ <code>1 ha</code> cánh đồng ngô đó (theo đơn vị <code>triệu kcal</code>, với <code>1 triệu kcal = 10⁶ kcal</code>).</p>`,
      hints: [
        'Đổi ngay <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal = 1250 triệu kcal</code> để mọi phép tính phía sau gọn nhẹ hoàn toàn theo đơn vị <code>triệu kcal</code>!',
        'Tính năng suất sơ cấp thô <code>GPP = 2,0% × 1250</code> (triệu kcal).',
        'Cây ngô tự hô hấp mất <code>36% GPP</code> nghĩa là năng suất sơ cấp tinh còn lại cho sinh vật tiêu thụ sử dụng là <code>NPP = (100% − 36%) × GPP = 64% × GPP</code>, sau đó nhân tiếp <code>10%</code> của đàn bò!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán mô phỏng trọn vẹn tuyến truyền tải năng lượng của một hệ sinh thái nông nghiệp hiện đại trên <code>1 ha</code> từ nguồn sáng Mặt Trời tới sinh vật tiêu thụ bậc 1 (đàn bò thịt): trong tổng bức xạ quang hợp hữu hiệu (<code>PAR: 400 – 700 nm</code>) chiếu xuống lá ngô, bộ máy lục lạp C₄ của cây ngô chỉ cố định được <code>2,0%</code> thành hóa năng tổng hợp chất hữu cơ ban đầu gọi là <b>năng suất sơ cấp thô (<code>GPP — Gross Primary Production</code>)</b>. Nhưng cây ngô là một cơ thể sống phải bơm ion khoáng ở rễ, vận chuyển mạch rây và tổng hợp prôtêin suốt ngày đêm, nên ti thể của chính cây ngô đã tự đốt cháy mất <code>36% GPP</code> cho hô hấp tự dưỡng (<code>R<sub>a</sub></code>)! Phần hóa năng <b>còn sót lại</b> kết tinh thành sinh khối thực của thân, lá, bắp ngô (<code>100% − 36% = 64% GPP</code>) mới là <b>năng suất sơ cấp tinh (<code>NPP — Net Primary Production</code>)</b> mà con người thu cắt đem ủ chua cho đàn bò ăn! Ai nhân nhầm <code>36%</code> thay vì <code>64%</code> là đã đem phần khí <code>CO₂</code> và nhiệt lượng cây ngô tỏa ra trời cho đàn bò ăn!</p><ol><li><b>Mở khóa 1 (Quy đổi ngay bức xạ đầu vào E<sub>PAR</sub> về đơn vị đích triệu kcal):</b> Vì <code>1 triệu kcal = 10⁶ kcal</code>, ta đổi <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal = 1,25 × 10³ × 10⁶ kcal = 1250 triệu kcal</code> ngay từ dòng đầu tiên để xóa bỏ mọi luỹ thừa cồng kềnh.</li><li><b>Mở khóa 2 (Tính GPP rồi trừ chi phí hô hấp tự dưỡng R<sub>a</sub> để lấy sinh khối ròng NPP):</b> <code>GPP = 2,0% × 1250 = 25 triệu kcal</code>; trừ <code>36%</code> hô hấp thực vật còn lại <code>NPP = 64% × 25 = 16 triệu kcal</code>.</li><li><b>Mở khóa 3 (Chuyển bậc sang năng lượng đồng hóa của đàn bò):</b> Đàn bò đồng hóa <code>10%</code> của toàn bộ nguồn thức ăn <code>NPP</code> nên <code>E<sub>bò</sub> = 10% × 16 = 1,6 triệu kcal</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn về "triệu kcal" &amp; Xác định sơ đồ chuỗi chuyển hóa):</b></p>
<ul>
  <li><b>Quy đổi đơn vị năng lượng bức xạ <code>PAR</code> trên <code>1 ha</code>:</b> Đề quy ước <code>1 triệu kcal = 10⁶ kcal</code> ⇒ <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal = (1,25 × 10³) × 10⁶ kcal = 1250 triệu kcal</code>.</li>
  <li><b>Hiệu suất quang hợp tạo năng suất sơ cấp thô (<code>GPP</code>):</b> Quần thể ngô chuyển hóa được <code>η<sub>QH</sub> = 2,0% = 0,02</code> nguồn năng lượng <code>E<sub>PAR</sub></code> thành <code>GPP</code>.</li>
  <li><b>Tỉ lệ tiêu hao hô hấp tự dưỡng của cây ngô (<code>R<sub>a</sub></code>):</b> Cây ngô dùng <code>r<sub>a</sub> = 36% = 0,36</code> lượng <code>GPP</code> cho hô hấp duy trì sống; phần còn lại <code>(100% − 36% = 64%)</code> tích lũy thành sinh khối <b>năng suất sơ cấp tinh (<code>NPP</code>)</b>.</li>
  <li><b>Hiệu suất khai thác – đồng hóa của đàn bò thịt:</b> Toàn bộ <code>NPP</code> được đưa vào nuôi bò với hiệu suất đồng hóa đạt <code>η<sub>bò</sub> = 10% = 0,10</code> so với <code>NPP</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Chuẩn hóa toàn bộ dữ liệu về đơn vị <code>triệu kcal</code> (<code>E<sub>PAR</sub> = 1250 triệu kcal</code>) và xác định chuỗi truyền <code>E<sub>PAR</sub> → GPP → NPP → E<sub>bò</sub></code>.</p>

<p><b>Bước 2 (Thiết lập hệ phương trình dòng năng lượng qua thực vật tự dưỡng sang động vật ăn cỏ):</b></p>
<p>Áp dụng định nghĩa năng suất sinh học sơ cấp của hệ sinh thái (Odum &amp; Campbell):</p>
<ul>
  <li>Năng suất sơ cấp thô: <code>GPP = η<sub>QH</sub> × E<sub>PAR</sub></code>.</li>
  <li>Phương trình bảo toàn năng lượng tại bậc dinh dưỡng cấp 1 (cây ngô): <code>GPP = NPP + R<sub>a</sub></code>, trong đó <code>R<sub>a</sub> = r<sub>a</sub> × GPP</code> ⇒ năng suất sơ cấp tinh khả dụng cho bậc dinh dưỡng cấp 2 là <code>NPP = GPP − R<sub>a</sub> = (1 − r<sub>a</sub>) × GPP</code>.</li>
  <li>Năng lượng đồng hóa của đàn bò thịt (bậc dinh dưỡng cấp 2): <code>E<sub>bò</sub> = η<sub>bò</sub> × NPP</code>.</li>
</ul>
<div class="math-block">GPP = η<sub>QH</sub> × E<sub>PAR</sub> &nbsp;;&nbsp; NPP = GPP × (1 − r<sub>a</sub>) &nbsp;;&nbsp; E<sub>bò</sub> = η<sub>bò</sub> × NPP</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập ba phương trình nối tiếp chặt chẽ, tách rõ phần thất thoát hô hấp thực vật <code>R<sub>a</sub></code> trước khi nhân hiệu suất đồng hóa của gia súc.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính từng chặng kèm đơn vị):</b></p>
<p>Thay <code>E<sub>PAR</sub> = 1250 triệu kcal</code>, <code>η<sub>QH</sub> = 0,02</code>, <code>r<sub>a</sub> = 0,36</code> và <code>η<sub>bò</sub> = 0,10</code> vào hệ phương trình ở Bước 2:</p>
<div class="math-block">GPP = 0,02 × 1250 = 25 (triệu kcal)<br/>R<sub>a</sub> = 0,36 × 25 = 9 (triệu kcal) &nbsp;⇒&nbsp; NPP = 25 − 9 = 25 × 0,64 = 16 (triệu kcal)<br/>E<sub>bò</sub> = 0,10 × 16 = 1,6 (triệu kcal)</div>
<p><i>(Quy đổi ngược ra đơn vị cơ sở nếu cần đối chiếu: <code>1,6 triệu kcal = 1,6 × 10⁶ kcal = 1 600 000 kcal</code>).</i></p>
<p>✅ <b>Chốt Bước 3:</b> Tổng năng lượng mà đàn bò thịt đồng hóa được từ <code>1 ha</code> cánh đồng ngô là <code>1,6 triệu kcal</code>.</p>

<p><b>Bước 4 (Kiểm chứng cân bằng phân bổ toàn bộ 1250 triệu kcal bức xạ PAR &amp; Kết luận):</b></p>
<p>Ta kiểm tra ngân sách khép kín của toàn bộ <code>1250 triệu kcal</code> bức xạ <code>PAR</code> chiếu xuống <code>1 ha</code> ruộng ngô: (1) Phần bức xạ phản xạ, truyền qua tán lá hoặc tỏa nhiệt thoát hơi nước không vào quang hợp là <code>98% × 1250 = 1225 triệu kcal</code>; (2) Phần cây ngô tự đốt cháy qua hô hấp <code>R<sub>a</sub> = 9 triệu kcal</code>; (3) Phần sinh khối ngô ủ chua không được bò đồng hóa (thải qua phân/khí mêtan dạ cỏ) là <code>90% × 16 = 14,4 triệu kcal</code>; (4) Phần đàn bò thực sự đồng hóa <code>E<sub>bò</sub> = 1,6 triệu kcal</code>. Cộng cả 4 thành phần: <code>1225 + 9 + 14,4 + 1,6 = 1250,0 triệu kcal = E<sub>PAR</sub></code>! Thứ nguyên đồng nhất tuyệt đối. Vậy đáp số chính xác là <code>1,6 triệu kcal</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp nhân chuỗi hệ số truyền tải tuyến tính từ bức xạ Mặt Trời tới gia súc):</b></p>
<p>Ta có thể mô hình hóa toàn bộ hệ sinh thái đồng ngô – trại bò như một chuỗi gồm <b><code>3</code> bộ lọc truyền năng lượng mắc nối tiếp</b>: Bộ lọc 1 (quang hợp lục lạp) có hệ số truyền qua <code>k₁ = 2,0% = 0,02</code>; Bộ lọc 2 (tích lũy sinh khối thực vật sau khi trừ hô hấp tự dưỡng) có hệ số truyền qua <code>k₂ = 100% − 36% = 64% = 0,64</code>; Bộ lọc 3 (tiêu hóa – hấp thu qua hệ dạ dày bốn ngăn và ruột bò) có hệ số truyền qua <code>k₃ = 10% = 0,10</code>.</p>

<p><b>Bước 2 (Tính hiệu suất toàn tuyến η<sub>toàn tuyến</sub> và nhân một phép duy nhất với E<sub>PAR</sub>):</b></p>
<div class="math-block">η<sub>toàn tuyến</sub> = k₁ × k₂ × k₃ = 0,02 × 0,64 × 0,10 = 0,00128 &nbsp;(tức 0,128%)<br/>⇒ E<sub>bò</sub> = E<sub>PAR</sub> × η<sub>toàn tuyến</sub> = 1250 × 0,00128 = 1,6 (triệu kcal)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> tính rõ từng mốc <code>GPP = 25</code> và <code>NPP = 16 triệu kcal</code> giúp tránh nhầm lẫn và trả lời được ngay nếu đề có ý phụ hỏi sinh khối chất khô thu hoạch (vì <code>1 g</code> chất khô thực vật tương đương ~<code>4,0 – 4,5 kcal</code>!). Trong khi đó, <b>Cách 2</b> cho thấy ngay chỉ có <code>0,128%</code> năng lượng ánh sáng <code>PAR</code> đi vào nội môi đàn bò — giải thích định lượng sắc bén vì sao chuỗi thực phẩm chăn nuôi bò thịt cần diện tích đất canh tác lớn gấp nhiều lần so với sử dụng trực tiếp nông sản thực vật!</p>`,
      finalAnswerHtml: 'Đàn bò đồng hóa được <code>1,6 triệu kcal</code> năng lượng từ 1 ha ngô.',
      answerCalcHtml: '<code>E<sub>PAR</sub> = 1250 triệu kcal ⇒ GPP = 2% × 1250 = 25 triệu kcal ⇒ NPP = (100% − 36%) × 25 = 16 triệu kcal ⇒ E<sub>bò</sub> = 10% × 16 = 1,6 triệu kcal</code>.',
      answerVerifyHtml: 'Kiểm chứng phân bổ toàn phần bức xạ: <code>1225</code> (không cố định quang hợp) + <code>9</code> (hô hấp cây ngô <code>R<sub>a</sub></code>) + <code>14,4</code> (không đồng hóa ở bò) + <code>1,6</code> (đàn bò đồng hóa) = đúng <code>1250 triệu kcal = 1,25 × 10⁹ kcal</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Nhân trực tiếp với tỉ lệ hô hấp 36% thay vì phần sinh khối còn lại 64%):</b> Lấy <code>25 × 36% × 10%</code> (dẫn tới đáp số sai <code>0,9 triệu kcal</code> — lấy nhầm năng lượng cây ngô đã tự đốt cháy mất làm thức ăn cho bò!).</li><li><b>Bẫy 2 (Sai lệch bậc lũy thừa khi đổi 1,25 × 10⁹ kcal ra đơn vị triệu kcal):</b> Nhầm <code>10⁹ = 100 triệu</code> hoặc <code>10 000 triệu</code> thay vì <code>1 tỷ = 1000 triệu</code> (dẫn tới đáp số sai lệch 10 lần là <code>0,16</code> hoặc <code>16 triệu kcal</code>).</li><li><b>Bẫy 3 (Quên trừ hô hấp thực vật R<sub>a</sub>, cho đàn bò ăn thẳng GPP):</b> Lấy <code>10% × GPP = 10% × 25</code> (dẫn tới đáp số sai <code>2,5 triệu kcal</code>).</li></ul>`
    },

    exam4: {
      title: 'Cân Bằng Chu Trình Sinh Địa Hóa Nitơ Trên Cánh Đồng Đậu Tương Có Nốt Sần Rhizobium',
      exam: 'British Biology Olympiad (BBO), Singapore SJBO & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
      twistSummary: 'Phân biệt rạch ròi các dòng Nitơ ĐI VÀO / ĐI RA khỏi bể khoáng của đất với quá trình chuyển hóa NỘI BỘ trong đất (nitrat hóa NH₄⁺ → NO₃⁻)!',
      answerUnit: 'kg N/ha',
      answerPlaceholder: 'Nhập lượng nitơ khoáng thay đổi ròng ΔN (kg N/ha)...',
      acceptedAnswers: ['25'],
      statementHtml: `<p>Các nhà nông hóa học lập bảng cân bằng nguồn nitơ khoáng khả dụng trong đất (gồm hai dạng <code>NH₄⁺</code> và <code>NO₃⁻</code>, tất cả đều quy đổi về khối lượng nguyên tố <code>N</code> nguyên chất tính trên <code>1 ha</code> trong <code>1 năm</code>) của một cánh đồng trồng đậu tương không bón phân đạm hóa học:</p><p>• Vi khuẩn nốt sần *Rhizobium* cộng sinh với rễ đậu cố định đạm sinh học từ khí <code>N₂</code> bổ sung cho hệ đất – cây: <code>140 kg N/(ha·năm)</code>.<br/>• Vi sinh vật phân giải mùn hữu cơ (quá trình amôn hóa) giải phóng vào đất: <code>85 kg N/(ha·năm)</code>.<br/>• Nước mưa kèm phóng điện dông sét cung cấp xuống đất: <code>15 kg N/(ha·năm)</code>.<br/>• Trong đất thoáng khí, vi khuẩn *Nitrosomonas* và *Nitrobacter* thực hiện quá trình nitrat hóa chuyển hóa <code>90 kg N/(ha·năm)</code> từ dạng <code>NH₄⁺</code> sang dạng <code>NO₃⁻</code>.<br/>• Tại các hốc đất ngập nước kỵ khí, vi khuẩn phản nitrat hóa biến đổi <code>NO₃⁻</code> thành khí <code>N₂</code> bay lên khí quyển làm mất đi: <code>30 kg N/(ha·năm)</code>.<br/>• Nước ngầm rửa trôi khỏi tầng đất canh tác: <code>20 kg N/(ha·năm)</code>.<br/>• Nông dân thu hoạch hạt và thân đậu mang ra khỏi cánh đồng: <code>165 kg N/(ha·năm)</code>.</p><p>Tính lượng nitơ khoáng thay đổi ròng <code>ΔN</code> còn tích lũy thêm lại trong đất sau <code>1 năm</code> canh tác (theo đơn vị <code>kg N/ha</code>).</p>`,
      hints: [
        'Hãy vẽ một đường biên khép kín bao quanh "Bể Nitơ khoáng khả dụng trong đất (gồm chung cả <code>NH₄⁺</code> và <code>NO₃⁻</code>)"!',
        'Kiểm tra từng con số xem nó cắt qua biên đi VÀO bể, cắt qua biên đi RA khỏi bể, hay chỉ chuyển từ túi trái (<code>NH₄⁺</code>) sang túi phải (<code>NO₃⁻</code>) ngay BÊN TRONG bể!',
        'Quá trình nitrat hóa (<code>90 kg N</code> từ <code>NH₄⁺ → NO₃⁻</code>) chỉ là chuyển dạng nội bộ bên trong bể nitơ khoáng của đất nên <b>không làm tăng cũng không làm giảm</b> tổng nitơ khoáng! Chỉ cần lấy <code>Tổng Đầu Vào − Tổng Đầu Ra</code>.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong Địa hóa sinh học (<i>Biogeochemical Cycles</i>), phương pháp chuẩn mực duy nhất để lập cân bằng khối lượng nguyên tố cho một hệ sinh thái không bao giờ bị rối trước hàng loạt phản ứng vi sinh vật là <b>Phương pháp Đường biên Hệ thống (Control-Volume System Boundary)</b>! Đề bài định nghĩa rõ "bể khảo sát" là <b>tổng nguồn nitơ khoáng khả dụng trong đất (bao gồm chung cả hai dạng ion <code>NH₄⁺</code> và <code>NO₃⁻</code>)</b>. Hãy tưởng tượng ta vẽ một chiếc hộp kín bao trùm cả ngăn <code>NH₄⁺</code> lẫn ngăn <code>NO₃⁻</code> của tầng đất canh tác: chỉ những quá trình nào đưa nguyên tử <code>N</code> từ bên ngoài (khí quyển <code>N₂</code>, kho mùn hữu cơ chưa phân giải) xuyên qua vách hộp đi VÀO mới mang dấu <code>(+)</code>; những quá trình nào đưa nguyên tử <code>N</code> từ trong hộp xuyên vách đi RA (bay hơi <code>N₂</code>, rửa trôi nước ngầm, thu hoạch hạt đậu mang đi) mới mang dấu <code>(−)</code>. Riêng quá trình <b>nitrat hóa (<code>90 kg N</code> chuyển từ <code>NH₄⁺ → NO₃⁻</code>)</b> diễn ra trọn vẹn <b>bên trong lòng hộp</b> (lấy <code>90 kg N</code> ở túi trái bỏ sang túi phải của cùng một chiếc hộp!), nên biến thiên tổng nitơ khoáng do nó gây ra bằng <b><code>−90 + 90 = 0</code></b>!</p><ol><li><b>Mở khóa 1 (Nhận diện và loại trừ ngay dòng chuyển hóa nội bộ 90 kg N của nitrat hóa):</b> Vi khuẩn <i>Nitrosomonas</i> và <i>Nitrobacter</i> chỉ oxy hóa <code>NH₄⁺</code> thành <code>NO₃⁻</code> ngay trong đất canh tác nên không làm tăng và cũng không làm giảm tổng lượng nitơ khoáng khả dụng của đất.</li><li><b>Mở khóa 2 (Cộng tổng 3 nguồn nạp mới đi vào bể nitơ khoáng của đất):</b> Cố định đạm nốt sần <i>Rhizobium</i> (<code>140</code>) + Amôn hóa mùn hữu cơ (<code>85</code>) + Mưa dông sét (<code>15</code>) = <code>240 kg N/(ha·năm)</code>.</li><li><b>Mở khóa 3 (Trừ tổng 3 dòng thất thoát / xuất đi khỏi bể đất canh tác):</b> Phản nitrat hóa kỵ khí bay mất <code>N₂</code> (<code>30</code>) + Rửa trôi nước ngầm (<code>20</code>) + Thu hoạch nông sản lấy đi (<code>165</code>) = <code>215 kg N/(ha·năm)</code> ⇒ tích lũy ròng <code>ΔN = 240 − 215 = +25 kg N/ha</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác định đường biên Bể Nitơ khoáng &amp; Phân loại 7 dòng chu trình Nitơ):</b></p>
<ul>
  <li><b>Định nghĩa bể khảo sát &amp; đơn vị chuẩn:</b> Bể Nitơ khoáng khả dụng trong tầng đất canh tác <code>M<sub>N khoáng</sub> = M(NH₄⁺-N) + M(NO₃⁻-N)</code>; mọi dòng đều đã được đề bài quy đổi thống nhất về khối lượng nguyên tố <code>N</code> nguyên chất trên <code>1 ha</code> trong <code>1 năm</code> (<code>kg N/(ha·năm)</code>).</li>
  <li><b>Nhóm A — Các dòng đi VÀO bể nitơ khoáng của đất (<code>F<sub>vào</sub></code>):</b> (1) Cố định đạm sinh học từ khí <code>N₂</code> bởi <i>Rhizobium</i> cộng sinh rễ đậu: <code>F<sub>cđ</sub> = 140</code>; (2) Vi sinh vật amôn hóa mùn hữu cơ giải phóng <code>NH₄⁺</code> vào đất: <code>F<sub>am</sub> = 85</code>; (3) Phóng điện dông sét và nước mưa cung cấp <code>NO₃⁻</code> xuống đất: <code>F<sub>mưa</sub> = 15</code> (đơn vị <code>kg N/(ha·năm)</code>).</li>
  <li><b>Nhóm B — Các dòng đi RA khỏi bể nitơ khoáng của đất (<code>F<sub>ra</sub></code>):</b> (4) Vi khuẩn phản nitrat hóa kỵ khí khử <code>NO₃⁻ → N₂↑</code> thoát vào khí quyển: <code>F<sub>pn</sub> = 30</code>; (5) Nước ngầm rửa trôi khỏi tầng canh tác: <code>F<sub>rt</sub> = 20</code>; (6) Thu hoạch hạt và thân đậu mang ra khỏi đồng ruộng: <code>F<sub>th</sub> = 165</code> (đơn vị <code>kg N/(ha·năm)</code>).</li>
  <li><b>Nhóm C — Dòng chuyển hóa NỘI BỘ bên trong bể:</b> (7) Vi khuẩn <i>Nitrosomonas</i> và <i>Nitrobacter</i> nitrat hóa chuyển <code>F<sub>nh</sub> = 90 kg N/(ha·năm)</code> từ <code>NH₄⁺</code> sang <code>NO₃⁻</code> (cả chất đầu và chất cuối đều thuộc bể nitơ khoáng trong đất!).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Phân tách rạch ròi <code>7</code> số liệu thực địa thành <code>3</code> dòng đầu vào xuyên biên, <code>3</code> dòng đầu ra xuyên biên và <code>1</code> dòng chuyển dạng nội bộ không xuyên biên.</p>

<p><b>Bước 2 (Áp dụng định luật bảo toàn khối lượng nguyên tố Nitơ &amp; Lập phương trình cân bằng ròng):</b></p>
<p>Theo định luật bảo toàn nguyên tố hóa học trong chu trình sinh địa hóa, độ biến thiên trữ lượng ròng <code>ΔN</code> của bể nitơ khoáng trong đất sau khoảng thời gian <code>Δt = 1 năm</code> bằng tổng khối lượng nguyên tố <code>N</code> đi qua biên vào bể trừ đi tổng khối lượng nguyên tố <code>N</code> đi qua biên ra khỏi bể (dòng nội bộ <code>F<sub>nh</sub></code> làm giảm ngăn <code>NH₄⁺</code> một lượng <code>90</code> nhưng đồng thời làm tăng ngăn <code>NO₃⁻</code> đúng một lượng <code>90</code> nên tự triệt tiêu <code>−F<sub>nh</sub> + F<sub>nh</sub> = 0</code>):</p>
<div class="math-block">∑N<sub>vào</sub> = F<sub>cđ</sub> + F<sub>am</sub> + F<sub>mưa</sub> &nbsp;;&nbsp; ∑N<sub>ra</sub> = F<sub>pn</sub> + F<sub>rt</sub> + F<sub>th</sub><br/>ΔN = (∑N<sub>vào</sub> − ∑N<sub>ra</sub>) × Δt</div>
<p><i>(Chú ý tinh tế về hệ thống nông học đất – cây đậu: lượng <code>140 kg N</code> do nốt sần Rhizobium cố định đi vào hệ đất – cây và lượng đạm cây hút để tạo nên nông sản thu hoạch đã được tính trọn gói ở đầu ra xuất khỏi cánh đồng là <code>F<sub>th</sub> = 165 kg N</code>!).</i></p>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình bảo toàn khối lượng nguyên tố <code>ΔN = (F<sub>cđ</sub> + F<sub>am</sub> + F<sub>mưa</sub>) − (F<sub>pn</sub> + F<sub>rt</sub> + F<sub>th</sub>)</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay các số liệu tương ứng vào tổng đầu vào, tổng đầu ra và hiệu số tích lũy ròng trong <code>1 năm</code>:</p>
<div class="math-block">∑N<sub>vào</sub> = 140 + 85 + 15 = 240 (kg N / ha)<br/>∑N<sub>ra</sub> = 30 + 20 + 165 = 215 (kg N / ha)<br/>ΔN = 240 − 215 = +25 (kg N / ha)</div>
<p>Dấu dương (<code>+25 kg N/ha</code>) khẳng định rằng sau <code>1 năm</code> canh tác đậu tương không bón phân đạm hóa học, trữ lượng nitơ khoáng khả dụng trong đất không những không bị kiệt quệ mà còn <b>tăng thêm ròng <code>25 kg N/ha</code></b>!</p>
<p>✅ <b>Chốt Bước 3:</b> Lượng nitơ khoáng thay đổi ròng còn tích lũy thêm lại trong đất sau <code>1 năm</code> là <code>25 kg N/ha</code>.</p>

<p><b>Bước 4 (Kiểm chứng cân bằng nguyên tử Nitơ toàn cục &amp; Ý nghĩa thực tiễn nông học bền vững):</b></p>
<p>Kiểm tra cán cân bảo toàn tổng cộng <code>240 kg N/ha</code> đi vào hệ cánh đồng trong năm: <code>165 kg N/ha</code> chuyển thành prôtêin hạt và sinh khối đậu thu hoạch nuôi con người/vật nuôi + <code>30 kg N/ha</code> quay về khí quyển dạng <code>N₂</code> + <code>20 kg N/ha</code> trôi theo nước ngầm + <code>25 kg N/ha</code> lưu lại làm giàu đất = <code>165 + 30 + 20 + 25 = 240 kg N/ha</code> — khớp tuyệt đối 100%! Kết quả định lượng này chứng minh cơ sở khoa học của biện pháp luân canh / xen canh cây họ Đậu giúp cải tạo độ phì nhiêu đạm tự nhiên cho đất. Vậy đáp số chính xác là <code>25 kg N/ha</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp tách hệ 2 phương trình cân bằng riêng cho ngăn NH₄⁺ và ngăn NO₃⁻ để chứng minh đại số):</b></p>
<p>Nếu một thí sinh băn khoăn chưa yên tâm khi "gạch bỏ con số <code>90 kg N</code> bằng lời", ta hãy đưa trực tiếp <code>F<sub>nh</sub> = 90</code> vào <b>hai phương trình cân bằng riêng biệt của từng ngăn ion</b>! Gọi <code>U₁</code> và <code>U₂</code> lần lượt là lượng đạm cây đậu hấp thu dưới dạng <code>NH₄⁺</code> và dạng <code>NO₃⁻</code> để cấu tạo nên phần sinh khối thu hoạch rời ruộng (sao cho tổng lượng xuất theo thu hoạch là <code>U₁ + U₂ = 165 kg N/ha</code>; còn phản nitrat hóa <code>30</code> và rửa trôi <code>20</code> tác động trên ngăn <code>NO₃⁻</code>, mưa dông <code>15</code> nạp <code>NO₃⁻</code>):</p>
<ul>
  <li><b>Biến thiên ngăn Amôni (<code>NH₄⁺</code>):</b> <code>ΔN(NH₄⁺) = 140 + 85 − 90 (bị nitrat hóa mất đi) − U₁ = 135 − U₁</code>.</li>
  <li><b>Biến thiên ngăn Nitrat (<code>NO₃⁻</code>):</b> <code>ΔN(NO₃⁻) = 15 + 90 (nhận từ nitrat hóa) − 30 − 20 − U₂ = 55 − U₂</code>.</li>
</ul>

<p><b>Bước 2 (Cộng đại số vế theo vế hai phương trình ngăn con tìm biến thiên tổng ΔN):</b></p>
<div class="math-block">ΔN = ΔN(NH₄⁺) + ΔN(NO₃⁻) = (225 − 90 − U₁) + (15 + 90 − 50 − U₂)<br/>ΔN = 240 + (−90 + 90) − 50 − (U₁ + U₂) = 240 + 0 − 50 − 165 = 25 (kg N / ha)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
<p><b>Cách 1</b> (đường biên hộp đen gộp chung bể <code>{NH₄⁺, NO₃⁻}</code>) giúp nhìn xuyên qua dữ kiện nhiễu <code>90 kg N</code> và ra đáp số trong 10 giây. Trong khi đó, <b>Cách 2</b> (tách hệ 2 phương trình từng dạng ion) vừa chứng minh bằng đại số chặt chẽ sự triệt tiêu <code>(−90 + 90 = 0)</code> bất kể tỷ lệ cây hút <code>NH₄⁺ / NO₃⁻</code> là bao nhiêu, vừa giải được ngay các câu hỏi nâng cao của đề thi BBO / IBO khi đề tách riêng yêu cầu <i>"tính riêng lượng biến thiên của ion NO₃⁻ trong đất khi biết cây hấp thu 70% đạm ở dạng NO₃⁻ và 30% ở dạng NH₄⁺"</i>!</p>`,
      finalAnswerHtml: 'Đất canh tác được tích lũy ròng thêm <code>ΔN = 25 kg N/ha</code> sau 1 năm trồng đậu tương.',
      answerCalcHtml: '<code>N<sub>vào</sub> = 140 + 85 + 15 = 240 kg N/ha; N<sub>ra</sub> = 30 + 20 + 165 = 215 kg N/ha (nitrat hóa 90 kg N là chuyển hóa nội bộ NH₄⁺ → NO₃⁻ nên Δ = 0) ⇒ ΔN = 240 − 215 = 25 kg N/ha</code>.',
      answerVerifyHtml: 'Kiểm chứng tách 2 ngăn ion: <code>ΔN(NH₄⁺) + ΔN(NO₃⁻) = (225 − 90 − U₁) + (15 + 90 − 50 − U₂) = 240 − 50 − (U₁ + U₂) = 190 − 165 = 25 kg N/ha</code>; tổng đầu vào <code>240 = 215 (xuất/thất thoát) + 25 (tích lũy)</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Đếm trùng con số 90 kg N của quá trình nitrat hóa vào tổng đầu vào):</b> Thấy vi khuẩn <i>Nitrosomonas / Nitrobacter</i> là vi khuẩn có lợi liền cộng thêm <code>90</code> vào vế đầu vào <code>240 + 90 − 215</code> (dẫn tới đáp số sai <code>115 kg N/ha</code>).</li><li><b>Bẫy 2 (Nhầm lẫn "nitrat hóa" với "phản nitrat hóa" nên đem trừ đi 90 kg N):</b> Tưởng quá trình nitrat hóa cũng làm mất đạm của đất nên tính <code>240 − 215 − 90</code> (dẫn tới đáp số âm sai hoàn toàn là <code>−65 kg N/ha</code>).</li><li><b>Bẫy 3 (Quên trừ lượng đạm xuất đi theo nông sản thu hoạch 165 kg N/ha hoặc quên cộng đạm mưa dông 15 kg N/ha):</b> Nếu quên trừ <code>165 kg N</code> thu hoạch sẽ ra <code>190 kg N/ha</code>; nếu quên cộng <code>15 kg N</code> từ mưa kèm phóng điện dông sét sẽ ra <code>10 kg N/ha</code>.</li></ul>`
    }
  }
];

/* ==========================================================================
   BÁCH KHOA LÝ THUYẾT & CƠ CHẾ SINH HỌC CẤP ĐỘ 2 (201..206)
   ========================================================================== */
window.ENCYCLOPEDIA_LEVEL_2 = {
  201: {
    name: 'Động Học Nguyên Phân – Giảm Phân & Bảo Toàn Vật Chất Di Truyền',
    formulaHtml: `N<sub>mt (NP)</sub> = a × 2n × (2<sup>k</sup> − 1) &nbsp;•&nbsp; N<sub>mt (GP)</sub> = m × 2n &nbsp;•&nbsp; 1♂ → 4 tinh trùng &nbsp;•&nbsp; 1♀ → 1 trứng + 3 thể cực`,
    symbolsHtml: `<code>a</code>: số tế bào mẹ ban đầu; <code>2n</code>: bộ NST lưỡng bội; <code>k</code>: số đợt nguyên phân liên tiếp; <code>m</code>: số tế bào sinh dục chín bước vào giảm phân; hàm lượng ADN nhân biến đổi: <code>G₁ (2c) → G₂/Kỳ đầu–giữa (4c) → Tinh trùng/Trứng (1c)</code>.`,
    operationHtml: `Nguyên phân nhân đôi ADN 1 lần và phân chia 1 lần, giữ nguyên bộ NST <code>2n</code> (riêng tại Kỳ sau tâm động tách đôi làm số NST đơn trong mỗi tế bào tăng gấp đôi thành <code>4n</code>). Giảm phân nhân đôi ADN đúng 1 lần trước Giảm phân I nhưng phân chia liên tiếp 2 lần (Giảm phân I tách các cặp NST tương đồng kép; Giảm phân II tách hai cromatit chị em), giảm bộ NST và hàm lượng ADN đi một nửa (<code>n, 1c</code>) trong giao tử.`,
    applicationsHtml: `Nuôi cấy mô tế bào thực vật nhân giống vô tính hàng loạt; thụ tinh trong ống nghiệm (IVF) và chẩn đoán di truyền tiền làm tổ trên thể cực thứ nhất/thứ hai mà không làm tổn thương phôi.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Số NST đơn môi trường cung cấp cho <code>a</code> tế bào nguyên phân <code>k</code> đợt là <code>a × 2n × (2<sup>k</sup> − 1)</code>.',
      2: '<b>Bài 2:</b> Sau <code>3</code> đợt có <code>a × 2³</code> tế bào bước vào đợt <code>4</code>; tại Kỳ sau nguyên phân mỗi tế bào chứa <code>4n</code> NST đơn (<code>0</code> cromatit).',
      3: '<b>Bài 3:</b> Dùng cầu nối <code>Số tinh trùng thụ tinh = Số hợp tử = Số trứng thụ tinh</code> để tìm số tế bào sinh trứng rồi nhân <code>3</code> ra số thể cực.',
      4: '<b>Bài 4:</b> Tổng NST môi trường cung cấp cho 1 tế bào mầm nguyên phân <code>k</code> đợt rồi giảm phân hết là <code>(2·2<sup>k</sup> − 1) × 2n</code>; mỗi tinh trùng mang hàm lượng ADN đơn bội <code>1c</code>.'
    }
  },
  202: {
    name: 'Nhân Đôi ADN Bán Bảo Toàn, Động Học Polyribosome & Cơ Chế Đột Biến Điểm',
    formulaHtml: `N<sub>mạch cũ</sub> = 2a &nbsp;•&nbsp; T<sub>dịch mã</sub> = <span class="m-frac"><span class="num">L + (n − 1)Δd</span><span class="den">v</span></span> &nbsp;•&nbsp; N<sub>aa hoàn chỉnh</sub> = <span class="m-frac"><span class="num">N<sub>mARN</sub></span><span class="den">3</span></span> − 2`,
    symbolsHtml: `<code>a</code>: số phân tử ADN ban đầu; <code>L</code>: chiều dài vùng mã hóa trên <code>mARN</code> (<code>Å</code>); <code>n</code>: số ribôxôm trong polyribosome; <code>Δd</code>: khoảng cách giữa 2 ribôxôm kế tiếp; <code>v</code>: vận tốc trượt của ribôxôm (<code>1 bộ ba = 3 × 3,4 = 10,2 Å</code>).`,
    operationHtml: `ADN nhân đôi theo nguyên tắc bổ sung và bán bảo toàn: mỗi phân tử ADN con giữ lại 1 mạch khuôn cũ và tổng hợp 1 mạch mới từ nuclêôtit của môi trường. Trong dịch mã, nhiều ribôxôm trượt nối tiếp trên cùng 1 <code>mARN</code> từ <code>5' → 3'</code> giúp tăng hiệu suất tổng hợp prôtêin; nếu đột biến điểm biến một bộ ba mã hóa thành bộ ba kết thúc sớm (<code>UAA, UAG, UGA</code>), chuỗi polipeptit bị cắt cụt ngay trước vị trí đó.`,
    applicationsHtml: `Đánh dấu đồng vị bền/phóng xạ truy vết sao chép virus; kháng sinh ức chế đặc hiệu ribôxôm 70S của vi khuẩn (erythromycin, tetracycline); liệu pháp đọc lướt bộ ba kết thúc sớm điều trị bệnh loạn dưỡng cơ Duchenne.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Khi đổi qua lại giữa hai môi trường đồng vị <code>¹⁵N</code> và <code>¹⁴N</code>, luôn đếm số lượng từng loại <b>mạch đơn làm khuôn</b> ngay trước lần nhân đôi cuối.',
      2: '<b>Bài 2:</b> Đổi tốc độ trượt sang <code>Å/giây</code> (<code>1 bộ ba = 10,2 Å</code>); tổng thời gian đoàn <code>n</code> ribôxôm trượt hết bằng <code>[L + (n − 1)Δd] ÷ v</code>.',
      3: '<b>Bài 3:</b> Cặp gen dị hợp <code>Bb</code> cùng nhân đôi <code>k</code> đợt cần <code>(2<sup>k</sup> − 1) × (G<sub>B</sub> + G<sub>b</sub>)</code>; kết hợp chiều dài không đổi để chốt dạng thay thế cặp.',
      4: '<b>Bài 4:</b> Bộ ba thứ <code>m</code> biến thành bộ ba kết thúc sớm làm mất toàn bộ các axit amin ứng với dãy bộ ba từ <code>#m</code> đến hết <code>#(Tổng bộ ba − 1)</code>.'
    }
  },
  203: {
    name: 'Cơ Chế Đột Biến Lệch Bội, Không Phân Ly Giảm Phân I vs. II & Quy Tắc Tam Giác Thể Ba',
    formulaHtml: `GP I lỗi 1 cặp → 2(n+1) : 2(n−1) &nbsp;•&nbsp; GP II lỗi 1 nhánh → 1(n+1) : 1(n−1) : 2(n) &nbsp;•&nbsp; AAa → 1AA : 2Aa : 2A : 1a`,
    symbolsHtml: `<code>2n + 1</code>: thể ba đơn; <code>2n − 1</code>: thể một đơn; <code>n + 1, n − 1</code>: giao tử lệch bội thừa hoặc thiếu 1 NST; quy tắc tam giác 3 đỉnh cho giao tử của thể ba gồm <code>3</code> cạnh <code>(n + 1)</code> và <code>3</code> đỉnh đối diện <code>(n)</code>.`,
    operationHtml: `Không phân ly 1 cặp NST tương đồng ở Giảm phân I khiến cả hai NST kép cùng về 1 cực, làm 100% (<code>4/4</code>) giao tử bị lệch bội. Không phân ly hai cromatit chị em ở 1 trong 2 tế bào con tại Giảm phân II chỉ làm hỏng 50% (<code>2/4</code>) giao tử, nhánh kia vẫn tạo 2 giao tử bình thường. Ở cây thể ba (<code>2n + 1</code>), ba chiếc NST tương đồng phân ly <code>2 – 1</code> về hai cực theo 3 cách đồng khả năng tạo 6 phần giao tử (<code>3</code> đơn bội : <code>3</code> thừa 1 NST).`,
    applicationsHtml: `Sàng lọc trước sinh NIPT phát hiện hội chứng Down (ba nhiễm 21), Klinefelter (<code>XXY</code>), Turner (<code>XO</code>); sử dụng dòng thể ba ở cây trồng để định vị gen nằm trên cặp nhiễm sắc thể số mấy.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Tế bào sinh dưỡng thể ba đơn có <code>2n + 1</code> NST; khi nguyên phân bình thường <code>k</code> đợt cần <code>(2n + 1)(2<sup>k</sup> − 1)</code> NST đơn.',
      2: '<b>Bài 2:</b> Phân biệt rạch ròi: 1 tế bào sinh tinh lỗi GP I sinh <code>4</code> tinh trùng đột biến; 1 tế bào sinh tinh lỗi 1 nhánh GP II chỉ sinh <code>2</code> tinh trùng đột biến + <code>2</code> bình thường.',
      3: '<b>Bài 3:</b> Lập bảng tần số đầy đủ các loại giao tử của bên rối loạn GP II, sau đó ghép với giao tử bên bình thường và trừ tổ hợp đồng hợp lặn <code>aaa</code>.',
      4: '<b>Bài 4:</b> Khi hạt phấn <code>(n + 1)</code> bất thụ hoàn toàn, bắt buộc <b>chuẩn hóa lại tổng tỉ lệ các hạt phấn đơn bội <code>(n)</code> còn hữu thụ bằng 1</b> trước khi nhân với noãn!'
    }
  },
  204: {
    name: 'Quy Luật Tương Tác Gen Không Alen (Bổ Sung, Cộng Gộp) & Di Truyền Liên Kết Giới Tính X',
    formulaHtml: `9 A–B– : 7 (A–bb, aaB–, aabb) &nbsp;•&nbsp; 9 A–B– : 6 (A–bb, aaB–) : 1 aabb &nbsp;•&nbsp; P(k trội) = <span class="m-frac"><span class="num">C(2n, k)</span><span class="den">4<sup>n</sup></span></span>`,
    symbolsHtml: `<code>n</code>: số cặp gen dị hợp phân ly độc lập tác động cộng gộp; <code>k</code>: số alen trội có mặt trong kiểu gen hợp tử (<code>0 ≤ k ≤ 2n</code>); <code>X<sup>W</sup>, X<sup>w</sup></code>: alen nằm trên vùng không tương đồng của NST giới tính <code>X</code>.`,
    operationHtml: `Các sản phẩm prôtêin/enzyme của nhiều gen không alen cùng tham gia vào một chuỗi phản ứng hóa sinh tạo kiểu hình (tương tác bổ sung <code>9:7</code>, <code>9:6:1</code>, <code>9:3:3:1</code>) hoặc mỗi alen trội đóng góp một lượng bằng nhau vào tính trạng định lượng (cộng gộp). Với gen trên vùng không tương đồng của NST <code>X</code>, giới dị giao tử (<code>XY</code>) chỉ cần 1 alen lặn <code>X<sup>w</sup>Y</code> đã biểu hiện ngay kiểu hình lặn và di truyền chéo (ông ngoại → mẹ → cháu trai).`,
    applicationsHtml: `Chọn tạo ưu thế lai và giống cây trồng năng suất cao (tính trạng số lượng đa gen); phân biệt sớm giới tính gà con/tằm ngay từ khi nở nhờ gen đánh dấu màu lông/màu trứng liên kết trên NST giới tính <code>Z (X)</code>.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Trong nhóm <code>7/16</code> hoa trắng của tương tác <code>9 : 7</code> có tới <code>3</code> dòng thuần chủng (<code>AAbb, aaBB, aabb</code>), chiếm tỉ lệ <code>3/7</code>.',
      2: '<b>Bài 2:</b> Luôn tách phép lai nhiều cặp gen phân ly độc lập thành tích các phép lai 1 cặp gen rồi gom nhóm kiểu hình tương ứng.',
      3: '<b>Bài 3:</b> Ở <code>F₂</code> của tương tác cộng gộp <code>n</code> cặp gen dị hợp, tỉ lệ cá thể mang <code>k</code> alen trội tuân theo phân phối nhị thức <code>C(2n, k) ÷ 4<sup>n</sup></code>.',
      4: '<b>Bài 4:</b> Tỉ lệ một tổ hợp giới tính cụ thể (như <code>X<sup>w</sup>Y = 1/4</code>) trong khung lai giới tính đã bao gồm xác suất giới tính — tuyệt đối không nhân trùng <code>1/2</code> lần nữa!'
    }
  },
  205: {
    name: 'Đại Số Xác Suất Cây Phả Hệ Người & Công Thức Xác Suất Toàn Phần Gia Đình',
    formulaHtml: `P(Aa | A– từ Aa×Aa) = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> &nbsp;•&nbsp; P(X<sup>H</sup>X<sup>h</sup> | Nữ BT từ X<sup>H</sup>Y×X<sup>H</sup>X<sup>h</sup>) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> &nbsp;•&nbsp; P(E) = ∑ P(KG<sub>bố mẹ</sub>) × P(E | KG<sub>bố mẹ</sub>)`,
    symbolsHtml: `<code>A–</code>: cá thể có kiểu hình bình thường trội trên NST thường; <code>KG<sub>bố mẹ</sub></code>: từng cặp kiểu gen cụ thể có thể có của cặp vợ chồng đang xét; <code>E</code>: biến cố sinh 1 hoặc nhiều người con theo yêu cầu đề bài.`,
    operationHtml: `Bố mẹ bình thường sinh con mắc bệnh chứng tỏ bệnh do gen lặn quy định; nếu con gái mắc bệnh mà bố bình thường thì gen lặn chắc chắn nằm trên NST thường. Khi kiểu gen của bố hoặc mẹ chỉ biết dưới dạng phân phối xác suất (như <code>1/3 AA : 2/3 Aa</code>), các lần sinh con của cùng cặp vợ chồng chỉ độc lập có điều kiện trên từng trường hợp kiểu gen cụ thể của bố mẹ.`,
    applicationsHtml: `Tư vấn di truyền tiền hôn nhân và trước sinh cho các gia đình có tiền sử bệnh Thalassemia (tan máu bẩm sinh), PKU, bạch tạng, xơ nang, Hemophilia và mù màu Dalton.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Cá thể bình thường trên NST thường có anh/chị/em ruột bị bệnh (bố mẹ bình thường) mang xác suất dị hợp <code>2/3</code>; nhớ nhân <code>1/2</code> khi đề yêu cầu giới tính của con.',
      2: '<b>Bài 2:</b> Với bệnh lặn trên <code>X</code> (bố bình thường, mẹ dị hợp), con gái bình thường có xác suất mang gen bệnh là <code>1/2</code> (không có tổ hợp nữ bệnh bị loại trừ).',
      3: '<b>Bài 3:</b> Khi xét <b>từ 2 người con trở lên</b> của cùng cặp vợ chồng chưa chắc chắn kiểu gen, BẮT BUỘC dùng công thức xác suất toàn phần theo từng cặp kiểu gen của bố mẹ!',
      4: '<b>Bài 4:</b> Cá thể kiểu hình trội có bố hoặc mẹ đẻ mang kiểu hình lặn hoàn toàn (như nhóm máu O <code>I<sup>O</sup>I<sup>O</sup></code>, bạch tạng <code>aa</code>) chắc chắn <code>100%</code> là dị hợp tử.'
    }
  },
  206: {
    name: 'Định Luật Tháp Năng Lượng Sinh Thái, Ngân Sách Đồng Hóa & Chu Trình Sinh Địa Hóa C–N',
    formulaHtml: `H<sub>k/(k−1)</sub> = <span class="m-frac"><span class="num">E<sub>k</sub></span><span class="den">E<sub>k−1</sub></span></span> × 100% &nbsp;•&nbsp; I = A + F &nbsp;•&nbsp; A = P + R &nbsp;•&nbsp; NPP = GPP − R<sub>a</sub> &nbsp;•&nbsp; ΔN = ∑N<sub>vào</sub> − ∑N<sub>ra</sub>`,
    symbolsHtml: `<code>E<sub>k</sub></code>: năng lượng đồng hóa ở bậc dinh dưỡng cấp <code>k</code>; <code>I, A, F, P, R</code>: năng lượng ăn vào, đồng hóa, phân thải, sản lượng mới và hô hấp; <code>GPP, NPP, R<sub>a</sub></code>: năng suất sơ cấp thô, sơ cấp tinh và hô hấp tự dưỡng thực vật.`,
    operationHtml: `Năng lượng đi qua hệ sinh thái theo một chiều từ bức xạ mặt trời (<code>PAR</code>) qua quang hợp (<code>GPP → NPP</code>) qua các bậc tiêu thụ rồi tản vào không gian dưới dạng nhiệt hô hấp, trong khi vật chất (Cacbon, Nitơ) tuần hoàn khép kín giữa quần xã sinh vật và môi trường vô sinh nhờ vi sinh vật cố định đạm, phân giải và nitrat hóa/phản nitrat hóa.`,
    applicationsHtml: `Tính toán sức chứa đồng cỏ chăn nuôi bền vững; quản trị lượng phân đạm và luân canh cây họ Đậu giảm phát thải khí nhà kính <code>N₂O</code> và chống phú dưỡng hóa nguồn nước.`,
    examFormulas: {
      1: '<b>Bài 1:</b> Nhớ quy đổi chuẩn: Sinh vật tiêu thụ bậc <code>m</code> thuộc <b>bậc dinh dưỡng cấp <code>(m + 1)</code></b> trước khi lập tỉ số hiệu suất sinh thái.',
      2: '<b>Bài 2:</b> Hiệu suất sản xuất ròng tính trên năng lượng đã <b>đồng hóa</b> <code>A = I − F</code>: <code>NPE = (A − R) ÷ A × 100%</code>.',
      3: '<b>Bài 3:</b> Động vật ăn cỏ chỉ khai thác được năng suất sơ cấp tinh <code>NPP = GPP × (1 − %R<sub>a</sub>)</code>.',
      4: '<b>Bài 4:</b> Khi lập cân bằng nguyên tố <code>N</code> khoáng trong đất, loại bỏ các phản ứng chuyển dạng nội bộ trong đất (như nitrat hóa <code>NH₄⁺ → NO₃⁻</code>).'
    }
  }
};

/* ==========================================================================
   SƯ PHẠM CHUYÊN SÂU 6 TRỤ CỘT CẤP ĐỘ 2 (201..206)
   ========================================================================== */
window.DEEP_PEDAGOGY_LEVEL_2 = {
  201: {
    theoryConditionsHtml: `Các công thức động học NST chuẩn giả định phân bào đồng bộ, không có tế bào chết rụng (apoptosis) và không xảy ra đột biến không phân ly. Tại Kỳ cuối, chỉ đếm theo từng tế bào mới khi màng nhân và vách ngăn/eo thắt tế bào chất đã chia tách hoàn toàn hai tế bào con.`,
    applicationsBoostHtml: `<b>Liên hệ Ung thư học &amp; Dược lý Hóa trị:</b> Các thuốc điều trị ung thư kinh điển như Paclitaxel (Taxol — khóa cứng vi ống không cho rút ngắn) hay Colchicine/Vincristine (ngăn trùng hợp thoi vô sắc) chính là tác động trực tiếp làm kẹt tế bào khối u ở Kỳ giữa nguyên phân, không cho bước sang Kỳ sau <code>4n</code>!`,
    problems: {
      1: {
        howToThinkHtml: `Luôn phân biệt rõ 3 câu hỏi rất giống nhau về chữ nghĩa: (1) Tổng NST trong các tế bào con cuối (<code>a·2n·2<sup>k</sup></code>); (2) Tổng NST môi trường cung cấp (<code>a·2n·(2<sup>k</sup> − 1)</code>); (3) Tổng NST cấu tạo hoàn toàn từ nguyên liệu mới (<code>a·2n·(2<sup>k</sup> − 2)</code>).`,
        theoryApplyHtml: `Đề hỏi "môi trường nội bào cung cấp tương đương" ⇒ dùng chính xác nhân tử <code>(2⁴ − 1) = 15</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Cũng với <code>5</code> tế bào ruồi giấm (<code>2n = 8</code>) nguyên phân <code>4</code> đợt trên, tổng số tâm động có mặt trong tất cả các tế bào con ở cuối đợt phân bào thứ 4 là bao nhiêu? (<i>Đáp số: 80 × 8 = 640 tâm động</i>).`
      },
      2: {
        howToThinkHtml: `Gặp "đang ở Kỳ sau nguyên phân" ⇒ viết ngay bảng 3 chỉ số của 1 tế bào: <code>Số NST = 4n (đơn)</code>, <code>Số cromatit = 0</code>, <code>Hàm lượng ADN = 4c</code>!`,
        theoryApplyHtml: `Chiếu thẳng <code>1536</code> NST đơn ở Kỳ sau đợt 4 về <code>4 × 2⁴ = 64</code> tế bào con cuối đợt 4 là cách kiểm tra 3 giây không bao giờ nhầm.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu cũng nhóm <code>32</code> tế bào của loài <code>2n = 24</code> đó đang ở <b>Kỳ giữa</b> của đợt nguyên phân thứ 4, tổng số cromatit đếm được trong cả nhóm tế bào sẽ là bao nhiêu? (<i>Đáp số: 32 × 48 = 1536 cromatit trên 768 NST kép!</i>).`
      },
      3: {
        howToThinkHtml: `Trong mọi bài toán thụ tinh, không bao giờ nhảy cóc trực tiếp từ số tế bào sinh tinh sang số tế bào sinh trứng! Phải đi qua trạm trung chuyển bắt buộc là <b>Số hợp tử</b>.`,
        theoryApplyHtml: `Từ <code>8</code> hợp tử chia cho hiệu suất trứng <code>50%</code> được <code>16</code> trứng (= <code>16</code> tế bào sinh trứng), nhân <code>3</code> được <code>48</code> thể cực.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Với loài thú <code>2n = 38</code> ở Bài 3, tổng số NST đơn bị tiêu biến cùng các thể cực trên là bao nhiêu NST? (<i>Đáp số: n = 19 ⇒ 48 × 19 = 912 NST</i>).`
      },
      4: {
        howToThinkHtml: `Nhận ra quy luật vàng: <code>(2<sup>k</sup> − 1) + 2<sup>k</sup> = 2·2<sup>k</sup> − 1 = 2<sup>k+1</sup> − 1</code>! Toàn bộ chuỗi <code>k</code> đợt nguyên phân cộng thêm <code>1</code> lần nhân đôi trước giảm phân có lượng NST môi trường cung cấp bằng hệt như <code>(k + 1)</code> đợt nguyên phân!`,
        theoryApplyHtml: `Giải <code>2<sup>k+1</sup> − 1 = 1260 ÷ 20 = 63 ⇒ 2<sup>k+1</sup> = 64 ⇒ k = 5</code> trong 10 giây!`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu đây là tế bào mầm sinh dục <b>cái</b> cũng nguyên phân <code>5</code> đợt rồi giảm phân tạo trứng, tổng hàm lượng ADN nhân chứa trong toàn bộ các <b>tế bào trứng</b> tạo ra chỉ bằng bao nhiêu <code>pg</code>? (<i>Đáp số: 32 trứng × 3,0 pg = 96 pg, còn 288 pg nằm trong 96 thể cực!</i>).`
      }
    }
  },
  202: {
    theoryConditionsHtml: `Thí nghiệm Meselson–Stahl trên vi khuẩn giả định mỗi vi khuẩn chứa 1 phân tử ADN vòng vùng nhân nhân đôi đồng bộ. Công thức polyribosome ở nhân sơ áp dụng cho vùng mã hóa liên tục (không có intron như nhân thực) và khoảng cách giữa các ribôxôm ổn định.`,
    applicationsBoostHtml: `<b>Liên hệ Công nghệ Vaccine mARN:</b> Thiết kế tối ưu trình tự bộ ba (codon optimization) và cấu trúc vùng <code>5'-UTR</code> trong các vaccine mARN hiện đại chính là nhằm điều khiển mật độ gắn và vận tốc trượt của chuỗi polyribosome để tạo lượng kháng nguyên cao gấp hàng chục lần mARN tự nhiên!`,
    problems: {
      1: {
        howToThinkHtml: `Quên ngay câu hỏi "có bao nhiêu phân tử" ở bước giữa — hãy hỏi "có bao nhiêu <b>sợi mạch đơn</b> <code>¹⁵N</code> và bao nhiêu sợi mạch đơn <code>¹⁴N</code> đang bơi trong ống nghiệm trước lần nhân đôi cuối?"`,
        theoryApplyHtml: `Ở lần nhân đôi cuối trong <code>¹⁵N</code>, mỗi sợi <code>¹⁴N</code> sẵn có tự động biến thành đúng <code>1</code> phân tử ADN lai <code>¹⁵N/¹⁴N</code>!`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu từ cuối thí nghiệm ở Bài 1 (đang có <code>6</code> ADN nặng và <code>90</code> ADN lai), ta lại chuyển toàn bộ sang môi trường <code>¹⁴N</code> nhân đôi thêm <code>1</code> thế hệ nữa thì thu được bao nhiêu phân tử ADN nhẹ (<code>¹⁴N/¹⁴N</code>)? (<i>Gợi ý: Có 90 mạch ¹⁴N cũ ⇒ tạo 90 ADN nhẹ và 102 ADN lai!</i>).`
      },
      2: {
        howToThinkHtml: `Quy đổi mọi đại lượng chiều dài và vận tốc về đơn vị <b>"số bộ ba"</b> (<code>1 bộ ba = 10,2 Å</code>) là bí kíp tối thượng để không bao giờ bấm máy nhầm số thập phân <code>3,4</code>!`,
        theoryApplyHtml: `<code>L = 450</code> bộ ba, khoảng cách <code>Δd = 20</code> bộ ba, <code>5</code> khoảng cách = <code>100</code> bộ ba ⇒ <code>(450 + 100) ÷ 10 = 55 giây</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Khi cả <code>6</code> ribôxôm trên trượt xong 1 lượt qua phân tử <code>mARN</code> dài <code>450</code> bộ ba đó, tổng cộng môi trường nội bào đã huy động bao nhiêu lượt phân tử <code>tARN</code> mang axit amin tới dịch mã? (<i>Đáp số: (450 − 1) × 6 = 449 × 6 = 2694 lượt tARN</i>).`
      },
      3: {
        howToThinkHtml: `Khi thấy con số nuclêôtit cung cấp lẻ như <code>6727</code> cho <code>3</code> đợt nhân đôi ⇒ chia ngay cho <code>2³ − 1 = 7</code>! Thương số nguyên <code>961</code> lập tức phơi bày tổng <code>G<sub>B</sub> + G<sub>b</sub></code>.`,
        theoryApplyHtml: `Vì <code>G<sub>B</sub> = 480</code> nên <code>G<sub>b</sub> = 481</code>; dùng bất biến <code>H = N + G</code> ra thẳng <code>2400 + 481 = 2881</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Đột biến thay thế cặp <code>A–T</code> bằng cặp <code>G–X</code> ở Bài 3 có chắc chắn làm thay đổi axit amin trong chuỗi polipeptit không? Vì sao? (<i>Đáp số: Không chắc chắn, vì mã di truyền có tính thoái hóa nên bộ ba mới có thể cùng mã hóa một axit amin — đột biến đồng nghĩa!</i>).`
      },
      4: {
        howToThinkHtml: `Viết chỉ số các bộ ba lên trục số: <code>[1: Mở đầu] — [2 .. 184: Còn giữ] — [185: UAG dừng sớm] — [186 .. 299: Mất đi] — [300: Kết thúc cũ]</code>.`,
        theoryApplyHtml: `Đếm số số hạng từ <code>185</code> đến <code>299</code>: <code>299 − 185 + 1 = 115</code> axit amin bị mất (bất biến dù có cắt hay chưa cắt axit amin mở đầu!).`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Để biến bộ ba ở vị trí <code>185</code> thành bộ ba kết thúc <code>5'-UAG-3'</code> trên <code>mARN</code> bằng đột biến thay thế <code>1</code> cặp nuclêôtit, bộ ba gốc trên mạch gốc ADN (<code>3'→5'</code>) trước đột biến có thể là bao nhiêu loại bộ ba mã hóa axit amin khác nhau? (<i>Gợi ý: 3'-ATX-5' khác 1 vị trí ở 3 chỗ tạo 9 bộ ba, trừ 2 bộ ba kết thúc khác là ATT/UAA và ATX... còn 7 bộ ba mã hóa axit amin như UAU, UAC, UGG, UUG, UCG, AAG, CAG, GAG ⇒ kiểm tra chính xác có 8 bộ ba trừ UAA còn 8!</i>).`
      }
    }
  },
  203: {
    theoryConditionsHtml: `Quy tắc tam giác giảm phân 6 phần giao tử của thể ba (<code>2n + 1</code>) giả định 3 chiếc NST tương đồng bắt cặp và phân ly ngẫu nhiên <code>2 – 1</code> về hai cực mà không bị thất lạc vi nhân trong tế bào chất.`,
    applicationsBoostHtml: `<b>Liên hệ Chọn giống Cây ăn quả Không hạt:</b> Dưa hấu tam bội (<code>3n = 33</code>) và chuối nhà tam bội (<code>3n = 33</code>) vận dụng chính sự rối loạn phân ly hàng loạt các bộ ba NST tương đồng trong giảm phân làm hạt bất thụ hoàn toàn, tạo quả ngọt không hạt thương phẩm giá trị cao!`,
    problems: {
      1: {
        howToThinkHtml: `Đọc cực kỹ hai chữ "thể ba" (<code>2n + 1</code>) vs "tam bội" (<code>3n</code>)! Xác định xong sĩ số NST trong 1 tế bào (<code>25</code> chiếc) thì bài toán trở về nguyên phân tiêu chuẩn.`,
        theoryApplyHtml: `<code>25 × (2³ − 1) = 175</code> NST đơn.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu ở loài cà độc dược (<code>2n = 24</code>) xuất hiện một đột biến <b>thể một kép</b> (<code>2n − 1 − 1</code>), hỏi loài này có tối đa bao nhiêu dạng thể một kép khác nhau về các cặp NST bị thiếu? (<i>Đáp số: Chọn 2 cặp trong 12 cặp NST có C(12, 2) = 66 dạng!</i>).`
      },
      2: {
        howToThinkHtml: `Luôn vẽ nhánh Giảm phân I trước rồi mới chẻ đôi sang Giảm phân II. Hễ Giảm phân I bình thường thì hai tế bào con đã "cách ly" nhau — bên <code>X</code> hỏng không thể lây sang bên <code>Y</code>!`,
        theoryApplyHtml: `<code>4</code> tinh trùng hỏng (từ tế bào lỗi GP I) + <code>2</code> tinh trùng hỏng (từ tế bào lỗi 1 nhánh GP II) = <code>6/40 = 15%</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Trong <code>40</code> tinh trùng thu được ở Bài 2, nếu thụ tinh với trứng bình thường (<code>22A + X</code>), có tối đa bao nhiêu tinh trùng có khả năng tạo ra hợp tử mắc <b>hội chứng Klinefelter (<code>47, XXY</code>)</b>? (<i>Đáp số: Chỉ có 2 tinh trùng XY từ tế bào lỗi GP I! Tinh trùng XX tạo hội chứng siêu nữ XXX chứ không phải XXY</i>).`
      },
      3: {
        howToThinkHtml: `Không cần nhân hết 5 loại hạt phấn với 2 loại noãn! Đề chỉ hỏi hợp tử <b>thể ba (<code>2n + 1</code>)</b> nên chỉ trích riêng các hạt phấn <code>(n + 1)</code> (<code>2,5% AA</code> và <code>2,5% aa</code>) ra ghép với noãn <code>(50% A : 50% a)</code>.`,
        theoryApplyHtml: `Tổng hợp tử <code>2n + 1</code> là <code>5%</code>, trừ hợp tử <code>aaa = 1,25%</code> còn <code>3,75%</code> thân cao.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Cũng trong phép lai ở Bài 3, tỉ lệ hợp tử đột biến <b>thể một (<code>2n − 1</code>) có kiểu hình thân thấp</b> ở <code>F₁</code> là bao nhiêu phần trăm? (<i>Đáp số: Hạt phấn O = 5% ghép với noãn a = 50% tạo hợp tử aO = 2,5%!</i>).`
      },
      4: {
        howToThinkHtml: `Dựng tam giác <code>A – a – a</code> cho cây bố <code>Aaa</code>: 3 đỉnh đơn bội là <code>(A, a, a)</code>, 3 cạnh đối diện là <code>(aa, Aa, Aa)</code>. Gạch chéo bỏ cả 3 cạnh <code>(n + 1)</code> bất thụ thì chỉ còn lại đúng 3 đỉnh <code>(1 A : 2 a)</code>!`,
        theoryApplyHtml: `Tỉ lệ hạt phấn lặn hữu thụ là <code>2/3 a</code>, nhân với noãn lặn <code>1/6 a</code> của mẹ <code>AAa</code> ra ngay <code>2/18 = 1/9</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Hãy kiểm tra phép lai nghịch <code>♀ Aaa × ♂ AAa</code> (với cùng quy luật hạt phấn <code>n + 1</code> bất thụ): tỉ lệ cây con quả vàng ở <code>F₁</code> sẽ bằng bao nhiêu? (<i>Đáp số: Mẹ Aaa cho 3/6 noãn lặn (2a + 1aa); bố AAa hữu thụ cho 1/3 phấn a ⇒ (3/6) × (1/3) = 1/6!</i>).`
      }
    }
  },
  204: {
    theoryConditionsHtml: `Các tỉ lệ biến đổi của <code>9 : 3 : 3 : 1</code> (như <code>9 : 7</code>, <code>9 : 6 : 1</code>, <code>12 : 3 : 1</code>, <code>13 : 3</code>, <code>15 : 1</code>) chỉ nghiệm đúng khi hai cặp gen không alen nằm trên <b>hai cặp NST tương đồng khác nhau</b> (phân ly độc lập; nếu hai gen cùng nằm trên 1 cặp NST có liên kết/hoán vị thì tỉ lệ sẽ lệch hẳn khỏi mẫu số 16!).`,
    applicationsBoostHtml: `<b>Liên hệ Di truyền Biểu sinh &amp; Bất hoạt NST X (Vật thể Barr):</b> Ở mèo cái tam thể (<code>X<sup>O</sup>X<sup>o</sup></code> — gen màu lông cam/đen trên NST <code>X</code>), sự bất hoạt ngẫu nhiên một trong hai chiếc NST <code>X</code> ở từng cụm tế bào phôi tạo nên bộ lông đốm vàng – đen xen trắng độc nhất vô nhị (vì vậy hầu như mọi con mèo tam thể đều là mèo cái, trừ mèo đực đột biến <code>XXY</code>!).`,
    problems: {
      1: {
        howToThinkHtml: `Hễ gặp câu hỏi "tỉ lệ cá thể thuần chủng trong nhóm kiểu hình X ở <code>F₂</code> (<code>AaBb × AaBb</code>)" ⇒ chỉ cần xét đúng <code>4</code> kiểu gen thuần chủng <code>{AABB, AAbb, aaBB, aabb}</code> (mỗi kiểu gen đều có trọng số <code>1</code>) xem có bao nhiêu kiểu gen rơi vào nhóm kiểu hình X!`,
        theoryApplyHtml: `Có <code>3</code> kiểu gen thuần chủng rơi vào nhóm <code>7</code> phần hoa trắng ⇒ đáp số <code>3/7</code> trong 5 giây!`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Áp dụng mẹo trên cho tương tác át chế <code>13 trắng : 3 màu</code> ở gà Leghorn (<code>A–B–, A–bb, aabb</code>: lông trắng; chỉ <code>aaB–</code>: lông màu): chọn ngẫu nhiên 1 con gà lông trắng ở <code>F₂</code>, xác suất nó thuần chủng là bao nhiêu? (<i>Đáp số: Cả 3 dòng AABB, AAbb, aabb đều trắng, riêng aaBB có màu ⇒ 3/13!</i>).`
      },
      2: {
        howToThinkHtml: `Đừng bao giờ viết 4 giao tử × 2 giao tử = 8 ô! Tách thành <code>(Aa × Aa)(Bb × bb)</code> giúp tính nhẩm chính xác ngay cả với 4–5 cặp gen.`,
        theoryApplyHtml: `Quả tròn gồm hai cụm rời nhau <code>A–bb (3/8)</code> và <code>aaB– (1/8)</code>, cộng lại bằng <code>4/8 = 1/2</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Muốn phép lai giữa một cây bí quả tròn với một cây bí quả tròn khác mà đời con xuất hiện cả 3 loại quả <code>dẹt : tròn : dài</code>, kiểu gen của hai cây bí quả tròn đem lai phải là gì? (<i>Đáp số: Aabb × aaBb → 1 dẹt : 2 tròn : 1 dài!</i>).`
      },
      3: {
        howToThinkHtml: `Nhớ dòng số vàng của Tam giác Pascal: 2 cặp gen (4 alen) là <code>1–4–6–4–1</code> (tổng 16); 3 cặp gen (6 alen) là <code>1–6–15–20–15–6–1</code> (tổng 64); 4 cặp gen (8 alen) là <code>1–8–28–56–70–56–28–8–1</code> (tổng 256)!`,
        theoryApplyHtml: `Cây <code>150 cm</code> nằm chính giữa dãy <code>[120 .. 180 cm]</code> ứng với hệ số trung tâm <code>20/64 = 5/16</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Cũng ở đời <code>F₂</code> của Bài 3, nếu đem cây <code>F₁ (AaBbDd)</code> lai phân tích với cây <code>aabbdd</code>, tỉ lệ cây con cao <code>140 cm</code> (có 2 alen trội) sẽ bằng bao nhiêu? (<i>Đáp số: Lúc này chỉ có 3 vị trí từ F₁ nên dùng hàng bậc 3: C(3, 2) ÷ 2³ = 3/8!</i>).`
      },
      4: {
        howToThinkHtml: `Kiểm tra trước tiên xem loài đang xét thuộc kiểu <code>XX–XY</code> (người, thú, ruồi giấm: đực là <code>XY</code>) hay kiểu <code>ZZ–ZW</code> (chim, gà, bướm, tằm: cái mới là dị giao tử <code>ZW</code>!).`,
        theoryApplyHtml: `Ruồi giấm đực là <code>XY</code> ⇒ <code>P(A–) = 3/4</code> nhân <code>P(X<sup>w</sup>Y) = 1/4</code> ra <code>3/16 = 18,75%</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Trong tổng số các cá thể mang kiểu hình <b>thân xám, mắt đỏ</b> ở <code>F₁</code> của Bài 4, ruồi cái chiếm tỉ lệ bao nhiêu? (<i>Gợi ý: Xám đỏ chiếm 3/4 × 3/4 = 9/16, trong đó cái xám đỏ chiếm 3/4 × 2/4 = 6/16 ⇒ tỉ lệ là 6/9 = 2/3!</i>).`
      }
    }
  },
  205: {
    theoryConditionsHtml: `Các bài toán phả hệ tiêu chuẩn giả định không phát sinh đột biến mới (*de novo* mutation) trong dòng họ, độ thấm (penetrance) của kiểu gen bệnh là <code>100%</code> và những người kết hôn từ ngoài dòng họ nếu không có thông tin đặc biệt thì tuân theo giả thiết đề bài nêu rõ.`,
    applicationsBoostHtml: `<b>Liên hệ Giải trình tự Exome Lâm sàng &amp; Bayes Hậu nghiệm:</b> Trong tư vấn di truyền hiện đại, các bác sĩ di truyền kết hợp chính cây phả hệ Mendel–Bayes (như hiệu ứng cập nhật thông tin từ những đứa con khỏe mạnh đã sinh ở Bài 3!) với xét nghiệm sàng lọc người lành mang gen bệnh để tư vấn chính xác nguy cơ cho từng cặp vợ chồng.`,
    problems: {
      1: {
        howToThinkHtml: `Gạch chân ngay hai chi tiết cuối câu hỏi: (1) có hỏi kèm <b>giới tính</b> (bé trai / bé gái) không? (2) hỏi con <b>bị bệnh</b> hay con <b>bình thường / mang gen bệnh</b>?`,
        theoryApplyHtml: `<code>P(II-2 = Aa) = 2/3</code>, <code>P(II-3 = Aa) = 2/3</code>, <code>P(aa) = 1/4</code>, <code>P(gái) = 1/2</code> ⇒ tích bằng <code>1/18</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Cũng cặp vợ chồng <code>II-2 × II-3</code> ở Bài 1, tính xác suất sinh đứa con đầu lòng là một người con <b>có da bình thường</b> (không phân biệt trai hay gái)! (<i>Đáp số: 1 − 1/9 = 8/9! Chú ý không lấy 1 − 1/18 = 17/18 vì 17/18 bao gồm cả bé trai bị bạch tạng!</i>).`
      },
      2: {
        howToThinkHtml: `Với gen trên <code>X</code>, luôn nhìn vào <b>người bố</b> của cá thể nữ: người bố khỏe mạnh luôn là <code>X<sup>H</sup>Y</code> nên mọi con gái của ông đều khỏe mạnh, làm mẫu số giữ nguyên bằng <code>2</code> chứ không bị cắt về <code>3</code> như bệnh trên NST thường!`,
        theoryApplyHtml: `<code>P(II-2 = X<sup>H</sup>X<sup>h</sup>) = 1/2</code>; nhân với <code>1/4</code> sinh con <code>X<sup>h</sup>Y</code> ra <code>1/8</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu cặp vợ chồng <code>II-2 × II-3</code> ở Bài 2 đã sinh đứa con trai đầu lòng khỏe mạnh bình thường, hỏi theo định lý Bayes xác suất hậu nghiệm người mẹ <code>II-2</code> thực sự mang gen <code>X<sup>H</sup>X<sup>h</sup></code> giảm từ <code>1/2</code> xuống còn bao nhiêu? (<i>Đáp số: [1/2 × 1/2] ÷ [1/2 × 1 + 1/2 × 1/2] = (1/4) ÷ (3/4) = 1/3!</i>).`
      },
      3: {
        howToThinkHtml: `Quy tắc sắt đá của Phả hệ: hễ đề hỏi biến cố liên quan tới <b>2 người con trở lên</b> (ví dụ: cả 2 con bình thường, 1 con trai bình thường và 1 con gái bị bệnh...) thì BẮT BUỘC phân trường hợp kiểu gen của cặp bố mẹ rồi mới luỹ thừa/nhân xác suất sinh từng con bên trong mỗi trường hợp!`,
        theoryApplyHtml: `Tách <code>1/3 (AA × Aa)</code> cho xác suất <code>1² = 1</code> và <code>2/3 (Aa × Aa)</code> cho xác suất <code>(3/4)² = 9/16</code>; tổng bằng <code>17/24</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Cũng cặp vợ chồng <code>II-2 × II-3</code> ở Bài 3 sinh <code>2</code> người con, tính xác suất để trong 2 người con có <b>đúng 1 người bình thường và 1 người mắc bệnh PKU</b>! (<i>Đáp số: Chỉ xảy ra ở trường hợp 2/3 (Aa×Aa) với xác suất 2 × (3/4) × (1/4) = 6/16 ⇒ tích = (2/3) × (6/16) = 1/4!</i>).`
      },
      4: {
        howToThinkHtml: `Kiểm tra bố mẹ đẻ của mỗi bên: hễ bố hoặc mẹ đẻ có kiểu hình lặn (máu O, bạch tạng) thì khóa cứng ngay kiểu gen dị hợp <code>100%</code> cho cá thể đang xét!`,
        theoryApplyHtml: `Phép lai <code>I<sup>A</sup>I<sup>O</sup> Aa × I<sup>B</sup>I<sup>O</sup> Aa</code> cho <code>P(AB) = 1/4</code> và <code>P(A–) = 3/4</code> ⇒ tích bằng <code>3/16</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Xác suất để đứa con đầu lòng của cặp vợ chồng ở Bài 4 có kiểu hình <b>khác cả bố lẫn mẹ</b> về cả hai tính trạng (tức không mang máu A, không mang máu B và bị bạch tạng) là bao nhiêu? (<i>Đáp số: Phải mang máu AB hoặc máu O (1/4 + 1/4 = 1/2) và bị bạch tạng (1/4) ⇒ 1/2 × 1/4 = 1/8!</i>).`
      }
    }
  },
  206: {
    theoryConditionsHtml: `Hiệu suất sinh thái trung bình ~10% (dao động thực tế từ <code>5%</code> đến <code>20%</code>) tính trên năng lượng đồng hóa giữa hai bậc dinh dưỡng kế tiếp trong trạng thái hệ sinh thái ổn định theo chu kỳ năm.`,
    applicationsBoostHtml: `<b>Liên hệ Chuyển đổi Xanh &amp; Dấu chân Cacbon – Nitơ Toàn cầu:</b> Nghiên cứu ngân sách năng lượng <code>GPP/NPP</code> từ vệ tinh viễn thám MODIS và kiểm soát thất thoát nitơ phản nitrat hóa đang là nền tảng khoa học cốt lõi của nông nghiệp phát thải thấp chống biến đổi khí hậu.`,
    problems: {
      1: {
        howToThinkHtml: `Viết luôn cặp nhãn kép lên mỗi tầng tháp trước khi tính: <code>Tầng 1 (Bậc DD 1 / SVSX)</code> → <code>Tầng 2 (Bậc DD 2 / SVTT 1)</code> → <code>Tầng 3 (Bậc DD 3 / SVTT 2)</code>.`,
        theoryApplyHtml: `Chia tầng 3 cho tầng 2: <code>3,0×10⁴ ÷ 2,4×10⁵ = 12,5%</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu bậc dinh dưỡng cấp 4 (Đại bàng ăn chim) trong hệ sinh thái ở Bài 1 có hiệu suất sinh thái bằng <code>10%</code> so với bậc dinh dưỡng cấp 3, năng lượng đồng hóa ở bậc 4 là bao nhiêu <code>kcal/m²/năm</code>? (<i>Đáp số: 3000 kcal/m²/năm — chỉ còn bằng 0,15% so với thảm cỏ bậc 1!</i>).`
      },
      2: {
        howToThinkHtml: `Vẽ hộp chữ nhật <code>I = 4000</code> chẻ làm đôi: nhánh thải ra ngoài ruột <code>F = 2400</code> và nhánh thấm qua thành ruột <code>A = 1600</code>; từ <code>A = 1600</code> lại chẻ làm đôi thành khói nhiệt <code>R = 1280</code> và thịt sâu <code>P = 320</code>!`,
        theoryApplyHtml: `Đề hỏi <code>P / A</code> nên lấy <code>320 ÷ 1600 = 20%</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu thay quần thể sâu biến nhiệt bằng một loài chuột đồng đẳng nhiệt cũng đồng hóa được <code>A = 1600 kcal/m²</code> nhưng phải đốt tới <code>R = 1568 kcal/m²</code> để giữ ấm thân nhiệt <code>37 °C</code>, hiệu suất sản xuất ròng <code>NPE</code> của chuột chỉ còn bao nhiêu phần trăm? (<i>Đáp số: (1600 − 1568) ÷ 1600 = 32 ÷ 1600 = 2%!</i>).`
      },
      3: {
        howToThinkHtml: `Theo dõi đơn vị <code>triệu kcal</code> xuyên suốt từ bước đầu tiên và nhớ trừ tỷ lệ hô hấp thực vật (<code>100% − 36% = 64%</code>) để lấy phần sinh khối <code>NPP</code> thực sự còn trên đồng ruộng.`,
        theoryApplyHtml: `<code>1250 × 2% = 25 (GPP) → × 64% = 16 (NPP) → × 10% = 1,6 triệu kcal</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu con người ăn trực tiếp ngô hạt/bột ngô (giả sử khai thác và đồng hóa được <code>50%</code> phần hạt, mà hạt chiếm <code>40% NPP</code>) thay vì qua chăn nuôi bò thịt (nơi chỉ khoảng <code>4%</code> năng lượng bò đồng hóa chuyển thành thịt bò thương phẩm!), hãy so sánh hiệu quả nuôi sống dân số trên cùng <code>1 ha</code> đất!`
      },
      4: {
        howToThinkHtml: `Dùng nguyên lý "biên giới hệ thống": bất kỳ quá trình nào có cả chất đầu và chất cuối đều nằm trọn bên trong tập hợp <code>{NH₄⁺, NO₃⁻ trong đất}</code> thì gạch bỏ ngay lập tức vì không làm thay đổi tổng lượng nitơ khoáng!`,
        theoryApplyHtml: `Gạch bỏ con số nhiễu <code>90 kg N</code> của nitrat hóa; tính <code>(140 + 85 + 15) − (30 + 20 + 165) = +25 kg N/ha</code>.`,
        extensionHtml: `<b>Bài toán tự luyện:</b> Nếu sang năm sau nông dân làm rãnh thoát nước tốt giúp đất thoáng khí, giảm lượng thất thoát do vi khuẩn kỵ khí phản nitrat hóa từ <code>30</code> xuống chỉ còn <code>5 kg N/(ha·năm)</code> (các thông số khác giữ nguyên), lượng đạm khoáng tích lũy ròng trong đất sau 1 năm sẽ tăng lên thành bao nhiêu? (<i>Đáp số: 25 + (30 − 5) = 50 kg N/ha!</i>).`
      }
    }
  }
};

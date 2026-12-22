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
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & ĐHSP',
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
    thinkingHtml: `<p><b>Giải nghĩa bản chất bảo toàn nguyên liệu NST qua phân bào:</b> Trước mỗi đợt nguyên phân (pha <code>S</code> của kỳ trung gian), mỗi NST đơn tự nhân đôi thành NST kép; nhưng nếu nhìn tổng thể đầu – cuối mà không cần cộng từng đợt rời rạc, tổng số NST ở thế hệ tế bào cuối trừ đi tổng số NST sẵn có ở các tế bào gốc ban đầu chính là tổng số NST đơn mới lấy từ môi trường nội bào!</p><ol><li><b>Bước mở khóa 1:</b> Từ <code>5</code> tế bào sau <code>4</code> đợt nguyên phân thu được <code>5 × 2⁴ = 80</code> tế bào con (chứa <code>80 × 8 = 640</code> NST đơn).</li><li><b>Bước mở khóa 2:</b> Trừ đi <code>5 × 8 = 40</code> NST đơn vốn có của <code>5</code> tế bào ban đầu.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Hiệu số Đầu – Cuối ★',
        title: 'Áp dụng bảo toàn NST gốc (Tổng NST cuối trừ tổng NST đầu)',
        bodyHtml: `<p><b>Bước 1 (Tính tổng số tế bào con và tổng số NST ở cuối đợt phân bào thứ 4):</b></p><div class="math-block">N<sub>tế bào con</sub> = a × 2⁴ = 5 × 16 = 80 tế bào &nbsp;⇒&nbsp; N<sub>cuối</sub> = 80 × 8 = 640 NST</div><p><b>Bước 2 (Trừ số NST sẵn có trong 5 tế bào gốc ban đầu):</b> Năm tế bào ban đầu đã mang sẵn <code>N<sub>đầu</sub> = 5 × 8 = 40</code> NST đơn. Vậy môi trường nội bào cung cấp tương đương:</p><div class="math-block">N<sub>mt</sub> = a × 2n × (2⁴ − 1) = 5 × 8 × 15 = 600 NST đơn</div>`
      },
      {
        tab: 'Cách 2: Cộng tổng cấp số nhân 4 pha S',
        title: 'Theo dõi nguyên liệu cung cấp qua từng pha nhân đôi S₁, S₂, S₃, S₄',
        bodyHtml: `<p><b>Bước 1 (Liệt kê số NST môi trường cung cấp ở từng đợt nhân đôi):</b></p><p>• Đợt 1 (<code>5</code> tế bào nhân đôi): cung cấp <code>5 × 8 = 40</code> NST.<br/>• Đợt 2 (<code>10</code> tế bào nhân đôi): cung cấp <code>10 × 8 = 80</code> NST.<br/>• Đợt 3 (<code>20</code> tế bào nhân đôi): cung cấp <code>20 × 8 = 160</code> NST.<br/>• Đợt 4 (<code>40</code> tế bào nhân đôi): cung cấp <code>40 × 8 = 320</code> NST.</p><p><b>Bước 2 (Cộng tổng 4 đợt):</b> <code>40 + 80 + 160 + 320 = 600</code> NST đơn.</p>`
      }
    ],
    finalAnswerHtml: 'Môi trường nội bào cung cấp tương đương <code>600</code> NST đơn.',
    answerCalcHtml: '<code>N<sub>mt</sub> = 5 × 8 × (2⁴ − 1) = 40 × 15 = 600 NST</code>.',
    answerVerifyHtml: '<code>600</code> NST môi trường cung cấp + <code>40</code> NST gốc ban đầu = <code>640</code> NST phân chia đều vào <code>80</code> tế bào con (mỗi tế bào đủ <code>2n = 8</code> NST).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi nhầm công thức kinh điển: (1) Quên trừ <code>1</code> trong ngoặc (tính <code>5 × 8 × 2⁴ = 640</code> — đây là tổng số NST có trong các tế bào con chứ không phải số NST môi trường cung cấp!); (2) Nhầm với câu hỏi "số NST <b>mới hoàn toàn</b> cấu tạo từ nguyên liệu môi trường" có công thức <code>a × 2n × (2ᵏ − 2) = 560</code> (do bán bảo toàn ADN giữ lại <code>2</code> mạch khuôn gốc của mỗi NST ban đầu).</p>`,
    mindsetHtml: `<p><b>Mở rộng lên Thoi phân bào &amp; Tâm động:</b> Cũng trong <code>4</code> đợt nguyên phân trên của <code>5</code> tế bào, tổng số thoi phân bào xuất hiện và biến mất bằng đúng tổng số lần một tế bào bước vào kỳ phân chia: <code>5 × (1 + 2 + 4 + 8) = 5 × (2⁴ − 1) = 75</code> thoi phân bào!</p>`,

    exam2: {
      title: 'Xác Định Bộ NST Lưỡng Bội 2n Từ Tổng NST Đơn Đếm Được Ở Kỳ Sau Nguyên Phân',
      exam: 'HSG Sinh Học 9 Cấp Tỉnh & Đề Chuyên PTNK',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc cơ chế tách tâm động ở Kỳ sau:</b> Suốt kỳ đầu và kỳ giữa, hai cromatit chị em còn dính nhau ở một tâm động chung nên được đếm là <code>1</code> NST kép (bộ <code>2n</code> kép). Ngay khoảnh khắc bước sang kỳ sau, enzyme separase cắt cohesin làm tâm động tách đôi: mỗi cromatit trở thành một NST đơn độc lập, đẩy số NST trong một tế bào vọt lên gấp đôi thành <code>4n</code> NST đơn trước khi tế bào chất kịp chia đôi ở kỳ cuối!</p><ol><li><b>Bước 1:</b> Số tế bào đang ở đợt phân bào thứ 4 là <code>4 × 2³ = 32</code> tế bào.</li><li><b>Bước 2:</b> Tại kỳ sau, <code>32</code> tế bào chứa <code>32 × 4n = 1536</code> NST đơn.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính số tế bào đang tham gia đợt nguyên phân thứ 4):</b> Sau <code>3</code> đợt nguyên phân hoàn tất từ <code>4</code> tế bào ban đầu, số tế bào bước vào đợt thứ <code>4</code> là:</p><div class="math-block">N<sub>tế bào</sub> = 4 × 2³ = 4 × 8 = 32 tế bào</div><p><b>Bước 2 (Thiết lập phương trình số NST đơn ở kỳ sau):</b> Ở kỳ sau nguyên phân, mỗi tế bào chứa <code>4n = 2 × (2n)</code> NST đơn. Tổng số NST đơn của <code>32</code> tế bào là:</p><div class="math-block">32 × 2 × (2n) = 1536 &nbsp;⇒&nbsp; 64 × (2n) = 1536 &nbsp;⇒&nbsp; 2n = <span class="m-frac"><span class="num">1536</span><span class="den">64</span></span> = 24</div>`,
      secondWayHtml: `<p><b>Cách 2 (Nhìn hướng tới các tế bào con sắp hình thành ở cuối đợt 4):</b> Toàn bộ <code>1536</code> NST đơn đang phân ly về hai cực ở kỳ sau của đợt 4 chính là toàn bộ số NST sẽ chia đều nguyên vẹn vào <code>4 × 2⁴ = 64</code> tế bào con ở cuối đợt 4 (không có thêm lần nhân đôi nào nữa từ kỳ sau tới kỳ cuối!). Vậy mỗi tế bào con lưỡng bội mang <code>2n = 1536 ÷ 64 = 24</code> NST (loài lúa hoặc cà chua <code>2n = 24</code>).</p>`,
      finalAnswerHtml: 'Bộ nhiễm sắc thể lưỡng bội của loài thực vật này là <code>2n = 24</code>.',
      answerCalcHtml: '<code>N<sub>tb</sub> = 4 × 2³ = 32; 32 × (4n) = 1536 ⇒ 2n = 1536 ÷ 64 = 24</code>.',
      answerVerifyHtml: '<code>32</code> tế bào ở kỳ sau của loài <code>2n = 24</code> chứa <code>32 × 48 = 1536</code> NST đơn (<code>0</code> cromatit), khi kết thúc kỳ cuối chia thành <code>64</code> tế bào con mỗi tế bào <code>24</code> NST đơn.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Hai bẫy đếm lệch số tế bào và trạng thái 4n</div><p>(1) Nhầm "đang ở đợt nguyên phân thứ 4" thành đã có <code>4 × 2⁴ = 64</code> tế bào rồi lại nhân tiếp <code>4n</code> (ra <code>2n = 12</code> — sai!). (2) Quên rằng kỳ sau có <code>4n</code> NST đơn trong mỗi tế bào nên lấy <code>1536 ÷ 32 = 48</code>! Cách 2 (chiếu thẳng tới <code>64</code> tế bào con cuối đợt 4) là mẹo kiểm tra chống nhầm cực kỳ lợi hại.</p>`
    },

    exam3: {
      title: 'Bất Đối Xứng Giảm Phân Đực – Cái, Hiệu Suất Thụ Tinh & Đếm Số Thể Cực',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh Hà Nội – Amsterdam',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc chiến lược tiến hóa giao tử:</b> Tinh trùng cần số lượng lớn và gọn nhẹ để bơi đi tìm trứng nên tế bào chất chia đều cho <code>4</code> tinh trùng. Ngược lại, trứng cần tích trữ toàn bộ bào quan, mARN mẹ và chất dinh dưỡng nuôi phôi giai đoạn đầu nên phân chia tế bào chất cực kỳ lệch: dồn hết cho <code>1</code> trứng duy nhất và loại bỏ <code>3</code> bộ NST đơn bội dư thừa vào <code>3</code> thể cực tí hon!</p><ol><li><b>Bước 1:</b> Cầu nối giữa bên đực và bên cái là bất biến: <code>Số tinh trùng thụ tinh = Số hợp tử = Số trứng thụ tinh</code>.</li><li><b>Bước 2:</b> Tìm số tế bào sinh trứng rồi nhân <code>3</code> ra số thể cực.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính số tinh trùng tạo ra và số hợp tử hình thành):</b></p><p><code>25</code> tế bào sinh tinh giảm phân tạo ra <code>25 × 4 = 100</code> tinh trùng. Với hiệu suất thụ tinh <code>8%</code>, số tinh trùng thụ tinh (bằng số hợp tử và bằng số trứng được thụ tinh) là:</p><div class="math-block">N<sub>hợp tử</sub> = N<sub>trứng thụ tinh</sub> = 100 × 8% = 8</div><p><b>Bước 2 (Tính tổng số trứng và số tế bào sinh trứng tham gia giảm phân):</b> Với hiệu suất thụ tinh của trứng là <code>50%</code>:</p><div class="math-block">N<sub>trứng</sub> = N<sub>tb sinh trứng</sub> = <span class="m-frac"><span class="num">8</span><span class="den">50%</span></span> = 16 tế bào</div><p><b>Bước 3 (Tính tổng số thể cực được tạo ra):</b> Mỗi tế bào sinh trứng giảm phân hoàn chỉnh tạo <code>1</code> trứng và <code>3</code> thể cực:</p><div class="math-block">N<sub>thể cực</sub> = 16 × 3 = 48 thể cực</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua tổng số tế bào đơn bội tạo thành ở vùng chín cái):</b> Giảm phân gồm 2 lần phân bào nên <code>16</code> tế bào sinh trứng tạo ra tổng cộng <code>16 × 4 = 64</code> tế bào con đơn bội; trừ đi <code>16</code> tế bào trứng hữu thụ còn lại <code>64 − 16 = 48</code> thể cực.</p>`,
      finalAnswerHtml: 'Tổng số thể cực được tạo ra là <code>48</code> thể cực.',
      answerCalcHtml: '<code>N<sub>hợp tử</sub> = 25 × 4 × 0,08 = 8 ⇒ N<sub>trứng</sub> = 8 ÷ 0,5 = 16 ⇒ N<sub>thể cực</sub> = 16 × 3 = 48</code>.',
      answerVerifyHtml: '<code>16</code> tế bào sinh trứng tạo <code>16</code> trứng (<code>50%</code> là <code>8</code> trứng thụ tinh với <code>8</code> trong số <code>100</code> tinh trùng) và <code>48</code> thể cực (chứa <code>48 × 19 = 912</code> NST bị tiêu biến).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm 1 tế bào sinh trứng cũng tạo 4 trứng hoặc bị nhiễu bởi con số 2n = 38</div><p>(1) Con số <code>2n = 38</code> là dữ kiện thực tế của loài (mèo/lợn rừng) nhưng câu hỏi đếm <b>số thể cực</b> (tế bào) chứ không hỏi số NST trong thể cực — đừng nhân thêm <code>n = 19</code>! (2) Nếu tưởng 1 tế bào sinh trứng tạo 4 trứng sẽ ra 4 tế bào sinh trứng — sai cơ bản sinh học phát triển.</p>`
    },

    exam4: {
      title: 'Liên Hoàn Nguyên Phân Vùng Sinh Sản – Giảm Phân Vùng Chín & Hàm Lượng ADN (pg)',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & IJSO Quốc Tế',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc sự biến thiên hàm lượng ADN <code>(2c → 4c → 2c → 1c)</code>:</b> Tế bào lưỡng bội pha <code>G₁</code> mang <code>2n</code> NST đơn ứng với hàm lượng ADN <code>2c = 6,0 pg</code>. Khi nhân đôi ở kỳ trung gian trước Giảm phân I, tế bào sinh tinh đạt <code>4c = 12,0 pg</code>, sau Giảm phân I còn <code>2c = 6,0 pg</code>, và sau Giảm phân II mỗi tinh trùng đơn bội (<code>n</code> NST đơn) mang đúng <code>1c = 3,0 pg</code> ADN!</p><ol><li><b>Bước 1:</b> Tổng NST môi trường cung cấp cho cả nguyên phân và giảm phân là <code>[(2ᵏ − 1) + 2ᵏ] × 2n = (2·2ᵏ − 1) × 20 = 1260 ⇒ 2ᵏ = 32</code>.</li><li><b>Bước 2:</b> Số tinh trùng là <code>32 × 4 = 128</code>, mỗi tinh trùng chứa <code>c = 3,0 pg</code> ADN.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tìm số tế bào sinh tinh 2ᵏ từ tổng số NST môi trường cung cấp):</b></p><p>• Nguyên phân <code>k</code> đợt của <code>1</code> tế bào mầm cần: <code>(2ᵏ − 1) × 2n</code> NST.</p><p>• Giảm phân của <code>2ᵏ</code> tế bào sinh tinh (nhân đôi 1 lần ở kỳ trung gian trước GP I) cần: <code>2ᵏ × 2n</code> NST.</p><div class="math-block">(2 × 2ᵏ − 1) × 20 = 1260 &nbsp;⇒&nbsp; 2 × 2ᵏ − 1 = 63 &nbsp;⇒&nbsp; 2ᵏ = 32 &nbsp;(k = 5 đợt)</div><p><b>Bước 2 (Tính số tinh trùng và tổng hàm lượng ADN):</b></p><p>Có <code>32</code> tế bào sinh tinh giảm phân tạo ra <code>32 × 4 = 128</code> tinh trùng. Mỗi tinh trùng mang bộ NST đơn bội <code>n</code> đơn nên có hàm lượng ADN nhân bằng một nửa pha <code>G₁</code> lưỡng bội: <code>c = 6,0 ÷ 2 = 3,0 pg</code>.</p><div class="math-block">m<sub>ADN tổng</sub> = 128 × 3,0 = 384 pg</div>`,
      secondWayHtml: `<p><b>Cách 2 (Bảo toàn khối lượng ADN trực tiếp không cần tìm k!):</b> Toàn bộ số NST đơn có mặt trong tất cả các tinh trùng cuối cùng bằng chính <code>20</code> NST gốc của 1 tế bào mầm ban đầu cộng với <code>1260</code> NST đơn do môi trường cung cấp: <code>N<sub>cuối</sub> = 20 + 1260 = 1280</code> NST đơn! Vì <code>2n = 20</code> NST đơn nặng <code>6,0 pg</code> ADN (tức trung bình mỗi NST đơn chứa <code>6,0 ÷ 20 = 0,30 pg</code> ADN), nên <code>1280</code> NST đơn nằm trong toàn bộ các tinh trùng có tổng khối lượng ADN đúng bằng <code>1280 × 0,30 = 384 pg</code>!</p>`,
      finalAnswerHtml: 'Tổng hàm lượng ADN nhân trong toàn bộ <code>128</code> tinh trùng là <code>384 pg</code>.',
      answerCalcHtml: '<code>2ᵏ = [(1260 ÷ 20) + 1] ÷ 2 = 32 ⇒ 32 × 4 × 3,0 = 384 pg</code> (hoặc <code>(1260 + 20) × (6,0 ÷ 20) = 384 pg</code>).',
      answerVerifyHtml: 'Hai cách giải (giải tường minh <code>k = 5</code> và bảo toàn tổng số NST đầu – cuối) đều hội tụ chính xác tại <code>384 pg</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Tưởng Giảm phân có 2 lần phân bào nên nhân đôi NST 2 lần!</div><p>Tuyệt đối ghi nhớ: Giảm phân gồm <b>2 lần phân chia nhân</b> nhưng chỉ có <b>1 lần nhân đôi ADN duy nhất</b> trước Giảm phân I! Giữa Giảm phân I và Giảm phân II không có pha nhân đôi <code>S</code>. Ngoài ra tinh trùng mang hàm lượng ADN là <code>1c = 3,0 pg</code> chứ không phải <code>2c = 6,0 pg</code>.</p>`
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
    exam: 'USABO Open & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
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
    thinkingHtml: `<p><b>Giải nghĩa bản chất nguyên tắc bán bảo toàn (Semiconservative Replication):</b> Mạch đơn polinuclêôtit không bao giờ bị cắt nhỏ hay trộn lẫn đồng vị sau khi đã hình thành. Mỗi lần ADN nhân đôi thực chất là tách toàn bộ các mạch đơn hiện có ra rồi lắp ghép cho mỗi mạch khuôn <code>1</code> mạch mới mang đồng vị của môi trường hiện tại!</p><ol><li><b>Bước mở khóa 1:</b> Hết giai đoạn 1 (4 thế hệ trong <code>¹⁴N</code>), có <code>96</code> mạch đơn gồm <code>6</code> mạch <code>¹⁵N</code> và <code>90</code> mạch <code>¹⁴N</code>.</li><li><b>Bước mở khóa 2:</b> Sang giai đoạn 2 (1 thế hệ trong <code>¹⁵N</code>), <code>6</code> mạch khuôn <code>¹⁵N</code> ghép với <code>¹⁵N</code> mới thành <code>6</code> ADN nặng; còn toàn bộ <code>90</code> mạch khuôn <code>¹⁴N</code> đều ghép với <code>¹⁵N</code> mới thành <code>90</code> ADN lai!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Bảo toàn mạch đơn khuôn ★',
        title: 'Đếm số mạch đơn ¹⁴N và ¹⁵N trước thế hệ đảo môi trường',
        bodyHtml: `<p><b>Bước 1 (Sau 4 thế hệ nhân đôi trong môi trường ¹⁴N):</b></p><p>Từ <code>3</code> phân tử ADN ban đầu (<code>6</code> mạch đơn <code>¹⁵N</code>), sau <code>4</code> lần nhân đôi thu được <code>3 × 2⁴ = 48</code> phân tử ADN, gồm tổng cộng <code>48 × 2 = 96</code> mạch đơn. Do nguyên tắc bán bảo toàn, <code>6</code> mạch <code>¹⁵N</code> ban đầu được giữ nguyên, còn lại toàn bộ các mạch tổng hợp mới trong giai đoạn này là mạch <code>¹⁴N</code>:</p><div class="math-block">Số mạch đơn ¹⁴N = 96 − 6 = 90 mạch</div><p><b>Bước 2 (Nhân đôi thêm 1 thế hệ trong môi trường ¹⁵N):</b></p><p>Ở lần nhân đôi thứ <code>5</code> trong môi trường <code>¹⁵N</code>, cả <code>96</code> mạch đơn trên tách ra làm khuôn và mỗi mạch bắt cặp với <code>1</code> mạch mới hoàn toàn bằng <code>¹⁵N</code>:</p><p>• <code>6</code> mạch khuôn <code>¹⁵N</code> + <code>6</code> mạch mới <code>¹⁵N</code> → <code>6</code> phân tử ADN nặng (<code>¹⁵N/¹⁵N</code>).</p><p>• <code>90</code> mạch khuôn <code>¹⁴N</code> + <code>90</code> mạch mới <code>¹⁵N</code> → <code>90</code> phân tử ADN lai (<code>¹⁵N/¹⁴N</code>).</p><p>• Không còn phân tử ADN nhẹ (<code>¹⁴N/¹⁴N</code>) nào (<code>0</code> phân tử).</p>`
      },
      {
        tab: 'Cách 2: Theo dõi từng nhóm phân tử ADN',
        title: 'Tách rõ 6 phân tử lai và 42 phân tử nhẹ ở cuối thế hệ thứ 4',
        bodyHtml: `<p><b>Bước 1 (Cấu trúc 48 phân tử ADN hết thế hệ 4 trong ¹⁴N):</b> Có <code>6</code> phân tử lai <code>¹⁵N/¹⁴N</code> và <code>48 − 6 = 42</code> phân tử nhẹ <code>¹⁴N/¹⁴N</code>.</p><p><b>Bước 2 (Cho từng nhóm nhân đôi 1 lần trong ¹⁵N):</b></p><p>• Mỗi phân tử lai <code>¹⁵N/¹⁴N</code> nhân đôi trong <code>¹⁵N</code> sinh ra <code>1</code> phân tử nặng <code>¹⁵N/¹⁵N</code> và <code>1</code> phân tử lai <code>¹⁵N/¹⁴N</code> ⇒ <code>6</code> phân tử lai cho <code>6</code> nặng + <code>6</code> lai.</p><p>• Mỗi phân tử nhẹ <code>¹⁴N/¹⁴N</code> nhân đôi trong <code>¹⁵N</code> sinh ra <code>2</code> phân tử lai <code>¹⁵N/¹⁴N</code> ⇒ <code>42</code> phân tử nhẹ cho <code>42 × 2 = 84</code> phân tử lai.</p><div class="math-block">Tổng số ADN lai (¹⁵N/¹⁴N) = 6 + 84 = 90 phân tử</div>`
      }
    ],
    finalAnswerHtml: 'Cuối thí nghiệm thu được đúng <code>90</code> phân tử ADN lai tỷ trọng trung gian (<code>¹⁵N/¹⁴N</code>).',
    answerCalcHtml: '<code>Mạch ¹⁴N sau 4 đợt = 3 × 2⁴ × 2 − 6 = 90 ⇒ Sau 1 đợt trong ¹⁵N tạo 90 phân tử ¹⁵N/¹⁴N</code>.',
    answerVerifyHtml: 'Tổng số phân tử ADN sau <code>5</code> thế hệ là <code>3 × 2⁵ = 96</code> phân tử, gồm <code>6</code> phân tử nặng + <code>90</code> phân tử lai + <code>0</code> phân tử nhẹ = <code>96</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Đây là cái bẫy "học thuộc lòng máy móc" nổi tiếng nhất đề thi Chuyên KHTN &amp; USABO: học sinh nhớ vẹt "số ADN lai luôn bằng <code>2a = 2 × 3 = 6</code> không đổi qua các thế hệ" rồi điền ngay <code>6</code>! Hãy khắc cốt ghi tâm: <code>2a</code> chỉ đúng khi nuôi liên tục một mạch trong <code>¹⁴N</code>; hễ chuyển ngược về <code>¹⁵N</code> thì mọi mạch <code>¹⁴N</code> vừa tích lũy đều biến thành ADN lai!</p>`,
    mindsetHtml: `<p><b>Mở rộng kiểm chứng 3 mô hình lịch sử (1958):</b> Nếu ADN nhân đôi theo kiểu <i>bảo toàn</i> (conservative), sau thế hệ 1 trong <code>¹⁴N</code> đã xuất hiện ngay 2 vạch nặng + nhẹ mà không bao giờ có vạch lai ở giữa; còn nếu nhân đôi kiểu <i>phân tán</i> (dispersive) thì ở thế hệ 2 trong <code>¹⁴N</code> chỉ có 1 vạch duy nhất chứ không tách thành 2 vạch lai và nhẹ như Meselson – Stahl đã chứng minh!</p>`,

    exam2: {
      title: 'Động Học Trượt Của Chuỗi Polyribosome Trên Phân Tử mARN Nhân Sơ',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP & PTNK',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc mô hình "đoàn tàu qua cầu":</b> Giống hệt bài toán đoàn tàu dài <code>(n − 1)·Δd</code> đi qua cây cầu dài <code>L</code> với vận tốc <code>v</code>! Ribôxôm thứ 6 xuất phát chậm hơn ribôxôm thứ 1 đúng một khoảng thời gian trễ bằng tổng <code>5</code> khoảng cách chia cho vận tốc trượt.</p><ol><li><b>Bước 1:</b> Đổi vận tốc sang cùng đơn vị chiều dài: <code>v = 10 × (3 × 3,4) = 102 Å/giây</code>.</li><li><b>Bước 2:</b> Tổng quãng đường từ lúc đầu tàu chạm cầu tới lúc đuôi tàu rời cầu là <code>L + (6 − 1) × Δd</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Đổi vận tốc trượt của ribôxôm sang đơn vị Å/giây):</b> Mỗi bộ ba gồm <code>3</code> ribônuclêôtit dài <code>3 × 3,4 = 10,2 Å</code>, nên vận tốc trượt của mỗi ribôxôm là:</p><div class="math-block">v = 10 × 10,2 = 102 Å/giây</div><p><b>Bước 2 (Tính thời gian trượt của 1 ribôxôm và độ trễ của ribôxôm thứ 6):</b></p><p>• Thời gian để ribôxôm thứ <code>1</code> trượt hết vùng mã hóa <code>4590 Å</code> là <code>t₁ = 4590 ÷ 102 = 45 giây</code>.</p><p>• Khoảng cách từ ribôxôm thứ <code>1</code> đến ribôxôm thứ <code>6</code> là <code>(6 − 1) × 204 = 1020 Å</code>, tương ứng độ trễ <code>Δt = 1020 ÷ 102 = 10 giây</code>.</p><p><b>Bước 3 (Tính tổng thời gian dịch mã của cả nhóm polyribosome):</b></p><div class="math-block">T = t₁ + Δt = 45 + 10 = 55 giây</div>`,
      secondWayHtml: `<p><b>Cách 2 (Quy toàn bộ về đơn vị "bộ ba" — không cần nhân 3,4 Å!):</b> Số bộ ba của vùng mã hóa là <code>4590 ÷ 10,2 = 450</code> bộ ba. Khoảng cách giữa 2 ribôxôm kế tiếp là <code>204 ÷ 10,2 = 20</code> bộ ba. Vậy từ ribôxôm 1 tới ribôxôm 6 cách nhau <code>5 × 20 = 100</code> bộ ba. Với tốc độ <code>10 bộ ba/giây</code>, tổng thời gian cần tìm là <code>(450 + 100) ÷ 10 = 550 ÷ 10 = 55 giây</code>!</p>`,
      finalAnswerHtml: 'Tổng thời gian hoàn tất lượt dịch mã của cả 6 ribôxôm là <code>55 giây</code>.',
      answerCalcHtml: '<code>v = 10 × 3 × 3,4 = 102 Å/s ⇒ T = [4590 + (6 − 1) × 204] ÷ 102 = 5610 ÷ 102 = 55 giây</code>.',
      answerVerifyHtml: 'Tại <code>t = 0 s</code>, Rb1 vào <code>AUG</code>; cứ sau <code>2 s</code> có thêm 1 Rb vào nên Rb6 vào <code>AUG</code> lúc <code>t = 10 s</code> và rời <code>UAA</code> lúc <code>10 + 45 = 55 s</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Hai lỗi cực hay gặp (Quên hệ số 3 của bộ ba &amp; Nhân 6 khoảng cách thay vì 5)</div><p>(1) Nhầm <code>10 bộ ba/giây</code> thành <code>10 × 3,4 = 34 Å/giây</code> (quên nhân <code>3</code> nuclêôtit trong mỗi bộ ba!). (2) Có <code>6</code> ribôxôm thì chỉ có <code>6 − 1 = 5</code> khoảng cách ở giữa; nếu nhân <code>6 × 204</code> sẽ dư thêm <code>2 giây</code> thành <code>57 giây</code>.</p>`
    },

    exam3: {
      title: 'Nhận Diện Dạng Đột Biến Điểm Từ Lượng Guanin Môi Trường Cung Cấp Cho Cặp Gen Bb',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc định danh đột biến điểm:</b> Đột biến điểm chỉ liên quan tới <code>1</code> cặp nuclêôtit. Vì chiều dài của alen <code>b</code> bằng alen <code>B</code> (<code>N<sub>b</sub> = N<sub>B</sub> = 2400</code>), đột biến chắc chắn là dạng <b>thay thế 1 cặp nuclêôtit</b> (không phải thêm hay mất cặp).</p><ol><li><b>Bước 1:</b> Ở alen gốc <code>B</code>: <code>A<sub>B</sub> = 720, G<sub>B</sub> = 480</code>.</li><li><b>Bước 2:</b> Chia <code>6727</code> cho <code>2³ − 1 = 7</code> được tổng <code>G<sub>B</sub> + G<sub>b</sub> = 961 ⇒ G<sub>b</sub> = 481</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định số lượng từng loại nuclêôtit của alen gốc B):</b></p><p>Gen <code>B</code> có <code>1200</code> cặp nuclêôtit nên <code>N<sub>B</sub> = 2400</code> nuclêôtit. Với <code>%A = 30%</code> suy ra <code>%G = 50% − 30% = 20%</code>:</p><div class="math-block">A<sub>B</sub> = T<sub>B</sub> = 30% × 2400 = 720 &nbsp;;&nbsp; G<sub>B</sub> = X<sub>B</sub> = 20% × 2400 = 480</div><p><b>Bước 2 (Tìm số nuclêôtit loại G của alen đột biến b qua 3 đợt nhân đôi của cặp Bb):</b></p><div class="math-block">(2³ − 1) × (G<sub>B</sub> + G<sub>b</sub>) = 6727 &nbsp;⇒&nbsp; 480 + G<sub>b</sub> = <span class="m-frac"><span class="num">6727</span><span class="den">7</span></span> = 961 &nbsp;⇒&nbsp; G<sub>b</sub> = 481</div><p><b>Bước 3 (Tính tổng liên kết hiđro của alen b):</b> Vì chiều dài không đổi (<code>N<sub>b</sub> = 2400</code>), đột biến đã thay thế <code>1</code> cặp <code>A–T</code> bằng <code>1</code> cặp <code>G–X</code> (<code>A<sub>b</sub> = 719, G<sub>b</sub> = 481</code>):</p><div class="math-block">H<sub>b</sub> = 2A<sub>b</sub> + 3G<sub>b</sub> = 2 × 719 + 3 × 481 = 1438 + 1443 = 2881 liên kết</div>`,
      secondWayHtml: `<p><b>Cách 2 (Dùng công thức bất biến H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub>):</b> Không cần tìm <code>A<sub>b</sub></code>! Vì alen <code>b</code> vẫn là ADN mạch kép có <code>N<sub>b</sub> = 2400</code> nuclêôtit và vừa tìm được <code>G<sub>b</sub> = 481</code>, áp dụng thẳng <code>H<sub>b</sub> = N<sub>b</sub> + G<sub>b</sub> = 2400 + 481 = 2881</code> liên kết hiđro (tăng đúng <code>+1</code> liên kết so với <code>H<sub>B</sub> = 2400 + 480 = 2880</code>).</p>`,
      finalAnswerHtml: 'Alen đột biến <code>b</code> có tổng cộng <code>H<sub>b</sub> = 2881</code> liên kết hiđro.',
      answerCalcHtml: '<code>G<sub>B</sub> = 480; G<sub>b</sub> = (6727 ÷ 7) − 480 = 481 ⇒ H<sub>b</sub> = 2400 + 481 = 2881</code>.',
      answerVerifyHtml: '<code>7 × (480 + 481) = 7 × 961 = 6727</code> nuclêôtit loại <code>G</code>; độ lệch <code>G<sub>b</sub> − G<sub>B</sub> = +1</code> khớp hoàn hảo với định nghĩa đột biến điểm <code>1</code> cặp nuclêôtit.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên cộng cả alen B trong tế bào dị hợp Bb</div><p>Nhiều thí sinh đọc "cặp gen <code>Bb</code> nhân đôi 3 lần" nhưng chỉ viết <code>7 × G<sub>b</sub> = 6727 ⇒ G<sub>b</sub> = 961</code>! Trong tế bào lưỡng bội <code>Bb</code>, cả alen bình thường <code>B</code> lẫn alen đột biến <code>b</code> đều nằm trong nhân nên cả hai cùng tự nhân đôi 3 lần và cùng lấy nuclêôtit từ môi trường nội bào.</p>`
    },

    exam4: {
      title: 'Đột Biến Điểm Vô Nghĩa (Nonsense) Xuất Hiện Bộ Ba Kết Thúc Sớm & Độ Ngắn Đi Của Prôtêin',
      exam: 'USABO Open & Đề Tuyển Sinh Vào 10 Chuyên Sinh Hà Nội – Ams',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc cơ chế kết thúc dịch mã sớm (Premature Stop Codon):</b> Khi ribôxôm trượt tới bộ ba thứ <code>185</code> nay đã biến thành <code>5'-UAG-3'</code>, yếu tố giải phóng (Release Factor) gắn vào làm tách chuỗi polipeptit ngay lập tức — không có tARN nào mang axit amin vào vị trí <code>185</code> và toàn bộ đoạn phía sau từ bộ ba <code>185</code> tới <code>299</code> không còn được dịch mã nữa!</p><ol><li><b>Bước 1:</b> Prôtêin hoàn chỉnh gốc có <code>300 − 2 = 298</code> axit amin (ứng với các bộ ba từ <code>#2</code> đến <code>#299</code>).</li><li><b>Bước 2:</b> Prôtêin hoàn chỉnh đột biến có <code>185 − 2 = 183</code> axit amin (ứng với các bộ ba từ <code>#2</code> đến <code>#184</code>).</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính số axit amin trong prôtêin hoàn chỉnh của alen bình thường):</b></p><p>Vùng mã hóa có <code>900 ÷ 3 = 300</code> bộ ba (bộ ba thứ <code>300</code> là bộ ba kết thúc <code>5'-UAA-3'</code> không mã hóa axit amin; bộ ba thứ <code>1</code> mã hóa <code>fMet</code> bị cắt bỏ sau dịch mã). Vậy số axit amin của prôtêin hoàn chỉnh gốc là:</p><div class="math-block">N<sub>aa (gốc)</sub> = 300 − 2 = 298 axit amin</div><p><b>Bước 2 (Tính số axit amin trong prôtêin hoàn chỉnh của alen đột biến):</b></p><p>Do bộ ba thứ <code>185</code> trở thành bộ ba kết thúc sớm <code>5'-UAG-3'</code>, quá trình dịch mã chỉ tổng hợp từ bộ ba thứ <code>1</code> đến hết bộ ba thứ <code>184</code>. Sau khi cắt bỏ <code>fMet</code> ở đầu, prôtêin đột biến còn:</p><div class="math-block">N<sub>aa (đột biến)</sub> = 185 − 2 = 183 axit amin</div><p><b>Bước 3 (Tính số axit amin bị giảm đi):</b></p><div class="math-block">ΔN<sub>aa</sub> = 298 − 183 = 115 axit amin</div>`,
      secondWayHtml: `<p><b>Cách 2 (Đếm trực tiếp đoạn bộ ba bị mất chức năng mã hóa):</b> Các bộ ba vốn mã hóa axit amin bị mất đi do dừng sớm gồm toàn bộ dãy liên tiếp từ bộ ba thứ <code>185</code> đến hết bộ ba thứ <code>299</code> (vì bộ ba thứ <code>300</code> vốn dĩ đã là bộ ba kết thúc không mã hóa axit amin). Số phần tử của dãy số nguyên liên tiếp từ <code>185</code> đến <code>299</code> là <code>299 − 185 + 1 = 115</code> axit amin!</p>`,
      finalAnswerHtml: 'Phân tử prôtêin hoàn chỉnh bị giảm đi <code>115</code> axit amin.',
      answerCalcHtml: '<code>(300 − 2) − (185 − 2) = 298 − 183 = 115 axit amin</code> (tức mất các bộ ba từ <code>#185</code> đến <code>#299</code>).',
      answerVerifyHtml: '<code>183</code> axit amin còn lại (<code>#2..#184</code>) + <code>115</code> axit amin bị mất (<code>#185..#299</code>) + <code>1</code> mở đầu (<code>#1</code>) + <code>1</code> kết thúc gốc (<code>#300</code>) = đủ <code>300</code> bộ ba.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Lệch ±1 khi đếm bộ ba kết thúc</div><p>Lỗi sai kinh điển là lấy <code>300 − 185 + 1 = 116</code> (đếm nhầm luôn cả bộ ba kết thúc gốc <code>#300</code> như một axit amin bị mất!) hoặc ngược lại tưởng bộ ba <code>#185</code> vẫn kịp gắn axit amin rồi mới dừng nên lấy <code>299 − 185 = 114</code>. Nhớ kỹ: ngay tại bộ ba <code>#185</code> (nay là <code>UAG</code>) đã KHÔNG có axit amin nào được gắn vào!</p>`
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
    exam: 'HSG Sinh Học 9 & Đề Vào 10 Chuyên Sinh',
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
    thinkingHtml: `<p><b>Giải nghĩa bản chất nguyên phân của tế bào lệch bội:</b> Đột biến lệch bội thường phát sinh trong giảm phân tạo giao tử <code>(n + 1)</code> rồi thụ tinh thành hợp tử <code>(2n + 1)</code>; một khi hợp tử <code>(2n + 1)</code> đã hình thành, quá trình nguyên phân tạo mô cơ thể vẫn sao chép trung thành toàn bộ <code>2n + 1</code> chiếc NST cho mọi tế bào con!</p><ol><li><b>Bước mở khóa 1:</b> Mỗi tế bào thể ba đơn chứa <code>24 + 1 = 25</code> NST.</li><li><b>Bước mở khóa 2:</b> Qua <code>3</code> đợt nguyên phân từ <code>1</code> tế bào, môi trường cung cấp <code>(2³ − 1) × 25</code> NST đơn.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Công thức lệch bội chuẩn ★',
        title: 'Thay bộ NST (2n + 1) = 25 vào động học nguyên phân',
        bodyHtml: `<p><b>Bước 1 (Xác định số lượng NST trong tế bào thể ba đơn):</b></p><div class="math-block">N<sub>thể ba</sub> = 2n + 1 = 24 + 1 = 25 NST</div><p><b>Bước 2 (Tính số NST đơn môi trường cung cấp cho 1 tế bào qua 3 đợt nguyên phân):</b></p><div class="math-block">N<sub>mt</sub> = 1 × (2n + 1) × (2³ − 1) = 25 × 7 = 175 NST đơn</div>`
      },
      {
        tab: 'Cách 2: Tách phần lưỡng bội 2n + phần NST dư',
        title: 'Tính phần nền bình thường cộng phần dôi ra của 1 chiếc NST thừa',
        bodyHtml: `<p><b>Bước 1 (Phần 2n = 24 bình thường):</b> Nếu là tế bào lưỡng bội bình thường thì môi trường cung cấp <code>24 × (8 − 1) = 168</code> NST đơn.</p><p><b>Bước 2 (Phần 1 chiếc NST thừa):</b> Chiếc NST dư trong cặp thể ba cũng nhân đôi 3 đợt nên cần thêm <code>1 × (8 − 1) = 7</code> NST đơn. Tổng cộng là <code>168 + 7 = 175</code> NST đơn.</p>`
      }
    ],
    finalAnswerHtml: 'Môi trường nội bào cung cấp <code>175</code> NST đơn cho tế bào thể ba đơn.',
    answerCalcHtml: '<code>(24 + 1) × (2³ − 1) = 25 × 7 = 175 NST đơn</code>.',
    answerVerifyHtml: '<code>8</code> tế bào con thu được chứa <code>8 × 25 = 200</code> NST đơn; trừ <code>25</code> NST của tế bào gốc còn đúng <code>175</code> NST môi trường cung cấp.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai nhầm lẫn thuật ngữ cần phân biệt sắc bén: (1) Nhầm <b>thể ba đơn</b> (<code>2n + 1 = 25</code> NST, lệch bội chỉ dư 1 chiếc) với <b>thể tam bội</b> (<code>3n = 36</code> NST, đa bội lẻ dư cả một bộ đơn bội!). (2) Nhầm với <b>thể ba kép</b> (<code>2n + 1 + 1 = 26</code> NST).</p>`,
    mindsetHtml: `<p><b>Mở rộng thực nghiệm Blakeslee trên Cà độc dược:</b> Vì cà độc dược có <code>2n = 24</code> gồm <code>12</code> cặp NST tương đồng khác nhau, Blakeslee đã tìm thấy đúng <code>n = 12</code> dạng quả cà độc dược thể ba đơn (<code>2n + 1</code>) có hình dạng gai và kích thước bầu quả khác biệt đặc trưng cho từng cặp NST!</p>`,

    exam2: {
      title: 'So Sánh Tỉ Lệ Tinh Trùng Đột Biến Giữa Không Phân Ly Cặp XY Ở Giảm Phân I vs. Giảm Phân II',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & PTNK',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc sơ đồ cây giảm phân 2 tầng:</b> Giảm phân I là nút gốc của cây nên lỗi ở Giảm phân I lan ra cả hai nhánh con (<code>100% = 4/4</code> giao tử lệch bội). Giảm phân II diễn ra độc lập trên hai tế bào tinh bào bậc hai nên lỗi ở một nhánh chỉ ảnh hưởng một nửa cây (<code>50% = 2/4</code> giao tử lệch bội)!</p><ol><li><b>Bước 1:</b> Đếm tinh trùng đột biến từ tế bào lỗi GP I (<code>4</code> tinh trùng) và tế bào lỗi GP II (<code>2</code> tinh trùng).</li><li><b>Bước 2:</b> Chia tổng tinh trùng đột biến cho tổng <code>40</code> tinh trùng.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Thống kê sản phẩm giao tử của từng nhóm tế bào sinh tinh):</b></p><p>• <code>8</code> tế bào bình thường → <code>32</code> tinh trùng bình thường (<code>16 X + 16 Y</code>, <code>0</code> đột biến).</p><p>• <code>1</code> tế bào không phân ly cặp <code>XY</code> ở Giảm phân I → tạo <code>2</code> tinh trùng <code>XY</code> (<code>n + 1 = 24</code>) và <code>2</code> tinh trùng <code>O</code> (<code>n − 1 = 22</code>) ⇒ có <b>4</b> tinh trùng lệch bội.</p><p>• <code>1</code> tế bào không phân ly NST <code>X</code> ở Giảm phân II → tạo <code>1</code> tinh trùng <code>XX</code> (<code>n + 1 = 24</code>), <code>1</code> tinh trùng <code>O</code> (<code>n − 1 = 22</code>) và <code>2</code> tinh trùng <code>Y</code> bình thường (<code>n = 23</code>) ⇒ có <b>2</b> tinh trùng lệch bội.</p><p><b>Bước 2 (Tính tỉ lệ phần trăm tinh trùng lệch bội trên tổng 40 tinh trùng):</b></p><div class="math-block">%Lệch bội = <span class="m-frac"><span class="num">0 + 4 + 2</span><span class="den">10 × 4</span></span> × 100% = <span class="m-frac"><span class="num">6</span><span class="den">40</span></span> × 100% = 15%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua tỉ lệ phần trăm đóng góp của từng tế bào):</b> Mỗi tế bào trong 10 tế bào đóng góp <code>10%</code> tổng số tinh trùng. Tế bào lỗi GP I đóng góp <code>100% × 10% = 10%</code> tinh trùng lệch bội; tế bào lỗi 1 nhánh GP II đóng góp <code>50% × 10% = 5%</code> tinh trùng lệch bội. Cộng lại được <code>10% + 5% = 15%</code>.</p>`,
      finalAnswerHtml: 'Tỉ lệ tinh trùng mang đột biến lệch bội là <code>15%</code>.',
      answerCalcHtml: '<code>[(4 + 2) ÷ 40] × 100% = (6 ÷ 40) × 100% = 15%</code>.',
      answerVerifyHtml: 'Trong <code>40</code> tinh trùng có: <code>16 X + 18 Y = 34</code> tinh trùng bình thường (<code>85%</code>) và <code>2 XY + 1 XX + 3 O = 6</code> tinh trùng lệch bội (<code>15%</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Tưởng tế bào lỗi Giảm phân II cũng tạo 4 tinh trùng đột biến</div><p>Nếu gộp vội "2 tế bào bị rối loạn trong 10 tế bào ⇒ <code>20%</code> đột biến" là mắc bẫy kinh điển! Ở tế bào thứ 10, chỉ có NST <code>X</code> không phân ly ở GP II nên nhánh chứa NST <code>Y</code> vẫn tạo ra <code>2</code> tinh trùng <code>Y</code> hoàn toàn bình thường (y học di truyền dùng chính dấu hiệu tinh trùng <code>XY</code> để kết luận lỗi từ bố ở GP I, còn tinh trùng <code>XX</code> hoặc <code>YY</code> để kết luận lỗi từ bố ở GP II!).</p>`
    },

    exam3: {
      title: 'Phép Lai Aa × Aa Có Rối Loạn Không Phân Ly Ở Giảm Phân II Bên Bố',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP & All-Russian Olympiad',
      twistSummary: 'Lập bảng tần số giao tử định lượng (A, a, AA, aa, O) khi có 20% tế bào sinh hạt phấn rối loạn 1 nhánh ở Giảm phân II, sau đó tính hợp tử thể ba thân cao.',
      answerUnit: '%',
      answerTolerance: { value: 3.75, relTol: 0.005, absTol: 0.01 },
      answerPlaceholder: 'Nhập tỉ lệ % hợp tử thể ba (2n+1) thân cao...',
      acceptedAnswers: ['3.75', '3,75'],
      statementHtml: `<p>Ở một loài thực vật lưỡng bội, alen <code>A</code> quy định thân cao trội hoàn toàn so với alen <code>a</code> quy định thân thấp. Tiến hành phép lai giữa cây bố thân cao dị hợp (<code>Aa</code>) với cây mẹ thân cao dị hợp (<code>Aa</code>). Ở cây mẹ, toàn bộ tế bào sinh noãn đều giảm phân bình thường. Ở cây bố, có <code>80%</code> số tế bào sinh hạt phấn giảm phân bình thường, còn <code>20%</code> số tế bào sinh hạt phấn có Giảm phân I bình thường nhưng ở <b>Giảm phân II</b> bị rối loạn: trong hai tế bào con sinh ra từ Giảm phân I, có <b>một tế bào</b> không phân ly hai cromatit chị em (tế bào con còn lại vẫn phân ly Giảm phân II bình thường; xác suất rối loạn xảy ra ở tế bào mang <code>A</code> hay mang <code>a</code> là ngang nhau). Biết mọi loại giao tử đực và cái tạo ra đều thụ tinh bình thường với xác suất ngang nhau.</p><p>Tính tỉ lệ phần trăm (<code>%</code>) hợp tử ở đời <code>F₁</code> vừa thuộc dạng đột biến <b>thể ba (<code>2n + 1</code>)</b> vừa có kiểu hình <b>thân cao</b>.</p>`,
      hints: [
        'Cây mẹ <code>Aa</code> giảm phân bình thường tạo giao tử cái: <code>50% A : 50% a</code> (toàn bộ đều là giao tử đơn bội <code>n</code>).',
        'Xét nhóm <code>20%</code> tế bào sinh hạt phấn bị lỗi 1 nhánh ở GP II: một nửa (<code>10%</code> số tế bào) lỗi ở nhánh <code>AA</code> tạo tỉ lệ <code>(1 AA : 1 O : 2 a)</code>; nửa kia (<code>10%</code> số tế bào) lỗi ở nhánh <code>aa</code> tạo tỉ lệ <code>(1 aa : 1 O : 2 A)</code>. Hãy tính chính xác tỉ lệ <code>%AA</code> và <code>%aa</code> trong bể hạt phấn!',
        'Hợp tử thể ba (<code>2n + 1</code>) chỉ hình thành khi hạt phấn <code>(n + 1)</code> (gồm <code>AA</code> và <code>aa</code>) thụ tinh với noãn <code>(n)</code> (gồm <code>A</code> và <code>a</code>) — nhớ trừ trường hợp hợp tử thể ba thân thấp <code>aaa</code>!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc xác suất tổ hợp giao tử đột biến:</b> Vì cây mẹ chỉ tạo giao tử bình thường <code>(n)</code>, nên mọi hợp tử thể ba <code>(2n + 1)</code> ở <code>F₁</code> bắt buộc phải nhận giao tử thừa <code>(n + 1)</code> từ cây bố.</p><ol><li><b>Bước 1:</b> Mỗi tế bào lỗi 1 nhánh GP II tạo ra <code>1/4</code> giao tử <code>(n + 1)</code>. Với <code>20%</code> tế bào như vậy, tổng giao tử đực <code>(n + 1)</code> là <code>20% × (1/4) = 5%</code>, chia đều thành <code>2,5% AA</code> và <code>2,5% aa</code>!</li><li><b>Bước 2:</b> Ghép <code>(2,5% AA + 2,5% aa)</code> với noãn <code>(50% A + 50% a)</code> và lọc các tổ hợp có ít nhất một alen trội <code>A</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tần số các loại hạt phấn (n + 1) của cây bố Aa):</b></p><p>• Nhóm <code>10%</code> tế bào lỗi nhánh <code>A</code> ở GP II cho: <code>2,5% AA : 2,5% O : 5% a</code>.</p><p>• Nhóm <code>10%</code> tế bào lỗi nhánh <code>a</code> ở GP II cho: <code>2,5% aa : 2,5% O : 5% A</code>.</p><p>(Cộng với <code>80%</code> tế bào bình thường cho <code>40% A : 40% a</code>, toàn bộ hạt phấn gồm: <code>45% A, 45% a, 2,5% AA, 2,5% aa, 5% O</code>).</p><p><b>Bước 2 (Kết hợp với giao tử cái 50% A : 50% a để tìm hợp tử thể ba thân cao):</b></p><p>Các hợp tử thể ba (<code>2n + 1</code>) thân cao gồm <code>AAA</code>, <code>AAa</code> và <code>Aaa</code>:</p><div class="math-block">%Thể ba thân cao = 2,5%(AA) × 100%(A + a) + 2,5%(aa) × 50%(A) = 2,5% + 1,25% = 3,75%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Phần bù từ tổng hợp tử thể ba 2n + 1):</b> Tổng tỉ lệ hạt phấn <code>(n + 1)</code> là <code>2,5% AA + 2,5% aa = 5,0%</code>. Khi thụ tinh với <code>100%</code> noãn đơn bội <code>(n)</code> của mẹ, tổng tỉ lệ hợp tử thể ba <code>(2n + 1)</code> ở <code>F₁</code> là <code>5,0%</code>. Trong đó hợp tử thể ba thân thấp duy nhất là <code>aaa</code> chiếm <code>2,5%(aa) × 50%(a) = 1,25%</code>. Suy ra hợp tử thể ba thân cao chiếm <code>5,0% − 1,25% = 3,75%</code>.</p>`,
      finalAnswerHtml: 'Tỉ lệ hợp tử thể ba (<code>2n + 1</code>) có kiểu hình thân cao ở <code>F₁</code> là <code>3,75%</code>.',
      answerCalcHtml: '<code>2,5% × 1 + 2,5% × 0,5 = 3,75%</code> (hoặc <code>5,0% − 1,25% = 3,75%</code>).',
      answerVerifyHtml: 'Toàn bộ <code>F₁</code> gồm: <code>90%</code> hợp tử lưỡng bội <code>2n</code> + <code>5%</code> hợp tử thể ba <code>2n+1</code> (<code>3,75%</code> cao + <code>1,25%</code> thấp) + <code>5%</code> hợp tử thể một <code>2n−1</code> = <code>100%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên loại trừ hợp tử thể ba thân thấp aaa (1,25%)</div><p>Nếu tính đúng <code>5%</code> hợp tử thể ba nhưng quên kiểm tra điều kiện kiểu hình <b>thân cao</b> sẽ trả lời nhầm <code>5%</code>; hoặc nếu nhầm lỗi GP II tạo <code>50%</code> giao tử <code>(n+1)</code> (thực ra chỉ tạo <code>25%</code> giao tử <code>n+1</code> và <code>25%</code> giao tử <code>n−1</code>!) sẽ tính sai gấp đôi thành <code>7,5%</code>.</p>`
    },

    exam4: {
      title: 'Phép Lai Hai Cây Thể Ba (♀ AAa × ♂ Aaa) Khi Hạt Phấn Thừa NST (n + 1) Bất Thụ',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & HSG Cấp Tỉnh',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc sinh lý hạt phấn thể lệch bội:</b> Ở thực vật bậc cao (như cà chua, ngô, lúa), hạt phấn đơn bội <code>(n)</code> phát triển ống phấn rất nhanh, còn hạt phấn thừa NST <code>(n + 1)</code> bị mất cân bằng liều lượng gen nghiêm trọng nên không cạnh tranh nổi hoặc không mọc được ống phấn; trái lại túi phôi noãn cái nằm cố định được cây mẹ nuôi dưỡng nên cả noãn <code>(n)</code> và <code>(n + 1)</code> đều thụ tinh tốt!</p><ol><li><b>Bước 1:</b> Noãn cái <code>♀ AAa</code> hữu thụ đủ 6 phần ⇒ giao tử không mang <code>A</code> chiếm <code>1/6</code> (<code>a</code>).</li><li><b>Bước 2:</b> Hạt phấn <code>♂ Aaa</code> sau khi loại bỏ nhóm <code>(n + 1)</code> chỉ còn <code>1 A : 2 a</code> ⇒ hạt phấn hữu thụ mang <code>a</code> chiếm <code>2/3</code>!</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định tỉ lệ giao tử cái hữu thụ của mẹ ♀ AAa):</b></p><p>Theo quy tắc tam giác <code>3</code> NST <code>(A, A, a)</code>, cây mẹ <code>AAa</code> tạo ra các loại noãn đều hữu thụ với tỉ lệ:</p><div class="math-block">♀ AAa → <span class="m-frac"><span class="num">1</span><span class="den">6</span></span> AA : <span class="m-frac"><span class="num">2</span><span class="den">6</span></span> Aa : <span class="m-frac"><span class="num">2</span><span class="den">6</span></span> A : <span class="m-frac"><span class="num">1</span><span class="den">6</span></span> a &nbsp;⇒&nbsp; Noãn lặn (a) = <span class="m-frac"><span class="num">1</span><span class="den">6</span></span></div><p><b>Bước 2 (Xác định và chuẩn hóa giao tử đực hữu thụ của bố ♂ Aaa):</b></p><p>Cây bố <code>Aaa</code> giảm phân ban đầu cho <code>1/6 A : 2/6 a : 2/6 Aa : 1/6 aa</code>. Do toàn bộ hạt phấn <code>(n + 1)</code> là <code>Aa</code> và <code>aa</code> đều bất thụ, chỉ còn các hạt phấn đơn bội <code>(1 A : 2 a)</code> tham gia thụ tinh:</p><div class="math-block">♂ Aaa (hữu thụ) → <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> A : <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> a</div><p><b>Bước 3 (Tính tỉ lệ đời con quả vàng không chứa alen A):</b></p><div class="math-block">P(Quả vàng aa) = <span class="m-frac"><span class="num">1</span><span class="den">6</span></span> (noãn a) × <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> (phấn a) = <span class="m-frac"><span class="num">2</span><span class="den">18</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">9</span></span></div>`,
      secondWayHtml: `<p><b>Cách 2 (Lập bảng tổ hợp đầy đủ 4 dòng noãn × 2 cột phấn hữu thụ = 18 ô đồng khả năng):</b> Nhân <code>(1 AA + 2 Aa + 2 A + 1 a)</code> của mẹ với <code>(1 A + 2 a)</code> của bố tạo ra <code>6 × 3 = 18</code> phần hợp tử: gồm <code>1 AAA + 2 AAa + 2 AAa + 4 Aaa + 2 AA + 4 Aa + 1 Aa + 2 aa</code>. Trong <code>18</code> phần hợp tử sống sót này chỉ có đúng <code>2</code> phần mang kiểu gen <code>aa</code> cho quả vàng, rút gọn <code>2/18 = 1/9</code>.</p>`,
      finalAnswerHtml: 'Tỉ lệ cây con có kiểu hình quả vàng ở đời <code>F₁</code> là <code>1/9</code>.',
      answerCalcHtml: '<code>♀ cho 1/6 a; ♂ hữu thụ chuẩn hóa cho 2/3 a ⇒ P(vàng) = (1/6) × (2/3) = 1/9</code>.',
      answerVerifyHtml: 'Tỉ lệ cây quả đỏ là <code>16/18 = 8/9</code> và cây quả vàng là <code>2/18 = 1/9</code> (tỉ lệ phân ly kiểu hình <code>8 đỏ : 1 vàng</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên chuẩn hóa lại mẫu số hạt phấn từ 6 về 3!</div><p>Sai lầm đau đớn nhất trong phòng thi Chuyên Sinh: thí sinh nhớ bỏ hạt phấn <code>1/6 aa</code> bất thụ nhưng lại giữ nguyên tỉ lệ hạt phấn <code>a</code> là <code>2/6</code> rồi nhân <code>(1/6) × (2/6) = 1/18</code>! Hãy nhớ: khi <code>3/6</code> hạt phấn <code>(n + 1)</code> không tham gia thụ tinh, <code>100%</code> số hợp tử chỉ sinh ra từ <code>3</code> phần hạt phấn hữu thụ <code>(1 A : 2 a)</code> nên mẫu số bên đực bắt buộc phải là <code>3</code>! (Ngoài ra nếu đảo phép lai thuận nghịch <code>♀ Aaa × ♂ AAa</code> thì tỉ lệ quả vàng sẽ đổi hẳn thành <code>(3/6) × (1/3) = 1/6</code>!).</p>`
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
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh & Campbell Biology',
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
    thinkingHtml: `<p><b>Giải nghĩa bản chất đường chéo đồng hợp tử của khung Punnett <code>4 × 4</code>:</b> Trong phép lai <code>AaBb × AaBb</code>, có đúng <code>4</code> kiểu gen thuần chủng, mỗi kiểu gen chỉ chiếm <code>1/16</code> nằm dọc đường chéo <code>(AABB, AAbb, aaBB, aabb)</code>.</p><ol><li><b>Bước mở khóa 1:</b> Không gian mẫu đã điều kiện hóa về nhóm hoa trắng chiếm <code>7/16</code> (gồm <code>3/16 A–bb + 3/16 aaB– + 1/16 aabb</code>).</li><li><b>Bước mở khóa 2:</b> Trong <code>7</code> phần hoa trắng này, trừ <code>1</code> dòng <code>AABB</code> là hoa đỏ, cả <code>3</code> dòng thuần chủng còn lại (<code>1 AAbb + 1 aaBB + 1 aabb</code>) đều nở hoa trắng!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Khai triển nhóm 7 phần trắng ★',
        title: 'Liệt kê tường minh các kiểu gen trong nhóm hoa trắng F₂',
        bodyHtml: `<p><b>Bước 1 (Tách cấu trúc di truyền của 7/16 cây hoa trắng ở F₂):</b></p><p>Từ <code>AaBb × AaBb = (1 AA : 2 Aa : 1 aa)(1 BB : 2 Bb : 1 bb)</code>, nhóm không đồng thời có cả <code>A</code> và <code>B</code> gồm:</p><div class="math-block">7 Hoa trắng = 1 AAbb + 2 Aabb + 1 aaBB + 2 aaBb + 1 aabb</div><p><b>Bước 2 (Đếm các phần đồng hợp tử cả 2 cặp gen trong nhóm hoa trắng):</b></p><p>Các kiểu gen thuần chủng trong nhóm này là <code>1 AAbb</code>, <code>1 aaBB</code> và <code>1 aabb</code> (tổng cộng <code>1 + 1 + 1 = 3</code> phần trên <code>7</code> phần hoa trắng):</p><div class="math-block">P(Thuần chủng | Hoa trắng) = <span class="m-frac"><span class="num">3/16</span><span class="den">7/16</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">7</span></span></div>`
      },
      {
        tab: 'Cách 2: Đường chéo chính khung 4×4',
        title: 'Loại trừ dòng AABB khỏi 4 đỉnh thuần chủng của phép lai hai cặp gen',
        bodyHtml: `<p><b>Bước 1 (Quy luật 4 dòng thuần chủng):</b> Với mọi phép tự thụ phấn dị hợp <code>n</code> cặp gen phân ly độc lập, có <code>2ⁿ</code> dòng thuần chủng, mỗi dòng chiếm <code>1/4ⁿ</code>. Với <code>n = 2</code>, có <code>4</code> dòng thuần chủng (<code>AABB, AAbb, aaBB, aabb</code>), mỗi dòng chiếm <code>1/16</code>.</p><p><b>Bước 2 (Đối chiếu kiểu hình):</b> Chỉ riêng <code>1/16 AABB</code> có màu đỏ thẫm, còn <code>3/16</code> dòng thuần chủng kia đều có màu trắng. Chia cho tổng tỉ lệ hoa trắng <code>7/16</code> thu được ngay <code>3/7</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Xác suất cây hoa trắng ở <code>F₂</code> mang kiểu gen thuần chủng là <code>3/7</code>.',
    answerCalcHtml: '<code>(1/16 AAbb + 1/16 aaBB + 1/16 aabb) ÷ (7/16) = 3/7</code>.',
    answerVerifyHtml: 'Trong <code>7</code> phần hoa trắng có <code>3</code> phần thuần chủng (<code>AAbb, aaBB, aabb</code>) và <code>4</code> phần dị hợp 1 cặp gen (<code>2 Aabb + 2 aaBb</code>); tổng <code>3/7 + 4/7 = 1</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Rất nhiều học sinh tưởng "hoa trắng thuần chủng chỉ có duy nhất đồng hợp lặn <code>aabb</code>" nên trả lời nhầm <code>1/7</code>! Hãy nhớ: cây <code>AAbb</code> và <code>aaBB</code> khi tự thụ phấn qua muôn đời vẫn chỉ sinh ra <code>100%</code> hoa trắng nên chúng hoàn toàn là <b>các dòng hoa trắng thuần chủng</b> (và khi đem hai dòng trắng thuần chủng <code>AAbb × aaBB</code> lai với nhau lại bất ngờ bật ra <code>100% AaBb</code> hoa đỏ thẫm — chính là thí nghiệm kinh điển của Bateson &amp; Punnett!).</p>`,
    mindsetHtml: `<p><b>Mở rộng kiểm tra nhanh:</b> Ngược lại, nếu chọn ngẫu nhiên <code>1</code> cây <b>hoa đỏ thẫm</b> ở <code>F₂</code> (<code>9/16 A–B–</code>), xác suất nó thuần chủng (<code>AABB</code>) chỉ là <code>1/9</code>!</p>`,

    exam2: {
      title: 'Tương Tác Bổ Sung 9 : 6 : 1 Quy Định Hình Dạng Quả Bí Ngô Trong Phép Lai Khác Dòng',
      exam: 'HSG Sinh Học 9 & Đề Tuyển Sinh Chuyên PTNK',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc phương pháp nhân phân ly độc lập:</b> Mọi bài toán lai 2, 3 hay 4 cặp gen phân ly độc lập (kể cả khi có tương tác gen!) đều không bao giờ cần vẽ bảng Punnett lớn nếu biết tách từng cặp gen riêng rẽ rồi ghép tổ hợp kiểu hình ở bước cuối!</p><ol><li><b>Bước 1:</b> <code>(3/4 A– : 1/4 aa) × (1/2 B– : 1/2 bb)</code>.</li><li><b>Bước 2:</b> Quả tròn ứng với <code>(A–)(bb) + (aa)(B–)</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tách riêng từng cặp gen phân ly độc lập của phép lai AaBb × Aabb):</b></p><p>• Xét cặp A: <code>Aa × Aa → 3/4 A– : 1/4 aa</code>.</p><p>• Xét cặp B: <code>Bb × bb → 1/2 Bb (B–) : 1/2 bb</code>.</p><p><b>Bước 2 (Tính tổng tỉ lệ kiểu hình quả tròn A–bb + aaB– ở đời con):</b></p><div class="math-block">P(Quả tròn) = P(A–bb) + P(aaB–) = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span></div><p><b>Bước 3 (Tính số lượng quả bí tròn trên tổng 320 quả):</b> <code>320 × (1/2) = 160</code> quả.</p>`,
      secondWayHtml: `<p><b>Cách 2 (Trừ phần bù quả dẹt và quả dài):</b> Tỉ lệ quả dẹt (<code>A–B–</code>) là <code>(3/4)×(1/2) = 3/8</code>; tỉ lệ quả dài (<code>aabb</code>) là <code>(1/4)×(1/2) = 1/8</code>. Suy ra tỉ lệ quả tròn bằng <code>1 − (3/8 + 1/8) = 4/8 = 1/2</code>, ứng với <code>160</code> quả (tỉ lệ đời con là <code>3 dẹt : 4 tròn : 1 dài</code>).</p>`,
      finalAnswerHtml: 'Số lượng quả bí tròn thu hoạch được theo lý thuyết là <code>160 quả</code>.',
      answerCalcHtml: '<code>[(3/4)×(1/2) + (1/4)×(1/2)] × 320 = (4/8) × 320 = 160 quả</code>.',
      answerVerifyHtml: 'Đời con gồm <code>120</code> quả dẹt (<code>3/8</code>) + <code>160</code> quả tròn (<code>4/8</code>) + <code>40</code> quả dài (<code>1/8</code>) = đủ <code>320</code> quả.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ sót nhóm aaBb trong kiểu hình quả tròn!</div><p>Vì thấy cây bố là <code>Aabb</code> (quả tròn dạng <code>A–bb</code>), nhiều bạn chỉ tính mỗi <code>P(A–bb) = 3/8</code> (ra <code>120</code> quả) mà quên rằng tổ hợp <code>aaBb = 1/8</code> (nhận <code>a</code> từ cả hai bên và nhận <code>B</code> từ <code>AaBb</code>) CŨNG cho kiểu hình quả tròn!</p>`
    },

    exam3: {
      title: 'Tương Tác Cộng Gộp Định Lượng 3 Cặp Gen Quy Định Chiều Cao Cây Ngô',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & Lomonosov Olympiad',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc mô hình Tung đồng xu Nhị thức cho Tương tác Cộng gộp:</b> Ở <code>AaBbDd × AaBbDd</code>, giao tử đực góp <code>3</code> vị trí alen (mỗi vị trí có xác suất <code>1/2</code> là trội), giao tử cái góp <code>3</code> vị trí alen (mỗi vị trí cũng có xác suất <code>1/2</code> là trội). Tổng cộng hợp tử là kết quả của <code>2n = 6</code> phép thử Bernoulli độc lập với <code>p = 1/2</code>!</p><ol><li><b>Bước 1:</b> Xác định số alen trội cần có: <code>k = (150 − 120) ÷ 10 = 3</code>.</li><li><b>Bước 2:</b> Áp dụng công thức tổ hợp <code>P(k) = C(6, k) ÷ 64</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định kiểu gen F₁ và số alen trội k ứng với chiều cao 150 cm):</b></p><p>• <code>P</code>: <code>AABBDD</code> (<code>180 cm</code>) × <code>aabbdd</code> (<code>120 cm</code>) → <code>F₁: AaBbDd</code>.</p><p>• Cây ở <code>F₂</code> cao <code>150 cm</code> có số alen trội là: <code>k = (150 − 120) ÷ 10 = 3</code> alen trội.</p><p><b>Bước 2 (Tính tỉ lệ hợp tử chứa đúng 3 alen trội trong 6 vị trí alen của F₂):</b></p><p>Tổng số kiểu tổ hợp giao tử của <code>AaBbDd × AaBbDd</code> là <code>4³ = 2⁶ = 64</code>. Số tổ hợp mang đúng <code>3</code> alen trội và <code>3</code> alen lặn là <code>C(6, 3) = (6 × 5 × 4) ÷ (1 × 2 × 3) = 20</code>:</p><div class="math-block">P(Cao 150 cm) = <span class="m-frac"><span class="num">C(6, 3)</span><span class="den">64</span></span> = <span class="m-frac"><span class="num">20</span><span class="den">64</span></span> = <span class="m-frac"><span class="num">5</span><span class="den">16</span></span></div>`,
      secondWayHtml: `<p><b>Cách 2 (Liệt kê trực tiếp các lớp kiểu gen có 3 alen trội — không cần dùng công thức tổ hợp!):</b> Có hai dạng cấu trúc kiểu gen mang 3 alen trội:<br/>• Dạng dị hợp cả 3 cặp <code>AaBbDd</code>: chiếm <code>(2/4) × (2/4) × (2/4) = 8/64</code>.<br/>• Dạng gồm 1 cặp đồng hợp trội + 1 cặp dị hợp + 1 cặp đồng hợp lặn (ví dụ <code>AABbdd</code>): có <code>3! = 6</code> hoán vị vị trí cho 3 cặp gen, mỗi kiểu gen chiếm <code>(1/4) × (2/4) × (1/4) = 2/64</code>, tổng cộng <code>6 × (2/64) = 12/64</code>.<br/>Cộng hai dạng lại được <code>(8 + 12) ÷ 64 = 20/64 = 5/16</code>!</p>`,
      finalAnswerHtml: 'Tỉ lệ cây ngô cao <code>150 cm</code> ở đời <code>F₂</code> là <code>5/16</code>.',
      answerCalcHtml: '<code>k = (150 − 120) ÷ 10 = 3 ⇒ C(6, 3) ÷ 2⁶ = 20 ÷ 64 = 5/16</code>.',
      answerVerifyHtml: 'Tam giác Pascal hàng bậc 6 cho phân bố chiều cao từ <code>120 cm</code> đến <code>180 cm</code> theo tỉ lệ <code>1 : 6 : 15 : 20 : 15 : 6 : 1</code> (tổng bằng <code>64</code>), tạo đường cong hình chuông chuẩn Gauss với đỉnh cao nhất <code>20/64 = 5/16</code> tại <code>150 cm</code>!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm số vị trí alen trong hợp tử là 3 thay vì 6!</div><p>Có <code>3</code> cặp gen nghĩa là trong kiểu gen lưỡng bội của hợp tử có <code>2 × 3 = 6</code> alen (chứ không phải <code>3</code> alen — <code>3</code> alen là trong giao tử đơn bội!). Nếu dùng nhầm <code>C(3, 3)</code> sẽ sai hoàn toàn.</p>`
    },

    exam4: {
      title: 'Phối Hợp Gen Trên NST Thường Với Gen Liên Kết Giới Tính X Ở Ruồi Giấm Morgan',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP & USABO',
      twistSummary: 'Phối hợp quy luật Mendel trên NST thường (Aa × Aa) với sự di truyền chéo trên NST giới tính X của Thomas Hunt Morgan (XᵂXʷ × XᵂY).',
      answerUnit: '%',
      answerTolerance: { value: 18.75, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập tỉ lệ % ruồi đực thân xám, mắt trắng ở F₁...',
      acceptedAnswers: ['18.75', '18,75'],
      statementHtml: `<p>Ở ruồi giấm (*Drosophila melanogaster*, con cái có cặp NST giới tính <code>XX</code>, con đực có cặp NST giới tính <code>XY</code>): xét gen thứ nhất nằm trên NST thường có alen <code>A</code> quy định thân xám trội hoàn toàn so với alen <code>a</code> quy định thân đen; xét gen thứ hai nằm trên vùng không tương đồng của NST giới tính <code>X</code> (không có alen tương ứng trên <code>Y</code>) có alen <code>W</code> quy định mắt đỏ trội hoàn toàn so với alen <code>w</code> quy định mắt trắng. Đem giao phối ruồi cái thân xám, mắt đỏ có kiểu gen <code>Aa X<sup>W</sup>X<sup>w</sup></code> với ruồi đực thân xám, mắt đỏ có kiểu gen <code>Aa X<sup>W</sup>Y</code> thu được đời con <code>F₁</code>.</p><p>Tính tỉ lệ phần trăm (<code>%</code>) cá thể <b>ruồi đực thân xám, mắt trắng</b> trong <b>tổng số ruồi con thu được ở <code>F₁</code></b>.</p>`,
      hints: [
        'Cặp NST thường và cặp NST giới tính phân ly hoàn toàn độc lập với nhau trong giảm phân, nên ta tách thành hai phép lai riêng rẽ!',
        'Xét tính trạng màu thân trên NST thường: <code>Aa × Aa</code> cho tỉ lệ thân xám (<code>A–</code>) bằng bao nhiêu?',
        'Xét tính trạng màu mắt và giới tính: <code>X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y</code> tạo ra <code>4</code> tổ hợp đồng khả năng <code>(1/4 X<sup>W</sup>X<sup>W</sup> : 1/4 X<sup>W</sup>X<sup>w</sup> : 1/4 X<sup>W</sup>Y : 1/4 X<sup>w</sup>Y)</code> — ruồi đực mắt trắng chiếm mấy phần trong tổng số con?'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc phát hiện lịch sử của Thomas Hunt Morgan (1910):</b> Ở phép lai <code>X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y</code>, tính trạng mắt trắng <i>chỉ xuất hiện ở con đực</i> (<code>X<sup>w</sup>Y</code>) chứ không xuất hiện ở bất kỳ con cái nào, vì con cái luôn nhận một NST <code>X<sup>W</sup></code> trội từ bố, còn con đực nhận NST <code>Y</code> không mang gen từ bố và nhận thẳng <code>X<sup>w</sup></code> từ mẹ!</p><ol><li><b>Bước 1:</b> Tỉ lệ thân xám (<code>A–</code>) từ <code>Aa × Aa</code> là <code>3/4</code>.</li><li><b>Bước 2:</b> Tỉ lệ đực mắt trắng (<code>X<sup>w</sup>Y</code>) trên toàn bộ đời con của <code>X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y</code> là <code>1/4</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xét riêng cặp gen quy định màu thân trên NST thường):</b></p><div class="math-block">Aa × Aa → <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> A– (thân xám) : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> aa (thân đen)</div><p><b>Bước 2 (Xét riêng cặp gen quy định màu mắt liên kết trên NST giới tính X):</b></p><div class="math-block">X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y → <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>W</sup>X<sup>W</sup> : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>W</sup>X<sup>w</sup> : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>W</sup>Y : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> X<sup>w</sup>Y</div><p>Trong tổng số đời con của cặp này, ruồi đực mắt trắng (<code>X<sup>w</sup>Y</code>) chiếm <code>1/4</code>.</p><p><b>Bước 3 (Nhân hai sự kiện phân ly độc lập và đổi ra phần trăm):</b></p><div class="math-block">P(♂ Thân xám, mắt trắng) = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span> = 18,75%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Nhân xác suất giao tử trực tiếp):</b> Để sinh ra ruồi đực mắt trắng <code>X<sup>w</sup>Y</code>, trứng của mẹ phải mang <code>X<sup>w</sup></code> (<code>1/2</code>) và tinh trùng của bố phải mang <code>Y</code> (<code>1/2</code>), tích bằng <code>1/4</code>; kết hợp xác suất thân xám <code>1 − (1/2 × 1/2) = 3/4</code> được <code>(3/4) × (1/4) = 3/16 = 18,75%</code>.</p>`,
      finalAnswerHtml: 'Ruồi đực thân xám, mắt trắng chiếm <code>18,75%</code> (<code>3/16</code>) tổng số ruồi <code>F₁</code>.',
      answerCalcHtml: '<code>(3/4) × (1/4) × 100% = (3/16) × 100% = 18,75%</code>.',
      answerVerifyHtml: 'Tổng tỉ lệ <code>F₁</code>: Xám đỏ <code>9/16 (56,25%)</code> + Xám trắng (toàn đực) <code>3/16 (18,75%)</code> + Đen đỏ <code>3/16 (18,75%)</code> + Đen trắng (toàn đực) <code>1/16 (6,25%)</code> = <code>100%</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Nhân thừa 1/2 giới tính đực một lần nữa hoặc chia nhầm cho riêng giới đực!</div><p>(1) Tỉ lệ <code>P(X<sup>w</sup>Y) = 1/4</code> trong sơ đồ <code>X<sup>W</sup>X<sup>w</sup> × X<sup>W</sup>Y</code> ĐÃ BAO GỒM giới tính đực rồi! Nếu nhân thêm <code>1/2</code> nữa thành <code>3/32 = 9,375%</code> là nhân trùng hai lần xác suất giới tính! (2) Ngược lại, nếu đề hỏi "trong số các con ruồi đực ở <code>F₁</code>" thì mới lấy <code>(3/4) × (1/2) = 37,5%</code>; còn hỏi "trong tổng số ruồi <code>F₁</code>" thì đáp án là <code>18,75%</code> (và lưu ý ở gà/bướm/chim thì ngược lại: con cái mới là <code>XY/ZW</code> còn con trống là <code>XX/ZZ</code>!).</p>`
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
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & ĐHSP',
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
    thinkingHtml: `<p><b>Giải nghĩa bản chất thuật toán 3 bước giải mọi bài toán Phả hệ Chuyên Sinh:</b></p><ol><li><b>Bước 1 (Chốt các nút chắc chắn):</b> Mọi người bị bệnh lặn là <code>aa</code> (<code>II-1 = aa</code>, <code>II-4 = aa</code>) ⇒ kéo ngược lên bố mẹ bình thường của họ chắc chắn <code>100%</code> là <code>Aa</code> (<code>I-1, I-2, I-3, I-4</code> đều là <code>Aa</code>).</li><li><b>Bước 2 (Phân phối xác suất có điều kiện cho cặp bố mẹ thế hệ II):</b> Vì <code>II-2</code> và <code>II-3</code> có kiểu hình bình thường sinh ra từ <code>Aa × Aa</code>, mỗi người có phân bố <code>(1/3 AA : 2/3 Aa)</code>.</li><li><b>Bước 3 (Nhân xác suất sinh con bệnh &amp; giới tính):</b> Vì bệnh nằm trên NST thường nên xác suất mắc bệnh và xác suất giới tính độc lập nhau!</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Nhân xác suất kiểu gen bố mẹ ★',
        title: 'Xét điều kiện cần và đủ để cả hai bố mẹ cùng là người mang gen Aa',
        bodyHtml: `<p><b>Bước 1 (Xác định phân bố xác suất kiểu gen của chồng II-2 và vợ II-3):</b></p><p>• Vì <code>II-1</code> bị bạch tạng (<code>aa</code>) trong khi bố mẹ <code>I-1, I-2</code> bình thường nên <code>I-1 × I-2</code> là <code>Aa × Aa</code>. Do người chồng <code>II-2</code> có da bình thường (<code>A–</code>), xác suất kiểu gen của <code>II-2</code> là <code>1/3 AA : 2/3 Aa</code>.</p><p>• Hoàn toàn tương tự, từ <code>II-4 (aa)</code> suy ra <code>I-3 × I-4</code> là <code>Aa × Aa</code>, nên người vợ <code>II-3</code> bình thường cũng có xác suất kiểu gen là <code>1/3 AA : 2/3 Aa</code>.</p><p><b>Bước 2 (Tính xác suất sinh con gái bị bạch tạng ở III-1):</b></p><p>Đứa trẻ chỉ mắc bệnh (<code>aa</code>) khi cả chồng và vợ đều mang kiểu gen <code>Aa</code> (xác suất <code>2/3 × 2/3</code>) và truyền tổ hợp <code>aa</code> (<code>1/4</code>); kết hợp xác suất sinh con gái (<code>1/2</code>):</p><div class="math-block">P(Con gái bạch tạng) = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">9</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">18</span></span></div>`
      },
      {
        tab: 'Cách 2: Phương pháp tần số giao tử cá nhân',
        title: 'Tính xác suất truyền giao tử a của từng bên (rất tiện cho bài phức tạp)',
        bodyHtml: `<p><b>Bước 1 (Tính xác suất truyền giao tử lặn a của chồng II-2 và vợ II-3):</b></p><p>• Chồng <code>II-2 (1/3 AA : 2/3 Aa)</code> truyền giao tử <code>a</code> với xác suất <code>q<sub>chồng</sub> = (2/3) × (1/2) = 1/3</code>.</p><p>• Vợ <code>II-3 (1/3 AA : 2/3 Aa)</code> truyền giao tử <code>a</code> với xác suất <code>q<sub>vợ</sub> = (2/3) × (1/2) = 1/3</code>.</p><p><b>Bước 2 (Tổ hợp hợp tử của đứa con đầu lòng duy nhất):</b> Với <b>một</b> đứa con duy nhất, xác suất nhận <code>a</code> từ bố và nhận <code>a</code> từ mẹ là độc lập: <code>P(aa) = (1/3) × (1/3) = 1/9</code>. Nhân với xác suất sinh con gái <code>1/2</code> được <code>(1/9) × (1/2) = 1/18</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Xác suất sinh con đầu lòng là bé gái mắc bệnh bạch tạng bằng <code>1/18</code>.',
    answerCalcHtml: '<code>(2/3) × (2/3) × (1/4) × (1/2) = 1/18</code>.',
    answerVerifyHtml: 'Không gian 4 kết cục cho <code>III-1</code>: Trai bình thường <code>8/18</code> + Gái bình thường <code>8/18</code> + Trai bạch tạng <code>1/18</code> + Gái bạch tạng <code>1/18</code> = <code>18/18 = 1</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Ba lỗi phổ biến nhất: (1) Dùng <code>2/4 = 1/2</code> thay vì <code>2/3</code> cho xác suất dị hợp của <code>II-2</code> và <code>II-3</code> (ra <code>1/32</code>); (2) Quên nhân <code>1/2</code> xác suất sinh con gái (ra <code>1/9</code>); (3) Bị đánh lừa bởi giới tính của người em bị bệnh (<code>II-1</code> là nữ, <code>II-4</code> là nam) rồi tưởng bệnh liên kết giới tính!</p>`,
    mindsetHtml: `<p><b>Lưu ý cực kỳ quan trọng về Phương pháp giao tử (Cách 2):</b> Phương pháp nhân hai tần số giao tử <code>q<sub>chồng</sub> × q<sub>vợ</sub></code> cho kết quả đúng tuyệt đối khi xét <b>1 đứa con</b>, nhưng tuyệt đối KHÔNG được lấy <code>(1 − q<sub>chồng</sub>q<sub>vợ</sub>)²</code> khi xét <b>2 đứa con cùng cặp bố mẹ</b> chưa rõ kiểu gen (sẽ được phơi bày ngay ở Bài 3 bên dưới!).</p>`,

    exam2: {
      title: 'Phả Hệ Bệnh Máu Khó Đông (Hemophilia) Liên Kết Gen Lặn Trên NST Giới Tính X',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh PTNK & USABO Open',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc vì sao xác suất mang gen của chị gái ở bệnh liên kết X là <code>1/2</code> chứ không phải <code>2/3</code>:</b> Ở phép lai <code>X<sup>H</sup>Y × X<sup>H</sup>X<sup>h</sup></code>, người bố luôn truyền <code>X<sup>H</sup></code> cho mọi con gái nên <b>không có bất kỳ tổ hợp con gái bị bệnh <code>X<sup>h</sup>X<sup>h</sup></code> nào bị loại trừ</b>! Không gian mẫu của giới nữ giữ nguyên <code>2</code> tổ hợp đồng khả năng <code>(1 X<sup>H</sup>X<sup>H</sup> : 1 X<sup>H</sup>X<sup>h</sup>)</code>.</p><ol><li><b>Bước 1:</b> Xác suất người vợ <code>II-2</code> mang kiểu gen <code>X<sup>H</sup>X<sup>h</sup></code> là <code>1/2</code>.</li><li><b>Bước 2:</b> Nếu <code>II-2</code> là <code>X<sup>H</sup>X<sup>h</sup></code> lấy chồng <code>X<sup>H</sup>Y</code>, trong <code>4</code> tổ hợp con (2 gái, 2 trai) chỉ có <code>1/4</code> là <code>X<sup>h</sup>Y</code> bị bệnh.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Biện luận kiểu gen của ông bà ngoại I-1, I-2 và người vợ II-2):</b></p><p>• Bố <code>I-1</code> bình thường có kiểu gen <code>X<sup>H</sup>Y</code>. Anh trai <code>II-1</code> bị bệnh có kiểu gen <code>X<sup>h</sup>Y</code> (nhận <code>X<sup>h</sup></code> từ mẹ <code>I-2</code>), mà mẹ <code>I-2</code> bình thường nên mẹ <code>I-2</code> chắc chắn là <code>X<sup>H</sup>X<sup>h</sup></code>.</p><p>• Phép lai <code>X<sup>H</sup>Y × X<sup>H</sup>X<sup>h</sup></code> tạo ra giới nữ ở đời con gồm <code>1/2 X<sup>H</sup>X<sup>H</sup> : 1/2 X<sup>H</sup>X<sup>h</sup></code>. Vậy người phụ nữ <code>II-2</code> có xác suất mang gen bệnh là <code>P(II-2 = X<sup>H</sup>X<sup>h</sup>) = 1/2</code>.</p><p><b>Bước 2 (Tính xác suất sinh con đầu lòng III-1 bị máu khó đông):</b></p><p>Người chồng <code>II-3</code> bình thường có kiểu gen <code>X<sup>H</sup>Y</code>. Con chỉ mắc bệnh khi mẹ <code>II-2</code> là <code>X<sup>H</sup>X<sup>h</sup></code> (xác suất <code>1/2</code>) và phép lai <code>X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y</code> sinh ra tổ hợp <code>X<sup>h</sup>Y</code> (chiếm <code>1/4</code> tổng số con):</p><div class="math-block">P(Con đầu lòng bị bệnh) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span></div>`,
      secondWayHtml: `<p><b>Cách 2 (Theo dõi hành trình của chiếc NST X<sup>h</sup> từ bà ngoại I-2 sang cháu III-1):</b> Xác suất bà ngoại <code>I-2 (X<sup>H</sup>X<sup>h</sup>)</code> truyền <code>X<sup>h</sup></code> cho con gái <code>II-2</code> là <code>1/2</code>. Xác suất mẹ <code>II-2</code> tiếp tục truyền chiếc <code>X<sup>h</sup></code> đó cho con <code>III-1</code> là <code>1/2</code>. Và để đứa trẻ <code>III-1</code> biểu hiện bệnh thì bố <code>II-3 (X<sup>H</sup>Y)</code> phải truyền NST <code>Y</code> (xác suất <code>1/2</code>). Nhân chuỗi 3 bước truyền độc lập: <code>(1/2) × (1/2) × (1/2) = 1/8</code>!</p>`,
      finalAnswerHtml: 'Xác suất đứa con đầu lòng mắc bệnh máu khó đông là <code>1/8</code> (và nếu mắc bệnh thì chắc chắn là bé trai!).',
      answerCalcHtml: '<code>P(II-2 = X<sup>H</sup>X<sup>h</sup>) × P(X<sup>h</sup>Y) = (1/2) × (1/4) = 1/8</code>.',
      answerVerifyHtml: 'Tất cả bé gái (<code>1/2 = 4/8</code>) đều khỏe mạnh; bé trai khỏe mạnh chiếm <code>3/8</code>; bé trai mắc bệnh chiếm <code>1/8</code>; tổng <code>4/8 + 3/8 + 1/8 = 1</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Hai cái bẫy chí mạng của bệnh liên kết NST X</div><p>(1) Dùng nhầm <code>2/3</code> thay vì <code>1/2</code> cho xác suất người chị gái <code>II-2</code> mang gen <code>X<sup>H</sup>X<sup>h</sup></code>! (2) Nhân thừa thêm <code>1/2</code> giới tính nam một lần nữa vào <code>(1/2) × (1/4)</code> (ra <code>1/16</code>) — nhớ rằng tỉ số <code>1/4</code> của tổ hợp <code>X<sup>h</sup>Y</code> trong phép lai <code>X<sup>H</sup>X<sup>h</sup> × X<sup>H</sup>Y</code> đã tính trên tổng cả trai lẫn gái rồi (nếu đã siêu âm biết trước thai nhi là bé trai thì xác suất mắc bệnh mới là <code>(1/2) × (1/2) = 1/4</code>)!</p>`
    },

    exam3: {
      title: 'Xác Suất Sinh Hai Người Con Liên Tiếp Đều Bình Thường Khi Kiểu Gen Bố Chưa Chắc Chắn',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh Hà Nội – Ams & Chọn Đội Tuyển VBO',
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
      thinkingHtml: `<p><b>Giải nghĩa bản chất Công thức Xác suất Toàn phần trên Cây Phả Hệ:</b> Hai đứa con <code>III-1</code> và <code>III-2</code> chỉ độc lập với nhau <i>sau khi đã cố định kiểu gen của bố mẹ</i>! Nếu tách hai đứa trẻ ra như hai phép lai của hai ông bố khác nhau (lấy <code>5/6 × 5/6</code>), ta đã vô tình cho phép trường hợp vô lý "ở lần sinh 1 ông bố là <code>AA</code>, sang lần sinh 2 cũng ông bố đó lại biến thành <code>Aa</code>"!</p><ol><li><b>Trường hợp 1 (xác suất <code>1/3</code>):</b> Bố <code>II-2 = AA</code> × Mẹ <code>II-3 = Aa</code> → mọi người con sinh ra đều bình thường với xác suất <code>1 × 1 = 1</code>.</li><li><b>Trường hợp 2 (xác suất <code>2/3</code>):</b> Bố <code>II-2 = Aa</code> × Mẹ <code>II-3 = Aa</code> → mỗi lần sinh con bình thường có xác suất <code>3/4</code>, nên cả 2 con đều bình thường có xác suất <code>(3/4)² = 9/16</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định kiểu gen của cặp vợ chồng II-2 × II-3):</b></p><p>• Bố <code>II-2</code> bình thường có bố mẹ bình thường (<code>Aa × Aa</code>, vì sinh cô <code>II-1</code> bị bệnh <code>aa</code>) ⇒ <code>II-2</code> có xác suất <code>1/3 AA : 2/3 Aa</code>.</p><p>• Mẹ <code>II-3</code> bình thường nhận bắt buộc <code>1</code> alen <code>a</code> từ ông ngoại <code>I-3 (aa)</code> ⇒ <code>II-3</code> chắc chắn <code>100%</code> có kiểu gen <code>Aa</code>.</p><p><b>Bước 2 (Áp dụng công thức xác suất toàn phần cho 2 lần sinh của cùng cặp vợ chồng):</b></p><p>• <b>Trường hợp 1 (với xác suất 1/3):</b> Phép lai là <code>AA × Aa</code>. Khi đó xác suất mỗi con bình thường bằng <code>1</code>, nên xác suất cả 2 con đều bình thường là <code>1 × 1 = 1</code>.</p><p>• <b>Trường hợp 2 (với xác suất 2/3):</b> Phép lai là <code>Aa × Aa</code>. Khi đó xác suất mỗi con bình thường bằng <code>3/4</code>, nên xác suất cả 2 con đều bình thường là <code>(3/4) × (3/4) = 9/16</code>.</p><div class="math-block">P(Cả 2 con bình thường) = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> × 1 + <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × <span class="m-frac"><span class="num">9</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> + <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">17</span><span class="den">24</span></span></div>`,
      secondWayHtml: `<p><b>Cách 2 (Trừ đi xác suất có ít nhất 1 trong 2 con bị bệnh PKU):</b> Để có ít nhất <code>1</code> con bị bệnh, bắt buộc bố <code>II-2</code> phải là <code>Aa</code> (xác suất <code>2/3</code>, vì nếu bố là <code>AA</code> thì không thể có con nào bị bệnh!). Khi cặp vợ chồng là <code>Aa × Aa</code>, xác suất có ít nhất 1 trong 2 con bị bệnh là <code>1 − (3/4)² = 7/16</code>. Vậy xác suất biến cố đối là <code>(2/3) × (7/16) = 7/24</code>. Suy ra xác suất cả 2 con đều bình thường là <code>1 − 7/24 = 17/24</code>!</p>`,
      finalAnswerHtml: 'Xác suất để cả hai người con sinh ra đều không mắc bệnh PKU là <code>17/24</code>.',
      answerCalcHtml: '<code>(1/3) × 1² + (2/3) × (3/4)² = 1/3 + 9/24 = 17/24</code>.',
      answerVerifyHtml: 'Đủ 3 trường hợp số con bị bệnh: <code>0</code> con bệnh = <code>17/24</code>; đúng <code>1</code> con bệnh = <code>(2/3) × 2 × (3/4)(1/4) = 6/24</code>; cả <code>2</code> con bệnh = <code>(2/3) × (1/16) = 1/24</code>; cộng lại <code>(17 + 6 + 1) ÷ 24 = 24/24 = 1</code>!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bẫy nhân biên độc lập (5/6)² = 25/36 làm trượt điểm tối đa đề Chuyên!</div><p>Hầu hết học sinh chưa được rèn bài bản sẽ tính xác suất 1 đứa con bình thường là <code>1 − (2/3)(1/4) = 5/6</code> rồi lấy <code>(5/6) × (5/6) = 25/36</code>! Hãy so sánh <code>17/24 = 51/72</code> với <code>25/36 = 50/72</code>: chúng lệch nhau <code>1/72</code> vì việc đứa con đầu sinh ra khỏe mạnh đã làm tăng xác suất hậu nghiệm rằng ông bố là <code>AA</code> (từ <code>1/3</code> tăng lên <code>2/5</code> theo định lý Bayes: <code>(2/5)×1 + (3/5)×(3/4) = 17/20</code>, và <code>(5/6) × (17/20) = 17/24</code>!).</p>`
    },

    exam4: {
      title: 'Phả Hệ Phối Hợp Đa Alen Nhóm Máu ABO (Iᴬ, Iᴮ, Iᴼ) & Bệnh Bạch Tạng',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & ĐHSP Nâng Cao',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc phép suy diễn alen lặn bắt buộc từ thế hệ trước:</b> Một bố hoặc mẹ mang kiểu hình lặn hoàn toàn (nhóm máu O <code>I<sup>O</sup>I<sup>O</sup></code>, bạch tạng <code>aa</code>) chỉ tạo ra một loại giao tử duy nhất nên mọi người con mang kiểu hình trội của họ đều chắc chắn <code>100%</code> là dị hợp tử mà không vướng bất kỳ hệ số xác suất <code>2/3</code> nào!</p><ol><li><b>Bước 1:</b> Kiểu gen của chồng là <code>I<sup>A</sup>I<sup>O</sup> Aa</code>; kiểu gen của vợ là <code>I<sup>B</sup>I<sup>O</sup> Aa</code>.</li><li><b>Bước 2:</b> Nhân hai phép lai độc lập <code>(I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup>)</code> và <code>(Aa × Aa)</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Xác định chính xác kiểu gen của vợ và chồng):</b></p><p>• Bố chồng có nhóm máu O, bạch tạng (<code>I<sup>O</sup>I<sup>O</sup> aa</code>) luôn truyền <code>I<sup>O</sup></code> và <code>a</code> cho chồng; mà chồng có nhóm máu A, da bình thường nên kiểu gen của chồng chắc chắn là <code>I<sup>A</sup>I<sup>O</sup> Aa</code>.</p><p>• Mẹ vợ có nhóm máu O, bạch tạng (<code>I<sup>O</sup>I<sup>O</sup> aa</code>) luôn truyền <code>I<sup>O</sup></code> và <code>a</code> cho vợ; mà vợ có nhóm máu B, da bình thường nên kiểu gen của vợ chắc chắn là <code>I<sup>B</sup>I<sup>O</sup> Aa</code>.</p><p><b>Bước 2 (Tách hai cặp tính trạng phân ly độc lập):</b></p><p>• Về nhóm máu: <code>I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup> → 1/4 I<sup>A</sup>I<sup>B</sup> (AB) : 1/4 I<sup>A</sup>I<sup>O</sup> (A) : 1/4 I<sup>B</sup>I<sup>O</sup> (B) : 1/4 I<sup>O</sup>I<sup>O</sup> (O)</code> ⇒ <code>P(máu AB) = 1/4</code>.</p><p>• Về sắc tố da: <code>Aa × Aa → 3/4 A– (da bình thường) : 1/4 aa (bạch tạng)</code> ⇒ <code>P(da bình thường) = 3/4</code>.</p><div class="math-block">P(Máu AB, da bình thường) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">16</span></span></div>`,
      secondWayHtml: `<p><b>Cách 2 (Tổ hợp 16 ô Punnett 4 giao tử chồng × 4 giao tử vợ):</b> Chồng tạo 4 loại giao tử ngang nhau <code>(I<sup>A</sup>A, I<sup>A</sup>a, I<sup>O</sup>A, I<sup>O</sup>a)</code>; vợ tạo 4 loại giao tử ngang nhau <code>(I<sup>B</sup>A, I<sup>B</sup>a, I<sup>O</sup>A, I<sup>O</sup>a)</code>. Trong <code>16</code> ô tổ hợp, để đạt máu <code>AB</code> phải lấy 2 hàng đầu của chồng ghép với 2 cột đầu của vợ (<code>2 × 2 = 4</code> ô), trừ đi <code>1</code> ô bị bạch tạng là <code>I<sup>A</sup>a × I<sup>B</sup>a = I<sup>A</sup>I<sup>B</sup>aa</code> còn lại đúng <code>3/16</code>.</p>`,
      finalAnswerHtml: 'Xác suất sinh con đầu lòng có nhóm máu AB và da bình thường là <code>3/16</code>.',
      answerCalcHtml: '<code>P(I<sup>A</sup>I<sup>B</sup>) × P(A–) = (1/4) × (3/4) = 3/16</code>.',
      answerVerifyHtml: 'Cặp vợ chồng này là ví dụ tiêu biểu có thể sinh con mang đủ cả <code>4</code> nhóm máu <code>A, B, AB, O</code> (mỗi nhóm máu đều có <code>3/16</code> bình thường + <code>1/16</code> bạch tạng, tổng <code>4 × 4/16 = 1</code>).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Áp quán tính hệ số 2/3 vào người chồng hoặc người vợ!</div><p>Sau khi giải nhiều bài bố mẹ bình thường sinh em ruột bị bệnh (hệ số <code>2/3</code>), một số học sinh theo quán tính gắn luôn <code>2/3 I<sup>A</sup>I<sup>O</sup></code> cho người chồng! Hãy phân biệt rõ: khi chính <b>bố hoặc mẹ đẻ</b> của cá thể là đồng hợp lặn (<code>I<sup>O</sup>I<sup>O</sup> aa</code>) thì cá thể kiểu hình trội chắc chắn <code>100%</code> dị hợp chứ không phải <code>2/3</code>!</p>`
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
    exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh & British Biology Olympiad (BBO)',
    stars: 3,
    vizId: 'bio_206_energy10',
    vizTitle: 'Tháp Năng Lượng Sinh Thái (kcal/m²/năm), Hiệu Suất Từng Bậc & Chu Trình Nitơ',
    vizGuideHtml: 'Điều chỉnh hiệu suất đồng hóa hoặc chuyển sang tab ngân sách năng lượng để quan sát dòng thất thoát hô hấp <code>R</code>, bài tiết <code>F</code> và dòng chuyển bậc.',
    answerUnit: '%',
    answerTolerance: { value: 12.5, relTol: 0.005, absTol: 0.02 },
    answerPlaceholder: 'Nhập hiệu suất sinh thái H (%)...',
    acceptedAnswers: ['12.5', '12,5'],
    statementHtml: `<p>Khi nghiên cứu dòng năng lượng chảy qua một hệ sinh thái đồng cỏ tự nhiên trong vòng 1 năm (đơn vị <code>kcal/m²/năm</code>), các nhà sinh thái học đo được mức năng lượng đồng hóa ở <code>3</code> mắt xích kế tiếp nhau như sau: <b>Sinh vật sản xuất</b> (thảm cỏ) tích lũy được <code>E₁ = 2,0 × 10⁶ kcal/m²/năm</code>; <b>Sinh vật tiêu thụ bậc 1</b> (côn trùng ăn cỏ) đồng hóa được <code>E₂ = 2,4 × 10⁵ kcal/m²/năm</code>; và <b>Sinh vật tiêu thụ bậc 2</b> (chim ăn côn trùng) đồng hóa được <code>E₃ = 3,0 × 10⁴ kcal/m²/năm</code>.</p><p>Tính hiệu suất sinh thái <code>H</code> của <b>bậc dinh dưỡng cấp 3</b> so với <b>bậc dinh dưỡng cấp 2</b> trong hệ sinh thái này (theo đơn vị <code>%</code>).</p>`,
    hints: [
      'Đọc cực kỳ cẩn thận thuật ngữ Sinh thái học: "Bậc dinh dưỡng cấp 1" là Sinh vật sản xuất; "Bậc dinh dưỡng cấp 2" là Sinh vật tiêu thụ bậc 1; còn "Bậc dinh dưỡng cấp 3" chính là Sinh vật tiêu thụ bậc 2!',
      'Vậy năng lượng của bậc dinh dưỡng cấp 2 là <code>E₂ = 2,4 × 10⁵ = 240 000</code> và của bậc dinh dưỡng cấp 3 là <code>E₃ = 3,0 × 10⁴ = 30 000</code>.',
      'Áp dụng công thức hiệu suất sinh thái Lindeman: <code>H = (E₃ ÷ E₂) × 100%</code>.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất Định luật Hình tháp năng lượng Lindeman (1942):</b> Khác với tháp số lượng và tháp sinh khối đôi khi có thể bị đảo ngược (như 1 cây sồi lớn nuôi hàng vạn sâu ăn lá, hay thực vật phù du sinh sản cực nhanh nuôi khối lượng lớn động vật phù du), <b>tháp năng lượng luôn luôn có đáy rộng đỉnh nhọn</b> vì theo định luật II Nhiệt động lực học, ở mỗi bậc dinh dưỡng khoảng <code>85% – 92%</code> năng lượng bị thất thoát không hồi phục dưới dạng nhiệt hô hấp và chất thải!</p><ol><li><b>Bước mở khóa 1:</b> Ánh xạ chuẩn tên gọi: Bậc dinh dưỡng cấp <code>k</code> = Sinh vật tiêu thụ bậc <code>(k − 1)</code>.</li><li><b>Bước mở khóa 2:</b> Lập tỉ số <code>(E₃ ÷ E₂) × 100%</code>.</li></ol>`,
    solutions: [
      {
        tab: 'Cách 1: Tỉ số năng lượng hai bậc kế tiếp ★',
        title: 'Đối chiếu đúng chỉ số bậc dinh dưỡng cấp 3 và cấp 2',
        bodyHtml: `<p><b>Bước 1 (Ánh xạ các mắt xích sang cấp bậc dinh dưỡng):</b></p><p>• Bậc dinh dưỡng cấp 1 (SV sản xuất): <code>E₁ = 2 000 000 kcal/m²/năm</code>.<br/>• Bậc dinh dưỡng cấp 2 (SV tiêu thụ bậc 1): <code>E₂ = 240 000 kcal/m²/năm</code>.<br/>• Bậc dinh dưỡng cấp 3 (SV tiêu thụ bậc 2): <code>E₃ = 30 000 kcal/m²/năm</code>.</p><p><b>Bước 2 (Tính hiệu suất sinh thái giữa bậc dinh dưỡng cấp 3 và cấp 2):</b></p><div class="math-block">H<sub>3/2</sub> = <span class="m-frac"><span class="num">E₃</span><span class="den">E₂</span></span> × 100% = <span class="m-frac"><span class="num">3,0 × 10⁴</span><span class="den">2,4 × 10⁵</span></span> × 100% = <span class="m-frac"><span class="num">30</span><span class="den">240</span></span> × 100% = 12,5%</div>`
      },
      {
        tab: 'Cách 2: Rút gọn qua lũy thừa cơ số 10',
        title: 'Tách phần hệ số thập phân và phần mũ 10⁴ / 10⁵',
        bodyHtml: `<p><b>Bước 1 (Rút gọn lũy thừa 10):</b> Ta có <code>(3,0 ÷ 2,4) × 10⁴⁻⁵ = 1,25 × 10⁻¹ = 0,125</code>.</p><p><b>Bước 2 (Đổi sang phần trăm):</b> <code>0,125 × 100% = 12,5%</code> (trong khi hiệu suất từ bậc 1 sang bậc 2 là <code>2,4×10⁵ ÷ 2,0×10⁶ = 12,0%</code> — động vật ăn thịt thường có hiệu suất đồng hóa thức ăn cao hơn động vật ăn thực vật giàu xenlulozơ khó tiêu!).</p>`
      }
    ],
    finalAnswerHtml: 'Hiệu suất sinh thái của bậc dinh dưỡng cấp 3 so với cấp 2 là <code>12,5%</code>.',
    answerCalcHtml: '<code>H = (30 000 ÷ 240 000) × 100% = (1 ÷ 8) × 100% = 12,5%</code>.',
    answerVerifyHtml: '<code>240 000 × 12,5% = 30 000 kcal/m²/năm</code> khớp chính xác <code>E₃</code>.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Chiếc bẫy thuật ngữ số 1 của chuyên đề Sinh thái học: nhầm lẫn giữa <b>"Sinh vật tiêu thụ bậc k"</b> với <b>"Bậc dinh dưỡng cấp k"</b>! Nếu thí sinh lấy nhầm bậc 2 chia bậc 1 (<code>240 000 ÷ 2 000 000 = 12%</code>) hoặc nhầm luỹ thừa mũ 10 là mất trọn điểm câu dễ.</p>`,
    mindsetHtml: `<p><b>Mở rộng quy tắc giới hạn chiều dài chuỗi thức ăn:</b> Chính vì mỗi bậc chỉ giữ lại được khoảng <code>10%</code> năng lượng, nên tới bậc dinh dưỡng cấp 5 hoặc cấp 6 năng lượng còn lại chỉ bằng <code>10⁻⁴ – 10⁻⁵</code> năng lượng ban đầu, không đủ duy trì một quần thể vật ăn thịt có kích thước tối thiểu tồn tại bền vững — đó là lý do các chuỗi thức ăn trên cạn hiếm khi vượt quá <code>4 – 5</code> mắt xích!</p>`,

    exam2: {
      title: 'Ngân Sách Phân Bổ Năng Lượng Ở Quần Thể Sâu Ăn Lá: Ăn Vào (I), Đồng Hóa (A) & Sản Lượng (P)',
      exam: 'USABO Open, BBO & Chuyên Sinh Nâng Cao',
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
      thinkingHtml: `<p><b>Giải nghĩa từ gốc hai phương trình bảo toàn năng lượng cá thể/quần thể (Campbell Biology Ch. 55):</b></p><ol><li><b>Phương trình tiêu hóa tại ống ruột:</b> <code>Ăn vào (I) = Đồng hóa (A) + Phân thải (F)</code>.</li><li><b>Phương trình chuyển hóa nội bào:</b> <code>Đồng hóa (A) = Sản lượng sinh khối mới (P) + Nhiệt hô hấp (R)</code>.</li></ol><p>Động vật biến nhiệt (như côn trùng, sâu bướm) không tốn năng lượng sưởi ấm cơ thể nên có hiệu suất <code>NPE = P/A</code> rất cao (khoảng <code>15% – 40%</code>), trong khi chim và thú đẳng nhiệt chỉ đạt <code>NPE ≈ 1% – 3%</code>!</p>`,
      solutionHtml: `<p><b>Bước 1 (Tính năng lượng thực sự được quần thể sâu đồng hóa A):</b></p><div class="math-block">A = I − F = 4000 − 2400 = 1600 kcal/m²</div><p><b>Bước 2 (Tính sản lượng sinh khối thứ cấp mới tích lũy P):</b></p><div class="math-block">P = A − R = 1600 − 1280 = 320 kcal/m²</div><p><b>Bước 3 (Tính hiệu suất sản xuất ròng NPE = P / A × 100%):</b></p><div class="math-block">NPE = <span class="m-frac"><span class="num">P</span><span class="den">A</span></span> × 100% = <span class="m-frac"><span class="num">320</span><span class="den">1600</span></span> × 100% = 20%</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tính qua phần bù tỷ trọng hô hấp R / A):</b> Trong tổng năng lượng đồng hóa <code>A = 1600 kcal/m²</code>, quá trình hô hấp tế bào đã tiêu tốn tỉ lệ <code>R / A = 1280 ÷ 1600 = 80%</code>. Do <code>P + R = A</code>, phần trăm chuyển thành sản lượng sinh khối mới <code>P / A</code> chính bằng <code>100% − 80% = 20%</code>!</p>`,
      finalAnswerHtml: 'Hiệu suất sản xuất ròng trên năng lượng đồng hóa của quần thể sâu là <code>NPE = 20%</code>.',
      answerCalcHtml: '<code>A = 4000 − 2400 = 1600; P = 1600 − 1280 = 320 ⇒ NPE = (320 ÷ 1600) × 100% = 20%</code>.',
      answerVerifyHtml: 'Kiểm tra bảo toàn tổng năng lượng ăn vào: <code>F (2400) + R (1280) + P (320) = 4000 kcal/m² = I</code>!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Chia nhầm P cho năng lượng ăn vào I = 4000 thay vì đồng hóa A = 1600!</div><p>Nếu chia <code>320 ÷ 4000 = 8%</code> thì đó là <i>hiệu suất sản xuất thô</i> (<code>P / I</code> = Hiệu suất đồng hóa <code>40%</code> × Hiệu suất sản xuất ròng <code>20% = 8%</code>), chứ không phải hiệu suất sản xuất ròng trên năng lượng đã đồng hóa <code>P / A = 20%</code>!</p>`
    },

    exam3: {
      title: 'Dòng Năng Lượng Từ Bức Xạ Quang Hợp Hữu Hiệu (PAR) Qua GPP, NPP Tới Gia Súc',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & IJSO',
      twistSummary: 'Nối liền toàn chuỗi từ Mặt Trời → Năng suất sơ cấp thô (GPP) → Năng suất sơ cấp tinh (NPP = GPP − Ra) → Năng lượng đồng hóa của đàn bò.',
      answerUnit: 'triệu kcal',
      answerTolerance: { value: 1.6, relTol: 0.005, absTol: 0.01 },
      answerPlaceholder: 'Nhập năng lượng đàn bò đồng hóa (triệu kcal)...',
      acceptedAnswers: ['1.6', '1,6'],
      statementHtml: `<p>Trong một vụ canh tác trên diện tích <code>1 ha</code>, một cánh đồng ngô nhận được tổng năng lượng bức xạ mặt trời thuộc dải bước sóng quang hợp hữu hiệu (<code>PAR</code>, từ <code>400 nm</code> đến <code>700 nm</code>) là <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal</code> (tức <code>1250 triệu kcal</code>). Quần thể ngô quang hợp chuyển hóa được <code>2,0%</code> nguồn năng lượng <code>PAR</code> này thành tổng năng lượng hóa học trong chất hữu cơ tổng hợp được (gọi là <b>năng suất sơ cấp thô <code>GPP</code></b>). Để duy trì hoạt động sống của rễ, thân, lá suốt vụ mùa, bản thân cây ngô đã sử dụng hết <code>36%</code> năng lượng <code>GPP</code> cho hô hấp tự dưỡng (<code>R<sub>a</sub></code>); phần còn lại tích lũy thành sinh khối cây ngô gọi là <b>năng suất sơ cấp tinh <code>NPP</code></b>. Toàn bộ sinh khối <code>NPP</code> này được thu làm thức ăn ủ chua nuôi đàn bò thịt với hiệu suất đồng hóa của đàn bò đạt <code>10%</code> so với <code>NPP</code>.</p><p>Tính tổng năng lượng mà đàn bò thịt đồng hóa được từ <code>1 ha</code> cánh đồng ngô đó (theo đơn vị <code>triệu kcal</code>, với <code>1 triệu kcal = 10⁶ kcal</code>).</p>`,
      hints: [
        'Đổi ngay <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal = 1250 triệu kcal</code> để mọi phép tính phía sau gọn nhẹ hoàn toàn theo đơn vị <code>triệu kcal</code>!',
        'Tính năng suất sơ cấp thô <code>GPP = 2,0% × 1250</code> (triệu kcal).',
        'Cây ngô tự hô hấp mất <code>36% GPP</code> nghĩa là năng suất sơ cấp tinh còn lại cho sinh vật tiêu thụ sử dụng là <code>NPP = (100% − 36%) × GPP = 64% × GPP</code>, sau đó nhân tiếp <code>10%</code> của đàn bò!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa từ gốc sự khác biệt giữa <code>GPP</code> và <code>NPP</code>:</b> Động vật ăn cỏ không bao giờ ăn được phần năng lượng <code>R<sub>a</sub></code> mà cái cây đã tự đốt cháy để sống! Chỉ có phần <b>năng suất sơ cấp tinh <code>NPP = GPP − R<sub>a</sub></code></b> kết tinh thành thân, lá, bắp ngô mới là nguồn năng lượng khả dụng đi vào bậc dinh dưỡng tiếp theo.</p><ol><li><b>Bước 1:</b> <code>GPP = 0,02 × 1250 = 25 triệu kcal</code>.</li><li><b>Bước 2:</b> <code>NPP = 0,64 × 25 = 16 triệu kcal</code> ⇒ Bò đồng hóa <code>10% × 16 = 1,6 triệu kcal</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính năng suất sơ cấp thô GPP của 1 ha cánh đồng ngô):</b></p><p>Đổi <code>E<sub>PAR</sub> = 1,25 × 10⁹ kcal = 1250 triệu kcal</code>. Với hiệu suất quang hợp <code>2,0%</code>:</p><div class="math-block">GPP = 2,0% × 1250 = 25 triệu kcal</div><p><b>Bước 2 (Tính năng suất sơ cấp tinh NPP sau khi trừ hô hấp thực vật R<sub>a</sub>):</b></p><div class="math-block">NPP = GPP − R<sub>a</sub> = GPP × (100% − 36%) = 25 × 0,64 = 16 triệu kcal</div><p><b>Bước 3 (Tính năng lượng đàn bò thịt đồng hóa được):</b></p><div class="math-block">E<sub>bò</sub> = 10% × NPP = 0,10 × 16 = 1,6 triệu kcal</div>`,
      secondWayHtml: `<p><b>Cách 2 (Nhân chuỗi hệ số truyền thẳng từ PAR tới đàn bò):</b> Tỷ lệ năng lượng bức xạ <code>PAR</code> đi tới khâu đồng hóa của đàn bò là <code>0,02 × (1 − 0,36) × 0,10 = 0,00128</code> (tức chỉ <code>0,128%</code>!). Nhân với <code>1250 triệu kcal</code> thu được ngay <code>1250 × 0,00128 = 1,6 triệu kcal</code>.</p>`,
      finalAnswerHtml: 'Đàn bò đồng hóa được <code>1,6 triệu kcal</code> năng lượng từ 1 ha ngô.',
      answerCalcHtml: '<code>1250 × 0,02 × (1 − 0,36) × 0,10 = 25 × 0,64 × 0,10 = 1,6 triệu kcal</code>.',
      answerVerifyHtml: 'Kiểm tra phân bổ <code>GPP = 25 triệu kcal</code>: cây tự hô hấp <code>36% × 25 = 9 triệu kcal</code>, còn lại <code>NPP = 16 triệu kcal</code>, đàn bò đồng hóa <code>10%</code> là <code>1,6 triệu kcal</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Hai bẫy thường gặp (Lấy 36% thay vì phần còn lại 64% &amp; Nhầm đơn vị 10⁹ với 10⁶)</div><p>(1) Đề cho cây tiêu dùng <code>36% GPP</code> cho hô hấp nên phần còn lại thành sinh khối <code>NPP</code> phải là <code>100% − 36% = 64%</code> (nếu nhân nhầm <code>0,36</code> sẽ ra <code>0,9 triệu kcal</code>!). (2) Chú ý <code>10⁹ kcal = 1000 triệu kcal</code> (1 tỷ = 1000 triệu).</p>`
    },

    exam4: {
      title: 'Cân Bằng Chu Trình Sinh Địa Hóa Nitơ Trên Cánh Đồng Đậu Tương Có Nốt Sần Rhizobium',
      exam: 'British Biology Olympiad (BBO) & Đề Tuyển Sinh Vào 10 Chuyên Sinh',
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
      thinkingHtml: `<p><b>Giải nghĩa bản chất phương pháp Hộp đen Bảo toàn Nguyên tố trong Chu trình Sinh địa hóa:</b> Khi xét tổng trữ lượng của một bể chứa gồm nhiều dạng hóa học (<code>Bể N khoáng = NH₄⁺ + NO₃⁻</code>), mọi phản ứng chuyển hóa qua lại giữa các dạng nằm trong cùng bể đó có tổng đại số bằng <code>0</code> (<code>−90 kg NH₄⁺-N + 90 kg NO₃⁻-N = 0</code>)!</p><ol><li><b>Ba nguồn đầu vào thực sự:</b> Cố định <code>N₂</code> (<code>140</code>) + Khoáng hóa mùn (<code>85</code>) + Mưa dông (<code>15</code>) = <code>240 kg N/ha</code>.</li><li><b>Ba dòng thất thoát thực sự khỏi đồng ruộng:</b> Phản nitrat hóa bay hơi <code>N₂</code> (<code>30</code>) + Rửa trôi (<code>20</code>) + Nông sản thu hoạch lấy đi (<code>165</code>) = <code>215 kg N/ha</code>.</li></ol>`,
      solutionHtml: `<p><b>Bước 1 (Tính tổng nguồn Nitơ khoáng bổ sung vào bể đất canh tác trong năm):</b></p><div class="math-block">N<sub>vào</sub> = 140 (cố định đạm) + 85 (amôn hóa) + 15 (mưa dông) = 240 kg N/(ha·năm)</div><p><i>(Lưu ý: Quá trình nitrat hóa <code>90 kg N</code> chỉ chuyển <code>NH₄⁺</code> thành <code>NO₃⁻</code> ngay bên trong bể nitơ khoáng của đất nên không cộng và cũng không trừ!).</i></p><p><b>Bước 2 (Tính tổng lượng Nitơ khoáng bị lấy ra hoặc thất thoát khỏi đất canh tác):</b></p><div class="math-block">N<sub>ra</sub> = 30 (phản nitrat hóa) + 20 (rửa trôi) + 165 (thu hoạch) = 215 kg N/(ha·năm)</div><p><b>Bước 3 (Tính cán cân tích lũy ròng ΔN trong đất sau 1 năm):</b></p><div class="math-block">ΔN = N<sub>vào</sub> − N<sub>ra</sub> = 240 − 215 = +25 kg N/ha</div>`,
      secondWayHtml: `<p><b>Cách 2 (Tách kiểm chứng riêng hai ngăn con NH₄⁺ và NO₃⁻ nếu giả sử cây hút NO₃⁻):</b> Ngăn <code>NH₄⁺</code> nhận <code>140 + 85 = 225</code> (hoặc kể cả chia tỷ lệ mưa dông) rồi chuyển <code>90</code> sang ngăn <code>NO₃⁻</code>: ta thấy số hạng <code>−90</code> ở phương trình <code>Δ(NH₄⁺)</code> và số hạng <code>+90</code> ở phương trình <code>Δ(NO₃⁻)</code> luôn triệt tiêu sạch sẽ khi cộng hai ngăn lại thành <code>ΔN = Δ(NH₄⁺) + Δ(NO₃⁻) = 240 − 215 = 25 kg N/ha</code> (chứng minh vì sao luân canh cây họ Đậu giúp làm giàu đạm tự nhiên cho đất thêm <code>25 kg N/ha</code> dù đã thu hoạch nông sản!).</p>`,
      finalAnswerHtml: 'Đất canh tác được tích lũy ròng thêm <code>ΔN = 25 kg N/ha</code> sau 1 năm trồng đậu tương.',
      answerCalcHtml: '<code>ΔN = (140 + 85 + 15) − (30 + 20 + 165) = 240 − 215 = 25 kg N/ha</code>.',
      answerVerifyHtml: 'Dòng nội bộ nitrat hóa (<code>−90 + 90 = 0</code>) triệt tiêu; tổng đầu vào <code>240 kg</code> cân bằng chính xác với <code>215 kg</code> đầu ra + <code>25 kg</code> tích lũy lại trong đất.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bị nhiễu bởi con số 90 kg N của quá trình Nitrat hóa!</div><p>Đây là câu phân loại đỉnh cao của đề BBO &amp; Chuyên Sinh: thí sinh nào học vẹt chưa hiểu bản chất chu trình Nitơ sẽ đem cộng thêm <code>90</code> (ra <code>115</code>) hoặc đem trừ <code>90</code> vì nhầm <i>nitrat hóa</i> (có lợi, giữ đạm ở dạng <code>NO₃⁻</code> trong đất) với <i>phản nitrat hóa</i> (có hại, biến <code>NO₃⁻</code> thành khí <code>N₂↑</code> bay mất lên trời)!</p>`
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

/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — EXTENSION MODULE 3 (CẤP ĐỘ 2: CHUYÊN ĐỀ 212–215)
   4 Chuyên Đề Mở Rộng (212, 213, 214, 215) × 4 Bài Luyện Lũy Tiến = 16 Bài Toán Thực Chiến
   ========================================================================== */

(function () {
  var EXT3_TOPICS = [
    /* ======================================================================
       CHUYÊN ĐỀ 12 (ID 212): BẤT THỤ ĐỰC TẾ BÀO CHẤT (CMS), LỤC LẠP, mtDNA & HIỆU ỨNG DÒNG MẸ
       ====================================================================== */
    {
      id: 212,
      grade: 2,
      domain: 'gen',
      curriculumRank: 12,
      traditions: ['vn', 'asia', 'eu_cont'],
      topic: 'Chuyên đề 12: Bất Thụ Đực Tế Bào Chất (CMS), Phân Ly Lục Lạp Ngẫu Nhiên, Đột Biến mtDNA & Hiệu Ứng Dòng Mẹ',
      shortTitle: 'Bất Thụ Đực Tế Bào Chất (CMS), Lục Lạp, mtDNA & Hiệu Ứng Dòng Mẹ',
      title: 'Tương Tác Nhân – Tế Bào Chất Trong Hệ Bất Thụ Đực Ngô (CMS) & Phục Hồi Hữu Thụ Rf',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, HSG Cấp Tỉnh & IJSO Châu Á',
      stars: 4,
      vizId: 'bio_212_cytoplasmic_cms',
      vizTitle: 'Mô Hình Tương Tác Gen Nhân (Rf/rf) – Tế Bào Chất (S/N) & Di Truyền Theo Dòng Mẹ',
      vizGuideHtml: `Chuyển đổi giữa <code>4</code> mô hình di truyền ngoài nhân và hiệu ứng dòng mẹ: theo dõi dòng truyền bào tương <code>100%</code> từ noãn cái kết hợp với sự phân ly alen nhân <code>Rf/rf</code> qua hai thế hệ <code>F₁ ⟶ F₂</code>.`,
      answerUnit: '%',
      answerTolerance: { value: 25, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập tỉ lệ % cây bất thụ đực ở F₂...',
      acceptedAnswers: ['25', '25.0', '25,0'],
      statementHtml: `<p>Ở ngô (<i>Zea mays</i>), tính trạng bất thụ đực tế bào chất kiểu thể bào tử do sự tương tác giữa yếu tố tế bào chất (truyền <code>100%</code> qua noãn của cây mẹ) và một cặp alen trong nhân (<code>Rf</code> trội hoàn toàn so với <code>rf</code>) quy định: cây mang tế bào chất bất thụ <code>S</code> sẽ bị bất thụ đực (bao phấn thoái hóa, không tạo hạt phấn hữu thụ) khi kiểu gen trong nhân là đồng hợp lặn <code>rfrf</code>, nhưng được phục hồi hữu thụ đực hoàn toàn khi trong nhân có mặt alen trội <code>Rf</code> (kiểu gen <code>RfRf</code> hoặc <code>Rfrf</code> tạo các loại hạt phấn đều hữu thụ bình thường); trong khi đó cây mang tế bào chất bình thường <code>N</code> luôn hữu thụ đực với mọi kiểu gen nhân.</p><p>Nhà chọn giống thụ phấn cho dòng mẹ bất thụ đực <code>♀ S(rfrf)</code> bằng phấn của dòng bố hữu thụ <code>♂ N(Rfrf)</code> thu được hạt lai <code>F₁</code>. Gieo hạt <code>F₁</code>, sau đó chỉ thu lấy riêng các cây hữu thụ đực ở <code>F₁</code> cho tự thụ phấn nghiêm ngặt để thu đời con <code>F₂</code>. Tính tỉ lệ phần trăm (<code>%</code>) cây bất thụ đực xuất hiện ở đời <code>F₂</code> của nhóm này.</p>`,
      hints: [
        `Tế bào chất truyền nguyên vẹn theo noãn mẹ <code>♀ S(rfrf)</code>, nên <code>100%</code> cây <code>F₁</code> (và cả <code>F₂</code>) đều mang tế bào chất <code>S</code>!`,
        `Xét gen nhân ở phép lai <code>♀ rfrf × ♂ Rfrf</code>: đời <code>F₁</code> gồm <code>1/2 S(Rfrf)</code> (hữu thụ) và <code>1/2 S(rfrf)</code> (bất thụ). Khi chỉ lấy riêng cây hữu thụ ở <code>F₁</code>, nhóm được chọn có kiểu gen đồng nhất <code>100% S(Rfrf)</code>!`,
        `Cho <code>S(Rfrf)</code> tự thụ phấn (<code>♀ S(Rfrf) × ♂ S(Rfrf)</code>): hãy xác định tỉ lệ tổ hợp nhân đồng hợp lặn <code>rfrf</code> trên nền tế bào chất <code>S</code>.`
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Hệ thống <b>bất thụ đực tế bào chất (CMS — Cytoplasmic Male Sterility)</b> là chìa khóa vàng của công nghệ sản xuất hạt giống ngô và lúa lai <code>3</code> dòng trên toàn cầu (giúp loại bỏ công đoạn khử đực thủ công hàng triệu bông cờ!). Bản chất phân tử của CMS nằm ở một khung đọc mở bất thường trong hệ gen ti thể (<code>mtDNA</code> dòng <code>S</code>) tổng hợp prôtêin gây độc cho tế bào tầng nuôi bao phấn; tuy nhiên, gen phục hồi hữu thụ <code>Rf</code> (<i>Restorer of fertility</i>) nằm trong nhân mã hóa prôtêin ức chế phiên mã/dịch mã sản phẩm độc của ti thể đó. Để không bao giờ nhầm lẫn, hãy luôn <b>tách đôi bài toán thành 2 kênh độc lập</b>: Kênh Bào tương đi một đường thẳng <code>100%</code> theo mẹ, còn Kênh Nhân tuân theo đúng quy luật phân ly Mendel!</p><ol><li><b>Mở khóa 1 (Khóa cứng trạng thái bào tương S suốt dòng họ mẹ):</b> Dòng mẹ xuất phát là <code>♀ S</code> nên toàn bộ <code>F₁</code> và toàn bộ <code>F₂</code> tự thụ từ <code>F₁</code> đều mang <code>100%</code> tế bào chất <code>S</code> (bào tương <code>N</code> của bố <code>P</code> bị loại khỏi ống phấn khi thụ tinh!).</li><li><b>Mở khóa 2 (Lọc có điều kiện nhóm cây hữu thụ ở F₁):</b> Phép lai nhân <code>rfrf × Rfrf</code> tạo <code>1/2 Rfrf : 1/2 rfrf</code>; vì cây <code>S(rfrf)</code> bị bất thụ đực và đã bị loại bỏ (không lấy), nên tập hợp cây hữu thụ <code>F₁</code> đem tự thụ phấn có kiểu gen thuần nhất <code>100% S(Rfrf)</code>!</li><li><b>Mở khóa 3 (Tự thụ phấn thể bào tử trên nền S):</b> Cây <code>S(Rfrf)</code> tự thụ phấn tạo nhân <code>1/4 RfRf : 2/4 Rfrf : 1/4 rfrf</code> gắn trong bào tương <code>S</code>, chốt ngay <code>1/4 = 25%</code> cây <code>S(rfrf)</code> bất thụ đực!</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Tách 2 kênh Bào tương × Nhân ★',
          title: 'Phân tách độc lập kênh truyền tế bào chất dòng mẹ và kênh phân ly alen nhân Mendel',
          bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Quy ước điều kiện biểu hiện kiểu hình CMS &amp; Xác định phép lai xuất phát):</b></p>
<ul>
  <li><b>Quy tắc tương tác Nhân – Tế bào chất:</b> Cây chỉ biểu hiện <b>bất thụ đực</b> khi hội tụ đồng thời hai điều kiện: mang tế bào chất <code>S</code> <i>và</i> có kiểu gen nhân đồng hợp lặn <code>rfrf</code> — ký hiệu <code>S(rfrf)</code>. Mọi tổ hợp khác gồm <code>S(RfRf)</code>, <code>S(Rfrf)</code> và <code>N(--)</code> đều hữu thụ đực bình thường.</li>
  <li><b>Cơ chế phục hồi thể bào tử:</b> Khả năng hữu thụ của hạt phấn do kiểu gen lưỡng bội của cây mang bao phấn quyết định, nên cây hữu thụ <code>S(Rfrf)</code> giảm phân tạo hai loại hạt phấn đơn bội <code>1/2 Rf : 1/2 rf</code> đều hữu thụ ngang nhau.</li>
  <li><b>Phép lai thế hệ xuất phát <code>P</code>:</b> Dòng mẹ bất thụ <code>♀ S(rfrf) ×</code> Dòng bố hữu thụ <code>♂ N(Rfrf)</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định tổ hợp đích cần tính tỉ lệ ở đời <code>F₂</code> duy nhất là <code>S(rfrf)</code>.</p>

<p><b>Bước 2 (Theo dõi kênh tế bào chất &amp; Kênh nhân ở F₁ để lọc riêng nhóm F₁ hữu thụ):</b></p>
<p>Trong thụ tinh ở thực vật hạt kín, tế bào trứng trong túi phôi cung cấp gần như toàn bộ tế bào chất (ti thể, lạp thể) cho hợp tử, còn tinh tử từ ống phấn chỉ đóng góp nhân đơn bội:</p>
<ul>
  <li><b>Kênh tế bào chất tại <code>F₁</code>:</b> Mẹ <code>P</code> mang bào tương <code>S</code> ⇒ <code>100%</code> hợp tử <code>F₁</code> mang bào tương <code>S</code>.</li>
  <li><b>Kênh gen nhân tại <code>F₁</code>:</b> Noãn mẹ cho <code>100% rf</code>; hạt phấn bố <code>Rfrf</code> cho <code>1/2 Rf : 1/2 rf</code> ⇒ tỉ lệ kiểu gen toàn bộ đời <code>F₁</code> là <code>1/2 S(Rfrf)</code> (hữu thụ đực) : <code>1/2 S(rfrf)</code> (bất thụ đực).</li>
</ul>
<p>Theo đề bài, nhà chọn giống chỉ lấy riêng các cây <b>hữu thụ đực ở <code>F₁</code></b> cho tự thụ phấn, nghĩa là loại bỏ hoàn toàn nhóm <code>S(rfrf)</code>. Tập hợp cây <code>F₁</code> tham gia tự thụ phấn có cấu trúc di truyền đồng nhất <code>100% S(Rfrf)</code>.</p>
<p>✅ <b>Chốt Bước 2:</b> Phép tự thụ phấn sinh ra nhóm <code>F₂</code> đang khảo sát chính là phép lai <code>♀ S(Rfrf) × ♂ S(Rfrf)</code>.</p>

<p><b>Bước 3 (Thiết lập phân ly ở F₂, Biến đổi đại số tuần tự &amp; Tính tỉ lệ % bất thụ đực):</b></p>
<p>Xét phép tự thụ phấn <code>♀ S(Rfrf) × ♂ S(Rfrf)</code> trên hai kênh di truyền:</p>
<div class="math-block">P<sub>bào tương F₂</sub>(S) = 100% = 1<br/>P<sub>nhân F₂</sub>(RfRf : Rfrf : rfrf) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> RfRf : <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> Rfrf : <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> rfrf<br/>P<sub>F₂</sub>[S(rfrf)] = P<sub>bào tương F₂</sub>(S) × P<sub>nhân F₂</sub>(rfrf) = 1 × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = 0,25 = 25%</div>
<p>Trong đó <code>3/4 = 75%</code> số cây <code>F₂</code> có kiểu gen <code>S(RfRf)</code> hoặc <code>S(Rfrf)</code> biểu hiện hữu thụ đực, còn đúng <code>1/4 = 25%</code> số cây <code>F₂</code> có kiểu gen <code>S(rfrf)</code> biểu hiện bất thụ đực.</p>
<p>✅ <b>Chốt Bước 3:</b> Tỉ lệ cây bất thụ đực ở đời <code>F₂</code> của nhóm cây trên chiếm đúng <code>25%</code>.</p>

<p><b>Bước 4 (Kiểm chứng tổng xác suất kiểu hình F₂ &amp; Ý nghĩa thực tiễn chọn giống 3 dòng):</b></p>
<p>Kiểm tra phân phối khép kín toàn bộ quần thể con <code>F₂</code>: <code>25% S(RfRf)</code> (hữu thụ thuần chủng) + <code>50% S(Rfrf)</code> (hữu thụ dị hợp) + <code>25% S(rfrf)</code> (bất thụ đực) = <code>100%</code>! Thực tế nông học cũng cho thấy vì sao nông dân không để hạt ngô lai thương phẩm <code>F₁</code> có kiểu gen <code>S(Rfrf)</code> làm giống sang vụ sau (<code>F₂</code>): ngoài hiện tượng phân ly giảm ưu thế lai, có tới <code>25%</code> số cây <code>F₂</code> bị bất thụ cờ gây thiếu phấn giảm năng suất! Vậy đáp số chính xác là <code>25%</code>.</p>`
        },
        {
          tab: 'Cách 2: Bảng Punnett giao tử có nhãn S',
          title: 'Lập ma trận Punnett 2 × 2 gắn trực tiếp nhãn bào tương vào giao tử cái và giao tử đực',
          bodyHtml: `<p><b>Bước 1 (Gắn nhãn bào tương tường minh cho từng loại giao tử ở thế hệ P và F₁):</b></p>
<p>Để triệt tiêu hoàn toàn nguy cơ quên trạng thái tế bào chất khi viết sơ đồ lai, ta ký hiệu mỗi noãn cái dưới dạng <code>S(alen)</code> hoặc <code>N(alen)</code> (mang bào tương), còn mỗi hạt phấn đực chỉ ký hiệu <code>(alen)</code> (không truyền bào tương). Ở phép lai <code>P: ♀ S(rfrf) × ♂ N(Rfrf)</code>, noãn mẹ chỉ tạo <code>1</code> loại <code>1,0 S(rf)</code>; hạt phấn bố tạo <code>0,5 (Rf)</code> và <code>0,5 (rf)</code>, kết hợp cho <code>0,5 S(Rfrf)</code> hữu thụ và <code>0,5 S(rfrf)</code> bất thụ.</p>
<p>✅ <b>Chốt Bước 1:</b> Loại bỏ cây bất thụ không có phấn tự thụ, cây làm bố mẹ cho <code>F₂</code> duy nhất là <code>S(Rfrf)</code>.</p>

<p><b>Bước 2 (Xác định véc-tơ giao tử cái và giao tử đực trên cùng một cây tự thụ S(Rfrf)):</b></p>
<p>Trên mỗi cây ngô lưỡng tính hữu thụ <code>S(Rfrf)</code> ở <code>F₁</code>:</p>
<ul>
  <li><b>Tại bắp ngô (cơ quan sinh sản cái):</b> Tế bào mẹ đại bào tử giảm phân tạo <code>2</code> loại noãn mang bào tương <code>S</code> với tần số bằng nhau: <code>0,5 S(Rf)</code> và <code>0,5 S(rf)</code>.</li>
  <li><b>Tại bông cờ (cơ quan sinh sản đực):</b> Tế bào mẹ tiểu bào tử giảm phân tạo <code>2</code> loại hạt phấn không truyền bào tương với tần số bằng nhau: <code>0,5 (Rf)</code> và <code>0,5 (rf)</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập hai tập giao tử độc lập <code>G<sub>♀</sub> = {0,5 S(Rf); 0,5 S(rf)}</code> và <code>G<sub>♂</sub> = {0,5 (Rf); 0,5 (rf)}</code>.</p>

<p><b>Bước 3 (Khai triển ma trận tổ hợp Punnett 4 ô đồng khả năng tại F₂):</b></p>
<p>Nhân tích Đề-các <code>G<sub>♀</sub> × G<sub>♂</sub></code> thu được đúng <code>4</code> ô tổ hợp hợp tử, mỗi ô có xác suất <code>0,5 × 0,5 = 0,25</code>:</p>
<div class="math-block">Ô (1,1): 0,5 S(Rf) × 0,5 (Rf) = 0,25 S(RfRf) ⟶ Hữu thụ đực<br/>Ô (1,2): 0,5 S(Rf) × 0,5 (rf) = 0,25 S(Rfrf) ⟶ Hữu thụ đực<br/>Ô (2,1): 0,5 S(rf) × 0,5 (Rf) = 0,25 S(Rfrf) ⟶ Hữu thụ đực<br/>Ô (2,2): 0,5 S(rf) × 0,5 (rf) = 0,25 S(rfrf) ⟶ Bất thụ đực</div>
<p>Chỉ duy nhất Ô <code>(2,2)</code> mang kiểu gen <code>S(rfrf)</code> gây bất thụ đực, chiếm tỉ lệ <code>0,25 = 25%</code>.</p>
<p>✅ <b>Chốt Bước 3:</b> Đếm trực tiếp trên bảng Punnett 4 ô xác nhận tỉ lệ bất thụ đực ở <code>F₂</code> bằng <code>25%</code>.</p>

<p><b>Bước 4 (Đối chiếu chéo với phép lai nghịch giả định &amp; Kết luận):</b></p>
<p>Phương pháp gắn nhãn bào tương ngay vào giao tử cái giúp thấy tức thì sự khác biệt nếu đổi vai trò bố mẹ ở <code>P</code>: nếu ở <code>P</code> lấy mẹ là <code>♀ N(rfrf)</code> thì mọi noãn đều mang nhãn <code>N(...)</code>, khiến cả <code>4</code> ô ở <code>F₂</code> đều mang nhãn <code>N(...)</code> và cho <code>0%</code> bất thụ đực! Nhờ nhãn <code>S(...)</code> đi suốt từ mẹ <code>P</code> xuống Ô <code>(2,2)</code>, kết quả <code>25%</code> được bảo chứng tuyệt đối.</p>`
        },
        {
          tab: 'Cách 3: Đại số tần số bể giao tử',
          title: 'Sử dụng tần số alen lặn q(rf) trong bể noãn và bể phấn của quần thể con F₁ sau chọn lọc',
          bodyHtml: `<p><b>Bước 1 (Mô hình hóa bài toán dưới góc nhìn chọn lọc kiểu hình trên quần thể F₁):</b></p>
<p>Ta coi toàn bộ đời <code>F₁</code> là một quần thể xuất phát gồm hai nhóm kiểu gen với tỉ lệ <code>0,50 S(Rfrf) + 0,50 S(rfrf) = 1,00</code>. Thao tác "lấy riêng các cây hữu thụ ở <code>F₁</code>" tương đương một bước <b>chọn lọc nhân tạo loại bỏ hoàn toàn kiểu hình bất thụ đực</b> trước khi sinh sản (hệ số thích nghi sinh sản của <code>S(rfrf)</code> trong thí nghiệm tự thụ bằng <code>w = 0</code>).</p>
<p>✅ <b>Chốt Bước 1:</b> Sau bước lọc, tần số kiểu gen <code>S(Rfrf)</code> trong nhóm bố mẹ sinh ra <code>F₂</code> được chuẩn hóa lại thành <code>0,50 ÷ 0,50 = 1,00</code> (<code>100%</code>).</p>

<p><b>Bước 2 (Tính tần số alen p(Rf) và q(rf) trong bể noãn và bể phấn của nhóm đã lọc):</b></p>
<p>Vì <code>100%</code> cá thể tham gia tự thụ đều có kiểu gen dị hợp <code>Rfrf</code> trên nền tế bào chất <code>S</code>, ta xác định tần số alen ở hai bể giao tử của mỗi cá thể:</p>
<div class="math-block">p<sub>noãn</sub>(Rf) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 0,50 &nbsp;;&nbsp; q<sub>noãn</sub>(rf) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 0,50<br/>p<sub>phấn</sub>(Rf) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 0,50 &nbsp;;&nbsp; q<sub>phấn</sub>(rf) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 0,50</div>
<p>✅ <b>Chốt Bước 2:</b> Cả bể noãn (mang bào tương <code>S</code>) và bể phấn hữu thụ đều có tần số alen lặn <code>q = 0,50</code>.</p>

<p><b>Bước 3 (Tính xác suất đồng hợp hóa alen lặn qua 1 thế hệ tự thụ F = 1/2):</b></p>
<p>Trong một thế hệ tự thụ phấn từ quần thể thuần nhất dị hợp tử <code>H₀ = 1</code>, độ dị hợp giảm một nửa còn <code>H₁ = 1/2 = 0,50</code>, phần đồng hợp tăng thêm <code>0,50</code> chia đều cho hai trạng thái đồng hợp trội <code>RfRf</code> (<code>0,25</code>) và đồng hợp lặn <code>rfrf</code> (<code>0,25</code>):</p>
<div class="math-block">f<sub>F₂</sub>[S(rfrf)] = q<sub>noãn</sub> × q<sub>phấn</sub> = 0,50 × 0,50 = 0,25 = 25%</div>
<p>✅ <b>Chốt Bước 3:</b> Đại số quần thể tự thụ cho kết quả đồng nhất <code>25%</code> cây bất thụ đực ở <code>F₂</code>.</p>

<p><b>Bước 4 (Mở rộng sức mạnh của Cách 3 cho quần thể giao phấn tự do &amp; Kết luận):</b></p>
<p>Ưu thế vượt trội của <b>Cách 3</b> tỏa sáng khi đề thi Olympiad đổi giả thiết từ <i>"lấy riêng cây hữu thụ tự thụ"</i> sang <i>"để toàn bộ ruộng F₁ gồm 1/2 S(Rfrf) + 1/2 S(rfrf) giao phấn tự do"</i>: khi đó bể phấn vẫn chỉ do cây hữu thụ <code>S(Rfrf)</code> đóng góp (<code>q<sub>phấn</sub> = 0,50</code>), nhưng bể noãn có cả cây bất thụ đực làm mẹ (<code>q<sub>noãn</sub> = 0,5×0,5 + 0,5×1 = 0,75</code>) cho ra <code>0,75 × 0,50 = 37,5%</code> bất thụ! Với bài toán tự thụ riêng nhóm hữu thụ ở đây, <code>q<sub>noãn</sub> = q<sub>phấn</sub> = 0,50</code> khẳng định chắc chắn đáp số <code>25%</code>.</p>`
        }
      ],
      finalAnswerHtml: `Ở đời <code>F₂</code> của nhóm cây hữu thụ <code>F₁</code> tự thụ phấn, tỉ lệ cây bất thụ đực <code>S(rfrf)</code> chiếm <code>25%</code>.`,
      answerCalcHtml: `<code>P: ♀ S(rfrf) × ♂ N(Rfrf) ⟶ F₁: 1/2 S(Rfrf) hữu thụ : 1/2 S(rfrf) bất thụ; chọn riêng cây hữu thụ S(Rfrf) tự thụ ⟶ F₂ có 100% bào tương S × 1/4 rfrf = 25% S(rfrf)</code>.`,
      answerVerifyHtml: `Kiểm chứng phân bố kiểu hình <code>F₂</code>: <code>25% S(RfRf) + 50% S(Rfrf) = 75%</code> hữu thụ đực và <code>25% S(rfrf)</code> bất thụ đực (tổng <code>100%</code>).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên lọc bỏ nhóm cây bất thụ S(rfrf) ở F₁ trước khi xét F₂):</b> Thí sinh tưởng cây bất thụ đực <code>S(rfrf)</code> cũng tự thụ phấn được (!), hoặc gộp nhầm <code>1/2 S(rfrf)</code> của <code>F₁</code> vào mẫu số làm lệch kết quả thành <code>12,5%</code> hoặc <code>37,5%</code>.</li><li><b>Bẫy 2 (Tưởng tế bào chất N của cây bố P truyền được cho một nửa đời con F₁):</b> Chia nhầm <code>1/2 S : 1/2 N</code> ở <code>F₁</code> rồi nhân <code>1/2 × 1/4</code> (dẫn tới đáp số sai <code>12,5%</code>).</li><li><b>Bẫy 3 (Đọc ngược câu hỏi sang tỉ lệ cây hữu thụ đực ở F₂):</b> Tính đúng <code>1/4 rfrf</code> nhưng vội điền tỉ lệ trội Mendel <code>75%</code>.</li></ul>`,
      mindsetHtml: `<p><b>Cốt lõi công nghệ hạt lai 3 dòng (A – B – R):</b> Trong sản xuất nông nghiệp, dòng bất thụ <code>S(rfrf)</code> là <b>dòng A</b>, dòng duy trì bất thụ <code>N(rfrf)</code> là <b>dòng B</b> (lai <code>♀A × ♂B ⟶ 100% A</code> để nhân giống dòng mẹ!), và dòng phục hồi <code>N(RfRf)</code> hoặc <code>S(RfRf)</code> là <b>dòng R</b> (lai <code>♀A × ♂R ⟶ 100% S(Rfrf)</code> hạt thương phẩm hữu thụ cho nông dân trồng lấy bắp!).</p>`,
      exam2: {
        title: 'Xác Suất Phân Ly Ngẫu Nhiên Lục Lạp Đột Biến Ở Cây Hoa Phấn (Mirabilis jalapa)',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP, Olympic Duyên Hải & BBO Anh Quốc',
        twistSummary: 'Mô hình hóa định lượng hiện tượng phân ly ngẫu nhiên các bào quan tế bào chất (vegetative segregation) trong nguyên phân hợp tử dị chất lạp thể bằng phân phối siêu bội.',
        vizTitle: 'Mô Hình Phân Chia Ngẫu Nhiên 10 Lục Lạp (6 Trắng : 4 Xanh) Ở Lần Nguyên Phân Đầu Tiên',
        vizGuideHtml: `Quan sát hợp tử cành lá đốm chứa hỗn hợp <code>6</code> lục lạp trắng và <code>4</code> lục lạp xanh phân bố ngẫu nhiên <code>5 – 5</code> về hai cực tế bào con đỉnh và tế bào con đáy.`,
        answerUnit: '',
        answerTolerance: { value: 1 / 42, relTol: 0.01, absTol: 0.0005 },
        answerPlaceholder: 'Nhập phân số tối giản a/b (ví dụ 1/42)...',
        acceptedAnswers: ['1/42', '0.0238', '0,0238'],
        statementHtml: `<p>Ở cây hoa phấn (<i>Mirabilis jalapa</i> — đối tượng thí nghiệm kinh điển của Carl Correns năm 1909), một hợp tử hình thành từ noãn trên cành lá đốm mang trạng thái dị chất lạp thể gồm đúng <code>6</code> lục lạp đột biến mất diệp lục (màu trắng) và <code>4</code> lục lạp bình thường (màu xanh). Khi hợp tử tiến hành lần nguyên phân đầu tiên tạo ra <code>2</code> tế bào phôi (gồm <code>1</code> tế bào con đỉnh sẽ phát triển thành chồi thân lá và <code>1</code> tế bào con đáy tạo dây treo phôi), giả sử <code>10</code> lục lạp nói trên (xét trước khi tự nhân đôi) phân chia hoàn toàn ngẫu nhiên và đồng đều sao cho mỗi tế bào con nhận đúng <code>5</code> lục lạp.</p><p>Tính xác suất (viết dưới dạng phân số tối giản <code>a/b</code>) để tế bào con đỉnh nhận cả <code>5</code> lục lạp đều là lục lạp đột biến màu trắng (tạo nên mầm chồi bạch tạng hoàn toàn).</p>`,
        hints: [
          `Tổng cộng có <code>6 + 4 = 10</code> lục lạp phân biệt được chia ngẫu nhiên lấy <code>5</code> chiếc đưa vào tế bào con đỉnh: số cách chọn không gian mẫu là tổ hợp <code>C(10, 5)</code>.`,
          `Để cả <code>5</code> lục lạp vào tế bào con đỉnh đều màu trắng, cả <code>5</code> chiếc phải được chọn từ nhóm <code>6</code> lục lạp trắng (và chọn <code>0</code> chiếc từ <code>4</code> lục lạp xanh): số cách thuận lợi là <code>C(6, 5) × C(4, 0)</code>.`,
          `Tính <code>C(10, 5) = 252</code> và <code>C(6, 5) = 6</code>, sau đó rút gọn phân số <code>6 / 252</code> về dạng tối giản!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao trên một cành lá đốm của cây hoa phấn lại có thể mọc ra những chồi con trắng tinh hoàn toàn, những chồi xanh mướt hoàn toàn bên cạnh những chồi vẫn đốm? Khác với nhiễm sắc thể trong nhân có tâm động gắn vào thoi vô sắc để chia đều chính xác từng cặp cromatit chị em, các bào quan như <b>lục lạp và ti thể không bám tâm động lên thoi phân bào</b> mà trôi tự do trong bào tương rồi chia ngẫu nhiên về hai tế bào con khi vách ngăn khép lại! Đây là bài toán <b>chọn mẫu không hoàn lại</b> (phân phối siêu bội), tuyệt đối không được dùng lũy thừa có hoàn lại <code>(6/10)⁵</code> vì mỗi lục lạp đã đi vào tế bào con đỉnh thì làm giảm ngay số lục lạp trắng còn lại trong hợp tử!</p><ol><li><b>Mở khóa 1 (Đếm không gian mẫu C(10, 5)):</b> Chọn ngẫu nhiên <code>5</code> lục lạp bất kỳ từ <code>10</code> lục lạp đưa về cực tế bào con đỉnh có <code>C(10, 5) = 252</code> cách đồng khả năng.</li><li><b>Mở khóa 2 (Đếm biến cố đồng chất trắng C(6, 5)):</b> Chọn cả <code>5</code> lục lạp từ đúng <code>6</code> lục lạp trắng có <code>C(6, 5) × C(4, 0) = 6 × 1 = 6</code> cách.</li><li><b>Mở khóa 3 (Rút gọn phân số tối giản):</b> Lập tỉ số <code>6 ÷ 252 = 1/42 ≈ 0,0238</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Nhận diện mô hình rút mẫu không hoàn lại &amp; Xác định không gian mẫu):</b></p>
<ul>
  <li><b>Thành phần bào quan trong hợp tử ban đầu:</b> Tổng số lục lạp trước phân chia là <code>N = 6 + 4 = 10</code> lục lạp (coi là <code>10</code> phần tử phân biệt trong không gian xác suất), gồm <code>M = 6</code> lục lạp đột biến trắng và <code>N − M = 4</code> lục lạp xanh bình thường.</li>
  <li><b>Quy tắc phân chia tế bào chất ở lần nguyên phân đầu:</b> Chia ngẫu nhiên đồng khả năng <code>10</code> lục lạp thành hai nhóm đều nhau: tế bào con đỉnh nhận đúng <code>k = 5</code> lục lạp, tế bào con đáy nhận <code>5</code> lục lạp còn lại.</li>
  <li><b>Biến cố cần tính xác suất (<code>A</code>):</b> Tế bào con đỉnh nhận toàn bộ <code>5</code> lục lạp đều là lục lạp đột biến trắng (<code>5</code> trắng + <code>0</code> xanh).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Bài toán tuân theo mô hình xác suất siêu bội (chọn không hoàn lại <code>5</code> phần tử từ tập <code>10</code> phần tử).</p>

<p><b>Bước 2 (Thiết lập công thức tổ hợp cho không gian mẫu |Ω| và biến cố thuận lợi |A|):</b></p>
<p>Số cách chọn ngẫu nhiên một tập con gồm <code>5</code> lục lạp bất kỳ trong tổng số <code>10</code> lục lạp để đưa vào tế bào con đỉnh là:</p>
<div class="math-block">|Ω| = C(10, 5) = <span class="m-frac"><span class="num">10!</span><span class="den">5! × 5!</span></span></div>
<p>Để biến cố <code>A</code> xảy ra, cả <code>5</code> lục lạp của tế bào con đỉnh phải được chọn từ nhóm <code>6</code> lục lạp trắng và có <code>0</code> lục lạp được chọn từ nhóm <code>4</code> lục lạp xanh:</p>
<div class="math-block">|A| = C(6, 5) × C(4, 0) &nbsp;⇒&nbsp; P(A) = <span class="m-frac"><span class="num">C(6, 5) × C(4, 0)</span><span class="den">C(10, 5)</span></span></div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức phân phối siêu bội chính xác <code>P(A) = [C(6, 5) × C(4, 0)] ÷ C(10, 5)</code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Rút gọn phân số tối giản):</b></p>
<p>Tính tường minh giá trị của từng số tổ hợp và rút gọn ước chung lớn nhất:</p>
<div class="math-block">|Ω| = <span class="m-frac"><span class="num">10 × 9 × 8 × 7 × 6</span><span class="den">5 × 4 × 3 × 2 × 1</span></span> = <span class="m-frac"><span class="num">30 240</span><span class="den">120</span></span> = 252 (cách)<br/>|A| = C(6, 5) × C(4, 0) = 6 × 1 = 6 (cách)<br/>P(A) = <span class="m-frac"><span class="num">6</span><span class="den">252</span></span> = <span class="m-frac"><span class="num">6 ÷ 6</span><span class="den">252 ÷ 6</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">42</span></span> &nbsp;(≈ 0,0238)</div>
<p>Khi biến cố này xảy ra, tế bào con đỉnh trở thành đồng chất lạp thể trắng (<code>5</code> trắng, <code>0</code> xanh) sinh chồi bạch tạng, còn tế bào con đáy mang hỗn hợp <code>1</code> trắng + <code>4</code> xanh.</p>
<p>✅ <b>Chốt Bước 3:</b> Xác suất để tế bào con đỉnh nhận cả <code>5</code> lục lạp trắng là <code>1/42</code>.</p>

<p><b>Bước 4 (Kiểm chứng tổng phân phối siêu bội trên mọi trạng thái có thể của tế bào đỉnh &amp; Kết luận):</b></p>
<p>Vì chỉ có <code>4</code> lục lạp xanh nên số lục lạp trắng <code>w</code> trong tế bào con đỉnh chỉ có thể nhận các giá trị <code>w ∈ {1, 2, 3, 4, 5}</code>: với <code>w = 1</code> có <code>C(6,1)·C(4,4) = 6×1 = 6</code> cách; <code>w = 2</code> có <code>C(6,2)·C(4,3) = 15×4 = 60</code> cách; <code>w = 3</code> có <code>C(6,3)·C(4,2) = 20×6 = 120</code> cách; <code>w = 4</code> có <code>C(6,4)·C(4,1) = 15×4 = 60</code> cách; <code>w = 5</code> có <code>C(6,5)·C(4,0) = 6×1 = 6</code> cách. Cộng toàn bộ: <code>6 + 60 + 120 + 60 + 6 = 252 = |Ω|</code> — khép kín 100%! Vậy đáp số tối giản là <code>1/42</code>.</p>`,
        secondWayTab: 'Cách 2: Nhân xác suất tuần tự 5 bước',
        secondWayTitle: 'Tính tích xác suất có điều kiện không hoàn lại khi điền lần lượt 5 vị trí lục lạp của tế bào đỉnh',
        secondWayHtml: `<p><b>Bước 1 (Mô hình hóa quá trình lấp đầy 5 vị trí lục lạp trong tế bào con đỉnh theo thứ tự):</b></p>
<p>Thay vì tính giai thừa tổ hợp, ta hình dung tế bào con đỉnh có <code>5</code> vị trí nhận lục lạp lần lượt từ lượt <code>1</code> đến lượt <code>5</code>. Ở lượt thứ nhất, xác suất chọn trúng lục lạp trắng là <code>6/10</code>; sau mỗi lượt chọn trúng lục lạp trắng, cả số lục lạp trắng còn lại lẫn tổng số lục lạp còn lại đều giảm đi <code>1</code> đơn vị.</p>

<p><b>Bước 2 (Nhân chuỗi 5 xác suất có điều kiện và giản ước chéo):</b></p>
<div class="math-block">P(A) = <span class="m-frac"><span class="num">6</span><span class="den">10</span></span> × <span class="m-frac"><span class="num">5</span><span class="den">9</span></span> × <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> × <span class="m-frac"><span class="num">3</span><span class="den">7</span></span> × <span class="m-frac"><span class="num">2</span><span class="den">6</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">5</span></span> × <span class="m-frac"><span class="num">5</span><span class="den">9</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × <span class="m-frac"><span class="num">3</span><span class="den">7</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">3 × 2 × 7</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">42</span></span></div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Cách 2 giản ước trực tiếp các thừa số nhỏ (<code>6</code> khử <code>6</code>, <code>5</code> khử <code>5</code>, <code>3×3</code> khử <code>9</code>, <code>4×2</code> khử <code>8</code>) cho phép tính nhẩm ra ngay <code>1 / (10 ÷ 2 × ... ) = 1/42</code> trong vòng 10 giây mà không cần máy tính cầm tay!</p>`,
        thirdWayTab: 'Cách 3: Đối ngẫu qua 4 lục lạp xanh',
        thirdWayTitle: 'Đổi góc nhìn đối ngẫu: định vị cả 4 lục lạp xanh rơi trọn vào 5 chỗ chứa của tế bào con đáy',
        thirdWayHtml: `<p><b>Bước 1 (Thiết lập biến cố tương đương trên nhóm bào quan thiểu số — 4 lục lạp xanh):</b></p>
<p>Tổng cộng hai tế bào con có <code>10</code> chỗ chứa lục lạp đồng vai trò (<code>5</code> chỗ thuộc tế bào con đỉnh và <code>5</code> chỗ thuộc tế bào con đáy). Biến cố <i>"tế bào con đỉnh chỉ chứa toàn lục lạp trắng"</i> tương đương logic <code>1 – 1</code> với biến cố <i>"cả <code>4</code> lục lạp xanh trong hợp tử đều phải rơi hết vào <code>5</code> chỗ chứa của tế bào con đáy"</i>!</p>

<p><b>Bước 2 (Đếm số cách xếp 4 lục lạp xanh vào 5 chỗ của tế bào đáy trên tổng 10 chỗ):</b></p>
<p>Số cách chọn <code>4</code> vị trí bất kỳ trong <code>10</code> vị trí cho <code>4</code> lục lạp xanh là <code>C(10, 4) = (10 × 9 × 8 × 7) ÷ 24 = 210</code> cách. Số cách chọn cả <code>4</code> vị trí đó nằm gọn trong <code>5</code> vị trí của tế bào con đáy là <code>C(5, 4) = 5</code> cách (khi đó <code>6</code> vị trí trống còn lại tự động điền <code>6</code> lục lạp trắng):</p>
<div class="math-block">P(A) = <span class="m-frac"><span class="num">C(5, 4)</span><span class="den">C(10, 4)</span></span> = <span class="m-frac"><span class="num">5</span><span class="den">210</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">42</span></span></div>

<p><b>Bước 3 (Giá trị tư duy Olympiad của Cách 3):</b> Kỹ thuật đổi sang đếm trên nhóm phần tử ít hơn (<code>4</code> xanh thay vì <code>6</code> trắng) giúp bậc tổ hợp giảm từ bậc <code>5</code> xuống bậc <code>4</code> với tử số cực gọn <code>C(5, 4) = 5</code>, cực kỳ sắc bén khi giải các bài phân ly plasmid đa bản sao ở IBO!</p>`,
        finalAnswerHtml: `Xác suất để tế bào con đỉnh nhận cả <code>5</code> lục lạp đều là lục lạp trắng bằng <code>1/42</code> (<code>≈ 0,0238</code>).`,
        answerCalcHtml: `<code>P = [C(6, 5) × C(4, 0)] ÷ C(10, 5) = (6 × 1) ÷ 252 = 1/42 ≈ 0,0238</code>.`,
        answerVerifyHtml: `Kiểm chứng bằng tích không hoàn lại: <code>(6/10) × (5/9) × (4/8) × (3/7) × (2/6) = 720 ÷ 30 240 = 1/42</code>; và đối ngẫu qua 4 lục lạp xanh về tế bào đáy: <code>C(5, 4) ÷ C(10, 4) = 5 ÷ 210 = 1/42</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Áp nhầm công thức nhị thức Newton rút mẫu CÓ hoàn lại):</b> Tính <code>(6/10)⁵ = (3/5)⁵ = 243 / 3125 ≈ 0,0778</code> — sai bản chất vật lý vì lục lạp không được "trả lại bể" trong cùng một lần chia!</li><li><b>Bẫy 2 (Nhân đôi kết quả thành 2/42 = 1/21 do nhầm vai trò hai tế bào con):</b> Đề chỉ định rõ đích là <b>tế bào con đỉnh</b> tạo chồi (không hỏi "một trong hai tế bào con bất kỳ"), nên chỉ có <code>6</code> cách chứ không nhân <code>2</code>!</li><li><b>Bẫy 3 (Tưởng tế bào con đỉnh có thể nhận toàn lục lạp xanh với xác suất đối xứng):</b> Ở hợp tử này chỉ có <code>4</code> lục lạp xanh nên xác suất tế bào đỉnh nhận cả <code>5</code> lục lạp xanh bằng đúng <code>0</code> (phải sang các lần nguyên phân sau khi lục lạp xanh nhân đôi mới tạo được dòng thuần xanh!).</li></ul>`
      },
      exam3: {
        title: 'Đột Biến ADN Ti Thể (mtDNA) Gây Bệnh Thị Giác Leber (LHON) & Độ Thấm Phụ Thuộc Giới Tính',
        exam: 'USABO Open Exam, Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN & Olympic 30/4',
        twistSummary: 'Kết hợp di truyền ti thể 100% theo dòng mẹ với hiện tượng độ thấm không hoàn toàn (incomplete penetrance) chênh lệch mạnh giữa nam (50%) và nữ (10%).',
        vizTitle: 'Phả Hệ Truyền Đột Biến mtDNA Theo Dòng Mẹ & Ngưỡng Độ Thấm Biểu Hiện Bệnh LHON',
        vizGuideHtml: `Theo dõi vòng ADN ti thể đột biến đồng chất từ trứng của mẹ truyền cho <code>100%</code> các con, sau đó phân nhánh xác suất giới tính và độ thấm lâm sàng ở nam so với nữ.`,
        answerUnit: '%',
        answerTolerance: { value: 25, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập xác suất % sinh con trai biểu hiện bệnh LHON...',
        acceptedAnswers: ['25', '25.0', '25,0'],
        statementHtml: `<p>Ở người, bệnh teo dây thần kinh thị giác di truyền Leber (<code>LHON</code> — gây suy giảm thị lực trung tâm cấp tính ở tuổi thanh thiếu niên) do đột biến điểm trên phân tử ADN ti thể (<code>mtDNA</code>) mã hóa tiểu đơn vị phức hệ <code>I</code> của chuỗi truyền electron hô hấp. Vì ti thể của tinh trùng bị hệ thống <i>ubiquitin</i> phân giải hoàn toàn sau khi xâm nhập vào trứng, <code>mtDNA</code> chỉ truyền <code>100%</code> theo dòng mẹ. Tuy nhiên, do ảnh hưởng bảo vệ của hormone estrogen lên ti thể võng mạc, độ thấm (<i>penetrance</i> — xác suất biểu hiện thành bệnh lâm sàng ở người mang <code>mtDNA</code> đột biến đồng chất) chỉ đạt <code>50%</code> ở nam giới và <code>10%</code> ở nữ giới.</p><p>Một người phụ nữ mang <code>mtDNA</code> đột biến đồng chất (<code>100%</code> bản sao <code>mtDNA</code> đều mang đột biến) kết hôn với một người đàn ông khỏe mạnh bình thường. Biết tỉ lệ sinh con trai : con gái là <code>1 : 1</code>; tính xác suất (theo <code>%</code>) để người con đầu lòng của cặp vợ chồng này vừa là <b>con trai</b> vừa <b>biểu hiện bệnh <code>LHON</code></b>.</p>`,
        hints: [
          `Vì người mẹ mang <code>mtDNA</code> đột biến đồng chất, xác suất đứa trẻ nhận bộ <code>mtDNA</code> đột biến từ trứng của mẹ là bao nhiêu phần trăm? (Chú ý người bố lành không đóng góp ti thể!).`,
          `Xác suất đứa con đầu lòng có giới tính nam (<code>XY</code>) là <code>1/2 = 50%</code>.`,
          `Trên điều kiện đã là con trai mang <code>mtDNA</code> đột biến, nhân tiếp với độ thấm biểu hiện bệnh ở nam giới (<code>50%</code>)!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Bệnh <code>LHON</code> là ca lâm sàng kinh điển nhất trong các đề thi USABO / IBO để phân biệt <b>di truyền ti thể có độ thấm chịu ảnh hưởng của giới tính</b> với <b>di truyền liên kết NST giới tính <code>X</code></b>! Trên phả hệ thực tế, bác sĩ thấy nam giới phát bệnh nhiều gấp <code>5</code> lần nữ giới nên rất dễ nhầm là gen lặn trên NST <code>X</code>; nhưng điểm khác biệt chí mạng là: nam giới bị bệnh <code>LHON</code> lấy vợ lành <b>không bao giờ truyền bệnh cho bất kỳ người con hay cháu ngoại nào</b> (<code>0%</code>), ngược lại mẹ mang <code>mtDNA</code> đột biến đồng chất truyền vật chất di truyền đột biến cho <b><code>100%</code> số con cả trai lẫn gái</b>! Việc không phải mọi bé trai đều phát bệnh là do <b>độ thấm (penetrance)</b> chỉ đạt <code>50%</code> chứ không phải do phân ly Mendel <code>1/2</code>!</p><ol><li><b>Mở khóa 1 (Xác suất di truyền mtDNA đột biến = 100%):</b> Mẹ mang đột biến đồng chất (<i>homoplasmy</i>) nên mọi tế bào trứng đều chứa <code>100% mtDNA</code> đột biến; tinh trùng của bố không đóng góp ti thể nên <code>P(mtDNA*) = 1,0</code>.</li><li><b>Mở khóa 2 (Xác suất giới tính nam = 50%):</b> Tinh trùng bố cho <code>1/2 X : 1/2 Y</code> độc lập hoàn toàn với ti thể mẹ ⇒ <code>P(Nam) = 0,50</code>.</li><li><b>Mở khóa 3 (Nhân độ thấm có điều kiện ở nam = 50%):</b> <code>P(Con trai bệnh) = 1,0 × 0,50 × 0,50 = 0,25 = 25%</code> (thông số độ thấm nữ <code>10%</code> là dữ kiện đối chứng không tham gia vào nhánh con trai!).</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác lập quy luật truyền ti thể &amp; Định nghĩa toán học của Độ thấm):</b></p>
<ul>
  <li><b>Trạng thái di truyền của bố mẹ:</b> Mẹ mang <code>mtDNA</code> đột biến đồng chất (mọi phân tử <code>mtDNA</code> trong bào tương noãn đều mang đột biến <code>mtDNA*</code>); bố khỏe mạnh mang <code>mtDNA</code> lành nhưng ti thể tinh trùng bị tiêu hủy hoàn toàn sau thụ tinh.</li>
  <li><b>Xác suất giới tính sơ sinh:</b> Tỉ lệ trai : gái là <code>1 : 1</code> ⇒ <code>P(Nam) = 0,50</code> và <code>P(Nữ) = 0,50</code>.</li>
  <li><b>Độ thấm lâm sàng theo giới (xác suất có điều kiện):</b> <code>P(Bệnh | Nam, mtDNA*) = 50% = 0,50</code>; <code>P(Bệnh | Nữ, mtDNA*) = 10% = 0,10</code>.</li>
  <li><b>Biến cố cần tính:</b> Sinh con đầu lòng là biến cố giao <code>E = (Nhận mtDNA*) ∩ (Nam) ∩ (Biểu hiện bệnh)</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Chuyển hóa thuật ngữ y học "độ thấm <code>50%</code> ở nam" thành xác suất có điều kiện <code>P(Bệnh | Nam, mtDNA*) = 0,50</code>.</p>

<p><b>Bước 2 (Thiết lập công thức nhân chuỗi xác suất có điều kiện 3 tầng):</b></p>
<p>Theo quy tắc nhân xác suất trong di truyền y học, xác suất của biến cố giao <code>E</code> được phân rã tuần tự qua ba tầng sinh học nối tiếp (nhận kiểu gen ti thể ⟶ xác lập giới tính NST ⟶ vượt ngưỡng biểu hiện kiểu hình bệnh lý):</p>
<div class="math-block">P(E) = P(mtDNA*) × P(Nam | mtDNA*) × P(Bệnh | Nam, mtDNA*)</div>
<p>Vì sự phân ly cặp NST giới tính <code>XY</code> trong giảm phân của bố hoàn toàn độc lập với ADN ti thể trong trứng của mẹ nên <code>P(Nam | mtDNA*) = P(Nam) = 1/2</code>.</p>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình xác suất <code>P(E) = P(mtDNA*) × P(Nam) × P(Bệnh | Nam, mtDNA*)</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Đổi sang đơn vị phần trăm):</b></p>
<p>Thay lần lượt <code>P(mtDNA*) = 100% = 1,0</code>, <code>P(Nam) = 50% = 0,50</code> và <code>P(Bệnh | Nam, mtDNA*) = 50% = 0,50</code> vào công thức ở Bước 2:</p>
<div class="math-block">P(E) = 1,0 × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × <span class="m-frac"><span class="num">50</span><span class="den">100</span></span> = 1,0 × 0,50 × 0,50 = 0,25 = 25%</div>
<p>Lưu ý rằng <code>25%</code> bé trai còn lại (<code>1,0 × 0,50 × 0,50 = 25%</code>) vẫn mang <code>100% mtDNA</code> đột biến nhưng không suy giảm thị lực (người lành mang đột biến ti thể không thấm).</p>
<p>✅ <b>Chốt Bước 3:</b> Xác suất sinh người con đầu lòng vừa là con trai vừa biểu hiện bệnh <code>LHON</code> bằng đúng <code>25%</code>.</p>

<p><b>Bước 4 (Kiểm chứng toàn bộ không gian mẫu 4 nhóm kiểu hình con &amp; Kết luận):</b></p>
<p>Ta kiểm tra tổng xác suất của cả <code>4</code> khả năng loại trừ nhau ở lần sinh đầu lòng: (1) Con trai biểu hiện bệnh: <code>50% × 50% = 25%</code>; (2) Con trai không biểu hiện bệnh: <code>50% × (100% − 50%) = 25%</code>; (3) Con gái biểu hiện bệnh: <code>50% × 10% = 5%</code>; (4) Con gái không biểu hiện bệnh: <code>50% × (100% − 10%) = 45%</code>. Tổng bốn nhóm bằng <code>25% + 25% + 5% + 45% = 100%</code> — khép kín tuyệt đối! Vậy đáp số chính xác là <code>25%</code>.</p>`,
        secondWayTab: 'Cách 2: Bảng phân hoạch 4 ô Giới × Độ thấm',
        secondWayTitle: 'Dựng ma trận xác suất liên hợp 2 × 2 giữa Giới tính và Trạng thái lâm sàng trên nền 100% mtDNA*',
        secondWayHtml: `<p><b>Bước 1 (Khóa nền kiểu gen 100% đồng chất và phân hoạch không gian con thành 4 miền):</b></p>
<p>Vì mọi người con của bà mẹ đồng chất đều nhận <code>100% mtDNA*</code>, không gian kết quả của một lần sinh được phân hoạch hoàn toàn bởi hai biến cố: Giới tính <code>{Nam: 0,50; Nữ: 0,50}</code> và Biểu hiện lâm sàng phụ thuộc giới.</p>

<p><b>Bước 2 (Tính trực tiếp cả 4 ô ma trận để kiểm soát cả nguy cơ chung toàn gia đình):</b></p>
<div class="math-block">Nhánh Nam (50%): &nbsp;P(Nam &amp; Bệnh) = 0,50 × 0,50 = 25% &nbsp;;&nbsp; P(Nam &amp; Lành) = 0,50 × 0,50 = 25%<br/>Nhánh Nữ (50%): &nbsp;&nbsp;P(Nữ &amp; Bệnh) = 0,50 × 0,10 = 5% &nbsp;&nbsp;;&nbsp; P(Nữ &amp; Lành) = 0,50 × 0,90 = 45%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Đọc trực tiếp ô <code>(Nam &amp; Bệnh)</code> cho ngay đáp số <code>25%</code>. Cách lập bảng 4 ô này còn giúp trả lời tức thì câu hỏi tư vấn di truyền mở rộng: tổng nguy cơ sinh con mắc bệnh <code>LHON</code> không phân biệt trai hay gái là <code>25% + 5% = 30%</code>, và nếu biết một người con đã phát bệnh thì xác suất người đó là nam lên tới <code>25% ÷ 30% = 5/6 ≈ 83,3%</code>!</p>`,
        thirdWayTab: 'Cách 3: Tần số tự nhiên đoàn hệ N = 200',
        thirdWayTitle: 'Phương pháp đoàn hệ tần số tự nhiên Gigerenzer dùng trong tư vấn di truyền lâm sàng',
        thirdWayHtml: `<p><b>Bước 1 (Quy chuẩn bài toán về đoàn hệ thống kê N = 200 ca sinh đầu lòng):</b></p>
<p>Trong dịch tễ học di truyền, để tránh nhầm lẫn giữa xác suất có điều kiện và xác suất giao, ta xét một đoàn hệ chuẩn gồm <code>N = 200</code> đứa trẻ đầu lòng sinh ra từ các cặp vợ chồng có mẹ đồng chất <code>mtDNA*</code> và bố lành.</p>

<p><b>Bước 2 (Sàng lọc số lượng cá thể qua từng cửa ải sinh học):</b></p>
<ul>
  <li><b>Cửa ải 1 (Di truyền ti thể dòng mẹ):</b> Cả <code>200</code> trẻ (<code>100%</code>) đều mang bộ <code>mtDNA*</code> đột biến.</li>
  <li><b>Cửa ải 2 (Phân ly giới tính 1 : 1):</b> Trong <code>200</code> trẻ có đúng <code>100</code> bé trai và <code>100</code> bé gái.</li>
  <li><b>Cửa ải 3 (Độ thấm lâm sàng):</b> Trong <code>100</code> bé trai mang <code>mtDNA*</code>, có <code>50% × 100 = 50</code> bé trai phát bệnh <code>LHON</code> (còn trong <code>100</code> bé gái chỉ có <code>10</code> bé gái phát bệnh).</li>
</ul>
<div class="math-block">P(Con trai bệnh LHON) = <span class="m-frac"><span class="num">50</span><span class="den">200</span></span> × 100% = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × 100% = 25%</div>

<p><b>Bước 3 (Ưu điểm thực chiến):</b> Biểu diễn bằng số đếm nguyên <code>50 / 200</code> giúp thí sinh không bao giờ mắc lỗi cộng nhầm hay quên chia đôi theo giới tính!</p>`,
        finalAnswerHtml: `Xác suất sinh con đầu lòng vừa là con trai vừa biểu hiện bệnh <code>LHON</code> là <code>25%</code>.`,
        answerCalcHtml: `<code>P = P(nhận mtDNA*) × P(Con trai) × P(Độ thấm ở nam) = 100% × 50% × 50% = 25%</code>.`,
        answerVerifyHtml: `Kiểm chứng 4 nhóm kiểu hình sơ sinh: <code>25%</code> trai bệnh + <code>25%</code> trai mang gen lành + <code>5%</code> gái bệnh + <code>45%</code> gái mang gen lành = <code>100%</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên nhân xác suất sinh con trai 1/2):</b> Đọc thấy độ thấm ở nam là <code>50%</code> liền điền ngay <code>50%</code> — đó là xác suất phát bệnh <i>khi đã biết siêu âm là bé trai</i>, còn đề hỏi xác suất sinh con đầu lòng vừa là trai vừa bị bệnh!</li><li><b>Bẫy 2 (Áp nhầm quy luật phân ly Mendel 1/2 cho ADN ti thể):</b> Tưởng mẹ truyền <code>mtDNA</code> đột biến với xác suất <code>1/2</code> nên tính <code>0,5 × 0,5 × 0,5 = 12,5%</code>.</li><li><b>Bẫy 3 (Cộng gộp cả nhánh con gái bị bệnh 5%):</b> Tính tổng xác suất sinh con bị bệnh <code>25% + 5% = 30%</code> mà quên điều kiện ràng buộc "vừa là con trai".</li></ul>`
      },
      exam4: {
        title: 'Hiệu Ứng Dòng Mẹ (Maternal Effect) Quy Định Chiều Xoắn Vỏ Ốc Limnaea peregra Tới Đời F₃',
        exam: 'IBO Quốc Tế, USABO Semifinal & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
        twistSummary: 'Phân biệt sắc bén Hiệu ứng dòng mẹ (do gen NHÂN của mẹ tạo mARN/protein đặt sẵn trong trứng, tuân theo Mendel nhưng trễ 1 thế hệ!) với Di truyền tế bào chất!',
        vizTitle: 'Định Lý Trễ Pha 1 Thế Hệ Của Chiều Xoắn Vỏ Ốc Limnaea peregra (P ⟶ F₁ ⟶ F₂ ⟶ F₃)',
        vizGuideHtml: `Đối chiếu song song hai hàng <b>Kiểu gen nhân</b> và <b>Kiểu hình chiều xoắn vỏ</b> qua <code>4</code> thế hệ liên tiếp để thấy kiểu hình của đời con luôn phản chiếu kiểu gen nhân của mẹ đẻ ra nó.`,
        answerUnit: '%',
        answerTolerance: { value: 75, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập tỉ lệ % ốc vỏ xoắn phải ở F₃...',
        acceptedAnswers: ['75', '75.0', '75,0'],
        statementHtml: `<p>Ở loài ốc nước ngọt lưỡng tính <i>Limnaea peregra</i> (nghiên cứu kinh điển của Boycott, Diver và Sturtevant), chiều xoắn của vỏ ốc do một cặp alen nằm trên nhiễm sắc thể thường trong nhân quy định (<code>D</code>: vỏ xoắn phải trội hoàn toàn so với <code>d</code>: vỏ xoắn trái), nhưng biểu hiện theo quy luật <b>hiệu ứng dòng mẹ</b> (<i>maternal effect</i>): chiều xoắn vỏ của một cá thể con không phụ thuộc vào kiểu gen nhân của chính nó mà do <b>kiểu gen nhân của cá thể mẹ</b> đã sinh ra trứng quy định (thông qua prôtêin <i>formin</i> do mẹ tổng hợp tích lũy sẵn trong bào tương trứng để định hướng góc nghiêng thoi phân bào ngay lần phân cắt phôi đầu tiên).</p><p>Tiến hành phép lai thuận giữa ốc mẹ thuần chủng vỏ xoắn trái <code>♀ dd</code> với ốc bố thuần chủng vỏ xoắn phải <code>♂ DD</code> thu được đời con <code>F₁</code>. Cho các cá thể <code>F₁</code> tự thụ tinh thu được đời <code>F₂</code>; sau đó cho từng cá thể <code>F₂</code> tự thụ tinh độc lập và đẻ ra các ổ trứng <code>F₃</code> có số lượng con bằng nhau. Hỏi ở đời <code>F₃</code>, ốc có kiểu hình <b>vỏ xoắn phải</b> chiếm bao nhiêu phần trăm (<code>%</code>)?</p>`,
        hints: [
          `Cẩn thận! Kiểu hình của <code>F₃</code> KHÔNG phụ thuộc vào tỉ lệ kiểu gen phức tạp ở <code>F₃</code>, mà chỉ phụ thuộc duy nhất vào <b>kiểu gen nhân của các cá thể mẹ ở thế hệ <code>F₂</code></b>!`,
          `Hãy xác định kiểu gen nhân của <code>F₁</code> từ phép lai <code>P: ♀ dd × ♂ DD</code> (<code>F₁</code> là <code>100% Dd</code>), rồi suy ra tỉ lệ kiểu gen nhân ở đời <code>F₂</code> khi <code>F₁</code> tự thụ tinh!`,
          `Ở <code>F₂</code> có tỉ lệ kiểu gen nhân <code>1/4 DD : 2/4 Dd : 1/4 dd</code>. Những cá thể mẹ <code>F₂</code> nào có mang alen trội <code>D</code> sẽ đẻ ra toàn bộ ổ con <code>F₃</code> vỏ xoắn phải?`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Hàng vạn thí sinh gặp bài toán ốc <i>Limnaea peregra</i> đã sa lầy vào việc tính tỉ lệ kiểu gen ở <code>F₃</code> (<code>3/8 DD : 2/8 Dd : 3/8 dd</code>) rồi kết luận sai lầm là <code>5/8 = 62,5%</code>! Tại sao sai? Vì dưới <b>hiệu ứng dòng mẹ (maternal effect)</b>, prôtêin định hướng trục phân cắt xoắn ốc (<i>spiral cleavage</i>) đã được tế bào nang trứng của <b>con ốc mẹ <code>F₂</code></b> phiên mã từ bộ gen nhân của mẹ <code>F₂</code> và bơm sẵn vào tế bào chất trứng trước khi thụ tinh! Hợp tử <code>F₃</code> lúc phân cắt thành phôi <code>2 – 4 – 8</code> tế bào còn chưa kịp kích hoạt bộ gen riêng của nó! Từ đó xuất hiện <b>Định lý Trễ Pha Một Thế Hệ</b> tuyệt đẹp: <i>Tỉ lệ kiểu hình ở thế hệ <code>F₃</code> bằng chính xác tỉ lệ kiểu hình Mendel dự kiến từ cấu trúc kiểu gen nhân của thế hệ mẹ <code>F₂</code>!</i></p><ol><li><b>Mở khóa 1 (Theo dõi kiểu gen nhân P ⟶ F₁ ⟶ F₂ theo đúng Mendel):</b> <code>P: ♀ dd × ♂ DD</code> tạo <code>F₁</code> có kiểu gen <code>100% Dd</code> (dù vỏ của <code>F₁</code> xoắn trái giống mẹ <code>dd</code>!). Khi <code>F₁ (Dd)</code> tự thụ tinh, kiểu gen nhân của <code>F₂</code> phân ly chuẩn <code>1/4 DD : 2/4 Dd : 1/4 dd</code> (còn vỏ của <code>F₂</code> lại <code>100%</code> xoắn phải do mẹ <code>F₁</code> là <code>Dd</code>!).</li><li><b>Mở khóa 2 (Ánh xạ kiểu gen mẹ F₂ sang kiểu hình con F₃):</b> Có <code>1/4 + 2/4 = 3/4</code> số cá thể mẹ <code>F₂</code> mang kiểu gen có alen trội (<code>DD</code> hoặc <code>Dd</code>) ⇒ đẻ ra các ổ trứng <code>F₃</code> có <code>100%</code> vỏ xoắn phải!</li><li><b>Mở khóa 3 (Kiểm tra bẫy tự thụ ở F₃):</b> Tuyệt đối không lấy tỉ lệ kiểu gen của chính <code>F₃</code> (<code>5/8 D- : 3/8 dd</code> — tỉ lệ đó phải đợi sang tận đời <code>F₄</code> mới biểu hiện ra kiểu hình vỏ!).</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Thiết lập quy tắc ánh xạ Hiệu ứng dòng mẹ &amp; Phân biệt với di truyền ngoài nhân):</b></p>
<ul>
  <li><b>Vị trí gen &amp; quan hệ trội lặn:</b> Gen nằm trên NST thường trong nhân tế bào (tuân theo quy luật phân ly Mendel khi giảm phân tạo giao tử); alen <code>D</code> (quy định tổng hợp nhân tố bào tương xoắn phải) trội hoàn toàn so với alen <code>d</code> (xoắn trái).</li>
  <li><b>Quy tắc biểu hiện kiểu hình Hiệu ứng dòng mẹ:</b> Mẹ có kiểu gen nhân <code>DD</code> hoặc <code>Dd</code> ⟶ <code>100%</code> con sinh ra có <b>vỏ xoắn phải</b> (bất kể kiểu gen của con là gì). Mẹ có kiểu gen nhân <code>dd</code> ⟶ <code>100%</code> con sinh ra có <b>vỏ xoắn trái</b>.</li>
  <li><b>Sơ đồ các thế hệ lai:</b> <code>P: ♀ dd × ♂ DD ⟶ F₁</code> tự thụ <code>⟶ F₂</code> từng cá thể tự thụ tạo các ổ trứng bằng nhau <code>⟶ F₃</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Muốn tìm tỉ lệ kiểu hình chiều xoắn vỏ của đời <code>F₃</code>, ta chỉ cần xác định chính xác phân bố kiểu gen nhân của thế hệ mẹ <code>F₂</code>.</p>

<p><b>Bước 2 (Xác định tuần tự cấu trúc kiểu gen nhân và kiểu hình từ P qua F₁ tới F₂):</b></p>
<p>Theo dõi song hành hai thông số (Kiểu gen nhân theo Mendel; Kiểu hình vỏ theo kiểu gen mẹ) qua từng thế hệ:</p>
<ul>
  <li><b>Từ <code>P</code> sang <code>F₁</code> (<code>♀ dd × ♂ DD</code>):</b> Trứng mẹ cho <code>100% d</code>, tinh trùng bố cho <code>100% D</code> ⇒ Kiểu gen nhân <code>F₁</code> là <code>100% Dd</code>. (Về kiểu hình, do mẹ <code>P</code> có kiểu gen <code>dd</code> nên <code>100%</code> ốc <code>F₁</code> có vỏ xoắn trái).</li>
  <li><b>Từ <code>F₁</code> sang <code>F₂</code> (<code>Dd × Dd</code> tự thụ tinh):</b> Dù có vỏ xoắn trái, ốc lưỡng tính <code>F₁</code> mang kiểu gen nhân <code>Dd</code> nên giảm phân tạo trứng <code>(1/2 D : 1/2 d)</code> và tinh trùng <code>(1/2 D : 1/2 d)</code> ⇒ Cấu trúc kiểu gen nhân của thế hệ <code>F₂</code> là:</li>
</ul>
<div class="math-block">KG(F₂) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> DD &nbsp;:&nbsp; <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> Dd &nbsp;:&nbsp; <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> dd</div>
<p><i>(Lưu ý thú vị: ở bản thân đời <code>F₂</code>, do mẹ <code>F₁</code> là <code>Dd</code> nên cả <code>100%</code> ốc <code>F₂</code> đều mang vỏ xoắn phải!).</i></p>
<p>✅ <b>Chốt Bước 2:</b> Quần thể các cá thể mẹ <code>F₂</code> trước khi đẻ trứng <code>F₃</code> gồm <code>25% DD</code>, <code>50% Dd</code> và <code>25% dd</code>.</p>

<p><b>Bước 3 (Tính tỉ lệ phần trăm ốc vỏ xoắn phải ở đời F₃ từ các ổ trứng bằng nhau của mẹ F₂):</b></p>
<p>Khi từng cá thể <code>F₂</code> tự thụ tinh độc lập tạo các ổ trứng <code>F₃</code> có quy mô bằng nhau, chiều xoắn vỏ của mỗi ổ trứng <code>F₃</code> được định đoạt hoàn toàn bởi kiểu gen nhân của cá thể <code>F₂</code> làm mẹ đẻ ra ổ đó:</p>
<div class="math-block">• Nhóm mẹ F₂ kiểu gen DD (chiếm 1/4 = 25%) ⟶ đẻ 100% con F₃ vỏ xoắn phải (đóng góp 25%)<br/>• Nhóm mẹ F₂ kiểu gen Dd (chiếm 2/4 = 50%) ⟶ đẻ 100% con F₃ vỏ xoắn phải (đóng góp 50%)<br/>• Nhóm mẹ F₂ kiểu gen dd (chiếm 1/4 = 25%) ⟶ đẻ 100% con F₃ vỏ xoắn trái (đóng góp 0% xoắn phải)<br/>⇒ %Ốc F₃ vỏ xoắn phải = 25% + 50% + 0% = 75%</div>
<p>✅ <b>Chốt Bước 3:</b> Ở đời <code>F₃</code>, ốc có kiểu hình vỏ xoắn phải chiếm đúng <code>75%</code> (và vỏ xoắn trái chiếm <code>25%</code>, tức phân ly <code>3 phải : 1 trái</code> xuất hiện trễ đúng <code>1</code> thế hệ ở <code>F₃</code> thay vì <code>F₂</code>!).</p>

<p><b>Bước 4 (Kiểm chứng chi tiết tới tận kiểu gen nhân của F₃ &amp; Kết luận):</b></p>
<p>Nếu tách chi tiết cả kiểu gen nhân bên trong <code>F₃</code>: ổ mẹ <code>DD</code> (<code>25%</code>) sinh <code>25% DD</code> (phải); ổ mẹ <code>Dd</code> (<code>50%</code>) tự thụ sinh <code>12,5% DD + 25% Dd + 12,5% dd</code> (cả <code>3</code> kiểu gen này đều có vỏ xoắn phải — tức có tới <code>12,5%</code> ốc <code>F₃</code> mang kiểu gen đồng hợp lặn <code>dd</code> nhưng vỏ vẫn xoắn phải!); ổ mẹ <code>dd</code> (<code>25%</code>) sinh <code>25% dd</code> (trái). Cộng lại: <code>(25% + 12,5% + 25% + 12,5%) phải + 25% trái = 75% phải + 25% trái = 100%</code>! Vậy đáp số chính xác là <code>75%</code>.</p>`,
        secondWayTab: 'Cách 2: Định lý Trễ Pha 1 Thế Hệ',
        secondWayTitle: 'Áp dụng ánh xạ trễ pha KH(F_k) = Biểu hiện trội–lặn của KG(F_{k−1}) cho chuỗi tự thụ bất kỳ',
        secondWayHtml: `<p><b>Bước 1 (Thiết lập bất biến trễ pha tổng quát cho Hiệu ứng dòng mẹ một gen hai alen):</b></p>
<p>Trong mọi hệ di truyền hiệu ứng dòng mẹ đơn gen <code>D &gt; d</code> khi các cá thể sinh sản có sức đẻ ngang nhau, tập hợp kiểu hình ở thế hệ thứ <code>k</code> là ảnh đồng cấu của tập hợp trạng thái trội – lặn kiểu gen nhân ở thế hệ <code>k − 1</code>: <code>%KH<sub>trội</sub>(F<sub>k</sub>) = %KG<sub>D−</sub>(F<sub>k−1</sub>)</code>.</p>

<p><b>Bước 2 (Áp dụng công thức tự thụ phấn Mendel tại thế hệ k − 1 = F₂):</b></p>
<p>Từ <code>F₁</code> có kiểu gen <code>100% Dd</code> (số thế hệ tự thụ tính từ <code>F₁</code> đến <code>F₂</code> là <code>n = 1</code>), tần số kiểu gen mang ít nhất một alen trội <code>D−</code> ở <code>F₂</code> là:</p>
<div class="math-block">%KG<sub>D−</sub>(F₂) = 1 − %KG<sub>dd</sub>(F₂) = 1 − <span class="m-frac"><span class="num">1 − (1/2)¹</span><span class="den">2</span></span> = 1 − <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = 75% &nbsp;⇒&nbsp; %KH<sub>phải</sub>(F₃) = 75%</div>

<p><b>Bước 3 (Mở rộng tức thì lên F₄, F₅...):</b> Nhờ công thức tổng quát này, nếu đề IBO hỏi tiếp tỉ lệ ốc xoắn phải ở <code>F₄</code> (tự thụ tiếp từ <code>F₃</code>, ứng với <code>n = 2</code> tại <code>F₃</code>), ta đọc ra ngay trong 3 giây: <code>1 − [1 − (1/2)²]/2 = 1 − 3/8 = 5/8 = 62,5%</code>!</p>`,
        thirdWayTab: 'Cách 3: Xác suất toàn phần Bayes',
        thirdWayTitle: 'Khai triển công thức xác suất toàn phần trên hệ đầy đủ 3 biến cố kiểu gen của cá thể mẹ F₂',
        thirdWayHtml: `<p><b>Bước 1 (Xây dựng hệ biến cố đầy đủ M₁, M₂, M₃ tại thế hệ mẹ F₂):</b></p>
<p>Chọn ngẫu nhiên <code>1</code> con ốc ở đời <code>F₃</code>. Gọi <code>M₁, M₂, M₃</code> lần lượt là biến cố con ốc <code>F₃</code> đó sinh ra từ mẹ <code>F₂</code> có kiểu gen <code>DD</code>, <code>Dd</code>, <code>dd</code>. Vì các ổ trứng bằng nhau và <code>F₂</code> có cấu trúc <code>1/4 DD : 2/4 Dd : 1/4 dd</code> nên <code>P(M₁) = 1/4</code>, <code>P(M₂) = 2/4</code>, <code>P(M₃) = 1/4</code> lập thành một hệ đầy đủ (<code>∑P(Mᵢ) = 1</code>).</p>

<p><b>Bước 2 (Nhân xác suất có điều kiện P(Phải | Mᵢ) theo định luật Bayes – Toàn phần):</b></p>
<p>Theo cơ chế đặt sẵn prôtêin <i>formin</i> trong bào tương trứng của mẹ: <code>P(Phải | M₁) = 1</code>, <code>P(Phải | M₂) = 1</code> và <code>P(Phải | M₃) = 0</code>:</p>
<div class="math-block">P(Phải ở F₃) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × 1 + <span class="m-frac"><span class="num">2</span><span class="den">4</span></span> × 1 + <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × 0 = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = 0,75 = 75%</div>

<p><b>Bước 3 (Ưu điểm phương pháp):</b> Lối viết xác suất toàn phần vẫn đúng ngay cả khi đề biến tướng cho <code>F₂</code> <b>giao phối ngẫu nhiên</b> thay vì tự thụ (vì trong giao phối ngẫu nhiên, xác suất chọn trúng trứng của mẹ <code>M₁, M₂, M₃</code> vẫn là <code>1/4, 2/4, 1/4</code> nên <code>F₃</code> vẫn có đúng <code>75%</code> vỏ xoắn phải!).</p>`,
        finalAnswerHtml: `Ở đời <code>F₃</code>, tỉ lệ ốc có kiểu hình vỏ xoắn phải chiếm <code>75%</code>.`,
        answerCalcHtml: `<code>P: ♀ dd × ♂ DD ⟶ F₁: 100% Dd (vỏ trái) ⟶ F₂ tự thụ có KG: 1/4 DD : 2/4 Dd : 1/4 dd (100% vỏ phải) ⟶ Mẹ F₂ có 3/4 D− đẻ ra F₃ có 75% vỏ xoắn phải</code>.`,
        answerVerifyHtml: `Kiểm chứng 3 nhóm ổ trứng <code>F₃</code>: <code>25%</code> từ mẹ <code>DD</code> (phải) + <code>50%</code> từ mẹ <code>Dd</code> (phải) + <code>25%</code> từ mẹ <code>dd</code> (trái) = <code>75%</code> xoắn phải : <code>25%</code> xoắn trái.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Tính tỉ lệ kiểu gen của chính đời F₃ rồi suy thẳng ra kiểu hình của F₃):</b> Tính <code>F₃</code> tự thụ có <code>3/8 DD : 2/8 Dd : 3/8 dd</code> rồi cộng <code>3/8 + 2/8 = 5/8 = 62,5%</code> — quên mất kiểu hình <code>F₃</code> do gen của mẹ <code>F₂</code> quyết định chứ không phải gen của <code>F₃</code>!</li><li><b>Bẫy 2 (Đánh đồng Hiệu ứng dòng mẹ với Di truyền tế bào chất mtDNA/lục lạp):</b> Tưởng mẹ đầu tiên <code>♀ dd</code> xoắn trái thì truyền mãi vỏ xoắn trái <code>100%</code> xuống <code>F₁, F₂, F₃</code> nên điền <code>0%</code> xoắn phải!</li><li><b>Bẫy 3 (Nhầm F₂ đã phân ly kiểu hình 3 : 1 như Mendel thường):</b> Ở <code>F₂</code> kiểu hình vẫn đồng tính <code>100%</code> xoắn phải; phải sang <code>F₃</code> tỉ lệ <code>3 : 1</code> (<code>75% : 25%</code>) mới lộ diện!</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 13 (ID 213): CỐ ĐỊNH ĐẠM RHIZOBIUM, PHÂN BÓN NPK, THỦY CANH HOAGLAND & ĐỊNH LUẬT LIEBIG
       ====================================================================== */
    {
      id: 213,
      grade: 2,
      domain: 'plant',
      curriculumRank: 13,
      traditions: ['vn', 'eu_cont', 'asia'],
      topic: 'Chuyên đề 13: Cố Định Đạm Rhizobium (16 ATP/N₂), Công Thức Phân Bón NPK, Thủy Canh Hoagland & Định Luật Tối Thiểu Liebig',
      shortTitle: 'Cố Định Đạm Rhizobium, Phân Bón NPK, Thủy Canh Hoagland & Định Luật Liebig',
      title: 'Chi Phí Năng Lượng ATP Của Phức Hệ Enzyme Nitrogenase Trong Nốt Sần Cây Họ Đậu',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, EOES Châu Âu & IJSO Quốc Tế',
      stars: 3,
      vizId: 'bio_213_npk_rhizobium',
      vizTitle: 'Mô Hình Sinh Hóa Nốt Sần Rhizobium (Leghemoglobin – Nitrogenase) & Thùng Gỗ Dinh Dưỡng Liebig',
      vizGuideHtml: `Quan sát dòng electron và sự thủy phân <code>16 ATP</code> bẻ gãy liên kết ba siêu bền <code>N≡N</code> trong môi trường vi hiếu khí của nốt sần rễ đậu, cùng bảng quy đổi khoáng <code>NPK – Hoagland</code>.`,
      answerUnit: 'mmol',
      answerTolerance: { value: 32, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập số mmol ATP tối thiểu tiêu tốn...',
      acceptedAnswers: ['32', '32.0', '32,0'],
      statementHtml: `<p>Trong nốt sần rễ cây họ Đậu, vi khuẩn cộng sinh <i>Rhizobium</i> sử dụng phức hệ enzyme <i>nitrogenase</i> (được bảo vệ khỏi sự bất hoạt của <code>O₂</code> tự do nhờ sắc tố đỏ <i>leghemoglobin</i>) để khử khí nitơ phân tử thành amôniac theo phương trình sinh hóa tổng quát:</p><div class="math-block">N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ</div><p>Để tổng hợp được <code>68,0 mg</code> <code>NH₃</code> (biết khối lượng mol phân tử của <code>NH₃</code> là <code>M = 17,0 g/mol</code>) cung cấp cho cây chủ tổng hợp axit amin, vi khuẩn nốt sần phải tiêu tốn tối thiểu bao nhiêu <code>mmol</code> <code>ATP</code> trực tiếp cho phản ứng trên?</p>`,
      hints: [
        `Sử dụng tương đương đơn vị cực gọn trong Hóa sinh: <code>M(NH₃) = 17,0 g/mol = 17,0 mg/mmol</code> để tính ngay số <code>mmol</code> <code>NH₃</code> trong <code>68,0 mg</code>!`,
        `Cẩn thận nhìn hệ số cân bằng trên phương trình: <code>16 ATP</code> tạo ra <b><code>2</code> phân tử <code>NH₃</code></b> (tức tỉ lệ mol <code>ATP : NH₃ = 16 : 2 = 8 : 1</code>, không phải <code>16 : 1</code>!).`,
        `Nhân số <code>mmol NH₃</code> vừa tìm được với hệ số hợp thức <code>8</code> để thu ngay số <code>mmol ATP</code>.`
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Phân tử khí nitơ <code>N≡N</code> chiếm tới ~<code>78%</code> khí quyển nhưng cây xanh hoàn toàn "chết đói đạm" giữa biển khí <code>N₂</code> vì liên kết ba cộng hóa trị <code>N≡N</code> có năng lượng liên kết cực lớn (<code>945 kJ/mol</code> — công nghiệp Haber–Bosch của loài người phải ép ở <code>450 °C</code> và <code>200 atm</code> mới bẻ gãy được!). Kỳ diệu thay, vi khuẩn <i>Rhizobium</i> bẻ gãy liên kết <code>N≡N</code> ngay ở nhiệt độ đất <code>25 °C, 1 atm</code> bằng cách trả một "hóa đơn năng lượng sinh học" đắt đỏ: cứ mỗi chu kỳ bơm <code>1</code> electron từ tiểu đơn vị <i>Fe-protein</i> sang <i>MoFe-protein</i> phải thủy phân đúng <code>2 ATP</code>; mà cơ chế xúc tác bắt buộc tiêu tốn <code>8 e⁻</code> (<code>6 e⁻</code> khử <code>N₂ ⟶ 2NH₃</code> kèm <code>2 e⁻</code> khử <code>2H⁺ ⟶ H₂</code> không thể tránh khỏi), dẫn tới tổng chi phí <code>8 × 2 = 16 ATP</code> cho <code>1</code> phân tử <code>N₂</code> (tức <b><code>8 ATP</code> cho <code>1</code> phân tử <code>NH₃</code></b>)!</p><ol><li><b>Mở khóa 1 (Đổi thẳng mg sang mmol không vòng qua lũy thừa 10⁻³):</b> Vì <code>1 g/mol = 1 mg/mmol</code>, lượng <code>68,0 mg NH₃</code> ứng với đúng <code>n(NH₃) = 68,0 ÷ 17,0 = 4,0 mmol</code>.</li><li><b>Mở khóa 2 (Tránh bẫy hệ số 2 trước NH₃):</b> Phương trình ghi <code>16 ATP ⟶ 2 NH₃</code> nên tỉ số hợp thức là <code>n(ATP) / n(NH₃) = 16 / 2 = 8</code> (ai quên chia <code>2</code> mà nhân thẳng <code>16</code> sẽ bị sai gấp đôi!).</li><li><b>Mở khóa 3 (Chốt lượng ATP theo mmol):</b> <code>n(ATP) = 8 × 4,0 = 32,0 mmol ATP</code>.</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Tỉ lệ milimol trực tiếp 8 : 1 ★',
          title: 'Sử dụng đồng nhất thứ nguyên mg/mmol và tỉ số hợp thức n(ATP) : n(NH₃) = 8 : 1',
          bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Chuẩn hóa đơn vị khối lượng mol vi lượng &amp; Đọc hệ số phương trình):</b></p>
<ul>
  <li><b>Khối lượng sản phẩm amôniac cần tổng hợp:</b> <code>m(NH₃) = 68,0 mg</code>.</li>
  <li><b>Khối lượng mol phân tử <code>NH₃</code> quy về thang milimol:</b> Vì cả tử số (<code>g ⟶ mg</code>) và mẫu số (<code>mol ⟶ mmol</code>) cùng nhân với <code>10³</code> nên tỉ số không đổi: <code>M(NH₃) = 17,0 g/mol = 17,0 mg/mmol</code>.</li>
  <li><b>Hệ số hợp thức trên phương trình <i>nitrogenase</i>:</b> Cứ tiêu tốn <code>16 mmol ATP</code> thì khử được <code>1 mmol N₂</code> và sinh ra đúng <code>2 mmol NH₃</code> (kèm <code>1 mmol H₂</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Đưa toàn bộ dữ liệu về hệ đơn vị tương hợp <code>(mg, mmol, mg/mmol)</code> trùng khớp đơn vị đích của đề bài.</p>

<p><b>Bước 2 (Thiết lập công thức tính số milimol NH₃ và hệ thức tỉ lệ hợp thức n(ATP)):</b></p>
<p>Từ phương trình phản ứng sinh hóa đã cân bằng <code>N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ</code>, ta lập hệ thức liên hệ số mol giữa chất tham gia <code>ATP</code> và sản phẩm <code>NH₃</code>:</p>
<div class="math-block">n(NH₃) = <span class="m-frac"><span class="num">m(NH₃)</span><span class="den">M(NH₃)</span></span> &nbsp;;&nbsp; <span class="m-frac"><span class="num">n(ATP)</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">n(NH₃)</span><span class="den">2</span></span> &nbsp;⇔&nbsp; n(ATP) = <span class="m-frac"><span class="num">16</span><span class="den">2</span></span> × n(NH₃) = 8 × n(NH₃)</div>
<p>Hệ số <code>8</code> mang ý nghĩa sinh hóa cốt lõi: để cố định tạo thành <code>1</code> phân tử <code>NH₃</code> từ khí quyển, phức hệ <i>nitrogenase</i> tiêu tốn tối thiểu <code>8</code> phân tử <code>ATP</code>.</p>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình chữ gọn sắc <code>n(ATP) = 8 × [m(NH₃) ÷ M(NH₃)]</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính kết quả kèm đơn vị):</b></p>
<p>Thay <code>m(NH₃) = 68,0 mg</code> và <code>M(NH₃) = 17,0 mg/mmol</code> vào các biểu thức ở Bước 2:</p>
<div class="math-block">n(NH₃) = <span class="m-frac"><span class="num">68,0 mg</span><span class="den">17,0 mg/mmol</span></span> = 4,0 (mmol)<br/>n(ATP) = 8 × 4,0 mmol = 32,0 (mmol)</div>
<p>✅ <b>Chốt Bước 3:</b> Lượng <code>ATP</code> tối thiểu vi khuẩn nốt sần tiêu tốn trực tiếp cho phản ứng trên là <code>32 mmol</code>.</p>

<p><b>Bước 4 (Kiểm chứng bảo toàn nguyên tố Nitơ, Cân bằng toàn bộ các chất trong phản ứng &amp; Kết luận):</b></p>
<p>Thay ngược <code>n(ATP) = 32 mmol</code> vào phương trình phản ứng: <code>32 ÷ 16 = 2,0 mmol N₂</code> (<code>56,0 mg N₂</code>) tác dụng với <code>16,0 mmol H⁺</code> và <code>16,0 mmol e⁻</code> cùng <code>32,0 mmol ATP</code> tạo ra đúng <code>2 × 2,0 = 4,0 mmol NH₃</code> (<code>4,0 × 17,0 = 68,0 mg NH₃</code>) và <code>2,0 mmol H₂</code> (<code>4,0 mg H₂</code>). Kiểm tra khối lượng nguyên tố Nitơ: trong <code>56,0 mg N₂</code> có <code>56,0 mg N</code>; trong <code>68,0 mg NH₃</code> có <code>68,0 × (14/17) = 56,0 mg N</code> — bảo toàn nguyên tử tuyệt đối 100%! Vậy đáp số chính xác là <code>32 mmol</code>.</p>`
        },
        {
          tab: 'Cách 2: Bảo toàn nguyên tử N & dòng 8e⁻',
          title: 'Truy qua lượng khí N₂ bị khử và cơ chế bơm electron (2 ATP cho mỗi 1 electron chuyển qua Fe-protein)',
          bodyHtml: `<p><b>Bước 1 (Áp dụng định luật bảo toàn nguyên tố Nitơ để tìm số milimol phân tử khí N₂ cần khử):</b></p>
<p>Mỗi phân tử khí <code>N₂</code> chứa <code>2</code> nguyên tử Nitơ, trong khi mỗi phân tử <code>NH₃</code> chỉ chứa <code>1</code> nguyên tử Nitơ. Do toàn bộ Nitơ trong <code>68,0 mg NH₃</code> đều bắt nguồn từ <code>N₂</code> nên số milimol phân tử <code>N₂</code> đã bị khử là:</p>
<div class="math-block">n(NH₃) = <span class="m-frac"><span class="num">68,0</span><span class="den">17,0</span></span> = 4,0 mmol &nbsp;⇒&nbsp; n(N₂) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × n(NH₃) = <span class="m-frac"><span class="num">4,0</span><span class="den">2</span></span> = 2,0 mmol N₂</div>
<p>✅ <b>Chốt Bước 1:</b> Vi khuẩn nốt sần đã khử chính xác <code>2,0 mmol</code> phân tử khí <code>N₂</code>.</p>

<p><b>Bước 2 (Phân tích cơ chế hóa sinh dòng electron qua tiểu đơn vị dinitrogenase reductase):</b></p>
<p>Xét số oxi hóa của Nitơ giảm từ <code>0</code> (trong <code>N₂</code>) xuống <code>−3</code> (trong <code>NH₃</code>) kèm phản ứng khử proton bắt buộc tại tâm đồng yếu tố <code>FeMo-co</code>:</p>
<ul>
  <li>Khử <code>1</code> phân tử <code>N₂</code> thành <code>2 NH₃</code> nhận <code>6 e⁻</code>; đồng thời tâm xúc tác bắt buộc khử <code>2 H⁺</code> thành <code>1 H₂</code> nhận thêm <code>2 e⁻</code> ⇒ tổng cộng cần chuyển <code>8 e⁻</code> cho mỗi phân tử <code>N₂</code>.</li>
  <li>Mỗi lần tiểu đơn vị đime <i>Fe-protein</i> chuyển <code>1 e⁻</code> sang <i>MoFe-protein</i> phải gắn và thủy phân đúng <code>2 ATP</code> để biến đổi cấu hình mở khóa thế khử ⇒ tiêu tốn <code>8 × 2 = 16 ATP</code> trên mỗi phân tử <code>N₂</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 2:</b> Định mức tiêu hao năng lượng trên cơ chất đầu vào là <code>16 mmol ATP / 1 mmol N₂</code>.</p>

<p><b>Bước 3 (Nhân lượng cơ chất N₂ với định mức 16 ATP/N₂):</b></p>
<div class="math-block">n(e⁻) = 8 × 2,0 mmol = 16,0 mmol e⁻ &nbsp;⇒&nbsp; n(ATP) = 2 × n(e⁻) = 16 × n(N₂) = 16 × 2,0 = 32 mmol</div>
<p>✅ <b>Chốt Bước 3:</b> Tổng lượng <code>ATP</code> tiêu tốn bằng <code>32 mmol</code>.</p>

<p><b>Bước 4 (Giá trị sinh lý học của Cách 2 &amp; Kết luận):</b></p>
<p>Cách giải theo dòng electron <code>n(e⁻) = 16,0 mmol</code> cho phép kết nối trực tiếp sang bài toán hô hấp của cây chủ họ Đậu: để cung cấp <code>16,0 mmol e⁻</code> (tức <code>8,0 mmol NADH/FADH₂</code> tương đương) kèm <code>32,0 mmol ATP</code>, cây đậu phải chuyển một lượng lớn saccarozơ từ lá qua mạch rây xuống nuôi nốt sần! Hai cách giải hội tụ hoàn toàn tại <code>32 mmol</code>.</p>`
        },
        {
          tab: 'Cách 3: Tỉ lệ khối lượng chuẩn SI (g – mol)',
          title: 'Quy đổi toàn bộ sang đơn vị chuẩn SI (gam và mol) rồi thiết lập tam suất khối lượng – số mol',
          bodyHtml: `<p><b>Bước 1 (Đổi khối lượng NH₃ về đơn vị gam chuẩn SI để khớp trực tiếp với M = 17,0 g/mol):</b></p>
<p>Với những thí sinh muốn tránh hoàn toàn việc suy luận đơn vị dẫn xuất <code>mg/mmol</code>, quy trình an toàn tuyệt đối là đổi mọi đại lượng đầu vào về hệ chuẩn <code>(gam, mol)</code> ngay từ đầu: biết <code>1 g = 1000 mg</code> nên <code>m(NH₃) = 68,0 mg = 68,0 × 10⁻³ g = 0,068 g</code>.</p>
<p>✅ <b>Chốt Bước 1:</b> Khối lượng amôniac theo đơn vị chuẩn là <code>m(NH₃) = 0,068 g</code>.</p>

<p><b>Bước 2 (Thiết lập dòng tỉ lệ hợp thức trực tiếp giữa khối lượng NH₃ tính bằng gam và số mol ATP):</b></p>
<p>Theo phương trình <code>N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ</code>, cứ tổng hợp được <code>2 mol NH₃</code> (có khối lượng <code>2 × 17,0 g = 34,0 g NH₃</code>) thì tiêu tốn đúng <code>16 mol ATP</code>:</p>
<div class="math-block">34,0 g NH₃ &nbsp;⟷&nbsp; 16 mol ATP<br/>0,068 g NH₃ &nbsp;⟷&nbsp; n(ATP) = <span class="m-frac"><span class="num">0,068 g × 16 mol</span><span class="den">34,0 g</span></span></div>
<p>✅ <b>Chốt Bước 2:</b> Lập tỉ thức tam suất một bước khử trực tiếp thứ nguyên gam (<code>g</code>).</p>

<p><b>Bước 3 (Rút gọn số học và đổi kết quả từ mol về mmol):</b></p>
<p>Nhận xét <code>68 ÷ 34 = 2</code> nên <code>0,068 ÷ 34,0 = 0,002</code>:</p>
<div class="math-block">n(ATP) = 0,002 × 16 = 0,032 mol = 0,032 × 1000 mmol = 32 mmol</div>
<p>✅ <b>Chốt Bước 3:</b> Đổi sang đơn vị đích <code>mmol</code> thu được chính xác <code>32 mmol ATP</code>.</p>

<p><b>Bước 4 (Ước lượng bậc độ lớn kiểm tra sai số dấu phẩy &amp; Kết luận):</b></p>
<p>Kiểm tra nhanh bậc độ lớn: <code>17 mg NH₃</code> là <code>1 mmol</code> cần <code>8 mmol ATP</code>; ở đây <code>68 mg</code> lớn gấp <code>4</code> lần <code>17 mg</code> nên lượng <code>ATP</code> bắt buộc phải bằng <code>4 × 8 = 32 mmol</code> (không thể là <code>0,032</code> hay <code>32 000</code>!). Ba phương pháp độc lập khóa chặt đáp số <code>32 mmol</code>.</p>`
        }
      ],
      finalAnswerHtml: `Vi khuẩn nốt sần <i>Rhizobium</i> tiêu tốn tối thiểu <code>32 mmol</code> <code>ATP</code> trực tiếp cho phản ứng tổng hợp <code>68,0 mg NH₃</code>.`,
      answerCalcHtml: `<code>n(NH₃) = 68,0 mg ÷ 17,0 mg/mmol = 4,0 mmol; từ 16 ATP ⟶ 2 NH₃ ⇒ n(ATP) = (16 ÷ 2) × 4,0 = 32 mmol</code>.`,
      answerVerifyHtml: `Kiểm chứng qua lượng <code>N₂</code>: <code>4,0 mmol NH₃</code> ứng với <code>2,0 mmol N₂</code> bị khử; nhân định mức <code>16 mmol ATP / 1 mmol N₂ = 32 mmol ATP</code>.`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên chia hệ số 2 đứng trước NH₃ trong phương trình):</b> Thấy số <code>16 ATP</code> liền nhân thẳng <code>n(ATP) = 16 × n(NH₃) = 16 × 4,0</code> (dẫn tới đáp số sai gấp đôi là <code>64 mmol</code>!).</li><li><b>Bẫy 2 (Nhầm học thuyết cũ không tính 2e⁻ khử H⁺ ⟶ H₂ nên dùng 12 ATP/N₂):</b> Một số tài liệu tóm tắt sơ lược bỏ quên sản phẩm phụ bắt buộc <code>H₂</code> nên lấy <code>6 ATP / NH₃ × 4,0 = 24 mmol</code> — trái với phương trình chuẩn đề đã cho rõ <code>16 ATP ⟶ 2 NH₃</code>!</li><li><b>Bẫy 3 (Nhầm khối lượng mol của NH₃ = 17 với N₂ = 28 hoặc NH₄⁺ = 18):</b> Chia <code>68,0 ÷ 28</code> hoặc quên đổi <code>0,032 mol</code> ra <code>32 mmol</code>.</li></ul>`,
      mindsetHtml: `<p><b>Tái chế năng lượng nhờ enzyme Uptake Hydrogenase (Hup⁺):</b> Nhiều chủng <i>Rhizobium</i> ưu tú có thêm enzyme <i>hydrogenase</i> thu hồi lại chính phân tử khí <code>H₂</code> vừa thoát ra ở phản ứng trên để oxy hóa sinh lại ~<code>2–3 ATP</code>, giúp tăng năng suất hạt đậu tương thêm <code>10–15%</code>!</p>`,
      exam2: {
        title: 'Định Lượng Khối Lượng Phân Bón Hỗn Hợp NPK 16–16–8 Theo Nhu Cầu Đạm Nguyên Chất',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP, KHTN & IJSO Thực Hành Nông Hóa',
        twistSummary: 'Giải mã quy ước thương phẩm 3 chỉ số trên bao phân NPK (%N – %P₂O₅ – %K₂O) để tính ngược lượng phân bón tổng thể cần rải cho 1 ha cây trồng.',
        vizTitle: 'Bản Đồ Quy Đổi Thành Phần Dinh Dưỡng Phân Hỗn Hợp NPK 16–16–8 Trên 1 Hecta Ngô',
        vizGuideHtml: `Quan sát tỷ trọng khối lượng <code>16% N</code>, <code>16% P₂O₅</code>, <code>8% K₂O</code> và <code>60%</code> chất nền mang trong mỗi bao phân <code>NPK 16–16–8</code> để cân đối liều bón thực địa.`,
        answerUnit: 'kg',
        answerTolerance: { value: 150, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập khối lượng phân NPK 16–16–8 cần dùng (kg)...',
        acceptedAnswers: ['150'],
        statementHtml: `<p>Trên bao bì của một loại phân bón khoáng hỗn hợp thương phẩm ghi ký hiệu tiêu chuẩn nông hóa <code>NPK 16–16–8</code>, trong đó con số đầu tiên cho biết phân chứa đúng <code>16%</code> khối lượng là nguyên tố đạm (<code>N</code>) nguyên chất (hai con số tiếp theo lần lượt biểu thị <code>16% P₂O₅</code> hữu hiệu và <code>8% K₂O</code> hòa tan). Trong đợt bón thúc giai đoạn xoáy nõn cho <code>1 ha</code> ruộng ngô lai, quy trình kỹ thuật yêu cầu cung cấp đúng <code>24,0 kg</code> nguyên tố đạm <code>N</code> nguyên chất hoàn toàn từ loại phân hỗn hợp này.</p><p>Tính khối lượng phân bón <code>NPK 16–16–8</code> (theo đơn vị <code>kg</code>) mà người nông dân cần cân sử dụng cho <code>1 ha</code> ruộng ngô đó.</p>`,
        hints: [
          `Chỉ số đầu tiên trong <code>NPK 16–16–8</code> khẳng định: cứ trong <code>100 kg</code> phân bón thương phẩm thì có đúng <code>16 kg</code> nguyên tố <code>N</code> nguyên chất!`,
          `Hai chỉ số <code>16% P₂O₅</code> và <code>8% K₂O</code> đi kèm là thông tin nhãn mác phân bón (không cộng gộp vào phần trăm của đạm <code>N</code>!).`,
          `Lập phương trình bảo toàn khối lượng nguyên tố Nitơ: <code>16% × m<sub>phân</sub> = 24,0 kg</code> rồi giải tìm <code>m<sub>phân</sub></code>.`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong Sinh lý thực vật ứng dụng và Nông hóa học quốc tế, cây trồng không thể hấp thu "cả hạt phân thương phẩm" mà rễ cây chỉ hấp thu các ion khoáng hòa tan (<code>NH₄⁺, NO₃⁻, H₂PO₄⁻, K⁺</code>). Vì phân bón luôn chứa các gốc đối ion và chất phụ gia chống vón cục, ngành phân bón toàn cầu quy ước bộ <code>3</code> chỉ số chuẩn trên vỏ bao là <b><code>%N – %P₂O₅ – %K₂O</code> theo khối lượng</b>. Sai lầm phổ biến nhất của thí sinh mới làm quen là cộng cả ba số <code>16 + 16 + 8 = 40%</code> rồi chia <code>24 ÷ 0,40</code>, hoặc nhân xuôi <code>24 × 16%</code> thay vì chia ngược! Hãy nắm chắc: <code>24,0 kg N</code> là phần tinh chất <code>16%</code> nằm bên trong khối phân tổng <code>m<sub>phân</sub></code> lớn hơn nhiều!</p><ol><li><b>Mở khóa 1 (Đọc chuẩn chỉ số đạm %N = 16%):</b> Trong tổng khối lượng phân <code>m<sub>phân</sub></code> đem bón, nguyên tố <code>N</code> chiếm đúng tỷ phần khối lượng <code>w<sub>N</sub> = 16% = 0,16</code>.</li><li><b>Mở khóa 2 (Giải bài toán ngược từ lượng N mục tiêu):</b> Ta cần <code>m<sub>N</sub> = 24,0 kg</code>, nên tổng lượng phân phải rải là <code>m<sub>phân</sub> = m<sub>N</sub> ÷ w<sub>N</sub> = 24,0 ÷ 0,16 = 150 kg</code>.</li><li><b>Mở khóa 3 (Kiểm tra hợp lý thực tế đồng ruộng):</b> Khối lượng phân thương phẩm (<code>150 kg</code>, vừa tròn <code>3</code> bao phân <code>50 kg</code>) bắt buộc phải lớn hơn khối lượng đạm nguyên chất (<code>24,0 kg</code>)!</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Giải mã ký hiệu nhãn phân bón NPK &amp; Tách dữ kiện trọng tâm):</b></p>
<ul>
  <li><b>Nhãn phân bón hỗn hợp <code>NPK 16–16–8</code>:</b> Tỷ lệ phần trăm khối lượng nguyên tố đạm nguyên chất trong phân là <code>w<sub>N</sub> = 16% = 0,16</code> (hai thông số <code>w(P₂O₅) = 16%</code> và <code>w(K₂O) = 8%</code> cho biết lượng lân và kali đi kèm, không ảnh hưởng đến phép tính khối lượng đạm <code>N</code>).</li>
  <li><b>Định mức dinh dưỡng đạm yêu cầu trên <code>1 ha</code>:</b> <code>m<sub>N</sub> = 24,0 kg</code> nguyên tố <code>N</code> nguyên chất.</li>
  <li><b>Đại lượng cần tìm:</b> Khối lượng phân thương phẩm <code>m<sub>phân</sub></code> (đơn vị <code>kg</code>) cần sử dụng.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định quan hệ thành phần khối lượng <code>w<sub>N</sub> = 0,16</code> và lượng đạm đích <code>m<sub>N</sub> = 24,0 kg</code>.</p>

<p><b>Bước 2 (Thiết lập phương trình bảo toàn khối lượng nguyên tố dinh dưỡng N):</b></p>
<p>Toàn bộ <code>24,0 kg</code> nguyên tố <code>N</code> cung cấp cho ruộng ngô trong đợt bón thúc đều nằm trong lượng phân <code>m<sub>phân</sub></code> đem bón, tuân theo công thức nồng độ phần trăm khối lượng:</p>
<div class="math-block">m<sub>N</sub> = w<sub>N</sub> × m<sub>phân</sub> = <span class="m-frac"><span class="num">%N</span><span class="den">100%</span></span> × m<sub>phân</sub> &nbsp;⇔&nbsp; m<sub>phân</sub> = <span class="m-frac"><span class="num">m<sub>N</sub> × 100</span><span class="den">%N</span></span></div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức nghịch đảo tìm lượng phân thương phẩm <code>m<sub>phân</sub> = (m<sub>N</sub> × 100) ÷ 16</code>.</p>

<p><b>Bước 3 (Biến đổi số học tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay <code>m<sub>N</sub> = 24,0 kg</code> và <code>%N = 16</code> vào phương trình vừa lập (rút gọn tử và mẫu cho ước chung <code>8</code> để tính nhẩm chính xác tuyệt đối):</p>
<div class="math-block">m<sub>phân</sub> = <span class="m-frac"><span class="num">24,0 × 100</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">(24,0 ÷ 8) × 100</span><span class="den">16 ÷ 8</span></span> = <span class="m-frac"><span class="num">3,0 × 100</span><span class="den">2</span></span> = 3,0 × 50 = 150 (kg)</div>
<p>✅ <b>Chốt Bước 3:</b> Khối lượng phân hỗn hợp <code>NPK 16–16–8</code> cần dùng cho <code>1 ha</code> ngô là <code>150 kg</code>.</p>

<p><b>Bước 4 (Thử lại xuôi chiều &amp; Kiểm tra đồng thời lượng Lân – Kali đi kèm):</b></p>
<p>Thử lại xuôi chiều: khi rải <code>150 kg</code> phân <code>NPK 16–16–8</code> xuống <code>1 ha</code> ruộng ngô, lượng đạm nguyên chất cung cấp là <code>150 × 16% = 24,0 kg N</code> (khớp 100% yêu cầu đề bài!), đồng thời ruộng ngô còn nhận thêm <code>150 × 16% = 24,0 kg P₂O₅</code> và <code>150 × 8% = 12,0 kg K₂O</code>. Vậy đáp số chính xác là <code>150 kg</code>.</p>`,
        secondWayTab: 'Cách 2: Quy đổi theo bao phân chuẩn 50 kg',
        secondWayTitle: 'Phương pháp tính nhẩm thực địa theo đơn vị bao phân thương phẩm chuẩn 50 kg của kỹ sư nông nghiệp',
        secondWayHtml: `<p><b>Bước 1 (Tính hàm lượng đạm nguyên chất chứa trong 1 bao phân tiêu chuẩn 50 kg):</b></p>
<p>Ngoài thực địa sản xuất nông nghiệp Việt Nam và châu Á, phân khoáng <code>NPK 16–16–8</code> được đóng quy chuẩn mỗi bao <code>50 kg</code>. Vì hàm lượng <code>N</code> là <code>16%</code> (tức <code>16 kg N / 100 kg</code> phân), nên mỗi bao <code>50 kg</code> chứa đúng một nửa con số đó: <code>m<sub>N (1 bao)</sub> = 16 ÷ 2 = 8,0 kg N / bao</code>.</p>

<p><b>Bước 2 (Tìm số bao phân cần xuất kho rồi nhân ngược với 50 kg/bao):</b></p>
<div class="math-block">N<sub>bao</sub> = <span class="m-frac"><span class="num">24,0 kg N</span><span class="den">8,0 kg N/bao</span></span> = 3 (bao) &nbsp;⇒&nbsp; m<sub>phân</sub> = 3 bao × 50 kg/bao = 150 kg</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Cách quy về bao <code>50 kg</code> (<code>8 kg N/bao</code>) biến phép chia số thập phân <code>24 ÷ 0,16</code> thành phép chia bảng cửu chương <code>24 ÷ 8 = 3</code> bao, không bao giờ sai dấu phẩy!</p>`,
        thirdWayTab: 'Cách 3: Hệ số nhân nông hóa k = 6,25',
        thirdWayTitle: 'Sử dụng hệ số quy đổi nghịch đảo (Fertilizer Conversion Factor) k_N = 100 / (%N)',
        thirdWayHtml: `<p><b>Bước 1 (Xác định hệ số nhân phân bón trên mỗi 1 kg nguyên tố N nguyên chất):</b></p>
<p>Trong sổ tay Nông hóa học, mỗi loại phân đạm được đặc trưng bởi <b>hệ số nhân quy đổi</b> <code>k<sub>N</sub></code> cho biết cần bao nhiêu kilôgam phân thương phẩm để cung cấp đúng <code>1,0 kg N</code> nguyên chất (ví dụ urê <code>46% N</code> có <code>k = 2,17</code>; phân <code>NPK 16–16–8</code> có <code>k<sub>N</sub> = 100 ÷ 16 = 25/4 = 6,25 kg phân / kg N</code>).</p>

<p><b>Bước 2 (Nhân định mức đạm yêu cầu với hệ số quy đổi k_N = 6,25):</b></p>
<div class="math-block">m<sub>phân</sub> = m<sub>N</sub> × k<sub>N</sub> = 24,0 × 6,25 = 24,0 × <span class="m-frac"><span class="num">25</span><span class="den">4</span></span> = 6,0 × 25 = 150 kg</div>

<p><b>Bước 3 (Ưu điểm mở rộng):</b> Khi lập bảng phối trộn nhiều loại phân bón cho hàng chục lô thí nghiệm có liều <code>N</code> khác nhau (<code>20, 24, 32, 40 kg N/ha</code>), kỹ sư chỉ cần nhân thẳng dãy số đó với hằng số <code>6,25</code> trong một thao tác!</p>`,
        finalAnswerHtml: `Cần sử dụng <code>150 kg</code> phân hỗn hợp <code>NPK 16–16–8</code> cho <code>1 ha</code> ngô.`,
        answerCalcHtml: `<code>m<sub>phân</sub> = m<sub>N</sub> ÷ 16% = 24,0 ÷ 0,16 = 150 kg</code>.`,
        answerVerifyHtml: `Kiểm chứng: <code>150 kg</code> phân chứa <code>150 × 0,16 = 24,0 kg N</code> nguyên chất (tương đương <code>3</code> bao phân <code>50 kg</code>, mỗi bao chứa <code>8,0 kg N</code>).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Nhân xuôi 24,0 × 16% thay vì chia cho 16%):</b> Tính <code>24,0 × 0,16 = 3,84 kg</code> — vô lý ngay về mặt vật lý vì <code>3,84 kg</code> phân hỗn hợp không thể nào chứa tới <code>24,0 kg</code> đạm bên trong!</li><li><b>Bẫy 2 (Cộng gộp cả 3 chỉ số 16 + 16 + 8 = 40%):</b> Chia nhầm <code>24,0 ÷ 0,40 = 60 kg</code> (gộp nhầm cả <code>P₂O₅</code> và <code>K₂O</code> thành đạm <code>N</code>!).</li><li><b>Bẫy 3 (Nhân thêm hệ số khối lượng mol của NO₃⁻ hoặc urê):</b> Chỉ số đầu tiên trên bao <code>NPK</code> đã được nhà sản xuất quy sẵn về nguyên tố <code>N</code> nguyên chất (<code>16% N</code>), tuyệt đối không nhân chia thêm hệ số phân tử khối nào nữa!</li></ul>`
      },
      exam3: {
        title: 'Pha Chế Dung Dịch Dinh Dưỡng Thủy Canh Hoagland Chuẩn Theo Nồng Độ Milimol (mM)',
        exam: 'IBO Thực Hành Sinh Lý Thực Vật, EOES Châu Âu & Đề Chuyên Sinh KHTN',
        twistSummary: 'Rèn kỹ năng tính toán pha chế dung dịch muối khoáng đa lượng KNO₃ (nguồn kép K⁺ và NO₃⁻) từ nồng độ mM sang khối lượng cân chính xác theo gam.',
        vizTitle: 'Bình Pha Chế 50,0 L Dung Dịch Thủy Canh Hoagland & Phân Ly Ion K⁺ – NO₃⁻',
        vizGuideHtml: `Theo dõi quá trình cân muối tinh khiết <code>KNO₃ (M = 101 g/mol)</code> hòa tan vào bồn thủy canh <code>50,0 L</code> để đạt nồng độ sinh lý tối ưu <code>5,0 mM</code> cho hệ rễ rau ăn lá.`,
        answerUnit: 'g',
        answerTolerance: { value: 25.25, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng KNO₃ tinh khiết cần cân (g)...',
        acceptedAnswers: ['25.25', '25,25'],
        statementHtml: `<p>Dung dịch dinh dưỡng Hoagland (do Dennis R. Hoagland và Daniel I. Arnon thiết lập tại Đại học California) là môi trường thủy canh tiêu chuẩn phổ biến nhất thế giới trong nghiên cứu dinh dưỡng khoáng thực vật. Trong công thức Hoagland nguyên bản (<code>1×</code>), muối kali nitrat <code>KNO₃</code> (khối lượng mol phân tử <code>M = 101 g/mol</code>) đóng vai trò cung cấp đồng thời hai nguyên tố đa lượng thiết yếu là Kali (<code>K⁺</code>) và Nitơ dạng nitrat (<code>NO₃⁻</code>) ở nồng độ đúng bằng <code>5,0 mM</code> (<code>1 mM = 10⁻³ mol/L = 1 mmol/L</code>).</p><p>Để pha chế một bồn chứa <code>V = 50,0 L</code> dung dịch thủy canh Hoagland đạt nồng độ <code>KNO₃</code> đúng <code>5,0 mM</code>, kỹ thuật viên cần cân hòa tan bao nhiêu gam (<code>g</code>) muối <code>KNO₃</code> tinh khiết khan?</p>`,
        hints: [
          `Đổi nồng độ <code>C = 5,0 mM</code> về đơn vị <code>mol/L</code>: <code>C = 5,0 × 10⁻³ mol/L = 0,005 mol/L</code>.`,
          `Tính tổng số mol <code>KNO₃</code> cần có trong bồn <code>V = 50,0 L</code> theo công thức <code>n = C × V</code>.`,
          `Nhân số mol <code>n</code> với khối lượng mol <code>M = 101 g/mol</code> để thu khối lượng muối tinh khiết theo gam (<code>g</code>)!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong phòng thí nghiệm Sinh lý thực vật và nhà màng thủy canh công nghệ cao, nồng độ muối khoáng không bao giờ pha ước chừng mà luôn khống chế ở thang <b>milimol/lít (<code>mM</code>)</b> đối với nguyên tố đa lượng và <b>micromol/lít (<code>μM</code>)</b> đối với nguyên tố vi lượng — bởi vì thế nước thẩm thấu của dung dịch rễ (<code>Ψ<sub>s</sub> = −iCRT</code>) phụ thuộc trực tiếp vào tổng nồng độ mol các ion hòa tan! Nếu kỹ thuật viên nhầm <code>5,0 mM</code> thành <code>5,0 M</code> (lệch <code>1000</code> lần!), dung dịch sẽ ưu trương khủng khiếp rút cạn nước làm co nguyên sinh chết rễ toàn bộ bồn rau ngay lập tức!</p><ol><li><b>Mở khóa 1 (Kiểm soát chặt tiền tố mili m = 10⁻³):</b> <code>C = 5,0 mM = 5,0 × 10⁻³ mol/L = 0,005 mol/L</code>.</li><li><b>Mở khóa 2 (Tính số mol KNO₃ trong 50,0 L):</b> <code>n(KNO₃) = 0,005 mol/L × 50,0 L = 0,250 mol</code> (tức <code>1/4 mol</code> hay <code>250 mmol</code>).</li><li><b>Mở khóa 3 (Nhân khối lượng mol M = 101 g/mol):</b> <code>m = 0,250 × 101 = 101 ÷ 4 = 25,25 g</code> — lấy trọn đủ <code>2</code> chữ số thập phân chính xác trên cân phân tích kỹ thuật!</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Quy đổi đơn vị nồng độ milimol/lít về mol/lít &amp; Kiểm tra độ tinh khiết):</b></p>
<ul>
  <li><b>Thể tích dung dịch thủy canh cần pha:</b> <code>V = 50,0 L</code>.</li>
  <li><b>Nồng độ mol yêu cầu của <code>KNO₃</code>:</b> <code>C = 5,0 mM = 5,0 mmol/L = 5,0 × 10⁻³ mol/L = 0,005 mol/L</code>.</li>
  <li><b>Khối lượng mol phân tử muối khan tinh khiết <code>KNO₃</code>:</b> <code>M = 39 + 14 + 3 × 16 = 101 g/mol</code> (muối <code>KNO₃</code> không ngậm nước kết tinh).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Chuẩn hóa đồng bộ các đại lượng về hệ đơn vị <code>(L, mol/L, g/mol)</code> để khử thứ nguyên trực tiếp ra gam (<code>g</code>).</p>

<p><b>Bước 2 (Thiết lập công thức tính số mol chất tan và khối lượng muối cần cân):</b></p>
<p>Áp dụng định nghĩa nồng độ mol thể tích <code>C = n ÷ V</code> kết hợp hệ thức khối lượng mol <code>m = n × M</code>:</p>
<div class="math-block">n(KNO₃) = C × V &nbsp;⇒&nbsp; m(KNO₃) = n(KNO₃) × M = C × V × M</div>
<p>Kiểm tra thứ nguyên vế phải: <code>(mol / L) × L × (g / mol) = g</code> (hoàn toàn khớp đơn vị đích!).</p>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức gộp tường minh <code>m(KNO₃) = C × V × M</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính giá trị thập phân chính xác):</b></p>
<p>Thay <code>C = 5,0 × 10⁻³ mol/L</code>, <code>V = 50,0 L</code> và <code>M = 101 g/mol</code> vào biểu thức vừa lập:</p>
<div class="math-block">n(KNO₃) = (5,0 × 10⁻³ mol/L) × 50,0 L = 250 × 10⁻³ mol = 0,250 mol = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> mol<br/>m(KNO₃) = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> mol × 101 g/mol = <span class="m-frac"><span class="num">101</span><span class="den">4</span></span> g = 25,25 (g)</div>
<p>✅ <b>Chốt Bước 3:</b> Khối lượng <code>KNO₃</code> tinh khiết cần cân hòa tan để pha đủ <code>50,0 L</code> dung dịch là <code>25,25 g</code>.</p>

<p><b>Bước 4 (Kiểm chứng ngược nồng độ ion K⁺, NO₃⁻ và nồng độ ppm đạm nitrat &amp; Kết luận):</b></p>
<p>Thử lại: hòa tan <code>25,25 g KNO₃</code> cho <code>25,25 ÷ 101 = 0,25 mol = 250 mmol</code> trong <code>50,0 L</code>, tạo nồng độ <code>250 mmol ÷ 50,0 L = 5,0 mmol/L = 5,0 mM</code> (khớp 100%!). Khi điện ly hoàn toàn <code>KNO₃ ⟶ K⁺ + NO₃⁻</code>, dung dịch cung cấp <code>[K⁺] = 5,0 mM</code> (<code>195 mg K/L</code>) và <code>[NO₃⁻] = 5,0 mM</code> (<code>70 mg N/L</code> — ngưỡng chuẩn kinh điển của môi trường Hoagland!). Vậy đáp số chính xác là <code>25,25 g</code>.</p>`,
        secondWayTab: 'Cách 2: Tính qua mmol và mg',
        secondWayTitle: 'Giữ nguyên nồng độ mmol/L nhân thể tích ra mmol rồi đổi từ miligam sang gam ở bước cuối',
        secondWayHtml: `<p><b>Bước 1 (Tính tổng số milimol KNO₃ trực tiếp từ mM = mmol/L):</b></p>
<p>Vì định nghĩa <code>1 mM = 1 mmol/L</code>, ta không cần dùng số thập phân <code>0,005</code> mà nhân trực tiếp hai số nguyên: tổng lượng chất tan trong <code>50,0 L</code> là <code>n = 5,0 mmol/L × 50,0 L = 250 mmol KNO₃</code>.</p>

<p><b>Bước 2 (Sử dụng M = 101 mg/mmol rồi chia 1000 đổi sang gam):</b></p>
<div class="math-block">m(KNO₃) = 250 mmol × 101 mg/mmol = 25 250 mg = <span class="m-frac"><span class="num">25 250</span><span class="den">1000</span></span> g = 25,25 g</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Cách 2 chỉ thao tác trên các số nguyên dương (<code>5 × 50 = 250</code>; <code>250 × 101 = 25 250</code>) và dịch dấu phẩy sang trái <code>3</code> hàng ở bước cuối cùng, rất thuận tiện khi tính nhẩm không máy tính!</p>`,
        thirdWayTab: 'Cách 3: Quy trình Stock 1,0 M chuẩn lab',
        thirdWayTitle: 'Tính qua thể tích dung dịch mẹ (Stock solution 1,0 M = 101 g/L) trong quy trình thực hành Hoagland',
        thirdWayHtml: `<p><b>Bước 1 (Thiết lập hệ số pha loãng từ dung dịch mẹ KNO₃ 1,0 M chuẩn của phòng thí nghiệm):</b></p>
<p>Trong quy trình chuẩn của Hoagland &amp; Arnon, phòng thí nghiệm luôn pha sẵn chai dung dịch gốc (<i>stock solution</i>) <code>KNO₃</code> nồng độ <code>C₀ = 1,0 M = 1000 mM</code> (chứa <code>101 g KNO₃</code> trong mỗi <code>1,0 L</code> stock). Để pha xuống nồng độ làm việc <code>C₁ = 5,0 mM</code>, hệ số pha loãng là <code>F = C₀ ÷ C₁ = 1000 ÷ 5,0 = 200</code> lần (tức hút <code>5,0 mL</code> stock cho mỗi <code>1,0 L</code> nước tưới).</p>

<p><b>Bước 2 (Tính thể tích stock cần cho 50,0 L và suy ra khối lượng muối trong phần stock đó):</b></p>
<div class="math-block">V<sub>stock</sub> = <span class="m-frac"><span class="num">50,0 L</span><span class="den">200</span></span> = 0,250 L &nbsp;⇒&nbsp; m(KNO₃) = V<sub>stock</sub> × 101 g/L = 0,250 × 101 = 25,25 g</div>

<p><b>Bước 3 (Giá trị thực hành IBO):</b> Nắm vững quy tắc "<code>5 mL</code> stock <code>1 M</code> cho mỗi <code>1 L</code> môi trường = <code>5 mM</code>" giúp thí sinh làm bài thi thực hành Sinh lý thực vật IBO nhanh gấp đôi!</p>`,
        finalAnswerHtml: `Cần cân hòa tan đúng <code>25,25 g</code> muối <code>KNO₃</code> tinh khiết.`,
        answerCalcHtml: `<code>n(KNO₃) = 5,0 × 10⁻³ mol/L × 50,0 L = 0,250 mol ⇒ m(KNO₃) = 0,250 mol × 101 g/mol = 25,25 g</code>.`,
        answerVerifyHtml: `Kiểm chứng: <code>25,25 g ÷ 101 g/mol = 0,250 mol = 250 mmol</code>; chia cho <code>50,0 L</code> đạt đúng nồng độ <code>5,0 mmol/L = 5,0 mM</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên đổi đơn vị mM sang M nên nhân thẳng 5,0 × 50,0 × 101):</b> Dẫn tới kết quả khổng lồ sai 1000 lần là <code>25 250 g</code> (<code>25,25 kg</code> muối cho bể <code>50 L</code>!).</li><li><b>Bẫy 2 (Tính sai khối lượng mol phân tử của KNO₃):</b> Nhầm nguyên tử khối Kali <code>K = 39</code> thành <code>40</code> (ra <code>M = 102 ⟶ 25,5 g</code>) hoặc nhầm <code>KNO₂</code> có <code>M = 85</code> (ra <code>21,25 g</code>).</li><li><b>Bẫy 3 (Làm tròn cụt mất phần thập phân .25):</b> Ghi <code>25 g</code> sẽ vượt ngoài sai số cân hóa chất chuẩn (<code>absTol = 0,05 g</code>) vì <code>101 ÷ 4 = 25,25</code> là số thập phân hữu hạn chính xác!</li></ul>`
      },
      exam4: {
        title: 'Định Luật Tối Thiểu Liebig (Thùng Gỗ Dinh Dưỡng) Xác Định Trần Năng Suất Lúa',
        exam: 'EOES Châu Âu, BBO Anh Quốc & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
        twistSummary: 'Áp dụng nguyên lý nhân tố giới hạn sinh thái – dinh dưỡng khoáng của Justus von Liebig: năng suất thực tế bị khóa cứng bởi nguyên tố thiếu hụt tương đối mạnh nhất (P = 65%), không phải trung bình cộng của N, P, K!',
        vizTitle: 'Mô Hình Thùng Gỗ Justus von Liebig Với 3 Thanh Đa Lượng N (90%) – P (65%) – K (85%)',
        vizGuideHtml: `Quan sát mực nước năng suất lúa dâng lên trong thùng gỗ Liebig và tràn ra ngay tại đỉnh thanh gỗ thấp nhất (<code>Photpho = 65%</code> trần tiềm năng <code>8,0 tấn/ha</code>).`,
        answerUnit: 'tấn/ha',
        answerTolerance: { value: 5.2, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập năng suất lúa tối đa thu được (tấn/ha)...',
        acceptedAnswers: ['5.2', '5,2', '5.20'],
        statementHtml: `<p>Theo <b>định luật tối thiểu Liebig</b> (<i>Liebig's Law of the Minimum</i>) trong dinh dưỡng khoáng thực vật, tốc độ sinh trưởng và năng suất thu hoạch của cây trồng không bị quyết định bởi tổng lượng các chất dinh dưỡng dư thừa mà bị khống chế nghiêm ngặt bởi <b>nguyên tố khoáng thiết yếu nào đang ở mức đáp ứng thấp nhất</b> so với nhu cầu sinh lý của cây. Xét một giống lúa cao sản trồng trong điều kiện ánh sáng, nhiệt độ, nước tưới và vi lượng tối ưu có năng suất tiềm năng tối đa đạt <code>Y<sub>max</sub> = 8,0 tấn/ha</code>. Kết quả phân tích nông hóa tầng đất mặt cho thấy nguồn đạm (<code>N</code>) khả dụng đáp ứng được <code>90%</code> nhu cầu tối đa, nguồn lân (<code>P</code>) khả dụng chỉ đáp ứng được <code>65%</code> nhu cầu tối đa, và nguồn kali (<code>K</code>) khả dụng đáp ứng được <code>85%</code> nhu cầu tối đa.</p><p>Nếu người nông dân không bón bổ sung thêm phân lân (<code>P</code>), năng suất lúa tối đa có thể thu hoạch được trên cánh đồng này là bao nhiêu <code>tấn/ha</code>?</p>`,
        hints: [
          `Vì mỗi nguyên tố khoáng thiết yếu đảm nhận chức năng hóa sinh riêng biệt không thể thay thế cho nhau (<code>P</code> cấu tạo <code>ATP</code>, <code>ADN/ARN</code>, màng photpholipit), tuyệt đối KHÔNG được lấy trung bình cộng hay nhân tích <code>3</code> tỉ lệ phần trăm!`,
          `Hãy tìm giá trị nhỏ nhất (thanh gỗ thấp nhất của thùng Liebig) trong tập mức đáp ứng <code>{90%; 65%; 85%}</code>.`,
          `Nhân trần năng suất tiềm năng <code>Y<sub>max</sub> = 8,0 tấn/ha</code> với tỉ lệ của nguyên tố giới hạn thấp nhất (<code>65%</code>)!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao một nguyên tố khoáng thiết yếu này dù dư thừa (như <code>N = 90%</code>, <code>K = 85%</code>) lại hoàn toàn <b>không thể bù đắp</b> cho sự thiếu hụt của nguyên tố thiết yếu kia (<code>P = 65%</code>)? Tiêu chuẩn thứ ba về tính thiết yếu của nguyên tố khoáng (Arnon &amp; Stout, 1939) chỉ rõ: nguyên tố Photpho trực tiếp lắp vào khung đường–photphat của <code>ADN, ARN</code>, liên kết cao năng của <code>ATP, NADPH</code> và lớp kép <i>photpholipit</i> màng tế bào — không một nguyên tử Nitơ hay Kali nào có thể lắp thay vào vị trí nguyên tử Photpho trong phân tử <code>ATP</code>! Do đó, khi nguồn <code>P</code> cạn kiệt ở ngưỡng <code>65%</code> sinh khối tối đa, quá trình phân chia tế bào hạt thóc buộc phải dừng lại tại đúng ngưỡng <code>65% × Y<sub>max</sub></code>, hình thành mô hình <b>Chiếc thùng gỗ ghép thanh của Justus von Liebig (1840)</b>!</p><ol><li><b>Mở khóa 1 (Loại bỏ ngay bẫy trung bình cộng và bẫy nhân xác suất):</b> Không lấy <code>(90% + 65% + 85%) ÷ 3 = 80%</code> và càng không nhân <code>0,90 × 0,65 × 0,85 = 49,7%</code>!</li><li><b>Mở khóa 2 (Xác định nhân tố giới hạn sinh trưởng):</b> So sánh <code>f<sub>P</sub> = 65% &lt; f<sub>K</sub> = 85% &lt; f<sub>N</sub> = 90% &lt; 100%</code> ⇒ Photpho (<code>P</code>) là nhân tố giới hạn duy nhất quyết định trần năng suất.</li><li><b>Mở khóa 3 (Tính năng suất trần thực tế):</b> <code>Y = 8,0 × 65% = 8,0 × 0,65 = 5,2 tấn/ha</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác lập điều kiện áp dụng Định luật tối thiểu Liebig &amp; Liệt kê mức đáp ứng):</b></p>
<ul>
  <li><b>Năng suất tiềm năng tối đa khi mọi nhân tố đạt <code>100%</code>:</b> <code>Y<sub>max</sub> = 8,0 tấn/ha</code>.</li>
  <li><b>Mức đáp ứng tương đối của từng nguyên tố đa lượng trong đất:</b> Đạm <code>f<sub>N</sub> = 90% = 0,90</code>; Lân <code>f<sub>P</sub> = 65% = 0,65</code>; Kali <code>f<sub>K</sub> = 85% = 0,85</code>; các nhân tố ngoại cảnh và vi lượng khác đạt <code>f<sub>khác</sub> = 100% = 1,00</code>.</li>
  <li><b>Cơ sở sinh lý thực vật:</b> Ba nguyên tố <code>N, P, K</code> là các nguyên tố khoáng thiết yếu độc lập về vai trò cấu trúc và xúc tác hóa sinh nên không thể thay thế lẫn nhau.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mô hình hóa năng suất theo hàm cực tiểu Liebig trên tập các tỷ lệ đáp ứng nhu cầu khoáng.</p>

<p><b>Bước 2 (Thiết lập biểu thức toán học của Định luật tối thiểu Liebig &amp; Xác định nhân tố giới hạn):</b></p>
<p>Theo định luật tối thiểu Liebig mở rộng cho năng suất cây trồng, năng suất tối đa thực thu <code>Y</code> tỷ lệ tuyến tính với mức đáp ứng của nhân tố khan hiếm tương đối nhất:</p>
<div class="math-block">f<sub>min</sub> = min(f<sub>N</sub>, f<sub>P</sub>, f<sub>K</sub>, f<sub>khác</sub>) &nbsp;⇒&nbsp; Y = Y<sub>max</sub> × f<sub>min</sub></div>
<p>So sánh trực tiếp các tỷ lệ đáp ứng hiện có trên ruộng lúa: <code>0,65 &lt; 0,85 &lt; 0,90 &lt; 1,00</code> ⇒ Nguyên tố Lân (<code>P</code>) chính là <b>nhân tố giới hạn</b> với <code>f<sub>min</sub> = f<sub>P</sub> = 0,65</code> (<code>65%</code>).</p>
<p>✅ <b>Chốt Bước 2:</b> Xác định chính xác hệ số giới hạn năng suất là <code>f<sub>min</sub> = 0,65</code> do thiếu hụt lân khả dụng.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính năng suất tối đa thu hoạch được):</b></p>
<p>Thay <code>Y<sub>max</sub> = 8,0 tấn/ha</code> và <code>f<sub>min</sub> = 0,65</code> vào phương trình năng suất ở Bước 2:</p>
<div class="math-block">Y = 8,0 tấn/ha × <span class="m-frac"><span class="num">65</span><span class="den">100</span></span> = 8,0 × <span class="m-frac"><span class="num">13</span><span class="den">20</span></span> = <span class="m-frac"><span class="num">104</span><span class="den">20</span></span> = 5,2 (tấn/ha)</div>
<p>✅ <b>Chốt Bước 3:</b> Không bón bổ sung phân lân, năng suất lúa tối đa thu được trên cánh đồng là <code>5,2 tấn/ha</code>.</p>

<p><b>Bước 4 (Kiểm chứng tính dư thừa vô ích của các nguyên tố khác &amp; Bài học bón phân cân đối):</b></p>
<p>Tại mức năng suất <code>5,2 tấn/ha</code> (<code>65% Y<sub>max</sub></code>), cây lúa thực chất chỉ hút sử dụng lượng <code>N</code> và <code>K</code> tương ứng <code>65%</code> nhu cầu tối đa (còn dư <code>90% − 65% = 25%</code> lượng <code>N</code> và <code>85% − 65% = 20%</code> lượng <code>K</code> không thể chuyển hóa thành hạt thóc; thậm chí nếu nông dân cứ bón thêm phân đạm urê lên <code>100%</code> mà không bón lân thì năng suất vẫn dậm chân ở <code>5,2 tấn/ha</code> và còn gây lốp đổ, sâu bệnh!). Vậy đáp số chính xác là <code>5,2 tấn/ha</code>.</p>`,
        secondWayTab: 'Cách 2: Trần năng suất từng thanh gỗ',
        secondWayTitle: 'Quy đổi từng nguyên tố ra năng suất lúa tuyệt đối tối đa mà riêng nguyên tố đó nuôi được',
        secondWayHtml: `<p><b>Bước 1 (Tính chiều cao quy đổi ra tấn/ha của từng thanh gỗ N, P, K trên thùng Liebig):</b></p>
<p>Ta tính riêng lượng thóc tối đa mà trữ lượng của từng nguyên tố trong đất đủ sức cấu tạo nên sinh khối:</p>
<ul>
  <li>Trần năng suất theo Đạm (<code>N</code>): <code>Y<sub>N</sub> = 8,0 × 90% = 7,2 tấn/ha</code>.</li>
  <li>Trần năng suất theo Lân (<code>P</code>): <code>Y<sub>P</sub> = 8,0 × 65% = 5,2 tấn/ha</code>.</li>
  <li>Trần năng suất theo Kali (<code>K</code>): <code>Y<sub>K</sub> = 8,0 × 85% = 6,8 tấn/ha</code>.</li>
</ul>

<p><b>Bước 2 (Áp dụng điều kiện cần đồng thời Y ≤ Y_N, Y ≤ Y_P và Y ≤ Y_K):</b></p>
<div class="math-block">Y<sub>thực thu max</sub> = min(7,2 ; &nbsp;5,2 ; &nbsp;6,8) = 5,2 (tấn/ha)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Cách tính ra từng mốc <code>(7,2 ; 5,2 ; 6,8 tấn/ha)</code> cho thấy ngay hiệu quả kinh tế nếu bón đủ phân lân vượt qua <code>85%</code>: khi đó trần năng suất sẽ bật tăng từ <code>5,2 tấn/ha</code> lên chạm thanh gỗ thấp kế tiếp là Kali ở mức <code>6,8 tấn/ha</code> (tăng thêm <code>1,6 tấn/ha</code>)!</p>`,
        thirdWayTab: 'Cách 3: Hiệu số thất thoát do hụt lân',
        thirdWayTitle: 'Tính độ thiếu hụt tương đối lớn nhất Δf_max = 35% để suy ra sản lượng thóc bị mất',
        thirdWayHtml: `<p><b>Bước 1 (Xác định độ thiếu hụt tương đối Δf_i = 100% − f_i của từng nguyên tố khoáng):</b></p>
<p>So với trạng thái dinh dưỡng tối ưu <code>100%</code>, mức độ thiếu hụt của ba nguyên tố đa lượng lần lượt là: thiếu đạm <code>Δf<sub>N</sub> = 100% − 90% = 10%</code>; thiếu lân <code>Δf<sub>P</sub> = 100% − 65% = 35%</code>; thiếu kali <code>Δf<sub>K</sub> = 100% − 85% = 15%</code>. Độ thiếu hụt lớn nhất khống chế toàn hệ là <code>Δf<sub>max</sub> = 35%</code>.</p>

<p><b>Bước 2 (Tính sản lượng tiềm năng bị đánh mất ΔY rồi trừ khỏi Y_max):</b></p>
<div class="math-block">ΔY<sub>mất</sub> = Y<sub>max</sub> × Δf<sub>max</sub> = 8,0 × 35% = 2,8 (tấn/ha)<br/>⇒ Y = Y<sub>max</sub> − ΔY<sub>mất</sub> = 8,0 − 2,8 = 5,2 (tấn/ha)</div>

<p><b>Bước 3 (Ý nghĩa kinh tế nông học):</b> Con số <code>ΔY<sub>mất</sub> = 2,8 tấn/ha</code> giúp kỹ sư khuyến nông định giá trực tiếp thiệt hại tiền thóc trên mỗi hecta do thiếu phân lân để so sánh với chi phí mua phân supe lân bón bổ sung!</p>`,
        finalAnswerHtml: `Không bón thêm lân (<code>P</code>), năng suất lúa tối đa thu được là <code>5,2 tấn/ha</code>.`,
        answerCalcHtml: `<code>f<sub>min</sub> = min(90%, 65%, 85%) = 65% (nhân tố giới hạn P) ⇒ Y = 8,0 × 65% = 5,2 tấn/ha</code>.`,
        answerVerifyHtml: `Kiểm chứng qua 3 thanh thùng Liebig: <code>Y = min(Y<sub>N</sub> = 7,2; Y<sub>P</sub> = 5,2; Y<sub>K</sub> = 6,8) = 5,2 tấn/ha</code> (hụt <code>2,8 tấn/ha</code> so với tiềm năng <code>8,0 tấn/ha</code>).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Lấy trung bình cộng của 3 mức đáp ứng N, P, K):</b> Tính <code>(90% + 65% + 85%) ÷ 3 = 80%</code> rồi nhân <code>8,0 × 80% = 6,4 tấn/ha</code> — vi phạm hoàn toàn tính không thể thay thế giữa các nguyên tố khoáng thiết yếu!</li><li><b>Bẫy 2 (Áp nhầm quy tắc nhân xác suất độc lập 0,90 × 0,65 × 0,85):</b> Nhân ba tỷ lệ với nhau ra <code>49,725% × 8,0 ≈ 3,98 tấn/ha</code> (lầm lẫn định luật tối thiểu Liebig với mô hình nhân xác suất Mitscherlich!).</li><li><b>Bẫy 3 (Tính đúng phần năng suất bị hụt 8,0 × 35% = 2,8 tấn/ha nhưng quên lấy 8,0 − 2,8):</b> Điền nhầm lượng thóc bị thất thu <code>2,8</code> thay vì năng suất thu hoạch được <code>5,2 tấn/ha</code>.</li></ul>`
      }
    },
    /* ======================================================================
       CHUYÊN ĐỀ 14 (ID 214): HÔ HẤP KÝ PHỔI (VC, THÔNG KHÍ PHẾ NANG V_A), MIỄN DỊCH CỘNG ĐỒNG R₀ & BÁN HỦY IgG
       ====================================================================== */
    {
      id: 214,
      grade: 2,
      domain: 'anim',
      curriculumRank: 14,
      traditions: ['vn', 'us', 'asia'],
      topic: 'Chuyên đề 14: Hô Hấp Ký Phổi (Dung Tích Sống VC, Thông Khí Phế Nang Thực V_A), Miễn Dịch Cộng Đồng R₀ & Bán Hủy Kháng Thể IgG',
      shortTitle: 'Hô Hấp Ký Phổi (VC, V_A), Miễn Dịch Cộng Đồng R₀ & Bán Hủy IgG',
      title: 'Giải Mã Giản Đồ Hô Hấp Ký (Spirometry): Tính Dung Tích Sống VC & Tách Bẫy Khí Cặn RV',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN, USABO Open & IJSO Quốc Tế',
      stars: 3,
      vizId: 'bio_214_spirometry_vaccine',
      vizTitle: 'Băng Ghi Hô Hấp Ký Phổi (TV, IRV, ERV, RV) & Động Học Kháng Thể – Miễn Dịch Cộng Đồng',
      vizGuideHtml: `Quan sát sóng hô hấp ký khi thở bình thường, hít vào gắng sức tối đa và thở ra gắng sức tối đa để phân biệt rõ <b>Dung tích sống <code>VC</code></b> với phần <b>Khí cặn <code>RV</code></b> luôn giữ phế nang không bị xẹp.`,
      answerUnit: 'L',
      answerTolerance: { value: 4.4, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập dung tích sống VC của phổi theo lít (L)...',
      acceptedAnswers: ['4.4', '4,4', '4.40'],
      statementHtml: `<p>Trong buổi thực hành sinh lý hô hấp người, kết quả đo hô hấp ký (<i>spirometry</i>) kết hợp đo pha loãng khí trơ của một học sinh trung học khỏe mạnh ghi nhận <code>4</code> thể tích phổi thành phần như sau: thể tích khí lưu thông trong một nhịp thở bình thường <code>TV = 500 mL</code>; thể tích khí dự trữ hít vào thêm được khi hít vào gắng sức <code>IRV = 2800 mL</code>; thể tích khí dự trữ thở ra thêm được khi thở ra gắng sức <code>ERV = 1100 mL</code>; và thể tích khí cặn còn lưu lại trong phổi sau khi đã thở ra gắng sức hết mức là <code>RV = 1200 mL</code>.</p><p>Tính <b>dung tích sống</b> (<code>VC</code> — <i>Vital Capacity</i>) của phổi học sinh này theo đơn vị <b>lít (<code>L</code>)</b>.</p>`,
      hints: [
        `Định nghĩa sinh lý học chuẩn: <b>Dung tích sống <code>VC</code></b> là tổng thể tích khí tối đa mà một người có thể <b>thở ra khỏi miệng</b> sau khi đã hít vào gắng sức hết mức!`,
        `Khí cặn <code>RV = 1200 mL</code> là lượng khí luôn nằm kẹt lại trong phế nang (không bao giờ thở ra được qua ống đo hô hấp kế!), nên tuyệt đối KHÔNG cộng <code>RV</code> vào <code>VC</code>!`,
        `Tính <code>VC = TV + IRV + ERV</code> theo <code>mL</code>, sau đó chia cho <code>1000</code> để đổi sang đơn vị lít (<code>L</code>).`
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao máy đo hô hấp kế cổ điển (<i>spirometer</i>) đo trực tiếp được <code>TV</code>, <code>IRV</code>, <code>ERV</code> và dung tích sống <code>VC</code>, nhưng lại hoàn toàn bất lực không đo trực tiếp được khí cặn <code>RV</code>? Bởi vì lồng ngực xương sườn giữ một áp suất âm màng phổi và chất hoạt diện <i>surfactant</i> chống xẹp phế nang, nên dù ta có gồng cơ bụng ép thở ra cạn kiệt đến mấy vẫn luôn còn lại <code>RV = 1200 mL</code> khí ở lại giữ các phế nang mở (nhờ vậy máu mao mạch phổi vẫn trao đổi khí liên tục giữa hai nhịp thở!). Mọi thể tích khí thực sự di chuyển qua miệng trong một nhịp hít sâu tối đa rồi thở ra tối đa chỉ gồm đúng <code>3</code> phần động là <code>IRV + TV + ERV = VC</code>; nếu cộng nhầm <code>RV</code>, bạn đã tính sang <b>Tổng dung tích phổi <code>TLC</code></b> chứ không còn là <b>Dung tích sống <code>VC</code></b>!</p><ol><li><b>Mở khóa 1 (Lọc bỏ ngay dữ kiện bẫy RV = 1200 mL):</b> Khí cặn <code>RV</code> thuộc dung tích cặn chức năng (<code>FRC = ERV + RV</code>) và tổng dung tích phổi (<code>TLC = VC + RV</code>), không thuộc dung tích sống <code>VC</code>.</li><li><b>Mở khóa 2 (Cộng 3 thể tích khí huy động được):</b> <code>VC = TV + IRV + ERV = 500 + 2800 + 1100 = 4400 mL</code>.</li><li><b>Mở khóa 3 (Quy đổi chuẩn xác đơn vị mL sang L):</b> Đề yêu cầu đơn vị <code>L</code> (<code>1 L = 1000 mL</code>) ⇒ <code>VC = 4400 ÷ 1000 = 4,4 L</code>.</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Tổng 3 thể tích huy động ★',
          title: 'Cộng trực tiếp ba phân vùng thể tích khí di chuyển được qua đường dẫn khí (TV + IRV + ERV)',
          bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân loại các thể tích phổi động vs. tĩnh &amp; Kiểm tra đơn vị đích):</b></p>
<ul>
  <li><b>Các thể tích khí huy động được qua hô hấp kế:</b> Khí lưu thông <code>TV = 500 mL</code>; khí dự trữ hít vào <code>IRV = 2800 mL</code>; khí dự trữ thở ra <code>ERV = 1100 mL</code>.</li>
  <li><b>Thể tích khí tĩnh không huy động được (dữ kiện bẫy):</b> Khí cặn <code>RV = 1200 mL</code> luôn lưu giữ cố định trong phế nang và tiểu phế quản tận để ngăn xẹp phổi, không tham gia vào luồng khí thở ra tối đa.</li>
  <li><b>Đơn vị yêu cầu của bài toán:</b> Lít (<code>L</code>), với hệ thức quy đổi chuẩn <code>1 L = 1000 mL</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tách bạch rạch ròi <code>3</code> thành phần cấu thành dung tích sống (<code>TV, IRV, ERV</code>) khỏi khí cặn <code>RV</code>.</p>

<p><b>Bước 2 (Thiết lập công thức sinh lý học của Dung tích sống VC):</b></p>
<p>Theo phân chia chuẩn của Sinh lý học hô hấp (Guyton &amp; Hall), một dung tích phổi (<i>lung capacity</i>) là tổng của hai hay nhiều thể tích phổi cơ bản (<i>lung volumes</i>). Dung tích sống <code>VC</code> bằng tổng lượng khí từ đỉnh hít vào gắng sức tối đa xuống đáy thở ra gắng sức tối đa:</p>
<div class="math-block">VC = IRV + TV + ERV</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình chuẩn <code>VC = TV + IRV + ERV</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Quy đổi đơn vị từ mL sang L):</b></p>
<p>Thay các giá trị đo được (theo <code>mL</code>) rồi chia cho <code>1000</code> để chuyển sang đơn vị lít (<code>L</code>):</p>
<div class="math-block">VC<sub>(mL)</sub> = 500 mL + 2800 mL + 1100 mL = 4400 (mL)<br/>VC<sub>(L)</sub> = <span class="m-frac"><span class="num">4400 mL</span><span class="den">1000 mL/L</span></span> = 4,4 (L)</div>
<p>✅ <b>Chốt Bước 3:</b> Dung tích sống của phổi học sinh này bằng đúng <code>4,4 L</code>.</p>

<p><b>Bước 4 (Kiểm chứng sơ đồ phân hoạch toàn bộ Tổng dung tích phổi TLC &amp; Kết luận):</b></p>
<p>Kiểm tra tính nhất quán trên toàn bộ thể tích chứa tối đa của hai lá phổi: Tổng dung tích phổi <code>TLC = VC + RV = 4,4 L + 1,2 L = 5,6 L</code> (trong đó dung tích sống huy động được chiếm <code>4,4 ÷ 5,6 ≈ 78,6%</code> và khí cặn bảo vệ phế nang chiếm <code>21,4%</code> — đúng ngưỡng sinh lý chuẩn của thanh thiếu niên khỏe mạnh <code>4,2 – 4,8 L</code>!). Vậy đáp số chính xác là <code>4,4 L</code>.</p>`
        },
        {
          tab: 'Cách 2: Hiệu số từ Tổng dung tích TLC',
          title: 'Tính Tổng dung tích toàn phổi TLC ở đỉnh hít vào tối đa trừ đi thể tích còn kẹt lại ở cuối thì thở ra tối đa (RV)',
          bodyHtml: `<p><b>Bước 1 (Xác định trạng thái thể tích toàn phổi ở hai biên cực trị của động tác đo VC):</b></p>
<p>Trong nghiệm pháp đo dung tích sống, học sinh thực hiện hai pha biên liên tiếp: Pha 1 hít vào thật sâu hết sức có thể để nạp đầy hai lá phổi tới <b>Tổng dung tích phổi (<code>TLC</code> — <i>Total Lung Capacity</i>)</b>; Pha 2 ngậm kín ống đo và thở ra hết sức tới mức tối đa, lúc đó trong phổi chỉ còn sót lại đúng <b>Thể tích khí cặn (<code>RV</code>)</b>.</p>
<p>✅ <b>Chốt Bước 1:</b> Lượng khí đi vào cảm biến máy đo bằng hiệu số thể tích khí trong phổi giữa đỉnh Pha 1 (<code>TLC</code>) và đáy Pha 2 (<code>RV</code>).</p>

<p><b>Bước 2 (Tính Tổng dung tích phổi TLC từ cả 4 phân vùng thể tích cơ bản theo đơn vị Lít):</b></p>
<p>Đổi ngay cả <code>4</code> thể tích thành phần về đơn vị lít (<code>L</code>): <code>TV = 0,50 L</code>; <code>IRV = 2,80 L</code>; <code>ERV = 1,10 L</code>; <code>RV = 1,20 L</code>. Tổng dung tích toàn bộ phổi chứa được là:</p>
<div class="math-block">TLC = TV + IRV + ERV + RV = 0,50 + 2,80 + 1,10 + 1,20 = 5,60 (L)</div>
<p>✅ <b>Chốt Bước 2:</b> Tổng dung tích phổi của học sinh đạt <code>TLC = 5,60 L</code>.</p>

<p><b>Bước 3 (Áp dụng định luật bảo toàn thể tích khí đẩy ra VC = TLC − RV):</b></p>
<div class="math-block">VC = TLC − RV = 5,60 L − 1,20 L = 4,40 L = 4,4 (L)</div>
<p>✅ <b>Chốt Bước 3:</b> Hiệu số hai trạng thái biên cho kết quả trùng khớp tuyệt đối <code>VC = 4,4 L</code>.</p>

<p><b>Bước 4 (Khi nào Cách 2 là chìa khóa duy nhất trong đề USABO / IBO?):</b></p>
<p>Trong nhiều đề thi Sinh lý y khoa USABO kết hợp phế thân ký (<i>body plethysmography</i>) hoặc pha loãng khí Heli, đề không cho <code>IRV</code> và <code>ERV</code> rời rạc mà chỉ cho biết <code>TLC = 5,6 L</code> và <code>RV = 1,2 L</code> (hoặc cho <code>TLC, FRC, IC</code>) — khi đó hệ thức biên <code>VC = TLC − RV</code> của <b>Cách 2</b> giải ra đáp số chỉ trong 1 phép trừ!</p>`
        },
        {
          tab: 'Cách 3: Ghép Dung tích hít vào IC + ERV',
          title: 'Phân tích từ đường nền nghỉ cuối thì thở ra bình thường (mức FRC) qua Dung tích hít vào IC',
          bodyHtml: `<p><b>Bước 1 (Định vị mốc tham chiếu cân bằng cơ học của lồng ngực – phổi tại cuối thì thở ra bình thường):</b></p>
<p>Trên giản đồ sóng hô hấp ký lâm sàng, mọi phép đo dung tích đều lấy mốc chuẩn là <b>mức nghỉ cuối thì thở ra bình thường</b> (nơi lực đàn hồi co xẹp của nhu mô phổi cân bằng đúng với lực bung ra của thành ngực, chứa dung tích cặn chức năng <code>FRC = ERV + RV</code>).</p>
<p>✅ <b>Chốt Bước 1:</b> Đường nền cân bằng cơ học chia dung tích sống thành một nửa phía trên mức nghỉ và một phần phía dưới mức nghỉ.</p>

<p><b>Bước 2 (Tính phần thể tích phía trên đường nền nghỉ — Dung tích hít vào IC):</b></p>
<p>Từ vị trí nghỉ cuối thì thở ra bình thường, tổng lượng khí hít vào tối đa được gọi là <b>Dung tích hít vào (<code>IC</code> — <i>Inspiratory Capacity</i>)</b>:</p>
<div class="math-block">IC = TV + IRV = 0,5 L + 2,8 L = 3,3 (L)</div>
<p>✅ <b>Chốt Bước 2:</b> Dung tích hít vào tính từ mức nghỉ bằng <code>IC = 3,3 L</code>.</p>

<p><b>Bước 3 (Cộng thêm biên độ ép xuống dưới đường nền nghỉ ERV để thu toàn bộ biên độ VC):</b></p>
<p>Từ đường nền nghỉ ép cơ thở ra gắng sức xuống đáy đẩy thêm được <code>ERV = 1100 mL = 1,1 L</code>. Tổng biên độ dao động thể tích cực đại trên và dưới mức nghỉ chính là dung tích sống:</p>
<div class="math-block">VC = IC + ERV = 3,3 L + 1,1 L = 4,4 (L)</div>
<p>✅ <b>Chốt Bước 3:</b> Tổng hai nửa biên độ quanh mức nghỉ <code>FRC</code> khẳng định <code>VC = 4,4 L</code>.</p>

<p><b>Bước 4 (Đối chiếu cả 4 dung tích chuẩn trên bảng hô hấp ký &amp; Kết luận):</b></p>
<p>Từ đây ta kiểm soát trọn vẹn bộ tứ dung tích phổi: <code>IC = 3,3 L</code>; <code>FRC = ERV + RV = 1,1 + 1,2 = 2,3 L</code>; <code>VC = IC + ERV = 4,4 L</code>; và <code>TLC = IC + FRC = 3,3 + 2,3 = 5,6 L</code> — mọi hằng đẳng thức giao nhau đều khớp hoàn hảo! Vậy đáp số là <code>4,4 L</code>.</p>`
        }
      ],
      finalAnswerHtml: `Dung tích sống của phổi học sinh này là <code>VC = 4,4 L</code>.`,
      answerCalcHtml: `<code>VC = TV + IRV + ERV = 500 + 2800 + 1100 = 4400 mL = 4,4 L</code> (không cộng khí cặn <code>RV = 1200 mL</code>).`,
      answerVerifyHtml: `Kiểm chứng qua tổng dung tích phổi: <code>TLC = 500 + 2800 + 1100 + 1200 = 5600 mL = 5,6 L ⇒ VC = TLC − RV = 5,6 − 1,2 = 4,4 L</code>.`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Cộng gộp cả thể tích khí cặn RV = 1200 mL vào dung tích sống):</b> Lấy <code>500 + 2800 + 1100 + 1200 = 5600 mL = 5,6 L</code> — đó là <i>Tổng dung tích phổi</i> <code>TLC</code> chứ không phải <i>Dung tích sống</i> <code>VC</code>!</li><li><b>Bẫy 2 (Quên đổi đơn vị từ mL sang L theo yêu cầu đề bài):</b> Tính đúng <code>4400 mL</code> nhưng điền thẳng số <code>4400</code> vào ô đáp số có đơn vị <code>L</code>!</li><li><b>Bẫy 3 (Quên cộng khí lưu thông TV = 500 mL, chỉ cộng hai phần dự trữ IRV + ERV):</b> Lấy <code>2800 + 1100 = 3900 mL = 3,9 L</code>.</li></ul>`,
      mindsetHtml: `<p><b>Ý nghĩa lâm sàng chỉ số Tiffeneau (FEV₁ / FVC):</b> Ở bệnh nhân hen phế quản hoặc COPD, dung tích sống <code>VC</code> có thể giảm ít nhưng thể tích thở ra tối đa trong giây đầu tiên (<code>FEV₁</code>) sụt giảm mạnh làm tỷ số <code>FEV₁ / VC &lt; 70%</code>, giúp bác sĩ phân biệt hội chứng tắc nghẽn với hội chứng hạn chế phổi!</p>`,
      exam2: {
        title: 'Thông Khí Phế Nang Thực Tế (V_A) & Nguy Cơ Thiếu Oxy Khi Thở Nông Nhanh Qua Khoảng Chết Giải Phẫu',
        exam: 'USABO Semifinal, IBO Quốc Tế & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
        twistSummary: 'Chứng minh định lượng vì sao thở nông và nhanh (f = 30 nhịp/phút, TV = 250 mL) có thông khí phút tổng lớn tới 7,5 L/phút nhưng thông khí phế nang thực tế chỉ còn 3,0 L/phút!',
        vizTitle: 'Mô Hình Dòng Khí Qua Khoảng Chết Giải Phẫu (V_D = 150 mL) Tới Phế Nang Trao Đổi Khí',
        vizGuideHtml: `Quan sát <code>150 mL</code> khí cũ nằm trong cây khí – phế quản bị kéo ngược trở lại phế nang đầu mỗi nhịp hít vào, khiến chỉ có phần <code>TV − V_D</code> khí trời tươi mới thực sự chạm tới màng phế nang – mao mạch.`,
        answerUnit: 'L/phút',
        answerTolerance: { value: 3, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập lưu lượng thông khí phế nang V_A (L/phút)...',
        acceptedAnswers: ['3', '3.0', '3,0', '3.00'],
        statementHtml: `<p>Trong mỗi nhịp hít vào, không phải toàn bộ thể tích khí lưu thông đi qua mũi đều tới được các phế nang để trao đổi <code>O₂</code> và <code>CO₂</code> với máu: một phần thể tích luôn phải nằm lại lấp đầy hệ thống ống dẫn khí không có mao mạch trao đổi khí (mũi, hầu, thanh quản, khí quản, phế quản và tiểu phế quản tận), được gọi là <b>khoảng chết giải phẫu</b> (<code>V<sub>D</sub></code>). Xét một bệnh nhân đang hoảng loạn thở nông và nhanh với tần số hô hấp <code>f = 30 nhịp/phút</code>, thể tích khí lưu thông mỗi nhịp chỉ đạt <code>TV = 250 mL</code>, và thể tích khoảng chết giải phẫu là <code>V<sub>D</sub> = 150 mL</code>.</p><p>Tính lưu lượng <b>thông khí phế nang thực tế</b> <code>V<sub>A</sub> = f × (TV − V<sub>D</sub>)</code> của bệnh nhân này theo đơn vị <code>L/phút</code>.</p>`,
        hints: [
          `Trong mỗi nhịp hít vào <code>TV = 250 mL</code>, có <code>V<sub>D</sub> = 150 mL</code> chỉ dồn đẩy trong đường ống dẫn khí, vậy thể tích khí tươi mới thực sự đi vào tới phế nang trong <code>1</code> nhịp thở là bao nhiêu <code>mL</code>?`,
          `Nhân lượng khí tươi vào phế nang của <code>1</code> nhịp (<code>TV − V<sub>D</sub> = 100 mL</code>) với tần số <code>f = 30 nhịp/phút</code>.`,
          `Nhớ chia kết quả theo <code>mL/phút</code> cho <code>1000</code> để quy đổi về đúng đơn vị <code>L/phút</code>!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Hãy tưởng tượng bạn thở qua một chiếc ống thở lặn biển! Cuối thì thở ra trước đó, toàn bộ lòng ống dẫn khí (<code>V<sub>D</sub> = 150 mL</code>) đang chứa đầy khí cũ nghèo <code>O₂</code>, giàu <code>CO₂</code> vừa từ phế nang đi lên nhưng chưa kịp thoát ra khỏi mũi. Khi bắt đầu nhịp hít vào kế tiếp với <code>TV = 250 mL</code>, chính <code>150 mL</code> khí cũ trong ống dẫn đó bị hút tụt ngược trở lại vào phế nang đầu tiên, rồi mới có <code>250 − 150 = 100 mL</code> không khí tươi từ bên ngoài lọt qua khoảng chết để vào phế nang (còn <code>150 mL</code> khí tươi cuối cùng lại dừng ở trong ống dẫn khí rồi bị thở hắt ra ngoài ở thì thở ra!). Đó là lý do ở người khỏe mạnh thở chậm sâu (<code>f = 12 nhịp/phút, TV = 500 mL</code>) dù tổng thông khí phút chỉ <code>6,0 L/phút</code> nhưng thông khí phế nang đạt tới <code>12 × 350 = 4,2 L/phút</code>; còn bệnh nhân thở gấp nông ở bài này tổng thông khí phút lên tới <code>30 × 250 = 7,5 L/phút</code> nhưng thông khí phế nang tụt xuống chỉ còn <code>3,0 L/phút</code> gây thiếu oxy máu!</p><ol><li><b>Mở khóa 1 (Tính thể tích khí tươi vào phế nang mỗi nhịp):</b> <code>ΔV<sub>A</sub> = TV − V<sub>D</sub> = 250 − 150 = 100 mL/nhịp</code>.</li><li><b>Mở khóa 2 (Nhân tần số nhịp thở trong 1 phút):</b> <code>V<sub>A</sub> = 30 nhịp/phút × 100 mL/nhịp = 3000 mL/phút</code>.</li><li><b>Mở khóa 3 (Đổi sang đơn vị L/phút):</b> <code>3000 ÷ 1000 = 3,0 L/phút</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân biệt Thông khí phút tổng V_E với Thông khí phế nang V_A &amp; Đổi đơn vị):</b></p>
<ul>
  <li><b>Tần số hô hấp:</b> <code>f = 30 nhịp/phút</code>.</li>
  <li><b>Thể tích khí lưu thông mỗi nhịp:</b> <code>TV = 250 mL = 0,25 L</code>.</li>
  <li><b>Thể tích khoảng chết giải phẫu:</b> <code>V<sub>D</sub> = 150 mL = 0,15 L</code> (vùng đường dẫn khí không có màng trao đổi khí với máu).</li>
  <li><b>Đại lượng cần tìm:</b> Lưu lượng thông khí phế nang thực tế <code>V<sub>A</sub></code> tính theo đơn vị <code>L/phút</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Quy đổi sẵn <code>TV = 0,25 L</code> và <code>V<sub>D</sub> = 0,15 L</code> để kết quả xuất thẳng ra đơn vị <code>L/phút</code>.</p>

<p><b>Bước 2 (Thiết lập công thức thông khí phế nang trên mỗi nhịp thở và trong một phút):</b></p>
<p>Trong mỗi chu kỳ hô hấp (khi <code>TV &gt; V<sub>D</sub></code>), lượng không khí tươi mới thực sự đi qua tiểu phế quản hô hấp vào làm mới khí phế nang bằng hiệu số <code>TV − V<sub>D</sub></code>. Nhân với số chu kỳ hô hấp trong <code>1 phút</code> ta có:</p>
<div class="math-block">V<sub>A (1 nhịp)</sub> = TV − V<sub>D</sub> &nbsp;⇒&nbsp; V<sub>A</sub> = f × (TV − V<sub>D</sub>)</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình chuẩn <code>V<sub>A</sub> = f × (TV − V<sub>D</sub>)</code>.</p>

<p><b>Bước 3 (Biến đổi số học tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay <code>f = 30 nhịp/phút</code>, <code>TV = 0,25 L</code> và <code>V<sub>D</sub> = 0,15 L</code> vào biểu thức ở Bước 2:</p>
<div class="math-block">V<sub>A (1 nhịp)</sub> = 0,25 L − 0,15 L = 0,10 (L/nhịp) &nbsp;[tức 100 mL/nhịp]<br/>V<sub>A</sub> = 30 nhịp/phút × 0,10 L/nhịp = 3,0 (L/phút)</div>
<p>✅ <b>Chốt Bước 3:</b> Lưu lượng thông khí phế nang thực tế của bệnh nhân đạt <code>3,0 L/phút</code>.</p>

<p><b>Bước 4 (Kiểm chứng cân bằng với tổng lưu lượng thông khí phút V_E &amp; Ý nghĩa hồi sức cấp cứu):</b></p>
<p>Kiểm tra tổng thông khí phút đi qua mũi bệnh nhân: <code>V<sub>E</sub> = f × TV = 30 × 0,25 = 7,5 L/phút</code>; trong đó lưu lượng thông khí vô ích dội qua lại ở khoảng chết chiếm tới <code>V<sub>D,phút</sub> = f × V<sub>D</sub> = 30 × 0,15 = 4,5 L/phút</code>; cộng với thông khí phế nang <code>V<sub>A</sub> = 3,0 L/phút</code> bằng đúng <code>4,5 + 3,0 = 7,5 L/phút</code>! Điều này giải thích vì sao bệnh nhân thở càng nông nhanh (nếu <code>TV</code> tụt xuống <code>150 mL = V<sub>D</sub></code> thì <code>V<sub>A</sub> = 0</code>!) càng nhanh ngạt thở dù cơ hô hấp hoạt động kiệt sức. Vậy đáp số chính xác là <code>3 L/phút</code>.</p>`,
        secondWayTab: 'Cách 2: Hiệu hai lưu lượng phút V_E − V_D',
        secondWayTitle: 'Tính riêng Thông khí phút toàn phần V_E và Thông khí khoảng chết phút rồi lấy hiệu số',
        secondWayHtml: `<p><b>Bước 1 (Tính tổng lưu lượng khí ra vào mũi miệng trong một phút — Thông khí phút V_E):</b></p>
<p>Khai triển tính chất phân phối của phép nhân <code>V<sub>A</sub> = f × TV − f × V<sub>D</sub> = V<sub>E</sub> − V<sub>D,phút</sub></code>. Trước hết, tổng thể tích khí lưu chuyển qua mũi trong <code>1 phút</code> là <code>V<sub>E</sub> = 30 × 250 mL = 7500 mL/phút = 7,5 L/phút</code>.</p>

<p><b>Bước 2 (Trừ đi tổng lưu lượng khí chỉ quẩn quanh trong khoảng chết giải phẫu mỗi phút):</b></p>
<div class="math-block">V<sub>D,phút</sub> = 30 × 150 mL = 4500 mL/phút = 4,5 L/phút<br/>⇒ V<sub>A</sub> = V<sub>E</sub> − V<sub>D,phút</sub> = 7,5 − 4,5 = 3,0 (L/phút)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Trong bệnh viện, máy thở ICU thường hiển thị sẵn chỉ số thông khí phút <code>V<sub>E</sub> = 7,5 L/phút</code> trên màn hình, nên bác sĩ trừ nhẩm <code>f × V<sub>D</sub> = 4,5 L/phút</code> ra ngay <code>V<sub>A</sub> = 3,0 L/phút</code>!</p>`,
        thirdWayTab: 'Cách 3: Tỉ số khoảng chết Bohr (V_D / TV)',
        thirdWayTitle: 'Sử dụng phân số khoảng chết sinh lý Bohr (60%) và hiệu suất thông khí hữu ích (40%)',
        thirdWayHtml: `<p><b>Bước 1 (Tính tỷ số khoảng chết trên khí lưu thông theo phương trình Bohr):</b></p>
<p>Trong sinh lý hô hấp nâng cao, hiệu quả của một kiểu thở được đo bằng tỷ số không thứ nguyên của Christian Bohr: <code>r<sub>Bohr</sub> = V<sub>D</sub> ÷ TV = 150 mL ÷ 250 mL = 3/5 = 0,60</code> (<code>60%</code> lượng khí mỗi nhịp thở bị lãng phí ở đường dẫn khí, gấp đôi mức bình thường <code>30%</code>!).</p>

<p><b>Bước 2 (Nhân hiệu suất thông khí hữu ích η = 1 − r_Bohr = 40% với tổng thông khí phút V_E):</b></p>
<div class="math-block">η<sub>phế nang</sub> = 1 − <span class="m-frac"><span class="num">150</span><span class="den">250</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">5</span></span> = 40% &nbsp;;&nbsp; V<sub>E</sub> = 30 × 0,25 = 7,5 L/phút<br/>⇒ V<sub>A</sub> = η<sub>phế nang</sub> × V<sub>E</sub> = <span class="m-frac"><span class="num">2</span><span class="den">5</span></span> × 7,5 = 3,0 (L/phút)</div>

<p><b>Bước 3 (Giá trị USABO / IBO):</b> Tỷ số Bohr <code>V<sub>D</sub> / TV = (P<sub>a</sub>CO₂ − P<sub>E</sub>CO₂) / P<sub>a</sub>CO₂</code> nối trực tiếp bài toán thể tích phổi sang bài toán áp suất riêng phần khí máu động mạch ở Cấp độ 3–4!</p>`,
        finalAnswerHtml: `Lưu lượng thông khí phế nang thực tế của bệnh nhân là <code>V<sub>A</sub> = 3 L/phút</code> (<code>3,0 L/phút</code>).`,
        answerCalcHtml: `<code>V<sub>A</sub> = f × (TV − V<sub>D</sub>) = 30 × (250 − 150) = 3000 mL/phút = 3,0 L/phút</code>.`,
        answerVerifyHtml: `Kiểm chứng cân bằng lưu lượng phút: <code>V<sub>E</sub> (7,5 L/phút) = V<sub>D,phút</sub> (4,5 L/phút) + V<sub>A</sub> (3,0 L/phút)</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên trừ khoảng chết giải phẫu V_D = 150 mL, tính nhầm sang thông khí phút tổng V_E):</b> Lấy <code>30 × 250 = 7500 mL/phút = 7,5 L/phút</code>.</li><li><b>Bẫy 2 (Chỉ trừ V_D một lần duy nhất cho cả 30 nhịp thở thay vì trừ ở mỗi nhịp):</b> Tính sai <code>(30 × 250) − 150 = 7350 mL/phút = 7,35 L/phút</code>!</li><li><b>Bẫy 3 (Quên đổi đơn vị từ mL/phút sang L/phút):</b> Điền <code>3000</code> thay vì <code>3</code> vào ô đáp số có đơn vị <code>L/phút</code>.</li></ul>`
      },
      exam3: {
        title: 'Ngưỡng Tiêm Chủng Miễn Dịch Cộng Đồng (Herd Immunity Threshold) Theo Hệ Số Lây Nhiễm Cơ Bản R₀',
        exam: 'IBO Quốc Tế, USABO Open & Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP',
        twistSummary: 'Xây dựng mô hình dịch tễ học miễn dịch: tìm tỷ lệ dân số tối thiểu cần miễn dịch để ép hệ số lây nhiễm hiệu dụng R_e xuống ≤ 1, cắt đứt chuỗi truyền bệnh cấp số nhân.',
        vizTitle: 'Mạng Lưới Truyền Nhiễm Khi R₀ = 5,0 & Lá Chắn Ngưỡng Miễn Dịch Cộng Đồng p_c',
        vizGuideHtml: `Quan sát <code>1</code> ca nhiễm đầu tiên có tiềm năng truyền cho <code>R₀ = 5</code> người tiếp xúc: khi ít nhất <code>4/5</code> dân số xung quanh đã có miễn dịch vắc-xin, chuỗi lây không thể nhân rộng!`,
        answerUnit: '%',
        answerTolerance: { value: 80, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập tỉ lệ % dân số tối thiểu cần tiêm chủng...',
        acceptedAnswers: ['80', '80.0', '80,0'],
        statementHtml: `<p>Trong dịch tễ học các bệnh truyền nhiễm, <b>hệ số lây nhiễm cơ bản <code>R₀</code></b> là số ca nhiễm thứ phát trung bình do <code>1</code> cá thể mắc bệnh lây truyền thành công trong một quần thể hoàn toàn cảm thụ (chưa ai có miễn dịch). Xét một bệnh truyền nhiễm đường hô hấp có <code>R₀ = 5,0</code>. Chương trình tiêm chủng quốc gia triển khai một loại vắc-xin tạo đáp ứng miễn dịch chủ động có hiệu lực bảo vệ tuyệt đối <code>100%</code> chống lại sự nhiễm và lây truyền mầm bệnh này (giả sử quần thể trộn đều ngẫu nhiên).</p><p>Tính tỉ lệ phần trăm (<code>%</code>) dân số tối thiểu cần được tiêm chủng (<code>p<sub>c</sub> = 1 − 1/R₀</code>) để thiết lập <b>ngưỡng miễn dịch cộng đồng</b> ngăn chặn dịch bệnh bùng phát.</p>`,
        hints: [
          `Khi tỉ lệ <code>p</code> dân số đã được tiêm vắc-xin bảo vệ <code>100%</code>, chỉ còn tỉ lệ <code>(1 − p)</code> dân số là còn cảm thụ với mầm bệnh.`,
          `Số người trung bình mà <code>1</code> ca bệnh thực sự lây được lúc này giảm xuống còn <code>R<sub>e</sub> = R₀ × (1 − p)</code>.`,
          `Đặt điều kiện dịch không bùng phát <code>R<sub>e</sub> ≤ 1</code> (tức ngưỡng biên <code>5,0 × (1 − p<sub>c</sub>) = 1</code>) để giải tìm <code>p<sub>c</sub></code> theo <code>%</code>!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao chúng ta không cần phải tiêm chủng tới <code>100%</code> dân số mới dập tắt được một dịch bệnh (nhờ đó bảo vệ gián tiếp được cả trẻ sơ sinh chưa đủ tháng tiêm hoặc bệnh nhân suy giảm miễn dịch không thể tiêm vắc-xin)? Hãy nhìn vào cơ chế sinh sôi của ổ dịch: dịch bệnh chỉ bùng phát thành cấp số nhân khi trung bình <code>1</code> ca bệnh tạo ra <b>nhiều hơn <code>1</code> ca bệnh mới</b> ở thế hệ lây kế tiếp (<code>R<sub>e</sub> &gt; 1</code>). Với <code>R₀ = 5,0</code>, mỗi bệnh nhân tung mầm bệnh tới <code>5</code> đầu mối tiếp xúc đủ liều lây; nếu ta dựng "bức tường kháng thể" khóa chặt đúng <code>4</code> trong mỗi <code>5</code> đầu mối đó (tức <code>4/5 = 80%</code> dân số đã miễn dịch!), thì mỗi ca bệnh trung bình chỉ còn truyền sang tối đa <code>1</code> người (<code>R<sub>e</sub> = 1</code>) — dịch bệnh không thể phình to và tự lụi tàn!</p><ol><li><b>Mở khóa 1 (Thiết lập hệ số lây nhiễm hiệu dụng R<sub>e</sub>):</b> Với vắc-xin hiệu lực <code>100%</code>, tỷ phần người cảm thụ còn lại là <code>s = 1 − p</code>, nên <code>R<sub>e</sub> = R₀ × (1 − p)</code>.</li><li><b>Mở khóa 2 (Giải phương trình ngưỡng tới hạn R<sub>e</sub> = 1):</b> <code>5,0 × (1 − p<sub>c</sub>) = 1 ⇔ 1 − p<sub>c</sub> = 1/5 = 0,20 ⇔ p<sub>c</sub> = 0,80</code>.</li><li><b>Mở khóa 3 (Đổi ra phần trăm):</b> <code>p<sub>c</sub> = 80%</code> dân số.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Định nghĩa R₀ vs. R_e &amp; Kiểm tra giả thiết hiệu lực vắc-xin):</b></p>
<ul>
  <li><b>Hệ số lây nhiễm cơ bản khi chưa có miễn dịch:</b> <code>R₀ = 5,0</code> (mỗi ca bệnh sơ cấp trung bình truyền bệnh thành công cho <code>5</code> người trong quần thể cảm thụ <code>100%</code>).</li>
  <li><b>Hiệu lực bảo vệ của vắc-xin:</b> <code>E = 100% = 1,0</code>, nghĩa là người đã tiêm chủng trở thành miễn dịch hoàn toàn (tỉ lệ dân số miễn dịch <code>p</code> bằng đúng tỉ lệ dân số được tiêm chủng).</li>
  <li><b>Tỉ lệ dân số còn cảm thụ trong cộng đồng:</b> <code>s = 1 − p</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định rõ trong quần thể trộn đều ngẫu nhiên, xác suất để một tiếp xúc lây nhiễm gặp phải người còn cảm thụ bằng <code>(1 − p)</code>.</p>

<p><b>Bước 2 (Thiết lập điều kiện không bùng phát dịch R_e ≤ 1 &amp; Suy ra công thức ngưỡng p_c):</b></p>
<p>Khi tỉ lệ <code>p</code> dân số đã có miễn dịch, hệ số lây nhiễm hiệu dụng <code>R<sub>e</sub></code> (số ca thứ phát thực tế do <code>1</code> ca bệnh tạo ra) giảm tỷ lệ thuận với tỉ phần người cảm thụ còn lại:</p>
<div class="math-block">R<sub>e</sub> = R₀ × (1 − p)</div>
<p>Để dịch bệnh không thể nhân rộng thành dịch bùng phát theo cấp số nhân, ta cần <code>R<sub>e</sub> ≤ 1</code>:</p>
<div class="math-block">R₀ × (1 − p) ≤ 1 &nbsp;⇔&nbsp; 1 − p ≤ <span class="m-frac"><span class="num">1</span><span class="den">R₀</span></span> &nbsp;⇔&nbsp; p ≥ 1 − <span class="m-frac"><span class="num">1</span><span class="den">R₀</span></span></div>
<p>Giá trị nhỏ nhất của <code>p</code> thỏa mãn bất đẳng thức chính là ngưỡng miễn dịch cộng đồng <code>p<sub>c</sub> = 1 − (1 ÷ R₀)</code>.</p>
<p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ từ gốc công thức ngưỡng miễn dịch cộng đồng <code>p<sub>c</sub> = 1 − 1/R₀</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Đổi kết quả sang đơn vị phần trăm):</b></p>
<p>Thay <code>R₀ = 5,0</code> vào biểu thức ngưỡng tối thiểu <code>p<sub>c</sub></code>:</p>
<div class="math-block">p<sub>c</sub> = 1 − <span class="m-frac"><span class="num">1</span><span class="den">5,0</span></span> = 1 − 0,20 = 0,80 = 80%</div>
<p>✅ <b>Chốt Bước 3:</b> Cần tiêm chủng tối thiểu cho <code>80%</code> dân số để đạt miễn dịch cộng đồng.</p>

<p><b>Bước 4 (Thử lại bằng kịch bản xâm nhập ca bệnh ngoại lai &amp; Đối chiếu thực tế y tế dự phòng):</b></p>
<p>Thử lại: khi đã tiêm phủ <code>80%</code> dân số (chỉ còn <code>20%</code> chưa miễn dịch), nếu có <code>1</code> ca bệnh du nhập từ nơi khác vào, trong số <code>5</code> tiếp xúc đủ liều lây của bệnh nhân thì trung bình có <code>5 × 80% = 4</code> người đã miễn dịch chặn đứng virus và chỉ có tối đa <code>5 × 20% = 1,0</code> người có nguy cơ nhiễm (<code>R<sub>e</sub> = 1,0</code>; nếu tiêm vượt <code>80%</code> thì <code>R<sub>e</sub> &lt; 1</code> chuỗi lây tắt hẳn!). Điều này giải thích vì sao bệnh sởi có <code>R₀ ≈ 12 – 18</code> đòi hỏi tỷ lệ tiêm chủng phải đạt tới <code>92% – 95%</code>! Vậy đáp số chính xác là <code>80%</code>.</p>`,
        secondWayTab: 'Cách 2: Chặn 4 trên 5 nhánh tiếp xúc',
        secondWayTitle: 'Tư duy tổ hợp trực quan trên đồ thị cây lây nhiễm 5 nhánh của một ca bệnh chỉ điểm',
        secondWayHtml: `<p><b>Bước 1 (Biểu diễn R₀ = 5,0 thành 5 mũi tên lây truyền tiềm năng từ 1 ca bệnh gốc):</b></p>
<p>Xét <code>1</code> bệnh nhân F0 phát tán mầm bệnh tới đúng <code>R₀ = 5</code> người tiếp xúc gần độc lập trong thời kỳ lây truyền. Để quy mô số ca bệnh ở thế hệ tiếp theo không tăng lên (tối đa chỉ sinh ra <code>1</code> ca F1 thay thế cho F0 sắp khỏi bệnh), ta bắt buộc phải vô hiệu hóa ít nhất <code>5 − 1 = 4</code> mũi tên lây truyền!</p>

<p><b>Bước 2 (Tính tỉ lệ mũi tên cần bị chặn bởi miễn dịch vắc-xin):</b></p>
<div class="math-block">p<sub>c</sub> = <span class="m-frac"><span class="num">R₀ − 1</span><span class="den">R₀</span></span> × 100% = <span class="m-frac"><span class="num">5,0 − 1,0</span><span class="den">5,0</span></span> × 100% = <span class="m-frac"><span class="num">4</span><span class="den">5</span></span> × 100% = 80%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Công thức phân số <code>(R₀ − 1) / R₀</code> giúp đọc nhẩm tức thì mọi bài toán trắc nghiệm tốc độ cao: <code>R₀ = 2 ⟶ 1/2 = 50%</code>; <code>R₀ = 4 ⟶ 3/4 = 75%</code>; <code>R₀ = 5 ⟶ 4/5 = 80%</code>; <code>R₀ = 10 ⟶ 9/10 = 90%</code>!</p>`,
        thirdWayTab: 'Cách 3: Mô hình vi phân SIR (dI/dt ≤ 0)',
        thirdWayTitle: 'Chứng minh từ phương trình vi phân động học dịch tễ Kermack–McKendrick (dI/dt = βSI/N − γI)',
        thirdWayHtml: `<p><b>Bước 1 (Viết phương trình tốc độ biến thiên số người nhiễm I(t) trong mô hình ngăn SIR):</b></p>
<p>Trong mô hình dịch tễ kinh điển <code>SIR</code> (<i>Susceptible – Infectious – Recovered</i>) với tổng dân số <code>N</code>, tốc độ truyền bệnh là <code>β</code> và tốc độ hồi phục là <code>γ</code> (theo định nghĩa <code>R₀ = β ÷ γ</code>), đạo hàm số ca đang nhiễm theo thời gian là:</p>
<div class="math-block"><span class="m-frac"><span class="num">dI</span><span class="den">dt</span></span> = β · <span class="m-frac"><span class="num">S</span><span class="den">N</span></span> · I − γ · I = γ · I · <span class="m-frac"><span class="num">R₀ · S − N</span><span class="den">N</span></span></div>

<p><b>Bước 2 (Đặt điều kiện dịch suy giảm ngay từ đầu dI/dt ≤ 0 tìm tỉ phần cảm thụ tới hạn S/N):</b></p>
<p>Với <code>γ &gt; 0</code> và <code>I &gt; 0</code>, để <code>dI/dt ≤ 0</code> ta cần <code>R₀ · (S / N) ≤ 1 ⇔ S / N ≤ 1 / R₀ = 1 / 5,0 = 0,20</code>. Vì <code>p = 1 − (S / N)</code> nên tỷ lệ miễn dịch tối thiểu là <code>p<sub>c</sub> = 1 − 0,20 = 0,80 = 80%</code>!</p>

<p><b>Bước 3 (Giá trị Olympiad quốc tế):</b> Phương trình vi phân <code>SIR</code> của Cách 3 chính là nền tảng chuẩn để giải các câu Sinh thái – Dịch tễ học định lượng trong đề thi IBO Lý thuyết!</p>`,
        finalAnswerHtml: `Cần tiêm chủng tối thiểu cho <code>80%</code> dân số để đạt miễn dịch cộng đồng.`,
        answerCalcHtml: `<code>p<sub>c</sub> = (1 − 1 ÷ R₀) × 100% = (1 − 1 ÷ 5,0) × 100% = 0,80 × 100% = 80%</code>.`,
        answerVerifyHtml: `Kiểm chứng: khi <code>80%</code> dân số miễn dịch, chỉ còn <code>20%</code> cảm thụ ⇒ hệ số lây hiệu dụng <code>R<sub>e</sub> = 5,0 × 20% = 1,0 ≤ 1</code> (dịch không thể bùng phát).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Quên lấy 1 trừ đi 1/R₀ nên điền nhầm tỉ lệ người cảm thụ còn lại 20%):</b> Tính <code>1 ÷ 5,0 = 0,20 = 20%</code> rồi điền ngay <code>20%</code> — đó là tỉ lệ tối đa người <i>chưa</i> tiêm chủng được phép còn lại, không phải tỉ lệ cần tiêm chủng!</li><li><b>Bẫy 2 (Lấy nhầm công thức 1 − 1/(R₀ + 1)):</b> Tính <code>5 / 6 ≈ 83,3%</code> do nhầm lẫn giữa số ca thứ phát <code>R₀ = 5</code> với tổng cụm gồm cả ca F0 (<code>1 + 5 = 6</code>).</li><li><b>Bẫy 3 (Tưởng miễn dịch cộng đồng luôn cố định là 70% cho mọi bệnh):</b> Con số ngưỡng phụ thuộc chặt vào <code>R₀</code> của từng tác nhân gây bệnh (cúm mùa ~<code>33–50%</code>, bệnh <code>R₀ = 5</code> là <code>80%</code>, sởi lên tới ~<code>94%</code>!).</li></ul>`
      },
      exam4: {
        title: 'Động Học Phân Rã Bậc Nhất & Chu Kỳ Bán Hủy Sinh Học (t₁/₂ = 21 Ngày) Của Kháng Thể IgG',
        exam: 'USABO Open, BBO Anh Quốc & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
        twistSummary: 'Vận dụng quy luật suy giảm hàm mũ bậc nhất C(t) = C₀ · (1/2)^(t / t₁/₂) để theo dõi sự thanh thải kháng thể IgG trong huyết thanh sau đáp ứng miễn dịch thứ cấp.',
        vizTitle: 'Đường Cong Bán Hủy Kháng Thể IgG Huyết Thanh (C₀ = 128 IU/mL, t₁/₂ = 21 Ngày)',
        vizGuideHtml: `Quan sát nồng độ kháng thể <code>IgG</code> giảm đi một nửa sau mỗi chu kỳ <code>21 ngày</code> trên đồ thị hàm mũ từ đỉnh <code>128 IU/mL</code> tới mốc ngày thứ <code>84</code>.`,
        answerUnit: 'IU/mL',
        answerTolerance: { value: 8, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập nồng độ IgG còn lại sau 84 ngày (IU/mL)...',
        acceptedAnswers: ['8', '8.0', '8,0'],
        statementHtml: `<p>Trong hệ miễn dịch dịch thể ở người, <code>IgG</code> là lớp kháng thể có nồng độ cao nhất trong máu và có thời gian lưu hành dài nhất nhờ thụ thể cứu hộ nội bào <code>FcRn</code> bảo vệ khỏi sự phân giải của lizôxôm. Sau một mũi tiêm vắc-xin nhắc lại (đáp ứng miễn dịch thứ cấp), nồng độ kháng thể <code>IgG</code> đặc hiệu trong huyết thanh đạt đỉnh cực đại <code>C₀ = 128 IU/mL</code>. Kể từ thời điểm đạt đỉnh đó, giả sử các tương bào đã ngừng tiết thêm kháng thể mới và lượng <code>IgG</code> hiện có trong máu bị dị hóa theo quy luật phân rã động học bậc nhất với chu kỳ bán hủy sinh học <code>t<sub>1/2</sub> = 21 ngày</code>.</p><p>Tính nồng độ kháng thể <code>IgG</code> đặc hiệu còn lại trong huyết thanh sau <code>t = 84 ngày</code> kể từ thời điểm đạt đỉnh (theo đơn vị <code>IU/mL</code>).</p>`,
        hints: [
          `Chu kỳ bán hủy sinh học <code>t<sub>1/2</sub> = 21 ngày</code> có nghĩa là cứ sau mỗi khoảng thời gian <code>21 ngày</code>, nồng độ kháng thể <code>IgG</code> trong máu giảm đi một nửa (chia cho <code>2</code>)!`,
          `Tính xem khoảng thời gian <code>t = 84 ngày</code> gấp bao nhiêu lần chu kỳ bán hủy: <code>n = 84 ÷ 21</code>.`,
          `Áp dụng công thức <code>C(t) = C₀ ÷ 2ⁿ</code> với <code>C₀ = 128 IU/mL</code>!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Khác hẳn phản ứng bậc không (giảm đều một lượng cố định mỗi ngày), sự thanh thải prôtêin huyết tương và kháng thể <code>IgG</code> diễn ra theo <b>động học bậc nhất</b>: tốc độ phân hủy tại mỗi thời điểm tỷ lệ thuận với nồng độ kháng thể đang có mặt trong máu (<code>−dC/dt = k·C</code>). Hệ quả toán học tuyệt đẹp của động học bậc nhất là khái niệm <b>chu kỳ bán hủy (<code>t<sub>1/2</sub></code>) không phụ thuộc nồng độ đầu</b>: cứ qua mỗi <code>21 ngày</code>, nồng độ còn lại bằng đúng <code>1/2</code> nồng độ đầu chu kỳ đó! Nếu thí sinh mắc sai lầm tính tuyến tính kiểu "<code>21 ngày</code> mất một nửa thì <code>42 ngày</code> mất sạch <code>100%</code> về <code>0</code>", sẽ không bao giờ hiểu được vì sao kháng thể mẹ truyền qua nhau thai (cũng là <code>IgG</code> với <code>t<sub>1/2</sub> = 21 ngày</code>!) vẫn bảo vệ được trẻ sơ sinh suốt <code>3 – 6 tháng</code> đầu đời!</p><ol><li><b>Mở khóa 1 (Đếm số chu kỳ bán hủy n):</b> Khoảng thời gian khảo sát <code>t = 84 ngày</code> ứng với đúng <code>n = 84 ÷ 21 = 4</code> chu kỳ bán hủy liên tiếp.</li><li><b>Mở khóa 2 (Áp dụng quy luật lũy thừa cơ số 1/2):</b> Qua <code>4</code> lần giảm phân nửa, nồng độ còn lại bằng <code>(1/2)⁴ = 1/16</code> nồng độ đỉnh ban đầu.</li><li><b>Mở khóa 3 (Tính nồng độ huyết thanh cuối):</b> <code>C(84) = 128 ÷ 16 = 8 IU/mL</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác lập mô hình phân rã bậc nhất của kháng thể IgG &amp; Kiểm tra giả thiết):</b></p>
<ul>
  <li><b>Nồng độ kháng thể tại đỉnh ban đầu (<code>t = 0</code>):</b> <code>C₀ = 128 IU/mL</code> (<code>IU</code>: đơn vị quốc tế đo hiệu giá hoạt tính kháng thể).</li>
  <li><b>Chu kỳ bán hủy sinh học của <code>IgG</code>:</b> <code>t<sub>1/2</sub> = 21 ngày</code>.</li>
  <li><b>Thời gian theo dõi kể từ đỉnh (không có nguồn tổng hợp bù thêm):</b> <code>t = 84 ngày</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mô hình hóa bài toán theo phương trình suy giảm hàm mũ bậc nhất không có nguồn nạp mới.</p>

<p><b>Bước 2 (Thiết lập công thức số chu kỳ bán hủy n và nồng độ còn lại C(t)):</b></p>
<p>Theo định luật phân rã động học bậc nhất, sau mỗi chu kỳ <code>t<sub>1/2</sub></code>, nồng độ chất tan trong huyết tương nhân với thừa số <code>1/2</code>. Gọi <code>n</code> là số chu kỳ bán hủy đã trôi qua trong thời gian <code>t</code>:</p>
<div class="math-block">n = <span class="m-frac"><span class="num">t</span><span class="den">t<sub>1/2</sub></span></span> &nbsp;⇒&nbsp; C(t) = C₀ × <span class="m-frac"><span class="num">1</span><span class="den">2<sup>n</sup></span></span></div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập hệ thức tường minh <code>C(t) = C₀ ÷ 2<sup>(t / t₁/₂)</sup></code>.</p>

<p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
<p>Thay <code>t = 84 ngày</code>, <code>t<sub>1/2</sub> = 21 ngày</code> và <code>C₀ = 128 IU/mL</code> vào công thức vừa lập:</p>
<div class="math-block">n = <span class="m-frac"><span class="num">84 ngày</span><span class="den">21 ngày</span></span> = 4 (chu kỳ bán hủy)<br/>C(84) = 128 IU/mL × <span class="m-frac"><span class="num">1</span><span class="den">2⁴</span></span> = <span class="m-frac"><span class="num">128</span><span class="den">16</span></span> = 8 (IU/mL)</div>
<p><i>(Nhận xét nhanh bằng lũy thừa của <code>2</code>: <code>128 = 2⁷</code>, nên <code>2⁷ ÷ 2⁴ = 2<sup>7 − 4</sup> = 2³ = 8</code>!).</i></p>
<p>✅ <b>Chốt Bước 3:</b> Sau <code>84 ngày</code> kể từ đỉnh, nồng độ kháng thể <code>IgG</code> còn lại trong huyết thanh là <code>8 IU/mL</code>.</p>

<p><b>Bước 4 (Kiểm chứng tổng lượng kháng thể đã dị hóa &amp; Ý nghĩa lịch tiêm nhắc lại):</b></p>
<p>Tổng lượng kháng thể đã bị phân giải qua <code>4</code> chu kỳ là: <code>64</code> (chu kỳ 1) + <code>32</code> (chu kỳ 2) + <code>16</code> (chu kỳ 3) + <code>8</code> (chu kỳ 4) = <code>120 IU/mL</code>; cộng với phần còn lại <code>8 IU/mL</code> bằng đúng <code>120 + 8 = 128 IU/mL = C₀</code>! Nếu ngưỡng bảo vệ tối thiểu của bệnh này là <code>10 IU/mL</code> (như kháng thể chống uốn ván/viêm gan B), kết quả <code>8 IU/mL</code> cho biết hiệu giá huyết thanh vừa xuống dưới ngưỡng bảo vệ quanh mốc gần <code>3 tháng</code> nếu không có tế bào <code>B</code> nhớ và tương bào tủy xương tiếp tục tiết nền! Vậy đáp số chính xác là <code>8 IU/mL</code>.</p>`,
        secondWayTab: 'Cách 2: Dãy chia đôi từng mốc 21 ngày',
        secondWayTitle: 'Truy vết tuần tự nồng độ huyết thanh qua từng mốc 3 tuần (0 ⟶ 21 ⟶ 42 ⟶ 63 ⟶ 84 ngày)',
        secondWayHtml: `<p><b>Bước 1 (Thiết lập trục thời gian rời rạc với bước nhảy Δt = t₁/₂ = 21 ngày):</b></p>
<p>Khi số chu kỳ bán hủy là một số nguyên nhỏ (<code>n ≤ 6</code>), phương pháp an toàn tuyệt đối giúp tránh mọi lỗi nhầm số mũ là lập dãy chia đôi liên tiếp tại từng mốc bội số của <code>21 ngày</code>:</p>

<p><b>Bước 2 (Thực hiện 4 bước chia đôi liên tiếp từ C₀ = 128 IU/mL):</b></p>
<div class="math-block">t = 0 ngày: &nbsp;&nbsp;128 IU/mL<br/>t = 21 ngày: &nbsp;128 ÷ 2 = 64 IU/mL &nbsp;(sau 1 chu kỳ)<br/>t = 42 ngày: &nbsp;64 ÷ 2 = 32 IU/mL &nbsp;&nbsp;(sau 2 chu kỳ)<br/>t = 63 ngày: &nbsp;32 ÷ 2 = 16 IU/mL &nbsp;&nbsp;(sau 3 chu kỳ)<br/>t = 84 ngày: &nbsp;16 ÷ 2 = 8 IU/mL &nbsp;&nbsp;&nbsp;(sau 4 chu kỳ)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Bảng truy vết cho phép kiểm tra trực quan từng mốc trung gian và không bao giờ phạm lỗi đếm thừa/thiếu <code>1</code> chu kỳ tại mốc xuất phát <code>t = 0</code>!</p>`,
        thirdWayTab: 'Cách 3: Hằng số thanh thải k = ln(2)/t₁/₂',
        thirdWayTitle: 'Giải từ phương trình vi phân dược động học C(t) = C₀ · exp(−k · t) của miễn dịch lâm sàng',
        thirdWayHtml: `<p><b>Bước 1 (Xác định hằng số tốc độ đào thải bậc nhất k của phân tử IgG):</b></p>
<p>Trong dược động học kháng thể đơn dòng và vắc-xin, quá trình thanh thải huyết tương tuân theo phương trình vi phân <code>dC/dt = −k·C ⇔ ln(C₀ / C) = k · t</code>, với hằng số tốc độ thanh thải <code>k = ln(2) ÷ t<sub>1/2</sub> = ln(2) ÷ 21 (ngày⁻¹)</code>.</p>

<p><b>Bước 2 (Thay t = 84 ngày vào biểu thức logarit tự nhiên ln(C₀ / C)):</b></p>
<div class="math-block">ln<span class="m-frac"><span class="num">C₀</span><span class="den">C(84)</span></span> = k × t = <span class="m-frac"><span class="num">ln(2)</span><span class="den">21</span></span> × 84 = 4 · ln(2) = ln(2⁴) = ln(16)<br/>⇒ <span class="m-frac"><span class="num">C₀</span><span class="den">C(84)</span></span> = 16 &nbsp;⇒&nbsp; C(84) = <span class="m-frac"><span class="num">128</span><span class="den">16</span></span> = 8 (IU/mL)</div>

<p><b>Bước 3 (Ưu điểm mở rộng):</b> Phương trình <code>C(t) = C₀ · e<sup>−kt</sup></code> của Cách 3 giải được cho <b>mọi thời điểm lẻ bất kỳ</b> không chia hết cho <code>21</code> (ví dụ tại <code>t = 30 ngày</code> hoặc <code>t = 50 ngày</code>) trong các đề thi IBO!</p>`,
        finalAnswerHtml: `Sau <code>84 ngày</code>, nồng độ kháng thể <code>IgG</code> còn lại là <code>8 IU/mL</code>.`,
        answerCalcHtml: `<code>n = 84 ÷ 21 = 4 chu kỳ bán hủy ⇒ C = 128 ÷ 2⁴ = 128 ÷ 16 = 8 IU/mL</code>.`,
        answerVerifyHtml: `Kiểm chứng dãy chia đôi: <code>128 (0d) ⟶ 64 (21d) ⟶ 32 (42d) ⟶ 16 (63d) ⟶ 8 IU/mL (84d)</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Chia cho 2×n = 8 thay vì lũy thừa 2ⁿ = 16):</b> Tính đúng <code>n = 4</code> chu kỳ nhưng lấy <code>128 ÷ (2 × 4) = 128 ÷ 8 = 16 IU/mL</code>!</li><li><b>Bẫy 2 (Đếm nhầm mốc t = 0 là lần chia đôi thứ nhất nên chia 5 lần):</b> Đếm sai số khoảng thành <code>5</code> chu kỳ dẫn tới <code>128 ÷ 32 = 4 IU/mL</code>.</li><li><b>Bẫy 3 (Suy luận tuyến tính sai bản chất bậc nhất):</b> Tưởng mỗi <code>21 ngày</code> giảm cố định <code>64 IU/mL</code> nên sau <code>42 ngày</code> đã về <code>0 IU/mL</code>!</li></ul>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 15 (ID 215): CHAI SÁNG – CHAI TỐI (GPP / NPP), HIỆU SUẤT NPE & DIỄN THẾ NEP
       ====================================================================== */
    {
      id: 215,
      grade: 2,
      domain: 'eco',
      curriculumRank: 15,
      traditions: ['uk_eu', 'us', 'vn'],
      topic: 'Chuyên đề 15: Phương Pháp Chai Sáng – Chai Tối Đo GPP / NPP, Năng Suất Sơ Cấp Tinh, Hiệu Suất Sinh Trưởng NPE & Diễn Thế NEP',
      shortTitle: 'Chai Sáng – Chai Tối Đo GPP / NPP, Hiệu Suất Sinh Trưởng NPE & Diễn Thế NEP',
      title: 'Phương Pháp Chai Sáng – Chai Tối (Gaarder & Gran) Đo Năng Suất Sơ Cấp Thô GPP Của Tảo Phù Du',
      exam: 'British Biology Olympiad (BBO), USABO Open & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
      stars: 4,
      vizId: 'bio_215_npp_succession',
      vizTitle: 'Thí Nghiệm Chai Sáng – Chai Tối Đo Oxy Hòa Tan (DO) & Dòng Năng Lượng Diễn Thế Hệ Sinh Thái',
      vizGuideHtml: `So sánh biến thiên oxy hòa tan từ mốc ban đầu <code>DO₀ = 7,2 mg O₂/L</code> sang <b>Chai sáng</b> (Quang hợp − Hô hấp) và <b>Chai tối</b> (chỉ Hô hấp) sau <code>6 giờ</code> phơi mẫu ở cùng độ sâu mặt hồ.`,
      answerUnit: 'mg O₂/L',
      answerTolerance: { value: 4.8, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập năng suất sơ cấp thô GPP trong 6 giờ (mg O₂/L)...',
      acceptedAnswers: ['4.8', '4,8', '4.80'],
      statementHtml: `<p>Để xác định năng suất sinh học sơ cấp của quần xã thực vật phù du (tảo lục) tại tầng nước mặt một hồ nước ngọt, nhóm nghiên cứu sinh thái học sử dụng phương pháp <b>chai sáng – chai tối</b> (<i>Light and Dark Bottle Method</i>). Ba chai thủy tinh dung tích bằng nhau được lấy đầy cùng một mẫu nước hồ có nồng độ oxy hòa tan ban đầu đo bằng chuẩn độ Winkler là <code>DO₀ = 7,2 mg O₂/L</code>. Một chai trong suốt (<b>chai sáng</b>) và một chai bọc kín giấy bạc chắn sáng hoàn toàn (<b>chai tối</b>) được thả treo lại đúng độ sâu lấy mẫu. Sau <code>6 giờ</code> chiếu sáng tự nhiên, nồng độ oxy hòa tan đo được trong chai sáng là <code>DO<sub>sáng</sub> = 10,4 mg O₂/L</code> và trong chai tối là <code>DO<sub>tối</sub> = 5,6 mg O₂/L</code> (giả sử cường độ hô hấp của sinh vật trong chai sáng và chai tối là như nhau).</p><p>Tính <b>năng suất sơ cấp thô</b> (<code>GPP</code> — tổng lượng oxy do quang hợp thực sự giải phóng ra) trong <code>6 giờ</code> thí nghiệm theo đơn vị <code>mg O₂/L</code>.</p>`,
      hints: [
        `Trong <b>chai sáng</b> diễn ra đồng thời cả quang hợp (sinh <code>O₂</code>) và hô hấp (tiêu thụ <code>O₂</code>), nên độ tăng oxy <code>DO<sub>sáng</sub> − DO₀</code> mới chỉ là năng suất ròng <code>NPP</code>!`,
        `Trong <b>chai tối</b> không có ánh sáng nên chỉ có hô hấp tiêu thụ <code>O₂</code>: lượng oxy đã bị hô hấp lấy mất là <code>R = DO₀ − DO<sub>tối</sub></code>.`,
        `Cộng lượng oxy tích lũy ròng ở chai sáng với lượng oxy đã bị hô hấp tiêu thụ (<code>GPP = NPP + R</code>, hay rút gọn thành <code>DO<sub>sáng</sub> − DO<sub>tối</sub></code>)!`
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao muốn biết tảo quang hợp tổng cộng được bao nhiêu oxy (<code>GPP</code>), nhà sinh thái học bắt buộc phải thả kèm một <b>chai tối bọc giấy bạc</b> xuống hồ? Bởi vì ngay cả dưới ánh nắng rực rỡ trong chai sáng, ti thể của tảo và vi sinh vật trong nước vẫn âm thầm <b>hô hấp đốt mất một phần oxy vừa mới được lục lạp nhả ra</b>! Con số tăng thêm ở chai sáng (<code>10,4 − 7,2 = +3,2 mg O₂/L</code>) chỉ là phần "lãi ròng" còn dư lại sau khi đã trừ chi phí hô hấp! Chai tối chính là chiếc "đồng hồ đo riêng chi phí hô hấp" (<code>7,2 − 5,6 = 1,6 mg O₂/L</code> bị hao hụt). Cộng phần lãi ròng với phần chi phí đã tiêu hao (<code>3,2 + 1,6 = 4,8 mg O₂/L</code> — hay chính là khoảng cách trực tiếp từ đáy chai tối <code>5,6</code> lên đỉnh chai sáng <code>10,4</code>!), ta giải mã được tổng lượng oxy lục lạp thực sự sản xuất!</p><ol><li><b>Mở khóa 1 (Đo năng suất ròng từ chai sáng):</b> <code>NPP = DO<sub>sáng</sub> − DO₀ = 10,4 − 7,2 = 3,2 mg O₂/L</code>.</li><li><b>Mở khóa 2 (Đo tiêu hao hô hấp từ chai tối):</b> <code>R = DO₀ − DO<sub>tối</sub> = 7,2 − 5,6 = 1,6 mg O₂/L</code>.</li><li><b>Mở khóa 3 (Tổng hợp năng suất sơ cấp thô GPP &amp; kiểm tra đơn vị thời gian):</b> Đề hỏi <code>GPP</code> <i>trong <code>6 giờ</code> theo <code>mg O₂/L</code></i> (không chia cho <code>6</code>!), nên <code>GPP = 3,2 + 1,6 = 10,4 − 5,6 = 4,8 mg O₂/L</code>!</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Tách riêng NPP + Hô hấp R ★',
          title: 'Giải mã tuần tự năng suất ròng ở chai sáng và chi phí hô hấp ở chai tối rồi tổng hợp GPP = NPP + R',
          bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân tích các quá trình sinh lý trong từng chai &amp; Kiểm tra đơn vị đích):</b></p>
<ul>
  <li><b>Nồng độ oxy hòa tan ban đầu (mẫu đối chứng tại <code>t = 0</code>):</b> <code>DO₀ = 7,2 mg O₂/L</code>.</li>
  <li><b>Chai sáng sau <code>6 giờ</code> (<code>DO<sub>sáng</sub> = 10,4 mg O₂/L</code>):</b> Ánh sáng xuyên qua thành thủy tinh cho phép tảo quang hợp tổng hợp <code>O₂</code> (<code>+GPP</code>), đồng thời quần xã phù du vẫn hô hấp tiêu thụ <code>O₂</code> (<code>−R</code>).</li>
  <li><b>Chai tối sau <code>6 giờ</code> (<code>DO<sub>tối</sub> = 5,6 mg O₂/L</code>):</b> Giấy bạc chắn <code>100%</code> ánh sáng làm quang hợp ngừng hoàn toàn (<code>GPP = 0</code>), chỉ còn quá trình hô hấp tiêu thụ <code>O₂</code> (<code>−R</code>).</li>
  <li><b>Đại lượng cần tìm:</b> Tổng năng suất sơ cấp thô <code>GPP</code> trong suốt khoảng thời gian <code>6 giờ</code> (đơn vị <code>mg O₂/L</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Xác định rõ vai trò tách biến của hai bình thí nghiệm tại cùng độ sâu và nhiệt độ nước hồ.</p>

<p><b>Bước 2 (Thiết lập hệ phương trình biến thiên oxy hòa tan cho NPP, R và GPP):</b></p>
<p>Với giả thiết chuẩn của phương pháp Gaarder &amp; Gran rằng lượng oxy tiêu hao do hô hấp <code>R</code> trong <code>6 giờ</code> ở chai sáng và chai tối bằng nhau, ta có ba hệ thức định nghĩa:</p>
<div class="math-block">• Lượng O₂ tích lũy ròng (chai sáng): &nbsp;NPP = DO<sub>sáng</sub> − DO₀<br/>• Lượng O₂ tiêu thụ hô hấp (chai tối): &nbsp;R = DO₀ − DO<sub>tối</sub><br/>• Năng suất sơ cấp thô (quang hợp tổng): &nbsp;GPP = NPP + R</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập đầy đủ bộ ba chỉ số sinh thái thủy vực <code>(NPP, R, GPP)</code> từ dữ liệu chuẩn độ Winkler.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính giá trị từng thành phần kèm đơn vị):</b></p>
<p>Thay <code>DO₀ = 7,2 mg O₂/L</code>, <code>DO<sub>sáng</sub> = 10,4 mg O₂/L</code> và <code>DO<sub>tối</sub> = 5,6 mg O₂/L</code> vào các phương trình ở Bước 2:</p>
<div class="math-block">NPP = 10,4 − 7,2 = 3,2 (mg O₂/L)<br/>R = 7,2 − 5,6 = 1,6 (mg O₂/L)<br/>GPP = 3,2 + 1,6 = 4,8 (mg O₂/L)</div>
<p><i>(Chú ý: Đề yêu cầu tính <code>GPP</code> <b>trong 6 giờ</b> theo đơn vị <code>mg O₂/L</code> nên giữ nguyên <code>4,8 mg O₂/L</code>, không chia cho <code>6 giờ</code>!).</i></p>
<p>✅ <b>Chốt Bước 3:</b> Năng suất sơ cấp thô của tảo phù du trong <code>6 giờ</code> thí nghiệm đạt <code>GPP = 4,8 mg O₂/L</code>.</p>

<p><b>Bước 4 (Kiểm chứng ngược cân bằng oxy trong từng chai &amp; Đánh giá trạng thái dinh dưỡng hồ):</b></p>
<p>Thử lại trực tiếp vào nồng độ oxy cuối kỳ của hai chai: ở chai sáng, từ <code>7,2 mg O₂/L</code> ban đầu được lục lạp bơm thêm <code>+4,8 mg O₂/L</code> và bị hô hấp lấy đi <code>−1,6 mg O₂/L</code> còn đúng <code>7,2 + 4,8 − 1,6 = 10,4 mg O₂/L = DO<sub>sáng</sub></code>! Ở chai tối, từ <code>7,2 mg O₂/L</code> chỉ bị hô hấp lấy đi <code>−1,6 mg O₂/L</code> còn đúng <code>5,6 mg O₂/L = DO<sub>tối</sub></code>! Tỉ số <code>GPP ÷ R = 4,8 ÷ 1,6 = 3,0 &gt; 1</code> cho thấy tầng mặt hồ ban ngày là vùng tự dưỡng mạnh, cung cấp oxy dồi dào cho cá và động vật thủy sinh. Vậy đáp số chính xác là <code>4,8 mg O₂/L</code>.</p>`
        },
        {
          tab: 'Cách 2: Khử đại số DO₀ (DO_sáng − DO_tối)',
          title: 'Trừ vế theo vế hai phương trình trạng thái cuối để chứng minh GPP độc lập hoàn toàn với DO₀',
          bodyHtml: `<p><b>Bước 1 (Viết hai phương trình bảo toàn khối lượng O₂ tại thời điểm kết thúc 6 giờ):</b></p>
<p>Gọi <code>DO₀</code> là nồng độ oxy hòa tan ban đầu trong nước hồ, <code>GPP</code> là tổng lượng oxy quang hợp sinh ra và <code>R</code> là tổng lượng oxy hô hấp tiêu thụ trong <code>6 giờ</code>. Nồng độ oxy cuối kỳ trong hai chai thỏa mãn hệ phương trình tuyến tính:</p>
<div class="math-block">(1) Chai sáng: &nbsp;DO<sub>sáng</sub> = DO₀ + GPP − R<br/>(2) Chai tối: &nbsp;&nbsp;&nbsp;DO<sub>tối</sub> &nbsp;= DO₀ − R</div>
<p>✅ <b>Chốt Bước 1:</b> Biểu diễn trực tiếp <code>DO<sub>sáng</sub></code> và <code>DO<sub>tối</sub></code> theo <code>DO₀, GPP, R</code>.</p>

<p><b>Bước 2 (Lấy phương trình (1) trừ vế theo vế cho phương trình (2) để khử đồng thời DO₀ và R):</b></p>
<p>Thực hiện phép trừ đại số <code>(1) − (2)</code>:</p>
<div class="math-block">DO<sub>sáng</sub> − DO<sub>tối</sub> = (DO₀ + GPP − R) − (DO₀ − R) = (DO₀ − DO₀) + GPP + (−R + R) = GPP</div>
<p>Một kết quả đại số tuyệt đẹp hiện ra: để tính riêng <b>năng suất sơ cấp thô <code>GPP</code></b>, đại lượng <code>DO₀</code> tự triệt tiêu hoàn toàn!</p>
<p>✅ <b>Chốt Bước 2:</b> Chứng minh hằng đẳng thức rút gọn <code>GPP = DO<sub>sáng</sub> − DO<sub>tối</sub></code>.</p>

<p><b>Bước 3 (Thay trực tiếp hai số đo cuối kỳ tính GPP trong một phép trừ duy nhất):</b></p>
<div class="math-block">GPP = DO<sub>sáng</sub> − DO<sub>tối</sub> = 10,4 mg O₂/L − 5,6 mg O₂/L = 4,8 (mg O₂/L)</div>
<p>✅ <b>Chốt Bước 3:</b> Chỉ một phép trừ thu ngay <code>GPP = 4,8 mg O₂/L</code>.</p>

<p><b>Bước 4 (Ý nghĩa thực nghiệm sâu sắc của Cách 2 trong đề thi Thực hành IBO / BBO):</b></p>
<p>Trong thực hành ngoài thực địa, nếu chẳng may chai mẫu ban đầu <code>DO₀</code> bị vỡ hoặc lọt bọt khí làm hỏng phép chuẩn độ Winkler ở <code>t = 0</code>, nhà sinh thái học vẫn <b>xác định chính xác 100% giá trị <code>GPP</code></b> chỉ từ hai chai sáng và chai tối (chỉ khi nào cần tách riêng <code>NPP</code> và <code>R</code> thì mới bắt buộc phải dùng đến <code>DO₀ = 7,2 mg O₂/L</code>)! Cả hai cách đều hội tụ tại <code>4,8 mg O₂/L</code>.</p>`
        },
        {
          tab: 'Cách 3: Tốc độ dòng oxy theo giờ',
          title: 'Tính tốc độ biến thiên nồng độ oxy trung bình mỗi giờ ở hai chai rồi tích hợp trên thời đoạn 6 giờ',
          bodyHtml: `<p><b>Bước 1 (Chuyển đổi số liệu đo tích lũy sang tốc độ dòng oxy trung bình theo giờ):</b></p>
<p>Trong các mô hình thủy sinh học động lực, người ta biểu diễn quá trình trao đổi khí qua tốc độ biến thiên nồng độ oxy theo đơn vị thời gian <code>v = ΔDO ÷ Δt</code> (đơn vị <code>mg O₂/(L·giờ)</code>) trên khoảng thời gian phơi mẫu <code>Δt = 6 giờ</code>.</p>
<p>✅ <b>Chốt Bước 1:</b> Thiết lập biến tốc độ dòng oxy để kiểm soát yếu tố thời gian phơi mẫu <code>Δt = 6 giờ</code>.</p>

<p><b>Bước 2 (Tính tốc độ tăng oxy ròng ở chai sáng và tốc độ tiêu thụ oxy hô hấp ở chai tối):</b></p>
<div class="math-block">v<sub>NPP</sub> = <span class="m-frac"><span class="num">10,4 − 7,2</span><span class="den">6 giờ</span></span> = <span class="m-frac"><span class="num">3,2</span><span class="den">6</span></span> = <span class="m-frac"><span class="num">8</span><span class="den">15</span></span> mg O₂/(L·giờ)<br/>v<sub>R</sub> = <span class="m-frac"><span class="num">7,2 − 5,6</span><span class="den">6 giờ</span></span> = <span class="m-frac"><span class="num">1,6</span><span class="den">6</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">15</span></span> mg O₂/(L·giờ)</div>
<p>Tổng công suất giải phóng oxy thực của bộ máy quang hợp trong mỗi giờ chiếu sáng là:</p>
<div class="math-block">v<sub>GPP</sub> = v<sub>NPP</sub> + v<sub>R</sub> = <span class="m-frac"><span class="num">8</span><span class="den">15</span></span> + <span class="m-frac"><span class="num">4</span><span class="den">15</span></span> = <span class="m-frac"><span class="num">12</span><span class="den">15</span></span> = 0,80 mg O₂/(L·giờ)</div>
<p>✅ <b>Chốt Bước 2:</b> Cường độ quang hợp tổng trung bình đạt <code>0,80 mg O₂/(L·giờ)</code>.</p>

<p><b>Bước 3 (Nhân tốc độ quang hợp tổng với thời gian phơi sáng 6 giờ để ra tổng GPP):</b></p>
<div class="math-block">GPP<sub>(6 giờ)</sub> = v<sub>GPP</sub> × Δt = 0,80 mg O₂/(L·giờ) × 6 giờ = 4,8 (mg O₂/L)</div>
<p>✅ <b>Chốt Bước 3:</b> Lượng oxy quang hợp tổng trong <code>6 giờ</code> bằng đúng <code>4,8 mg O₂/L</code>.</p>

<p><b>Bước 4 (Khả năng ngoại suy chu kỳ ngày – đêm 24 giờ của Cách 3 &amp; Kết luận):</b></p>
<p>Nhờ biết tốc độ theo giờ (<code>v<sub>GPP</sub> = 0,80</code> ban ngày và <code>v<sub>R</sub> ≈ 4/15</code> suốt <code>24 giờ</code> cả ngày lẫn đêm!), <b>Cách 3</b> là công cụ duy nhất giải được các bài toán BBO / USABO nâng cao khi thời gian phơi chai sáng (ví dụ <code>6 giờ</code>) khác với thời gian ủ chai tối (ví dụ <code>12 giờ</code>) hoặc khi tính cân bằng oxy suốt một chu kỳ <code>12 giờ sáng + 12 giờ tối</code>! Đáp số của bài toán là <code>4,8 mg O₂/L</code>.</p>`
        }
      ],
      finalAnswerHtml: `Năng suất sơ cấp thô trong <code>6 giờ</code> thí nghiệm là <code>GPP = 4,8 mg O₂/L</code>.`,
      answerCalcHtml: `<code>NPP = 10,4 − 7,2 = 3,2 mg O₂/L; R = 7,2 − 5,6 = 1,6 mg O₂/L ⇒ GPP = NPP + R = 3,2 + 1,6 = 10,4 − 5,6 = 4,8 mg O₂/L</code>.`,
      answerVerifyHtml: `Kiểm chứng: <code>DO<sub>sáng</sub> = DO₀ + GPP − R = 7,2 + 4,8 − 1,6 = 10,4 mg O₂/L</code>; <code>DO<sub>tối</sub> = DO₀ − R = 7,2 − 1,6 = 5,6 mg O₂/L</code> (khớp tuyệt đối).`,
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Nhầm năng suất ròng NPP = DO_sáng − DO₀ với năng suất thô GPP):</b> Chỉ lấy <code>10,4 − 7,2 = 3,2 mg O₂/L</code> mà quên cộng lại lượng oxy đã bị chính sinh vật trong chai sáng tiêu thụ cho hô hấp (<code>1,6 mg O₂/L</code>)!</li><li><b>Bẫy 2 (Tự ý lấy kết quả 4,8 chia cho 6 giờ ra 0,80):</b> Đề hỏi rõ tổng <code>GPP</code> <i>"trong 6 giờ theo <code>mg O₂/L</code>"</i> chứ không hỏi tốc độ theo <code>mg O₂/(L·giờ)</code>!</li><li><b>Bẫy 3 (Trừ ngược dấu lượng hô hấp R thay vì cộng):</b> Lấy <code>NPP − R = 3,2 − 1,6 = 1,6 mg O₂/L</code>.</li></ul>`,
      mindsetHtml: `<p><b>Quy đổi từ mg O₂/L sang mg Cacbon cố định (mg C/L):</b> Theo phương trình quang hợp chuẩn <code>6 CO₂ + 6 H₂O ⟶ C₆H₁₂O₆ + 6 O₂</code> (với <code>PQ = 1,0</code>), cứ giải phóng <code>32 mg O₂</code> thì tảo cố định được <code>12 mg C</code> (tỉ lệ khối lượng <code>12 ÷ 32 = 0,375</code>). Do đó <code>GPP = 4,8 mg O₂/L</code> tương đương cố định đúng <code>4,8 × 0,375 = 1,8 mg C/L</code>!</p>`,
      exam2: {
        title: 'Tính Năng Suất Sơ Cấp Tinh (NPP) Của Hệ Sinh Thái Đồng Cỏ Từ GPP & Tỷ Lệ Hô Hấp Tự Dưỡng R_a',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Sinh ĐHSP, KHTN & USABO Open',
        twistSummary: 'Khắc sâu phương trình nền tảng của dòng năng lượng bậc dinh dưỡng cấp 1: NPP = GPP − R_a = GPP × (1 − r_a) là toàn bộ ngân sách sinh khối khả dụng nuôi mọi sinh vật dị dưỡng!',
        vizTitle: 'Cân Bằng Năng Lượng Bậc Sinh Vật Sản Xuất Đồng Cỏ: GPP (4500) = NPP + Hô Hấp R_a (36%)',
        vizGuideHtml: `Quan sát dòng năng lượng quang hợp tổng <code>GPP = 4500 kcal/(m²·năm)</code> tách làm hai nhánh: <code>36%</code> tỏa nhiệt hô hấp tự dưỡng <code>R<sub>a</sub></code> và <code>64%</code> tích lũy thành sinh khối thực vật <code>NPP</code>.`,
        answerUnit: 'kcal/(m²·năm)',
        answerTolerance: { value: 2880, relTol: 0.005, absTol: 5 },
        answerPlaceholder: 'Nhập năng suất sơ cấp tinh NPP theo kcal/(m²·năm)...',
        acceptedAnswers: ['2880'],
        statementHtml: `<p>Khảo sát dòng năng lượng qua bậc dinh dưỡng cấp <code>1</code> (thảm thực vật tự dưỡng) của một hệ sinh thái đồng cỏ ôn đới trong suốt một năm ghi nhận năng suất sơ cấp thô đạt <code>GPP = 4500 kcal/(m²·năm)</code>. Để duy trì các hoạt động sống nội bào như hút khoáng chủ động ở rễ, vận chuyển chất hữu cơ qua mạch rây và tổng hợp đại phân tử, bản thân thảm thực vật đồng cỏ đã sử dụng hết <code>36%</code> năng lượng <code>GPP</code> cho quá trình hô hấp tự dưỡng (<code>R<sub>a</sub></code>).</p><p>Tính <b>năng suất sơ cấp tinh</b> (<code>NPP</code> — <i>Net Primary Production</i>) tích lũy thành sinh khối mới của đồng cỏ trong năm đó theo đơn vị <code>kcal/(m²·năm)</code>.</p>`,
        hints: [
          `Phương trình bảo toàn năng lượng tại sinh vật sản xuất: <code>GPP = NPP + R<sub>a</sub> ⇔ NPP = GPP − R<sub>a</sub></code>.`,
          `Tính năng lượng tiêu hao cho hô hấp tự dưỡng <code>R<sub>a</sub> = 36% × 4500 kcal/(m²·năm)</code>, hoặc nhận xét ngay phần còn lại tích lũy thành <code>NPP</code> chiếm <code>100% − 36% = 64%</code> của <code>GPP</code>!`,
          `Thực hiện phép nhân <code>4500 × 0,64</code> để tìm <code>NPP</code>.`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong sinh thái học hệ sinh thái, <b>Năng suất sơ cấp tinh (<code>NPP</code>)</b> là một trong những chỉ số quan trọng nhất trên Trái Đất vì nó định đoạt "trần ngân sách lương thực" tối đa mà toàn bộ động vật ăn cỏ, động vật ăn thịt và vi sinh vật phân giải trong hệ sinh thái đó được phép tiêu xài! Lục lạp của cỏ cố định ánh sáng tạo ra tổng thu nhập hóa năng <code>GPP = 4500 kcal/(m²·năm)</code>, nhưng ti thể của chính rễ, thân, lá cỏ phải đóng "thuế duy trì sự sống" là hô hấp tự dưỡng <code>R<sub>a</sub> = 36% GPP</code>. Chỉ phần thu nhập sau thuế (<code>64% GPP</code>) mới kết tinh thành mô lá, thân, rễ và hạt cỏ mới!</p><ol><li><b>Mở khóa 1 (Tính chi phí hô hấp tự dưỡng R<sub>a</sub> hoặc tỷ phần tích lũy CUE):</b> Tỷ phần chuyển thành sinh khối ròng là <code>100% − 36% = 64% = 0,64</code>.</li><li><b>Mở khóa 2 (Nhân với năng suất sơ cấp thô GPP):</b> <code>NPP = 4500 × 0,64 = 2880 kcal/(m²·năm)</code>.</li><li><b>Mở khóa 3 (Kiểm tra đối chiếu R<sub>a</sub> + NPP = GPP):</b> <code>R<sub>a</sub> = 1620</code> cộng <code>NPP = 2880</code> bằng đúng <code>4500 kcal/(m²·năm)</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân định rõ GPP, R_a và NPP &amp; Kiểm tra đồng nhất đơn vị):</b></p>
<ul>
  <li><b>Năng suất sơ cấp thô của thảm cỏ:</b> <code>GPP = 4500 kcal/(m²·năm)</code>.</li>
  <li><b>Tỉ lệ năng lượng tiêu hao cho hô hấp tự dưỡng của thực vật:</b> <code>r<sub>a</sub> = R<sub>a</sub> ÷ GPP = 36% = 0,36</code>.</li>
  <li><b>Đại lượng cần tìm:</b> Năng suất sơ cấp tinh <code>NPP</code> (cùng thứ nguyên <code>kcal/(m²·năm)</code>).</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Các đại lượng đã đồng nhất hoàn toàn về đơn vị diện tích – thời gian <code>kcal/(m²·năm)</code>.</p>

<p><b>Bước 2 (Thiết lập phương trình bảo toàn năng lượng tại bậc sinh vật sản xuất):</b></p>
<p>Theo định luật I nhiệt động lực học áp dụng cho quần thể thực vật tự dưỡng, tổng hóa năng cố định trong quang hợp (<code>GPP</code>) phân bổ trọn vẹn vào hai phần là năng lượng giải phóng qua hô hấp thực vật (<code>R<sub>a</sub></code>) và năng lượng tích lũy trong sinh khối mới (<code>NPP</code>):</p>
<div class="math-block">GPP = NPP + R<sub>a</sub> &nbsp;;&nbsp; với &nbsp;R<sub>a</sub> = r<sub>a</sub> × GPP &nbsp;⇒&nbsp; NPP = GPP − R<sub>a</sub></div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập hệ thức cân bằng <code>NPP = GPP − (0,36 × GPP)</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính tường minh R_a và NPP):</b></p>
<p>Thay <code>GPP = 4500 kcal/(m²·năm)</code> và <code>r<sub>a</sub> = 0,36</code> vào phương trình:</p>
<div class="math-block">R<sub>a</sub> = 0,36 × 4500 = 36 × 45 = 1620 kcal/(m²·năm)<br/>NPP = 4500 − 1620 = 2880 kcal/(m²·năm)</div>
<p>✅ <b>Chốt Bước 3:</b> Năng suất sơ cấp tinh của hệ sinh thái đồng cỏ đạt <code>2880 kcal/(m²·năm)</code>.</p>

<p><b>Bước 4 (Kiểm chứng tỷ số sinh lý CUE của hệ đồng cỏ &amp; Kết luận):</b></p>
<p>Kiểm tra lại tổng <code>1620 + 2880 = 4500 kcal/(m²·năm) = GPP</code> và tỷ lệ <code>1620 ÷ 4500 = 0,36 = 36%</code>! Giá trị hiệu suất sử dụng cacbon của cỏ <code>NPP / GPP = 64%</code> hoàn toàn phù hợp với đặc trưng sinh học của thực vật thân thảo (không phải nuôi khối mô thân gỗ khổng lồ như cây rừng già vốn tốn tới <code>50–70% GPP</code> cho hô hấp!). Vậy đáp số chính xác là <code>2880 kcal/(m²·năm)</code>.</p>`,
        secondWayTab: 'Cách 2: Hiệu suất sử dụng Cacbon CUE = 64%',
        secondWayTitle: 'Nhân một bước qua chỉ số Hiệu suất sử dụng cacbon tự dưỡng CUE = 1 − (R_a / GPP)',
        secondWayHtml: `<p><b>Bước 1 (Xác định hệ số hiệu suất sử dụng cacbon thực vật CUE — Carbon Use Efficiency):</b></p>
<p>Trong sinh thái học biến đổi khí hậu hiện đại, tỷ phần của <code>GPP</code> được giữ lại thành sinh khối thực vật được định nghĩa là chỉ số <code>CUE = NPP ÷ GPP = 1 − r<sub>a</sub> = 100% − 36% = 64% = 16/25</code>.</p>

<p><b>Bước 2 (Nhân trực tiếp GPP với phân số tối giản 16/25 để tính nhẩm không sai số):</b></p>
<div class="math-block">NPP = GPP × CUE = 4500 × <span class="m-frac"><span class="num">16</span><span class="den">25</span></span> = (4500 ÷ 25) × 16 = 180 × 16 = 2880 kcal/(m²·năm)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Rút về phân số <code>16/25</code> (<code>4500 ÷ 25 = 180</code>) giúp bỏ qua bước tính trung gian <code>R<sub>a</sub></code> và giảm một nửa thời gian làm bài trắc nghiệm!</p>`,
        thirdWayTab: 'Cách 3: Tỉ số phân chia 16 phần : 9 phần',
        thirdWayTitle: 'Chia ngân sách GPP = 4500 thành 25 phần bằng nhau theo tỉ lệ nội bộ NPP : R_a = 16 : 9',
        thirdWayHtml: `<p><b>Bước 1 (Thiết lập tỉ số trực tiếp giữa hai nhánh phân bổ NPP và R_a):</b></p>
<p>Vì <code>R<sub>a</sub></code> chiếm <code>36%</code> và <code>NPP</code> chiếm <code>64%</code> tổng <code>GPP</code>, tỉ số giữa hai nhánh là <code>NPP : R<sub>a</sub> = 64 : 36 = 16 : 9</code> (tổng số phần bằng nhau là <code>16 + 9 = 25</code> phần).</p>

<p><b>Bước 2 (Tính giá trị năng lượng của 1 phần rồi suy ra đồng thời cả hai nhánh):</b></p>
<div class="math-block">Giá trị 1 phần = <span class="m-frac"><span class="num">4500</span><span class="den">16 + 9</span></span> = <span class="m-frac"><span class="num">4500</span><span class="den">25</span></span> = 180 kcal/(m²·năm)<br/>⇒ NPP = 16 × 180 = 2880 kcal/(m²·năm) &nbsp;;&nbsp; R<sub>a</sub> = 9 × 180 = 1620 kcal/(m²·năm)</div>

<p><b>Bước 3 (Ưu điểm mở rộng):</b> Phương pháp tỉ số <code>16 : 9</code> xử lý cực gọn cả các bài toán biến đổi khi đề không cho <code>GPP</code> mà cho biết <i>"hiệu số giữa năng suất sơ cấp tinh và hô hấp thực vật là <code>NPP − R<sub>a</sub> = 1260</code>"</i> (lập tức lấy <code>1260 ÷ (16 − 9) = 180</code> ra ngay <code>NPP = 2880</code>)!</p>`,
        finalAnswerHtml: `Năng suất sơ cấp tinh của đồng cỏ là <code>NPP = 2880 kcal/(m²·năm)</code>.`,
        answerCalcHtml: `<code>R<sub>a</sub> = 36% × 4500 = 1620 kcal/(m²·năm) ⇒ NPP = 4500 − 1620 = 64% × 4500 = 2880 kcal/(m²·năm)</code>.`,
        answerVerifyHtml: `Kiểm chứng bảo toàn năng lượng: <code>NPP (2880) + R<sub>a</sub> (1620) = 4500 kcal/(m²·năm) = GPP</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Tính ra R_a = 36% × 4500 = 1620 rồi vội vàng điền ngay 1620 làm đáp số):</b> Quên bước lấy <code>GPP − R<sub>a</sub></code> nên điền nhầm chi phí hô hấp thay vì năng suất sơ cấp tinh <code>NPP</code>!</li><li><b>Bẫy 2 (Cộng thêm 36% vào GPP thay vì trừ đi):</b> Nhầm công thức thành <code>4500 × 1,36 = 6120 kcal/(m²·năm)</code> (lẫn với bài toán biết <code>NPP</code> tìm ngược lại <code>GPP</code>!).</li><li><b>Bẫy 3 (Chia cho 0,64 thay vì nhân với 0,64):</b> Lấy <code>4500 ÷ 0,64 = 7031,25</code> — vi phạm định luật bảo toàn năng lượng vì <code>NPP</code> không bao giờ lớn hơn được <code>GPP</code>!</li></ul>`
      },
      exam3: {
        title: 'Ngân Sách Năng Lượng Ấu Trùng Sâu Ăn Lá & Hiệu Suất Sinh Trưởng Tinh (NPE) Động Vật Biến Nhiệt',
        exam: 'British Biology Olympiad (BBO), USABO Semifinal & Đề Chuyên Sinh KHTN',
        twistSummary: 'Phân tách chính xác năng lượng thức ăn ăn vào (I = 250 J) thành năng lượng bài tiết qua phân (F = 150 J) và năng lượng đồng hóa thực sự qua thành ruột (A = I − F = 100 J) để tính NPE = (P / A) × 100%.',
        vizTitle: 'Sơ Đồ Dòng Năng Lượng Sankey Qua Cơ Thể Sâu Ăn Lá: I (250 J) ⟶ F (150 J) + R (64 J) + P',
        vizGuideHtml: `Theo dõi <code>250 J</code> lá cây sâu ăn vào: <code>150 J</code> xenlulozơ thải nguyên qua phân <code>F</code>, chỉ có <code>A = 100 J</code> thấm qua ruột chia thành <code>R = 64 J</code> hô hấp và <code>P = 36 J</code> tăng trưởng mô mới.`,
        answerUnit: '%',
        answerTolerance: { value: 36, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất sinh trưởng tinh NPE (%)...',
        acceptedAnswers: ['36', '36.0', '36,0'],
        statementHtml: `<p>Trong thí nghiệm đo ngân sách năng lượng cá thể của ấu trùng sâu bướm ăn lá cây sồi, các nhà sinh thái học xác định được trong một ngày: tổng năng lượng chứa trong phần lá cây mà sâu đã cắn nuốt vào ống tiêu hóa là <code>I = 250 J</code>; năng lượng không tiêu hóa được thải ra ngoài theo phân là <code>F = 150 J</code>; năng lượng tiêu hao cho hoạt động hô hấp tế bào là <code>R = 64 J</code>; toàn bộ phần năng lượng đồng hóa còn lại được tích lũy để tổng hợp sinh khối mô cơ thể mới (<code>P</code>).</p><p>Tính <b>hiệu suất sinh trưởng tinh</b> (còn gọi là hiệu suất sản xuất ròng — <i>Net Production Efficiency</i>) <code>NPE = [P ÷ (I − F)] × 100%</code> của ấu trùng sâu ăn lá theo đơn vị <code>%</code>.</p>`,
        hints: [
          `Tính năng lượng thực sự được hấp thu qua thành ruột của sâu (năng lượng đồng hóa): <code>A = I − F = 250 − 150</code> (J).`,
          `Từ năng lượng đã đồng hóa <code>A</code>, trừ đi phần đốt cháy cho hô hấp tế bào <code>R = 64 J</code> để tìm năng lượng tạo sinh khối mới <code>P = A − R</code>.`,
          `Thay vào công thức <code>NPE = (P ÷ A) × 100%</code>!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao phần phân thải ra ngoài (<code>F = 150 J</code>, chủ yếu là sợi <i>xenlulozơ</i> và <i>lignin</i> vách tế bào thực vật mà sâu không có enzyme phân giải) lại phải bị trừ bỏ khỏi mẫu số khi tính hiệu suất sinh trưởng tinh <code>NPE</code>? Bởi vì khối thức ăn nằm trong lòng ống tiêu hóa thực chất vẫn thuộc "không gian thông với bên ngoài cơ thể" — chưa từng đi qua màng tế bào biểu mô ruột vào máu và mô của con sâu! Năng lượng thực sự đi vào chuyển hóa nội bào của sâu chỉ là <b>năng lượng đồng hóa <code>A = I − F = 250 − 150 = 100 J</code></b>. Nhờ là động vật biến nhiệt (không phải đốt năng lượng sưởi ấm cơ thể ở <code>37 °C</code> như chim và thú vốn tốn tới <code>97–99% A</code> cho hô hấp!), con sâu chỉ tốn <code>64 J</code> cho hô hấp và dành được tới <code>36 J</code> đắp thành thịt mới (<code>NPE = 36%</code>)!</p><ol><li><b>Mở khóa 1 (Tính năng lượng đồng hóa A):</b> <code>A = I − F = 250 − 150 = 100 J</code>.</li><li><b>Mở khóa 2 (Tính sản lượng thứ cấp P):</b> <code>P = A − R = 100 − 64 = 36 J</code>.</li><li><b>Mở khóa 3 (Chốt hiệu suất sinh trưởng tinh NPE):</b> <code>NPE = (36 ÷ 100) × 100% = 36%</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Xác định ý nghĩa sinh học của 4 đại lượng I, F, R, P &amp; Công thức đích):</b></p>
<ul>
  <li><b>Năng lượng thức ăn tiêu thụ (<i>Ingestion</i>):</b> <code>I = 250 J</code>.</li>
  <li><b>Năng lượng thải bỏ qua phân (<i>Feces</i> — chưa được hấp thu qua thành ruột):</b> <code>F = 150 J</code>.</li>
  <li><b>Năng lượng tiêu hao qua hô hấp tế bào (<i>Respiration</i>):</b> <code>R = 64 J</code>.</li>
  <li><b>Đại lượng cần tìm:</b> Hiệu suất sinh trưởng tinh <code>NPE = [P ÷ (I − F)] × 100%</code> theo <code>%</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Mọi đại lượng năng lượng đều đồng nhất theo đơn vị chuẩn Jun (<code>J</code>).</p>

<p><b>Bước 2 (Thiết lập hệ phương trình bảo toàn năng lượng hai chặng qua ống tiêu hóa và tế bào):</b></p>
<p>Theo sơ đồ dòng năng lượng sinh thái cá thể (Campbell Biology), năng lượng ăn vào tách làm hai nhánh tại thành ruột, sau đó phần đồng hóa tách tiếp làm hai nhánh tại ti thể và mô tăng trưởng:</p>
<div class="math-block">Chặng 1 (Tiêu hóa – Hấp thu): &nbsp;I = A + F &nbsp;⇔&nbsp; A = I − F<br/>Chặng 2 (Chuyển hóa nội bào): &nbsp;A = P + R &nbsp;⇔&nbsp; P = A − R = I − F − R<br/>⇒ NPE = <span class="m-frac"><span class="num">P</span><span class="den">A</span></span> × 100% = <span class="m-frac"><span class="num">I − F − R</span><span class="den">I − F</span></span> × 100%</div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập biểu thức tường minh <code>A = I − F</code>, <code>P = A − R</code> và <code>NPE = (P ÷ A) × 100%</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính chính xác NPE):</b></p>
<p>Thay <code>I = 250 J</code>, <code>F = 150 J</code> và <code>R = 64 J</code> vào từng chặng:</p>
<div class="math-block">A = 250 J − 150 J = 100 (J)<br/>P = 100 J − 64 J = 36 (J)<br/>NPE = <span class="m-frac"><span class="num">36 J</span><span class="den">100 J</span></span> × 100% = 36%</div>
<p>✅ <b>Chốt Bước 3:</b> Hiệu suất sinh trưởng tinh của ấu trùng sâu ăn lá bằng đúng <code>36%</code>.</p>

<p><b>Bước 4 (Kiểm chứng cân bằng năng lượng khép kín I = F + R + P &amp; Đối chiếu sinh lý động vật):</b></p>
<p>Kiểm tra định luật bảo toàn năng lượng: <code>F + R + P = 150 + 64 + 36 = 250 J = I</code> — không thất thoát một Jun nào! Giá trị <code>NPE = 36%</code> (kèm hiệu suất đồng hóa thấp <code>AE = 100 ÷ 250 = 40%</code> do lá sồi giàu xơ) là chữ ký sinh lý điển hình của côn trùng ăn thực vật biến nhiệt (so với chim ăn hạt đẳng nhiệt có <code>AE ≈ 75–80%</code> nhưng <code>NPE</code> chỉ đạt <code>1–2%</code>!). Vậy đáp số chính xác là <code>36%</code>.</p>`,
        secondWayTab: 'Cách 2: Phần bù tỷ trọng hô hấp 1 − R/A',
        secondWayTitle: 'Chuẩn hóa trực tiếp ngân sách đồng hóa A = 100 J về 100% rồi trừ tỷ lệ tiêu hao hô hấp R/A',
        secondWayHtml: `<p><b>Bước 1 (Chia phương trình chuyển hóa nội bào P + R = A cho năng lượng đồng hóa A):</b></p>
<p>Sau khi có <code>A = I − F = 250 − 150 = 100 J</code>, ta chia cả hai vế của <code>P + R = A</code> cho <code>A</code> để thu đẳng thức không thứ nguyên: <code>(P ÷ A) + (R ÷ A) = 1</code>, nghĩa là tổng hiệu suất sinh trưởng tinh và tỷ lệ chi phí hô hấp luôn bằng <code>100%</code>.</p>

<p><b>Bước 2 (Tính thẳng phần bù từ chi phí hô hấp R = 64 J trên A = 100 J):</b></p>
<div class="math-block">NPE = <span class="m-frac"><span class="num">A − R</span><span class="den">A</span></span> × 100% = 100% − <span class="m-frac"><span class="num">64</span><span class="den">100</span></span> × 100% = 100% − 64% = 36%</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Khi mẫu số đồng hóa vừa tròn <code>A = 100 J</code>, mỗi <code>1 J</code> hô hấp ứng với đúng <code>1%</code> tiêu hao, giúp trừ nhẩm <code>100% − 64% = 36%</code> trong tích tắc!</p>`,
        thirdWayTab: 'Cách 3: Thương số hai hiệu suất GPE ÷ AE',
        thirdWayTitle: 'Liên kết Hiệu suất sản xuất thô (GPE = P/I) và Hiệu suất đồng hóa (AE = A/I) qua GPE = AE × NPE',
        thirdWayHtml: `<p><b>Bước 1 (Tính riêng hai chỉ số hiệu suất tính trên tổng lượng thức ăn ăn vào I = 250 J):</b></p>
<p>Trong hệ thống ba hiệu suất sinh thái dinh dưỡng: Hiệu suất đồng hóa là <code>AE = (I − F) ÷ I = 100 ÷ 250 = 0,40</code> (<code>40%</code>); Hiệu suất sản xuất thô (hiệu suất chuyển hóa thức ăn) là <code>GPE = P ÷ I = (250 − 150 − 64) ÷ 250 = 36 ÷ 250 = 0,144</code> (<code>14,4%</code>).</p>

<p><b>Bước 2 (Sử dụng hằng đẳng thức nhân chuỗi GPE = AE × NPE để giải NPE):</b></p>
<div class="math-block"><span class="m-frac"><span class="num">P</span><span class="den">I</span></span> = <span class="m-frac"><span class="num">A</span><span class="den">I</span></span> × <span class="m-frac"><span class="num">P</span><span class="den">A</span></span> &nbsp;⇔&nbsp; NPE = <span class="m-frac"><span class="num">GPE</span><span class="den">AE</span></span> × 100% = <span class="m-frac"><span class="num">14,4%</span><span class="den">40%</span></span> × 100% = 36%</div>

<p><b>Bước 3 (Giá trị USABO / IBO):</b> Hằng đẳng thức <code>GPE = AE × NPE</code> là công cụ giải nhanh bắt buộc khi đề thi không cho số Jun tuyệt đối mà chỉ cho hai thông số phần trăm <code>AE = 40%</code> và <code>GPE = 14,4%</code>!</p>`,
        finalAnswerHtml: `Hiệu suất sinh trưởng tinh của sâu ăn lá là <code>NPE = 36%</code>.`,
        answerCalcHtml: `<code>A = I − F = 250 − 150 = 100 J; P = A − R = 100 − 64 = 36 J ⇒ NPE = (36 ÷ 100) × 100% = 36%</code>.`,
        answerVerifyHtml: `Kiểm chứng bảo toàn năng lượng: <code>F (150 J) + R (64 J) + P (36 J) = 250 J = I</code>; đồng thời <code>AE (40%) × NPE (36%) = 14,4% = P ÷ I (36 ÷ 250)</code>.`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Chia P = 36 J cho tổng thức ăn ăn vào I = 250 J thay vì A = 100 J):</b> Tính <code>(36 ÷ 250) × 100% = 14,4%</code> — đó là <i>hiệu suất sản xuất thô</i> <code>GPE</code> chứ không phải <code>NPE</code>!</li><li><b>Bẫy 2 (Điền nhầm tỷ lệ hô hấp R / A = 64%):</b> Chia nhầm <code>64 ÷ 100 = 64%</code> mà quên trừ khỏi <code>100%</code>.</li><li><b>Bẫy 3 (Điền nhầm hiệu suất đồng hóa AE = 40%):</b> Mới tính xong <code>(250 − 150) ÷ 250 = 40%</code> đã dừng lại ghi đáp án!</li></ul>`
      },
      exam4: {
        title: 'Năng Suất Hệ Sinh Thái Ròng (NEP) Trong Quá Trình Diễn Thế Nguyên Sinh Hình Thành Rừng Trẻ',
        exam: 'IBO Quốc Tế, USABO Semifinal & Đề Tuyển Sinh Vào 10 Chuyên Sinh KHTN',
        twistSummary: 'Phân biệt rạch ròi Năng suất sơ cấp tinh NPP (chỉ trừ hô hấp thực vật R_a) với Năng suất hệ sinh thái ròng NEP = GPP − R_hệ (trừ hô hấp của TOÀN BỘ quần xã gồm thực vật + động vật + vi sinh vật)!',
        vizTitle: 'Động Học Diễn Thế Nguyên Sinh (Năm Thứ 120): Cán Cân GPP (40) vs. R_hệ (90% GPP) & Bể Tích Lũy NEP',
        vizGuideHtml: `Quan sát đường cong <code>GPP</code> và <code>R<sub>hệ</sub></code> qua các giai đoạn diễn thế của Odum: tại năm thứ <code>120</code> (rừng trẻ đang lớn), <code>GPP &gt; R<sub>hệ</sub></code> tạo thặng dư sinh khối – mùn ròng <code>NEP &gt; 0</code>.`,
        answerUnit: 'tấn/(ha·năm)',
        answerTolerance: { value: 4, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập năng suất hệ sinh thái ròng NEP theo tấn/(ha·năm)...',
        acceptedAnswers: ['4', '4.0', '4,0'],
        statementHtml: `<p>Theo học thuyết phát triển hệ sinh thái của Eugene P. Odum, trong giai đoạn rừng trẻ đang tích lũy sinh khối của quá trình diễn thế nguyên sinh, tổng lượng chất hữu cơ do thảm thực vật quang hợp tổng hợp luôn vượt tổng lượng chất hữu cơ bị phân giải bởi hô hấp của toàn quần xã. Tại mốc năm thứ <code>120</code> của một khu rừng trẻ ôn đới, các trạm tháp đo dòng xoáy khí tượng (<i>eddy covariance</i>) xác định được tổng quang hợp là <code>GPP = 40 tấn/(ha·năm)</code> (quy đổi theo khối lượng chất khô hữu cơ) và tổng hô hấp của toàn bộ hệ sinh thái <code>R<sub>hệ</sub></code> (bao gồm cả hô hấp tự dưỡng của thực vật <code>R<sub>a</sub></code> lẫn hô hấp dị dưỡng của động vật và vi sinh vật đất <code>R<sub>h</sub></code>) bằng <code>90%</code> của <code>GPP</code>.</p><p>Tính <b>năng suất hệ sinh thái ròng</b> <code>NEP = GPP − R<sub>hệ</sub></code> tại thời điểm năm thứ <code>120</code> đó theo đơn vị <code>tấn/(ha·năm)</code>.</p>`,
        hints: [
          `Lưu ý con số <code>120</code> (năm thứ <code>120</code> của diễn thế) chỉ định vị mốc thời điểm khảo sát rừng trẻ, không phải là nhân tử nhân chia vào năng suất hàng năm!`,
          `Tính tổng hô hấp của toàn bộ quần xã trong năm đó: <code>R<sub>hệ</sub> = 90% × 40 tấn/(ha·năm)</code>.`,
          `Áp dụng định nghĩa <code>NEP = GPP − R<sub>hệ</sub></code> để tìm lượng sinh khối và mùn hữu cơ tích lũy ròng thêm mỗi năm trên <code>1 ha</code> rừng!`
        ],
        thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Rất nhiều học sinh giỏi vẫn lẫn lộn giữa <code>NPP</code> và <code>NEP</code> khi đọc báo cáo hấp thụ cacbon rừng! Hãy phân biệt thật sắc: nếu bạn chỉ lấy <code>GPP</code> trừ hô hấp của riêng cây xanh (<code>R<sub>a</sub></code>), bạn được <code>NPP</code>; nhưng lá rụng và cành khô trong <code>NPP</code> sau đó lại bị nấm, vi khuẩn đất và côn trùng ăn rồi hô hấp thải ngược trở lại khí quyển một lượng <code>R<sub>h</sub></code> (hô hấp dị dưỡng)! Chỉ khi lấy <code>GPP</code> trừ đi <b>tổng hô hấp của cả khu rừng <code>R<sub>hệ</sub> = R<sub>a</sub> + R<sub>h</sub></code></b>, phần còn dư lại mới thực sự là lượng sinh khối gỗ và mùn đất tăng thêm ròng của toàn hệ sinh thái (<b><code>NEP — Net Ecosystem Production</code></b>)! Ở rừng trẻ năm thứ <code>120</code>, <code>R<sub>hệ</sub> = 90% GPP</code> nên khu rừng là một "bể hút Cacbon ròng" (<code>NEP = +4 tấn/(ha·năm)</code>); còn khi diễn thế chạm đỉnh cực đỉnh (<i>climax</i> rừng nguyên sinh già), <code>R<sub>hệ</sub> ≈ 100% GPP</code> khiến <code>NEP ≈ 0</code>!</p><ol><li><b>Mở khóa 1 (Lọc dữ kiện định vị thời gian "năm thứ 120"):</b> Đơn vị cần tìm là tốc độ hàng năm <code>tấn/(ha·năm)</code> tại thời điểm năm thứ <code>120</code>, nên tuyệt đối không nhân hay chia với <code>120</code>!</li><li><b>Mở khóa 2 (Tính tổng hô hấp toàn hệ R<sub>hệ</sub>):</b> <code>R<sub>hệ</sub> = 90% × 40 = 36 tấn/(ha·năm)</code>.</li><li><b>Mở khóa 3 (Tính năng suất hệ sinh thái ròng NEP):</b> <code>NEP = 40 − 36 = 4 tấn/(ha·năm)</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Phân biệt NEP với NPP &amp; Nhận diện mốc thời gian định vị diễn thế):</b></p>
<ul>
  <li><b>Thời điểm khảo sát trên trục diễn thế nguyên sinh:</b> Năm thứ <code>120</code> (thông số định vị giai đoạn rừng trẻ đang tích lũy sinh khối, không tham gia phép tính tốc độ thường niên).</li>
  <li><b>Năng suất sơ cấp thô (tổng quang hợp):</b> <code>GPP = 40 tấn/(ha·năm)</code>.</li>
  <li><b>Tổng hô hấp toàn quần xã (<code>R<sub>hệ</sub> = R<sub>a</sub> + R<sub>h</sub></code>):</b> Chiếm tỷ lệ <code>90%</code> so với <code>GPP</code> (tức <code>R<sub>hệ</sub> = 0,90 × GPP</code>).</li>
  <li><b>Đại lượng cần tìm:</b> Năng suất hệ sinh thái ròng <code>NEP</code> theo đơn vị <code>tấn/(ha·năm)</code>.</li>
</ul>
<p>✅ <b>Chốt Bước 1:</b> Tách lọc dữ kiện nhiễu <code>120 năm</code> và xác lập quan hệ <code>R<sub>hệ</sub> = 0,90 × GPP</code>.</p>

<p><b>Bước 2 (Thiết lập phương trình cân bằng vật chất hữu cơ ròng của toàn hệ sinh thái):</b></p>
<p>Theo định nghĩa năng suất hệ sinh thái ròng (Odum, 1969; Chapin et al.), độ tích lũy chất hữu cơ ròng của toàn hệ trong một đơn vị thời gian bằng tổng đầu vào cố định quang hợp trừ tổng đầu ra hô hấp của mọi bậc dinh dưỡng:</p>
<div class="math-block">R<sub>hệ</sub> = R<sub>a</sub> + R<sub>h</sub> = 0,90 × GPP &nbsp;⇒&nbsp; NEP = GPP − R<sub>hệ</sub></div>
<p>✅ <b>Chốt Bước 2:</b> Thiết lập phương trình chuẩn <code>NEP = GPP − (0,90 × GPP)</code>.</p>

<p><b>Bước 3 (Thay số tuần tự không nhảy bước &amp; Tính giá trị NEP kèm đơn vị):</b></p>
<p>Thay <code>GPP = 40 tấn/(ha·năm)</code> vào hệ thức vừa lập:</p>
<div class="math-block">R<sub>hệ</sub> = 0,90 × 40 tấn/(ha·năm) = 36 tấn/(ha·năm)<br/>NEP = 40 tấn/(ha·năm) − 36 tấn/(ha·năm) = 4 tấn/(ha·năm)</div>
<p>✅ <b>Chốt Bước 3:</b> Năng suất hệ sinh thái ròng tại năm thứ <code>120</code> đạt <code>NEP = 4 tấn/(ha·năm)</code>.</p>

<p><b>Bước 4 (Kiểm chứng chỉ số diễn thế P/R của Odum &amp; Ý nghĩa bể hấp thụ Cacbon rừng trẻ):</b></p>
<p>Kiểm tra tổng khép kín: <code>R<sub>hệ</sub> (36) + NEP (4) = 40 tấn/(ha·năm) = GPP</code>! Chỉ số diễn thế <code>P / R = GPP ÷ R<sub>hệ</sub> = 40 ÷ 36 = 10/9 ≈ 1,11 &gt; 1</code> khẳng định khu rừng đang ở giai đoạn phát triển tự dưỡng tích lũy gỗ và mùn đất (mỗi năm <code>1 ha</code> rừng trẻ này cất giữ thêm <code>4 tấn</code> sinh khối khô, tương đương ~<code>1,9–2,0 tấn</code> Cacbon rút ròng khỏi khí quyển!). Vậy đáp số chính xác là <code>4 tấn/(ha·năm)</code>.</p>`,
        secondWayTab: 'Cách 2: Hệ số thặng dư diễn thế (1 − 90%)',
        secondWayTitle: 'Tính trực tiếp tỷ phần thặng dư hữu cơ không bị hô hấp phân giải (10% GPP)',
        secondWayHtml: `<p><b>Bước 1 (Biểu diễn NEP dưới dạng tỷ phần thặng dư của tổng quang hợp GPP):</b></p>
<p>Đặt thừa số chung <code>GPP</code> ra ngoài biểu thức <code>NEP = GPP − R<sub>hệ</sub> = GPP × [1 − (R<sub>hệ</sub> ÷ GPP)]</code>. Vì toàn bộ quần xã tự dưỡng và dị dưỡng tiêu thụ hết <code>90% GPP</code>, phần thặng dư sinh thái ròng được giữ lại trong hệ đúng bằng <code>100% − 90% = 10%</code> của <code>GPP</code>.</p>

<p><b>Bước 2 (Nhân một bước 10% với GPP = 40 tấn/(ha·năm)):</b></p>
<div class="math-block">NEP = (100% − 90%) × 40 = 10% × 40 = 4,0 tấn/(ha·năm)</div>

<p><b>Bước 3 (Đối chiếu với Cách 1):</b> Cách nhìn theo tỷ phần thặng dư <code>(1 − R<sub>hệ</sub>/GPP)</code> cho thấy trực tiếp quỹ đạo diễn thế: từ đồng cỏ tiên phong (<code>NEP/GPP ≈ 25–30%</code>) giảm dần qua rừng trẻ <code>120</code> tuổi (<code>10%</code>) và tiến dần về <code>0%</code> ở rừng già cực đỉnh!</p>`,
        thirdWayTab: 'Cách 3: Tách 2 tầng qua trung gian NPP − R_h',
        thirdWayTitle: 'Chứng minh bất biến NEP = NPP − R_h qua sự phân tách hô hấp tự dưỡng R_a và hô hấp dị dưỡng R_h',
        thirdWayHtml: `<p><b>Bước 1 (Liên hệ hai đẳng thức sinh thái cốt lõi NEP = NPP − R_h và GPP = NPP + R_a):</b></p>
<p>Trong tài liệu IBO, <code>NEP</code> thường được định nghĩa từ bậc sơ cấp tinh: <code>NEP = NPP − R<sub>h</sub></code> (sinh khối ròng thực vật tạo ra trừ đi phần sinh khối bị động vật và vi sinh vật phân giải). Thay <code>NPP = GPP − R<sub>a</sub></code> vào ta có <code>NEP = (GPP − R<sub>a</sub>) − R<sub>h</sub> = GPP − (R<sub>a</sub> + R<sub>h</sub>)</code>.</p>

<p><b>Bước 2 (Kiểm chứng tính bất biến với phân phối điển hình của rừng cây gỗ R_a = 50% GPP):</b></p>
<p>Với tổng <code>R<sub>a</sub> + R<sub>h</sub> = 90% × 40 = 36 tấn/(ha·năm)</code>: xét cây rừng có <code>R<sub>a</sub> = 50% GPP = 20</code> thì <code>NPP = 40 − 20 = 20</code> và hô hấp dị dưỡng <code>R<sub>h</sub> = 36 − 20 = 16</code> (tức <code>40% GPP</code>):</p>
<div class="math-block">NEP = NPP − R<sub>h</sub> = 20 − 16 = 4 tấn/(ha·năm)</div>

<p><b>Bước 3 (Ý nghĩa phương pháp):</b> Dù tỷ lệ nội bộ giữa <code>R<sub>a</sub></code> và <code>R<sub>h</sub></code> dịch chuyển thế nào khi tổng của chúng bằng <code>36 tấn/(ha·năm)</code>, hiệu số <code>NPP − R<sub>h</sub></code> luôn bất biến bằng đúng <code>4 tấn/(ha·năm)</code>!</p>`,
        finalAnswerHtml: `Năng suất hệ sinh thái ròng tại năm thứ <code>120</code> là <code>NEP = 4 tấn/(ha·năm)</code>.`,
        answerCalcHtml: `<code>R<sub>hệ</sub> = 90% × 40 = 36 tấn/(ha·năm) ⇒ NEP = GPP − R<sub>hệ</sub> = 40 − 36 = 4 tấn/(ha·năm)</code>.`,
        answerVerifyHtml: `Kiểm chứng: <code>R<sub>hệ</sub> (36) + NEP (4) = 40 tấn/(ha·năm) = GPP</code>; tỉ số diễn thế <code>GPP ÷ R<sub>hệ</sub> = 40 ÷ 36 ≈ 1,11 &gt; 1</code> (rừng trẻ đang tích lũy sinh khối ròng).`,
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><ul><li><b>Bẫy 1 (Bị nhiễu bởi con số "năm thứ 120" nên đem nhân 4 × 120 = 480):</b> Đề hỏi tốc độ năng suất ròng hàng năm <i>tại thời điểm năm thứ 120</i> (đơn vị <code>tấn/(ha·năm)</code>), hoàn toàn không hỏi tổng sinh khối tích lũy suốt <code>120</code> năm!</li><li><b>Bẫy 2 (Điền nhầm giá trị tổng hô hấp R_hệ = 36 tấn/(ha·năm)):</b> Tính <code>90% × 40 = 36</code> rồi quên trừ khỏi <code>40</code>.</li><li><b>Bẫy 3 (Tưởng diễn thế đến năm 120 đã đạt đỉnh cực đỉnh nên điền NEP = 0):</b> Đề đã cho số liệu đo thực tế <code>R<sub>hệ</sub> = 90% GPP &lt; 100% GPP</code> nên hệ vẫn đang tích lũy ròng <code>4 tấn/(ha·năm)</code>!</li></ul>`
      }
    }
  ];

  window.COMPILED_LEVEL_2 = (window.COMPILED_LEVEL_2 || []).concat(EXT3_TOPICS);

  /* ==========================================================================
     BÁCH KHOA LÝ THUYẾT & CƠ CHẾ SINH HỌC CẤP ĐỘ 2 — MỞ RỘNG (212, 213, 214, 215)
     ========================================================================== */
  var EXT3_ENCYCLOPEDIA = {
    212: {
      name: 'Bất Thụ Đực Tế Bào Chất (CMS), Phân Ly Lục Lạp Ngẫu Nhiên, Đột Biến mtDNA & Hiệu Ứng Dòng Mẹ',
      formulaHtml: `♀ S(rfrf) : Bất thụ đực &nbsp;•&nbsp; P(k trắng) = <span class="m-frac"><span class="num">C(M, k) · C(N − M, n − k)</span><span class="den">C(N, n)</span></span> &nbsp;•&nbsp; P<sub>LHON</sub> = 1 · P(Giới) · Độ thấm &nbsp;•&nbsp; KH(F<sub>k</sub>) ⇐ KG<sub>mẹ</sub>(F<sub>k−1</sub>)`,
      symbolsHtml: `<code>S, N</code>: tế bào chất bất thụ và bình thường truyền <code>100%</code> theo noãn mẹ; <code>Rf &gt; rf</code>: gen nhân phục hồi hữu thụ; <code>N, M</code>: tổng số lục lạp và số lục lạp đột biến trong hợp tử; <code>mtDNA</code>: ADN ti thể vòng; <code>D &gt; d</code>: gen nhân quy định chiều xoắn vỏ ốc theo hiệu ứng dòng mẹ.`,
      meaningHtml: `<code>S, N</code>: tế bào chất bất thụ và bình thường truyền <code>100%</code> theo noãn mẹ; <code>Rf &gt; rf</code>: gen nhân phục hồi hữu thụ; <code>N, M</code>: tổng số lục lạp và số lục lạp đột biến trong hợp tử; <code>mtDNA</code>: ADN ti thể vòng; <code>D &gt; d</code>: gen nhân quy định chiều xoắn vỏ ốc theo hiệu ứng dòng mẹ.`,
      operationHtml: `Di truyền tế bào chất (ti thể, lục lạp) truyền thẳng theo bào tương trứng của mẹ và không phân ly đều trên thoi vô sắc nên có thể tạo hiện tượng phân ly ngẫu nhiên từ dị chất sang đồng chất bào quan. Trong hệ CMS, bào tương <code>S</code> gây bất thụ hạt phấn nhưng được alen trội trong nhân <code>Rf</code> hóa giải. Ngược lại, <b>hiệu ứng dòng mẹ</b> vẫn do gen nằm trong nhân quy định theo Mendel, nhưng sản phẩm mARN/prôtêin của mẹ đã tích lũy sẵn trong trứng nên kiểu hình đời con bị trễ đúng <code>1</code> thế hệ so với kiểu gen!`,
      principleHtml: `Di truyền tế bào chất (ti thể, lục lạp) truyền thẳng theo bào tương trứng của mẹ và không phân ly đều trên thoi vô sắc nên có thể tạo hiện tượng phân ly ngẫu nhiên từ dị chất sang đồng chất bào quan. Trong hệ CMS, bào tương <code>S</code> gây bất thụ hạt phấn nhưng được alen trội trong nhân <code>Rf</code> hóa giải. Ngược lại, <b>hiệu ứng dòng mẹ</b> vẫn do gen nằm trong nhân quy định theo Mendel, nhưng sản phẩm mARN/prôtêin của mẹ đã tích lũy sẵn trong trứng nên kiểu hình đời con bị trễ đúng <code>1</code> thế hệ so với kiểu gen!`,
      applicationsHtml: `Sản xuất hạt giống lúa lai và ngô lai <code>3</code> dòng (<code>A – B – R</code>) năng suất cao không cần khử đực thủ công; tư vấn di truyền và kỹ thuật chuyển nhân thoi vô sắc ("em bé ba bố mẹ" thay thế ti thể lỗi) phòng ngừa bệnh thần kinh thị giác Leber (<code>LHON</code>) và hội chứng MELAS.`,
      applicationHtml: `Sản xuất hạt giống lúa lai và ngô lai <code>3</code> dòng (<code>A – B – R</code>) năng suất cao không cần khử đực thủ công; tư vấn di truyền và kỹ thuật chuyển nhân thoi vô sắc ("em bé ba bố mẹ" thay thế ti thể lỗi) phòng ngừa bệnh thần kinh thị giác Leber (<code>LHON</code>) và hội chứng MELAS.`,
      practiceGuideHtml: `Luôn phân biệt 3 cơ chế có phép lai thuận ≠ lai nghịch: (1) Liên kết giới tính (truyền chéo); (2) Di truyền ti thể/lục lạp (truyền thẳng 100% dòng mẹ qua nhiều thế hệ); (3) Hiệu ứng dòng mẹ (tái xuất phân ly Mendel 3 : 1 ở tận đời F₃!).`,
      examFormulas: {
        1: `<b>Bài 1:</b> Tách riêng kênh bào tương <code>100% S</code> theo mẹ và kênh gen nhân; nhớ lọc bỏ cây bất thụ <code>S(rfrf)</code> ở <code>F₁</code> trước khi cho tự thụ.`,
        2: `<b>Bài 2:</b> Phân chia <code>N</code> bào quan không hoàn lại về hai tế bào con tuân theo phân phối siêu bội <code>C(M, k)·C(N−M, n−k) ÷ C(N, n)</code>.`,
        3: `<b>Bài 3:</b> Mẹ đồng chất <code>mtDNA</code> đột biến truyền cho <code>100%</code> con; nhân tiếp xác suất giới tính (<code>1/2</code>) và độ thấm đặc hiệu giới.`,
        4: `<b>Bài 4:</b> Ở hiệu ứng dòng mẹ, tỉ lệ kiểu hình của đời <code>F₃</code> được quyết định hoàn toàn bởi cấu trúc kiểu gen nhân của các cá thể mẹ ở <code>F₂</code>.`
      }
    },
    213: {
      name: 'Cố Định Đạm Sinh Học Rhizobium, Phân Bón NPK, Thủy Canh Hoagland & Định Luật Tối Thiểu Liebig',
      formulaHtml: `N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ &nbsp;•&nbsp; m<sub>phân</sub> = <span class="m-frac"><span class="num">m<sub>N</sub> × 100</span><span class="den">%N</span></span> &nbsp;•&nbsp; m = C · V · M &nbsp;•&nbsp; Y = Y<sub>max</sub> · min(f<sub>i</sub>)`,
      symbolsHtml: `<code>16 ATP / 1 N₂</code> (tức <code>8 ATP / 1 NH₃</code>): chi phí năng lượng trực tiếp của phức hệ <i>nitrogenase</i>; <code>%N – %P₂O₅ – %K₂O</code>: nhãn dinh dưỡng phân NPK; <code>C (mol/L), V (L), M (g/mol)</code>: thông số pha môi trường thủy canh; <code>f<sub>i</sub></code>: tỷ lệ đáp ứng của từng nguyên tố khoáng thiết yếu.`,
      meaningHtml: `<code>16 ATP / 1 N₂</code> (tức <code>8 ATP / 1 NH₃</code>): chi phí năng lượng trực tiếp của phức hệ <i>nitrogenase</i>; <code>%N – %P₂O₅ – %K₂O</code>: nhãn dinh dưỡng phân NPK; <code>C (mol/L), V (L), M (g/mol)</code>: thông số pha môi trường thủy canh; <code>f<sub>i</sub></code>: tỷ lệ đáp ứng của từng nguyên tố khoáng thiết yếu.`,
      operationHtml: `Vi khuẩn cộng sinh <i>Rhizobium</i> khử khí <code>N₂</code> trong điều kiện vi hiếu khí (nhờ <i>leghemoglobin</i> giữ <code>O₂</code> tự do cực thấp bảo vệ enzyme <i>nitrogenase</i>) với chi phí <code>2 ATP</code> cho mỗi electron chuyển qua <i>Fe-protein</i> (tổng <code>8 e⁻</code> và <code>16 ATP</code> tạo <code>2 NH₃ + 1 H₂</code>). Các nguyên tố khoáng thiết yếu đảm nhận chức năng hóa sinh chuyên biệt không thể thay thế nhau nên năng suất cây trồng bị giới hạn bởi nguyên tố thiếu hụt nhất (Định luật tối thiểu Liebig).`,
      principleHtml: `Vi khuẩn cộng sinh <i>Rhizobium</i> khử khí <code>N₂</code> trong điều kiện vi hiếu khí (nhờ <i>leghemoglobin</i> giữ <code>O₂</code> tự do cực thấp bảo vệ enzyme <i>nitrogenase</i>) với chi phí <code>2 ATP</code> cho mỗi electron chuyển qua <i>Fe-protein</i> (tổng <code>8 e⁻</code> và <code>16 ATP</code> tạo <code>2 NH₃ + 1 H₂</code>). Các nguyên tố khoáng thiết yếu đảm nhận chức năng hóa sinh chuyên biệt không thể thay thế nhau nên năng suất cây trồng bị giới hạn bởi nguyên tố thiếu hụt nhất (Định luật tối thiểu Liebig).`,
      applicationsHtml: `Sản xuất chế phẩm vi sinh vật nốt sần bón hạt cây họ Đậu thay thế phân đạm hóa học; tính toán công thức bón phân cân đối theo chẩn đoán đất chính xác; điều khiển tự động dung dịch thủy canh tuần hoàn Hoagland trong nông nghiệp nhà kính đô thị.`,
      applicationHtml: `Sản xuất chế phẩm vi sinh vật nốt sần bón hạt cây họ Đậu thay thế phân đạm hóa học; tính toán công thức bón phân cân đối theo chẩn đoán đất chính xác; điều khiển tự động dung dịch thủy canh tuần hoàn Hoagland trong nông nghiệp nhà kính đô thị.`,
      practiceGuideHtml: `Chú ý hệ số 2 trước NH₃ trong phản ứng nitrogenase (8 ATP/NH₃), đổi chuẩn 1 mM = 10⁻³ mol/L khi pha dung dịch thủy canh, và dùng toán tử min() thay vì trung bình cộng cho định luật Liebig.`,
      examFormulas: {
        1: `<b>Bài 1:</b> Dùng <code>M(NH₃) = 17,0 mg/mmol</code> và nhớ tỉ lệ hợp thức <code>n(ATP) = (16 ÷ 2) × n(NH₃) = 8 × n(NH₃)</code>.`,
        2: `<b>Bài 2:</b> Chỉ số đầu tiên trên nhãn <code>NPK</code> là <code>%N</code> theo khối lượng ⇒ chia lượng đạm nguyên chất cần bón cho <code>(%N ÷ 100)</code>.`,
        3: `<b>Bài 3:</b> Đổi nồng độ <code>mM</code> sang <code>mol/L</code> (nhân <code>10⁻³</code>) trước khi áp dụng <code>m = C × V × M</code>.`,
        4: `<b>Bài 4:</b> Theo thùng gỗ Liebig, lấy trần năng suất <code>Y<sub>max</sub></code> nhân với mức đáp ứng <b>thấp nhất</b> trong các nguyên tố thiết yếu.`
      }
    },
    214: {
      name: 'Sinh Lý Hô Hấp Ký Phổi (VC, Thông Khí Phế Nang V_A), Miễn Dịch Cộng Đồng R₀ & Động Học Bán Hủy IgG',
      formulaHtml: `VC = TV + IRV + ERV = TLC − RV &nbsp;•&nbsp; V<sub>A</sub> = f × (TV − V<sub>D</sub>) &nbsp;•&nbsp; p<sub>c</sub> = 1 − <span class="m-frac"><span class="num">1</span><span class="den">R₀</span></span> &nbsp;•&nbsp; C(t) = <span class="m-frac"><span class="num">C₀</span><span class="den">2<sup>t / t₁/₂</sup></span></span>`,
      symbolsHtml: `<code>TV, IRV, ERV, RV</code>: khí lưu thông, dự trữ hít vào, dự trữ thở ra và khí cặn; <code>VC, TLC</code>: dung tích sống và tổng dung tích phổi; <code>f, V<sub>D</sub>, V<sub>A</sub></code>: nhịp thở, khoảng chết giải phẫu và thông khí phế nang; <code>R₀, p<sub>c</sub></code>: hệ số lây cơ bản và ngưỡng miễn dịch cộng đồng; <code>t<sub>1/2</sub></code>: chu kỳ bán hủy <code>IgG</code>.`,
      meaningHtml: `<code>TV, IRV, ERV, RV</code>: khí lưu thông, dự trữ hít vào, dự trữ thở ra và khí cặn; <code>VC, TLC</code>: dung tích sống và tổng dung tích phổi; <code>f, V<sub>D</sub>, V<sub>A</sub></code>: nhịp thở, khoảng chết giải phẫu và thông khí phế nang; <code>R₀, p<sub>c</sub></code>: hệ số lây cơ bản và ngưỡng miễn dịch cộng đồng; <code>t<sub>1/2</sub></code>: chu kỳ bán hủy <code>IgG</code>.`,
      operationHtml: `Dung tích sống <code>VC</code> phản ánh toàn bộ lượng khí tối đa phổi có thể lưu chuyển qua một chu kỳ hít sâu – thở cạn (không bao gồm khí cặn <code>RV</code> giữ phế nang mở), trong khi hiệu quả cung cấp <code>O₂</code> thực sự cho máu phụ thuộc vào thông khí phế nang <code>V<sub>A</sub></code> sau khi trừ khoảng chết dẫn khí <code>V<sub>D</sub></code> ở mỗi nhịp thở. Trong miễn dịch học quần thể và cá thể, vắc-xin bảo vệ cộng đồng khi ép hệ số lây hiệu dụng <code>R<sub>e</sub> = R₀(1 − p) ≤ 1</code>, còn kháng thể dịch thể <code>IgG</code> suy giảm theo động học bậc nhất.`,
      principleHtml: `Dung tích sống <code>VC</code> phản ánh toàn bộ lượng khí tối đa phổi có thể lưu chuyển qua một chu kỳ hít sâu – thở cạn (không bao gồm khí cặn <code>RV</code> giữ phế nang mở), trong khi hiệu quả cung cấp <code>O₂</code> thực sự cho máu phụ thuộc vào thông khí phế nang <code>V<sub>A</sub></code> sau khi trừ khoảng chết dẫn khí <code>V<sub>D</sub></code> ở mỗi nhịp thở. Trong miễn dịch học quần thể và cá thể, vắc-xin bảo vệ cộng đồng khi ép hệ số lây hiệu dụng <code>R<sub>e</sub> = R₀(1 − p) ≤ 1</code>, còn kháng thể dịch thể <code>IgG</code> suy giảm theo động học bậc nhất.`,
      applicationsHtml: `Đo chức năng hô hấp tầm soát hen phế quản, COPD và cài đặt thể tích khí lưu thông trên máy thở hồi sức cấp cứu ICU; hoạch định tỷ lệ bao phủ tiêm chủng mở rộng quốc gia và xác định lịch tiêm mũi nhắc lại hoặc liều truyền kháng thể đơn dòng.`,
      applicationHtml: `Đo chức năng hô hấp tầm soát hen phế quản, COPD và cài đặt thể tích khí lưu thông trên máy thở hồi sức cấp cứu ICU; hoạch định tỷ lệ bao phủ tiêm chủng mở rộng quốc gia và xác định lịch tiêm mũi nhắc lại hoặc liều truyền kháng thể đơn dòng.`,
      practiceGuideHtml: `Loại bỏ khí cặn RV khi tính dung tích sống VC, trừ V_D trên từng nhịp thở trước khi nhân tần số f, và dùng lũy thừa 2^(t/t_{1/2}) cho sự bán hủy kháng thể IgG.`,
      examFormulas: {
        1: `<b>Bài 1:</b> <code>VC = TV + IRV + ERV</code> (tuyệt đối không cộng khí cặn <code>RV</code>) và nhớ chia <code>1000</code> để đổi từ <code>mL</code> sang <code>L</code>.`,
        2: `<b>Bài 2:</b> Trừ khoảng chết <code>V<sub>D</sub></code> ngay trong mỗi nhịp thở: <code>V<sub>A</sub> = f × (TV − V<sub>D</sub>)</code> rồi đổi sang <code>L/phút</code>.`,
        3: `<b>Bài 3:</b> Đặt <code>R₀ × (1 − p<sub>c</sub>) = 1 ⇒ p<sub>c</sub> = (1 − 1/R₀) × 100%</code> (khi hiệu lực vắc-xin đạt <code>100%</code>).`,
        4: `<b>Bài 4:</b> Tính số chu kỳ bán hủy <code>n = t ÷ t<sub>1/2</sub></code> rồi chia nồng độ đỉnh <code>C₀</code> cho lũy thừa <code>2<sup>n</sup></code>.`
      }
    },
    215: {
      name: 'Phương Pháp Chai Sáng – Chai Tối (GPP / NPP), Hiệu Suất Sinh Trưởng NPE & Diễn Thế Hệ Sinh Thái NEP',
      formulaHtml: `GPP = DO<sub>sáng</sub> − DO<sub>tối</sub> = NPP + R &nbsp;•&nbsp; NPP = GPP − R<sub>a</sub> &nbsp;•&nbsp; NPE = <span class="m-frac"><span class="num">I − F − R</span><span class="den">I − F</span></span> × 100% &nbsp;•&nbsp; NEP = GPP − R<sub>hệ</sub>`,
      symbolsHtml: `<code>DO₀, DO<sub>sáng</sub>, DO<sub>tối</sub></code>: oxy hòa tan ban đầu, cuối kỳ ở chai sáng và chai tối; <code>GPP, NPP, NEP</code>: năng suất sơ cấp thô, sơ cấp tinh và năng suất hệ sinh thái ròng; <code>R<sub>a</sub>, R<sub>h</sub>, R<sub>hệ</sub></code>: hô hấp tự dưỡng, dị dưỡng và toàn quần xã; <code>I, F, A, R, P</code>: ăn vào, phân, đồng hóa, hô hấp và sinh khối mới.`,
      meaningHtml: `<code>DO₀, DO<sub>sáng</sub>, DO<sub>tối</sub></code>: oxy hòa tan ban đầu, cuối kỳ ở chai sáng và chai tối; <code>GPP, NPP, NEP</code>: năng suất sơ cấp thô, sơ cấp tinh và năng suất hệ sinh thái ròng; <code>R<sub>a</sub>, R<sub>h</sub>, R<sub>hệ</sub></code>: hô hấp tự dưỡng, dị dưỡng và toàn quần xã; <code>I, F, A, R, P</code>: ăn vào, phân, đồng hóa, hô hấp và sinh khối mới.`,
      operationHtml: `Chai sáng đo biến thiên oxy ròng <code>(GPP − R)</code> còn chai tối tách riêng tiêu hao hô hấp <code>(−R)</code>, cho phép khôi phục quang hợp tổng <code>GPP = DO<sub>sáng</sub> − DO<sub>tối</sub></code>. Ở cấp độ thảm thực vật, <code>NPP = GPP − R<sub>a</sub></code> là nguồn thức ăn cho bậc tiêu thụ (nơi hiệu suất sinh trưởng tinh <code>NPE = P / A</code> của động vật biến nhiệt vượt xa động vật đẳng nhiệt). Ở quy mô toàn hệ sinh thái qua diễn thế, <code>NEP = GPP − (R<sub>a</sub> + R<sub>h</sub>)</code> đo lượng Cacbon tích lũy ròng của cả khu rừng.`,
      principleHtml: `Chai sáng đo biến thiên oxy ròng <code>(GPP − R)</code> còn chai tối tách riêng tiêu hao hô hấp <code>(−R)</code>, cho phép khôi phục quang hợp tổng <code>GPP = DO<sub>sáng</sub> − DO<sub>tối</sub></code>. Ở cấp độ thảm thực vật, <code>NPP = GPP − R<sub>a</sub></code> là nguồn thức ăn cho bậc tiêu thụ (nơi hiệu suất sinh trưởng tinh <code>NPE = P / A</code> của động vật biến nhiệt vượt xa động vật đẳng nhiệt). Ở quy mô toàn hệ sinh thái qua diễn thế, <code>NEP = GPP − (R<sub>a</sub> + R<sub>h</sub>)</code> đo lượng Cacbon tích lũy ròng của cả khu rừng.`,
      applicationsHtml: `Quan trắc sức khỏe hệ sinh thái hồ và đại dương cảnh báo hiện tượng nở hoa tảo phú dưỡng gây cạn kiệt oxy ban đêm; lựa chọn đối tượng nuôi côn trùng/cá biến nhiệt có hệ số chuyển đổi thức ăn tối ưu; kiểm kê tín chỉ hấp thụ Cacbon rừng theo giai đoạn tuổi diễn thế.`,
      applicationHtml: `Quan trắc sức khỏe hệ sinh thái hồ và đại dương cảnh báo hiện tượng nở hoa tảo phú dưỡng gây cạn kiệt oxy ban đêm; lựa chọn đối tượng nuôi côn trùng/cá biến nhiệt có hệ số chuyển đổi thức ăn tối ưu; kiểm kê tín chỉ hấp thụ Cacbon rừng theo giai đoạn tuổi diễn thế.`,
      practiceGuideHtml: `Phân biệt sắc bén 3 khái niệm năng suất: GPP (tổng quang hợp), NPP = GPP − R_a (trừ hô hấp thực vật), và NEP = GPP − R_hệ (trừ hô hấp toàn quần xã gồm cả động vật và vi sinh vật phân giải).`,
      examFormulas: {
        1: `<b>Bài 1:</b> Trong phương pháp chai sáng – chai tối cùng thời gian phơi mẫu: <code>NPP = DO<sub>sáng</sub> − DO₀</code>, <code>R = DO₀ − DO<sub>tối</sub></code> và <code>GPP = DO<sub>sáng</sub> − DO<sub>tối</sub></code>.`,
        2: `<b>Bài 2:</b> Năng suất sơ cấp tinh của thảm thực vật là <code>NPP = GPP − R<sub>a</sub> = GPP × (1 − %R<sub>a</sub>)</code>.`,
        3: `<b>Bài 3:</b> Mẫu số của hiệu suất sinh trưởng tinh <code>NPE</code> là năng lượng <b>đã đồng hóa</b> <code>A = I − F</code> (không phải tổng năng lượng ăn vào <code>I</code>!).`,
        4: `<b>Bài 4:</b> Năng suất hệ sinh thái ròng <code>NEP = GPP − R<sub>hệ</sub></code>; không nhân/chia với con số chỉ mốc tuổi của rừng trên trục diễn thế.`
      }
    }
  };

  window.ENCYCLOPEDIA_LEVEL_2 = Object.assign(window.ENCYCLOPEDIA_LEVEL_2 || {}, EXT3_ENCYCLOPEDIA);

  /* ==========================================================================
     SƯ PHẠM CHUYÊN SÂU 6 TRỤ CỘT CẤP ĐỘ 2 — MỞ RỘNG (212, 213, 214, 215)
     ========================================================================== */
  var EXT3_DEEP_PEDAGOGY = {
    212: {
      theoryConditionsHtml: `Các bài toán di truyền tế bào chất (<code>CMS</code>, lục lạp, <code>mtDNA</code>) giả định tinh trùng hoặc tinh tử ống phấn hoàn toàn không đóng góp bào quan sang hợp tử (không có hiện tượng rò rỉ ti thể bố — <i>paternal leakage</i>). Riêng với hiệu ứng dòng mẹ ở ốc <i>Limnaea peregra</i>, gen <code>D/d</code> vẫn nằm trên nhiễm sắc thể thường trong nhân và phân ly nghiêm ngặt theo định luật Mendel, chỉ có thời điểm biểu hiện kiểu hình bị quyết định sớm bởi sản phẩm mARN/prôtêin của mẹ đặt sẵn trong bào tương trứng.`,
      applicationsBoostHtml: `<b>Liên hệ Công nghệ Giống Lai 3 Dòng (A – B – R) &amp; Y học Thay thế Ti thể:</b> Hệ thống CMS phục hồi hữu thụ <code>Rf</code> của Giáo sư Viên Long Bình giúp tự động hóa hoàn toàn khâu sản xuất hạt lúa lai thương phẩm nuôi sống hàng trăm triệu người; trong y học sinh sản hiện đại, kỹ thuật chuyển thoi vô sắc nhân mẹ vào trứng hiến tặng có ti thể lành giúp các bà mẹ mang <code>mtDNA</code> đột biến bệnh Leber (<code>LHON</code>) sinh con khỏe mạnh <code>100%</code> không còn mang gen bệnh ti thể!`,
      problems: {
        1: {
          howToThinkHtml: `Trước mọi bài toán bất thụ đực tế bào chất (<code>CMS</code>), hãy lập ngay hai dòng song song trên giấy nháp: Dòng 1 ghi trạng thái bào tương (<code>S</code> hay <code>N</code>) đi thẳng một mạch từ cây mẹ <code>♀</code> xuống đời con; Dòng 2 giải bài toán lai một cặp gen nhân <code>Rf/rf</code> bình thường nhưng phải <b>kiểm tra điều kiện bất thụ hạt phấn</b> ở mỗi cây làm bố trước khi sang thế hệ tiếp theo!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa cơ chế CMS phục hồi thể bào tử ở ngô:</b> Từ phép lai <code>♀ S(rfrf) × ♂ N(Rfrf)</code>, đời <code>F₁</code> nhận <code>100%</code> bào tương <code>S</code> và phân ly nhân <code>1/2 S(Rfrf)</code> hữu thụ : <code>1/2 S(rfrf)</code> bất thụ; bước lọc chỉ lấy cây hữu thụ ở <code>F₁</code> loại bỏ sạch <code>S(rfrf)</code>, để lại <code>100% S(Rfrf)</code> tự thụ phấn theo cơ chế thể bào tử tạo <code>F₂</code> gồm <code>1/4 S(RfRf) : 2/4 S(Rfrf) : 1/4 S(rfrf)</code>, chốt đúng <code>25%</code> cây bất thụ đực. <b>Kiểm tra biên dòng duy trì:</b> Nếu lai <code>♀ S(rfrf) × ♂ N(rfrf)</code> thì <code>100%</code> đời con đều là <code>S(rfrf)</code> bất thụ đực.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 1 (Cơ chế CMS kiểu thể giao tử — CMS-S ở ngô):</b> Giả sử xét một dòng ngô bất thụ đực tế bào chất khác tuân theo cơ chế phục hồi <b>kiểu thể giao tử</b> (<i>gametophytic CMS</i>): trên cây mang bào tương <code>S</code>, khả năng sống của từng hạt phấn phụ thuộc vào chính alen đơn bội bên trong hạt phấn đó — hạt phấn <code>S(Rf)</code> hữu thụ bình thường, còn hạt phấn <code>S(rf)</code> bị thoái hóa chết hoàn toàn (trong khi mọi loại noãn cái <code>S(Rf)</code> và <code>S(rf)</code> đều hữu thụ bình thường). Nếu vẫn thực hiện đúng quy trình như Bài 1 (lấy cây hữu thụ <code>S(Rfrf)</code> ở <code>F₁</code> cho tự thụ phấn), hỏi ở đời <code>F₂</code> tỉ lệ cây bất thụ đực <code>S(rfrf)</code> và tỉ lệ cây hữu thụ thuần chủng <code>S(RfRf)</code> lần lượt bằng bao nhiêu phần trăm?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Trên cây hữu thụ <code>S(Rfrf)</code> ở <code>F₁</code>: (1) Cơ quan sinh sản cái giảm phân bình thường tạo hai loại noãn đều sống sót với tỉ lệ <code>1/2 S(Rf) : 1/2 S(rf)</code>; (2) Cơ quan sinh sản đực giảm phân tạo <code>1/2 S(Rf) : 1/2 S(rf)</code>, nhưng do cơ chế thể giao tử nên toàn bộ hạt phấn <code>S(rf)</code> bị thoái hóa bất thụ, chỉ còn duy nhất <code>100%</code> hạt phấn hữu thụ mang alen trội <code>(Rf)</code> tham gia thụ tinh! Kết hợp noãn <code>[1/2 S(Rf) : 1/2 S(rf)]</code> với phấn <code>[100% Rf]</code> thu được đời <code>F₂</code> gồm <code>1/2 S(RfRf) : 1/2 S(Rfrf)</code>. Vậy ở <code>F₂</code> có <b><code>0%</code> cây bất thụ đực <code>S(rfrf)</code></b> và có <b><code>50%</code> cây hữu thụ thuần chủng <code>S(RfRf)</code></b>!</p>`
        },
        2: {
          howToThinkHtml: `Khi gặp bài toán phân chia ngẫu nhiên một số lượng hữu hạn nhỏ các bào quan (lục lạp, ti thể, plasmid) vào hai tế bào con trong nguyên phân, dấu hiệu nhận diện số 1 là <b>rút mẫu không hoàn lại</b>: tổng số bào quan cố định bằng <code>N</code> nên bắt buộc dùng tổ hợp phân phối siêu bội <code>C(M, k)·C(N − M, n − k) ÷ C(N, n)</code>, tuyệt đối không dùng lũy thừa <code>pᵏ</code>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa sự phân ly bào quan dị chất ở cây hoa phấn:</b> Hợp tử mang <code>6</code> lục lạp trắng và <code>4</code> lục lạp xanh (<code>N = 10</code>) chia đều <code>5 – 5</code> về hai cực ở lần nguyên phân đầu tiên có không gian mẫu <code>C(10, 5) = 252</code> cách; biến cố tế bào con đỉnh tạo chồi nhận trọn <code>5</code> lục lạp trắng có <code>C(6, 5) × C(4, 0) = 6</code> cách, cho xác suất <code>6 ÷ 252 = 1/42</code>. <b>Kiểm tra biên bất đối xứng:</b> Vì chỉ có <code>4 &lt; 5</code> lục lạp xanh nên ở ngay lần phân bào đầu tiên chưa thể xuất hiện tế bào con thuần lục lạp xanh (<code>P = 0</code>).`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 2:</b> Vẫn xét hợp tử cây hoa phấn chứa <code>6</code> lục lạp đột biến trắng và <code>4</code> lục lạp xanh chia ngẫu nhiên đều mỗi tế bào con nhận <code>5</code> lục lạp ở lần nguyên phân đầu tiên như Bài 2. Tính xác suất (dưới dạng phân số tối giản) để tế bào con đỉnh nhận được hỗn hợp <b>dị chất cân bằng nhất</b> gồm đúng <code>3</code> lục lạp trắng và <code>2</code> lục lạp xanh (tạo tiền đề phát triển thành cành lá đốm)!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Không gian mẫu chọn ngẫu nhiên <code>5</code> lục lạp từ <code>10</code> lục lạp đưa vào tế bào con đỉnh vẫn là <code>|Ω| = C(10, 5) = 252</code> cách. Để tế bào con đỉnh nhận đúng <code>3</code> lục lạp trắng và <code>2</code> lục lạp xanh, ta chọn <code>3</code> lục lạp từ nhóm <code>6</code> lục lạp trắng có <code>C(6, 3) = (6 × 5 × 4) ÷ 6 = 20</code> cách, đồng thời chọn <code>2</code> lục lạp từ nhóm <code>4</code> lục lạp xanh có <code>C(4, 2) = (4 × 3) ÷ 2 = 6</code> cách. Số kết quả thuận lợi là <code>|B| = 20 × 6 = 120</code> cách. Xác suất cần tìm là <code>P(B) = 120 ÷ 252 = (120 ÷ 12) / (252 ÷ 12) = 10/21</code> (<code>≈ 47,62%</code> — trạng thái dị chất lạp thể vẫn chiếm ưu thế cao nhất sau lần phân cắt đầu!).</p>`
        },
        3: {
          howToThinkHtml: `Đứng trước phả hệ bệnh di truyền người có kèm khái niệm <b>"độ thấm" (penetrance)</b>, hãy tách bạch rạch ròi ba câu hỏi độc lập theo đúng trình tự thời gian phát triển cá thể: (1) Xác suất nhận vật chất di truyền gây bệnh là bao nhiêu? (2) Xác suất giới tính (nếu đề hỏi kèm giới tính hoặc độ thấm phụ thuộc giới) là bao nhiêu? (3) Xác suất vượt ngưỡng biểu hiện lâm sàng trên nền kiểu gen đó là bao nhiêu?`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa bệnh ti thể LHON đồng chất có độ thấm lệch giới:</b> Mẹ mang <code>mtDNA</code> đột biến đồng chất truyền <code>100%</code> cho mọi tế bào trứng (bố lành đóng góp <code>0%</code> ti thể), nhân với xác suất sinh con trai <code>1/2</code> và nhân tiếp với độ thấm lâm sàng ở nam <code>50%</code> cho xác suất con đầu lòng là trai phát bệnh bằng <code>1,0 × 0,50 × 0,50 = 25%</code>. <b>Kiểm tra biên truyền đời cháu:</b> Người con trai bị bệnh <code>LHON</code> này lớn lên kết hôn với vợ bình thường thì xác suất truyền bệnh cho các con của anh ta bằng đúng <code>0%</code>!`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 3 (Xác suất hậu nghiệm Bayes trong tư vấn di truyền LHON):</b> Vẫn xét cặp vợ chồng ở Bài 3 (mẹ mang <code>mtDNA</code> đột biến đồng chất gây bệnh <code>LHON</code> với độ thấm <code>50%</code> ở nam và <code>10%</code> ở nữ; bố khỏe mạnh; tỉ lệ sinh trai : gái là <code>1 : 1</code>). Giả sử người con đầu lòng của họ lớn lên tới tuổi <code>25</code> vẫn <b>hoàn toàn khỏe mạnh không có triệu chứng giảm thị lực</b>; tính xác suất để người con khỏe mạnh đó là <b>con gái</b> (viết dưới dạng phân số tối giản)!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Ta tính xác suất của hai nhánh sinh con không biểu hiện bệnh lâm sàng: (1) Nhánh sinh con trai mang <code>mtDNA*</code> nhưng không thấm bệnh: <code>P(Nam &amp; Lành) = 1,0 × 0,50 × (1 − 0,50) = 0,25</code> (<code>25%</code>); (2) Nhánh sinh con gái mang <code>mtDNA*</code> nhưng không thấm bệnh: <code>P(Nữ &amp; Lành) = 1,0 × 0,50 × (1 − 0,10) = 0,45</code> (<code>45%</code>). Tổng xác suất sinh một người con có thị lực bình thường là <code>P(Lành) = 0,25 + 0,45 = 0,70</code> (<code>70%</code>). Theo công thức xác suất có điều kiện Bayes, biết người con đó khỏe mạnh, xác suất người đó là con gái bằng <code>P(Nữ | Lành) = P(Nữ &amp; Lành) ÷ P(Lành) = 0,45 ÷ 0,70 = 45/70 = 9/14</code> (<code>≈ 64,29%</code>)!</p>`
        },
        4: {
          howToThinkHtml: `Mẹo tối thượng để không bao giờ sập bẫy bài toán chiều xoắn vỏ ốc <i>Limnaea peregra</i> là gạch chân ngay câu thần chú <b>"Hỏi kiểu hình đời <code>F₃</code> ⇔ Dừng việc tính kiểu gen lại ngay ở đời mẹ <code>F₂</code>!"</b>. Đừng bao giờ mất thời gian viết phép tự thụ từ <code>F₂</code> sang kiểu gen của <code>F₃</code> trừ khi đề hỏi sang tận kiểu hình đời <code>F₄</code>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa Định lý trễ pha 1 thế hệ của Hiệu ứng dòng mẹ:</b> Phép lai <code>♀ dd × ♂ DD</code> tạo <code>F₁</code> có kiểu gen <code>100% Dd</code> (vỏ xoắn trái theo mẹ <code>dd</code>); <code>F₁</code> tự thụ tạo thế hệ mẹ <code>F₂</code> có kiểu gen nhân <code>1/4 DD : 2/4 Dd : 1/4 dd</code> (vỏ vẫn <code>100%</code> xoắn phải theo mẹ <code>Dd</code>); khi từng cá thể <code>F₂</code> đẻ các ổ trứng <code>F₃</code> bằng nhau, <code>3/4</code> số mẹ <code>F₂</code> mang alen trội (<code>DD, Dd</code>) tạo prôtêin <i>formin</i> xoắn phải trong trứng nên đời <code>F₃</code> xuất hiện đúng <code>75%</code> ốc vỏ xoắn phải : <code>25%</code> ốc vỏ xoắn trái. <b>Kiểm tra biên lai nghịch:</b> Dù ở <code>P</code> lai thuận hay lai nghịch thì kiểu gen <code>F₁</code> đều là <code>Dd</code>, nên kiểu hình từ <code>F₂</code> và <code>F₃</code> trở đi của hai phép lai hoàn toàn hội tụ nhau!`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 4:</b> Tiếp tục theo dõi quần thể ốc <i>Limnaea peregra</i> ở Bài 4 thêm một thế hệ nữa: nếu cho từng cá thể ở đời <code>F₃</code> lại tiếp tục <b>tự thụ tinh độc lập</b> và mỗi cá thể đẻ ra một ổ trứng <code>F₄</code> có số lượng con bằng nhau, hỏi ở đời <code>F₄</code> tỉ lệ ốc có kiểu hình <b>vỏ xoắn phải</b> chiếm bao nhiêu phần trăm (<code>%</code>)?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Theo định lý trễ pha <code>1</code> thế hệ, tỉ lệ kiểu hình vỏ xoắn phải ở đời <code>F₄</code> bằng chính xác tổng tỉ lệ các cá thể mẹ ở đời <code>F₃</code> có kiểu gen nhân mang ít nhất một alen trội (<code>DD</code> hoặc <code>Dd</code>). Xét quá trình tự thụ phấn liên tiếp của gen nhân từ <code>F₁ (100% Dd)</code> qua <code>2</code> thế hệ tự thụ (<code>F₁ ⟶ F₂ ⟶ F₃</code>, tức <code>n = 2</code>): ở <code>F₃</code>, tỉ lệ dị hợp tử còn lại là <code>P(Dd) = (1/2)² = 1/4 = 25%</code>; tỉ lệ đồng hợp trội là <code>P(DD) = [1 − (1/2)²] ÷ 2 = 3/8 = 37,5%</code>; tỉ lệ đồng hợp lặn là <code>P(dd) = 3/8 = 37,5%</code>. Các cá thể mẹ <code>F₃</code> có kiểu gen <code>DD</code> và <code>Dd</code> chiếm tổng cộng <code>3/8 + 1/4 = 5/8 = 62,5%</code> sẽ đẻ toàn bộ ổ trứng <code>F₄</code> vỏ xoắn phải. Vậy ở đời <code>F₄</code>, ốc vỏ xoắn phải chiếm <b><code>62,5%</code></b> (và xoắn trái tăng lên <code>37,5%</code> do hiện tượng phân ly đồng hợp hóa tự thụ)!</p>`
        }
      }
    },
    213: {
      theoryConditionsHtml: `Phương trình <i>nitrogenase</i> tiêu tốn <code>16 ATP / 1 N₂</code> là chi phí hóa sinh tối thiểu trực tiếp tại tâm xúc tác khi tỉ lệ khử <code>N₂ : H⁺</code> đạt mức lý tưởng <code>1 : 2</code> ở điều kiện vi hiếu khí; ngoài thực tế nội bào còn cần thêm chi phí ATP vận chuyển và đồng hóa <code>NH₄⁺</code> vào glutamin (chu trình GS–GOGAT). Định luật tối thiểu Liebig áp dụng chuẩn xác trong miền chưa ngộ độc khoáng khi các nguyên tố còn lại đều nằm trên ngưỡng giới hạn.`,
      applicationsBoostHtml: `<b>Liên hệ Nông nghiệp Chính xác 4.0 &amp; Chuyển gen Cố định đạm sang Cây Ngũ cốc:</b> Các nhà sinh học tổng hợp quốc tế đang nỗ lực chuyển cụm gen <i>nif</i> của <i>Rhizobium</i> vào ti thể/lục lạp của lúa và ngô nhằm tận dụng nguồn ATP nội sinh thay thế hàng trăm triệu tấn phân đạm Haber–Bosch phát thải <code>CO₂</code>; trong khi cảm biến điện cực chọn lọc ion giúp bồn thủy canh Hoagland tự động bù đúng số gam <code>KNO₃</code> theo thời gian thực!`,
      problems: {
        1: {
          howToThinkHtml: `Khi đọc phương trình cố định đạm sinh học <code>N₂ + 8H⁺ + 8e⁻ + 16 ATP ⟶ 2 NH₃ + H₂ + 16 ADP + 16 Pᵢ</code>, phản xạ đầu tiên là khoanh tròn ngay hệ số <b><code>2</code> đứng trước <code>NH₃</code></b>: con số kinh điển <code>16 ATP</code> là tính cho <code>1</code> phân tử <code>N₂</code>, còn tính trên mỗi <code>1</code> phân tử sản phẩm <code>NH₃</code> thì chi phí chuẩn là <code>16 ÷ 2 = 8 ATP</code>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa cân bằng hợp thức ATP – NH₃ của nitrogenase:</b> Sử dụng đồng nhất thứ nguyên <code>M(NH₃) = 17,0 g/mol = 17,0 mg/mmol</code>, lượng <code>68,0 mg NH₃</code> ứng với <code>4,0 mmol NH₃</code>; nhân hệ số hợp thức <code>8 mmol ATP / 1 mmol NH₃</code> khóa chặt lượng năng lượng tối thiểu là <code>32,0 mmol ATP</code>. <b>Kiểm tra biên dòng khử:</b> Quá trình đồng thời tiêu thụ <code>16,0 mmol</code> electron và giải phóng bắt buộc <code>2,0 mmol</code> khí <code>H₂</code>.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 1 (Chi phí Glucozơ hô hấp của cây đậu nuôi nốt sần):</b> Để cung cấp đủ đúng <code>32,0 mmol ATP</code> trực tiếp cho phản ứng <i>nitrogenase</i> tổng hợp <code>68,0 mg NH₃</code> ở Bài 1, các tế bào nốt sần phải nhận đường từ lá chuyển xuống và tiến hành hô hấp hiếu khí hoàn toàn phân tử glucozơ (<code>M = 180 g/mol</code>). Giả sử hiệu suất thực tế của hô hấp hiếu khí tại nốt sần thu được trung bình <code>32 mol ATP</code> trên mỗi <code>1 mol</code> glucozơ bị oxy hóa hoàn toàn (chưa kể nguồn <code>NADH</code> dùng làm chất cho electron khử <code>N₂</code>). Tính khối lượng glucozơ (theo <code>mg</code>) riêng để sinh đủ <code>32,0 mmol ATP</code> đó!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Với định mức năng lượng hô hấp hiếu khí đạt <code>32 mmol ATP / 1 mmol C₆H₁₂O₆</code>, để sản sinh đủ <code>n(ATP) = 32,0 mmol ATP</code> phục vụ phản ứng thủy phân tại phức hệ <i>nitrogenase</i>, số milimol glucozơ cần bị oxy hóa hoàn toàn là <code>n(C₆H₁₂O₆) = 32,0 mmol ATP ÷ (32 mmol ATP/mmol) = 1,00 mmol</code> glucozơ. Áp dụng khối lượng mol <code>M(C₆H₁₂O₆) = 180 g/mol = 180 mg/mmol</code>, khối lượng glucozơ tương ứng là <code>m(C₆H₁₂O₆) = 1,00 mmol × 180 mg/mmol = 180 mg</code> glucozơ! (Con số <code>180 mg</code> đường để đổi lấy <code>56 mg N</code> cố định phản ánh đúng tỷ lệ sinh lý nổi tiếng ~<code>3–6 g</code> cacbonhiđrat cây họ Đậu phải trả cho nốt sần để thu về <code>1 g</code> đạm cố định sinh học!).</p>`
        },
        2: {
          howToThinkHtml: `Trước mọi bài toán tính lượng phân bón thương phẩm từ định mức dinh dưỡng khuyến cáo, hãy kiểm tra ngay hai điều: (1) Định mức đề yêu cầu đang tính theo nguyên tố nguyên chất (<code>N, P, K</code>) hay dạng oxit quy ước (<code>P₂O₅, K₂O</code>)? và (2) Phép toán đúng luôn là <b>phép chia ngược</b> <code>m<sub>phân</sub> = m<sub>dinh dưỡng</sub> ÷ (%nhãn / 100)</code> để lượng phân thương phẩm luôn lớn hơn lượng nguyên chất!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa quy ước nhãn phân hỗn hợp NPK 16–16–8:</b> Ký hiệu <code>16–16–8</code> quy định <code>16% N</code> nguyên chất theo khối lượng; để nạp đủ <code>24,0 kg N</code> cho <code>1 ha</code> ngô cần <code>m<sub>phân</sub> = 24,0 ÷ 0,16 = 150 kg</code> phân hỗn hợp. <b>Kiểm tra biên dưỡng chất đồng hành:</b> Cùng lúc với <code>24,0 kg N</code>, lượng <code>150 kg</code> phân này tự động nạp xuống đất <code>24,0 kg P₂O₅</code> và <code>12,0 kg K₂O</code>.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 2 (Quy đổi từ %P₂O₅ và %K₂O sang khối lượng nguyên tố P và K thực tế):</b> Khi người nông dân bón <code>150 kg</code> phân hỗn hợp <code>NPK 16–16–8</code> cho <code>1 ha</code> ruộng ngô ở Bài 2 (cung cấp <code>16%</code> khối lượng là <code>P₂O₅</code> và <code>8%</code> khối lượng là <code>K₂O</code>), hãy tính khối lượng <b>nguyên tố Photpho (<code>P</code>) nguyên chất</b> và khối lượng <b>nguyên tố Kali (<code>K</code>) nguyên chất</b> thực sự được đưa vào đất (lấy nguyên tử khối <code>P = 31; K = 39; O = 16</code>, làm tròn đến <code>2</code> chữ số thập phân theo <code>kg</code>)!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Trong <code>150 kg</code> phân <code>NPK 16–16–8</code> chứa khối lượng oxit quy ước là <code>m(P₂O₅) = 150 × 16% = 24,0 kg</code> và <code>m(K₂O) = 150 × 8% = 12,0 kg</code>. (1) Xét phân tử <code>P₂O₅</code> có <code>M = 2×31 + 5×16 = 62 + 80 = 142 g/mol</code>, tỷ phần khối lượng nguyên tố <code>P</code> trong <code>P₂O₅</code> là <code>62 ÷ 142 = 31/71 ≈ 0,4366</code> ⇒ khối lượng nguyên tố Photpho nguyên chất là <code>m(P) = 24,0 × (62 ÷ 142) = 1488 ÷ 142 ≈ 10,48 kg P</code>. (2) Xét phân tử <code>K₂O</code> có <code>M = 2×39 + 16 = 78 + 16 = 94 g/mol</code>, tỷ phần nguyên tố <code>K</code> là <code>78 ÷ 94 = 39/47 ≈ 0,8298</code> ⇒ khối lượng nguyên tố Kali nguyên chất là <code>m(K) = 12,0 × (78 ÷ 94) = 936 ÷ 94 ≈ 9,96 kg K</code>!</p>`
        },
        3: {
          howToThinkHtml: `Khi pha chế môi trường nuôi cấy mô hoặc dung dịch thủy canh Hoagland, bẫy nguy hiểm nhất nằm ở hai thứ: (1) Tiền tố nồng độ <code>mM = 10⁻³ M</code> vs. <code>μM = 10⁻⁶ M</code>; và (2) Muối đem cân là <b>muối khan</b> (như <code>KNO₃</code>, <code>M = 101 g/mol</code>) hay <b>muối ngậm nước kết tinh</b> (như <code>Ca(NO₃)₂·4H₂O</code>, <code>MgSO₄·7H₂O</code> phải cộng cả khối lượng các phân tử <code>H₂O</code> vào <code>M</code>)!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa pha chế muối đa lượng KNO₃ khan cho bồn 50,0 L:</b> Đổi <code>C = 5,0 mM = 0,005 mol/L</code> nhân với <code>V = 50,0 L</code> cho tổng lượng chất tan <code>n = 0,250 mol</code>; nhân tiếp khối lượng mol muối khan <code>M(KNO₃) = 101 g/mol</code> thu được chính xác <code>m = 25,25 g</code>. <b>Kiểm tra biên cân bằng điện tích ion:</b> Dung dịch thu được có <code>[K⁺] = 5,0 mM</code> cân bằng điện tích dương – âm tuyệt đối với <code>[NO₃⁻] = 5,0 mM</code>.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 3 (Cân muối ngậm nước Ca(NO₃)₂·4H₂O &amp; Tổng nồng độ đạm Nitrat trong dung dịch Hoagland):</b> Trong cùng bồn <code>50,0 L</code> dung dịch thủy canh Hoagland chuẩn ở Bài 3, ngoài <code>KNO₃</code> ở nồng độ <code>5,0 mM</code>, kỹ thuật viên còn hòa tan tiếp muối canxi nitrat ngậm nước <code>Ca(NO₃)₂·4H₂O</code> (nguyên tử khối <code>Ca = 40; N = 14; O = 16; H = 1</code>) để đạt nồng độ <code>Ca(NO₃)₂</code> đúng bằng <code>5,0 mM</code>. Tính khối lượng muối tinh thể <code>Ca(NO₃)₂·4H₂O</code> cần cân (theo <code>g</code>) và tổng nồng độ ion nitrat <code>[NO₃⁻]</code> (theo <code>mM</code>) có trong bồn sau khi pha xong cả hai muối!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> (1) Tính khối lượng mol của muối ngậm <code>4</code> phân tử nước kết tinh <code>Ca(NO₃)₂·4H₂O</code>: <code>M = 40 + 2 × (14 + 48) + 4 × 18 = 40 + 124 + 72 = 236 g/mol</code>. Số mol muối cần cho <code>50,0 L</code> ở nồng độ <code>5,0 mM</code> là <code>n = 0,005 mol/L × 50,0 L = 0,250 mol</code> ⇒ khối lượng tinh thể <code>Ca(NO₃)₂·4H₂O</code> cần cân là <code>m = 0,250 mol × 236 g/mol = 59,0 g</code> (nếu quên cộng <code>4H₂O</code> mà dùng <code>M = 164</code> chỉ cân <code>41,0 g</code> sẽ làm thiếu hụt trầm trọng Canxi và Đạm!). (2) Khi điện ly hoàn toàn: <code>5,0 mM KNO₃</code> cho <code>5,0 mM NO₃⁻</code>, còn <code>5,0 mM Ca(NO₃)₂</code> phân ly ra <code>2 × 5,0 = 10,0 mM NO₃⁻</code> ⇒ tổng nồng độ ion nitrat trong dung dịch Hoagland chuẩn đạt <code>[NO₃⁻] = 5,0 + 10,0 = 15,0 mM</code>!</p>`
        },
        4: {
          howToThinkHtml: `Mỗi khi gặp bài toán cho một dãy phần trăm đáp ứng của các nhân tố sinh thái / dinh dưỡng khoáng thiết yếu <code>(f₁, f₂, f₃...)</code> theo <b>Định luật tối thiểu Liebig</b>, hãy hình dung ngay hình ảnh nước đổ vào chiếc thùng gỗ ghép từ các thanh cao thấp khác nhau: mực nước không bao giờ nằm ở độ cao trung bình của các thanh, mà luôn tràn ra ngay tại <b>đỉnh thanh thấp nhất <code>min(fᵢ)</code></b>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa toán tử cực tiểu Liebig trên ruộng lúa 8,0 tấn/ha:</b> Trong tập mức đáp ứng <code>{N: 90%; P: 65%; K: 85%; Khác: 100%}</code>, nguyên tố Photpho thấp nhất (<code>f<sub>min</sub> = 65%</code>) trở thành nút thắt cổ chai sinh hóa khóa trần năng suất thực tế tại <code>Y = 8,0 × 0,65 = 5,2 tấn/ha</code>. <b>Kiểm tra biên hiệu quả bón phân đơn lẻ:</b> Khi chưa gỡ nút thắt <code>P = 65%</code>, mọi lượng phân đạm hay kali bón thêm đều có hiệu suất gia tăng năng suất bằng <code>0</code>!`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 4 (Dịch chuyển nhân tố giới hạn khi bón thúc phân lân):</b> Tiếp nối ruộng lúa ở Bài 4 (<code>Y<sub>max</sub> = 8,0 tấn/ha</code>; đất sẵn có <code>N</code> đáp ứng <code>90%</code>, <code>P</code> đáp ứng <code>65%</code>, <code>K</code> đáp ứng <code>85%</code>). Nếu người nông dân quyết định bón bổ sung một lượng phân supe lân vừa đủ nâng mức đáp ứng của Photpho từ <code>65%</code> lên <code>95%</code> nhu cầu tối đa (nhưng không bón thêm Đạm và Kali), hỏi năng suất lúa tối đa thu được lúc này tăng thêm được bao nhiêu <code>tấn/ha</code> so với khi chưa bón lân, và nguyên tố nào chuyển sang đóng vai trò nhân tố giới hạn mới?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Sau khi bón bổ sung phân supe lân nâng mức đáp ứng của <code>P</code> lên <code>95%</code>, tập mức đáp ứng mới của các nguyên tố đa lượng trên ruộng lúa trở thành <code>{f<sub>N</sub> = 90%; f<sub>P</sub> = 95%; f<sub>K</sub> = 85%}</code>. Áp dụng định luật tối thiểu Liebig lần thứ hai, thanh gỗ thấp nhất lúc này không còn là Photpho nữa mà đã dịch chuyển sang <b>Kali (<code>K</code>) với <code>f'<sub>min</sub> = f<sub>K</sub> = 85%</code></b>! Trần năng suất mới đạt được là <code>Y' = 8,0 tấn/ha × 85% = 6,8 tấn/ha</code> (chứ không phải <code>95% × 8,0 = 7,6 tấn/ha</code>!). Vậy việc bón lân đã giúp năng suất lúa tăng thêm <code>ΔY = 6,8 − 5,2 = 1,6 tấn/ha</code>, và <b>Kali (<code>K</code>)</b> trở thành nhân tố giới hạn mới tiếp theo cần cân đối!</p>`
        }
      }
    },
    214: {
      theoryConditionsHtml: `Các đẳng thức cộng thể tích phổi (<code>VC = TV + IRV + ERV</code>, <code>TLC = VC + RV</code>) được đo quy chuẩn ở điều kiện khí trong phổi bão hòa hơi nước tại nhiệt độ cơ thể <code>37 °C</code> (<code>BTPS</code>). Công thức thông khí phế nang <code>V_A = f × (TV − V_D)</code> đúng khi thể tích khí lưu thông <code>TV</code> lớn hơn khoảng chết <code>V_D</code>. Công thức miễn dịch cộng đồng <code>p_c = 1 − 1/R₀</code> giả định quần thể tiếp xúc trộn đều đồng nhất và vắc-xin có hiệu lực chặn lây nhiễm <code>E = 100%</code>.`,
      applicationsBoostHtml: `<b>Liên hệ Hồi sức Máy thở ICU, Chiến lược Xóa sổ Bệnh Sởi/Bại liệt &amp; Kháng thể Đơn dòng Tác dụng dài:</b> Công thức <code>V_A = f(TV − V_D)</code> hướng dẫn bác sĩ ICU chỉnh máy thở tránh bẫy khoảng chết ống nội khí quản; trong khi kỹ thuật biến đổi vùng <code>Fc</code> (đột biến <code>YTE</code> tăng ái lực gắn thụ thể <code>FcRn</code>) đã kéo dài chu kỳ bán hủy <code>t₁/₂</code> của kháng thể đơn dòng <code>IgG</code> từ <code>21 ngày</code> lên tới hơn <code>80–100 ngày</code>, chỉ cần tiêm <code>1</code> mũi bảo vệ trẻ sơ sinh suốt cả mùa dịch virus hợp bào hô hấp <code>RSV</code>!`,
      problems: {
        1: {
          howToThinkHtml: `Mỗi khi đề bài hô hấp ký liệt kê đủ cả <code>4</code> thể tích cơ bản (<code>TV, IRV, ERV, RV</code>) mà lại hỏi <b>Dung tích sống <code>VC</code></b>, hãy gạch chéo ngay con số <b>Khí cặn <code>RV</code></b> từ giây đầu tiên và kiểm tra thật kỹ đơn vị ở cuối câu hỏi (<code>L</code> hay <code>mL</code>) để không mất điểm oan vì quên chia <code>1000</code>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa phân hoạch thể tích phổi động và tĩnh:</b> Ba thể tích huy động được qua phế dung kế hợp thành dung tích sống <code>VC = TV + IRV + ERV = 500 + 2800 + 1100 = 4400 mL = 4,4 L</code>, tách biệt hoàn toàn với <code>RV = 1200 mL</code> (khí cặn chỉ đo gián tiếp được qua pha loãng khí Heli hoặc phế thân ký). <b>Kiểm tra biên dung tích cặn chức năng:</b> Tại cuối nhịp thở ra bình thường, trong phổi học sinh vẫn lưu trữ lượng khí đệm <code>FRC = ERV + RV = 1100 + 1200 = 2300 mL = 2,3 L</code> để giữ phân áp <code>O₂</code> và <code>CO₂</code> máu động mạch ổn định không dao động giật cục.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 1 (Phương pháp pha loãng khí trơ Heli đo Khí cặn RV và Dung tích cặn chức năng FRC):</b> Vì máy hô hấp kế thông thường không đo trực tiếp được khí cặn <code>RV</code> của học sinh ở Bài 1 (biết <code>ERV = 1100 mL</code> và <code>VC = 4400 mL</code>), bác sĩ cho học sinh ở thời điểm <b>cuối thì thở ra bình thường</b> (lúc phổi đang chứa dung tích cặn chức năng <code>FRC = ERV + RV</code>) ngậm nối kín vào một bình spirometer chứa <code>V₁ = 2000 mL</code> hỗn hợp khí có nồng độ khí trơ Heli ban đầu là <code>C₁ = 10,0%</code>. Sau vài nhịp thở cho khí Heli phân bố đều hoàn toàn giữa bình và phổi (Heli hầu như không tan vào máu), nồng độ Heli cân bằng đo được là <code>C₂ = 4,651%</code> (lấy tỉ số chính xác <code>C₁ ÷ C₂ = 43 ÷ 20 = 2,15</code>). Hãy kiểm chứng lại thể tích <code>FRC</code>, <code>RV</code> và tổng dung tích phổi <code>TLC</code> (theo <code>L</code>) từ phép đo Heli này!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Vì khí Heli không thẩm thấu qua màng phế nang vào máu, tổng thể tích khí Heli trước và sau khi thông bình với phổi được bảo toàn tuyệt đối: <code>C₁ × V₁ = C₂ × (V₁ + FRC)</code>. Suy ra <code>V₁ + FRC = V₁ × (C₁ ÷ C₂) = 2000 mL × 2,15 = 4300 mL</code> ⇒ dung tích cặn chức năng là <code>FRC = 4300 − 2000 = 2300 mL = 2,30 L</code>. Trừ đi thể tích dự trữ thở ra <code>ERV = 1100 mL</code> (đo trực tiếp trên băng hô hấp ký) ta tìm được khí cặn <code>RV = FRC − ERV = 2300 − 1100 = 1200 mL = 1,20 L</code>, và tổng dung tích phổi là <code>TLC = VC + RV = 4,40 + 1,20 = 5,60 L</code> — khớp chính xác <code>100%</code> với hồ sơ sinh lý ở Bài 1!</p>`
        },
        2: {
          howToThinkHtml: `Khi phân tích bài toán hiệu quả thông khí phổi, tuyệt đối không đánh đồng <b>Thông khí phút <code>V_E = f × TV</code></b> với <b>Thông khí phế nang <code>V_A = f × (TV − V_D)</code></b>! Quy tắc sinh tồn của hô hấp là: mỗi nhịp thở dù nông hay sâu đều bị "thu phí cố định" một lượng đúng bằng khoảng chết <code>V_D</code>, nên tăng nhịp thở nông làm phí khoảng chết nhân lên gấp bội!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa suy giảm thông khí phế nang trong thở nông nhanh:</b> Ở tần số <code>f = 30 nhịp/phút</code> với <code>TV = 250 mL</code> và <code>V_D = 150 mL</code>, mỗi nhịp chỉ đưa được <code>250 − 150 = 100 mL</code> khí mới tới phế nang, cho <code>V_A = 30 × 100 = 3000 mL/phút = 3,0 L/phút</code> (mất tới <code>60%</code> công hô hấp ở khoảng chết). <b>Kiểm tra biên ngừng trao đổi khí:</b> Nếu <code>TV</code> giảm xuống chạm <code>150 mL</code> thì <code>V_A = 0 L/phút</code> (không có khí tươi trực tiếp tới phế nang theo dòng đối lưu).`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 2 (So sánh hai chế độ thở có cùng Thông khí phút V_E = 7,5 L/phút):</b> Bệnh nhân ở Bài 2 (khoảng chết giải phẫu không đổi <code>V<sub>D</sub> = 150 mL</code>) sau khi được bác sĩ hướng dẫn tập thở chậm và sâu đã giữ nguyên tổng thông khí phút <code>V<sub>E</sub> = 7,5 L/phút</code> nhưng giảm tần số thở từ <code>30 nhịp/phút</code> xuống chỉ còn <code>f' = 10 nhịp/phút</code>. Hãy tính thể tích khí lưu thông mới <code>TV'</code> (theo <code>mL</code>) và cho biết lưu lượng thông khí phế nang thực tế <code>V'<sub>A</sub></code> (theo <code>L/phút</code>) đã tăng lên gấp bao nhiêu lần so với lúc thở nông nhanh ở Bài 2!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Với tổng thông khí phút không đổi <code>V<sub>E</sub> = 7,5 L/phút = 7500 mL/phút</code> và tần số nhịp thở mới <code>f' = 10 nhịp/phút</code>, thể tích khí lưu thông mỗi nhịp tăng lên thành <code>TV' = V<sub>E</sub> ÷ f' = 7500 ÷ 10 = 750 mL/nhịp</code>. Khi đó lượng khí tươi vào tới phế nang trong mỗi nhịp thở sâu đạt <code>TV' − V<sub>D</sub> = 750 − 150 = 600 mL/nhịp</code>, nâng lưu lượng thông khí phế nang thực tế lên <code>V'<sub>A</sub> = 10 × 600 mL = 6000 mL/phút = 6,0 L/phút</code>! So với mức <code>V<sub>A</sub> = 3,0 L/phút</code> lúc thở nông nhanh ở Bài 2, chỉ cần đổi nhịp thở chậm sâu (mà không tốn thêm tổng thông khí phút!), thông khí phế nang đã <b>tăng gấp <code>6,0 ÷ 3,0 = 2,0</code> lần</b>!</p>`
        },
        3: {
          howToThinkHtml: `Gặp bài toán tính tỷ lệ tiêm chủng miễn dịch cộng đồng từ <code>R₀</code>, hãy kiểm tra ngay hiệu lực bảo vệ <code>E</code> của vắc-xin: nếu <code>E = 100%</code> thì dùng trực tiếp <code>p_c = 1 − 1/R₀</code>; nhưng nếu đề nâng cao cho vắc-xin chỉ có hiệu lực <code>E &lt; 100%</code>, thì tỷ lệ dân số cần tiêm vắc-xin <code>p_v</code> phải chia cho <code>E</code> sao cho tích <code>p_v × E = p_c</code>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa ngưỡng miễn dịch cộng đồng khi R₀ = 5,0 và E = 100%:</b> Điều kiện dập tắt bùng phát dịch <code>R_e = R₀(1 − p) ≤ 1</code> với <code>R₀ = 5,0</code> đòi hỏi tỷ lệ dân số miễn dịch tối thiểu <code>p_c = 1 − 1/5,0 = 0,80 = 80%</code>. <b>Kiểm tra biên mật độ cảm thụ:</b> Tỷ lệ người chưa miễn dịch trong cộng đồng không được vượt quá <code>1/R₀ = 20%</code>.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 3 (Khi hiệu lực vắc-xin thực tế E &lt; 100% &amp; Hiện tượng vắc-xin bất lực khi R₀ quá cao):</b> Vẫn xét bệnh truyền nhiễm có hệ số lây nhiễm cơ bản <code>R₀ = 5,0</code> (ngưỡng tỷ lệ dân số thực sự cần có miễn dịch bảo vệ là <code>p<sub>c</sub> = 80%</code> như Bài 3). Trong thực tế dịch tễ: (a) Nếu loại vắc-xin thế hệ 1 chỉ đạt hiệu lực bảo vệ ngăn lây nhiễm là <code>E₁ = 85%</code>, cần tiêm chủng tối thiểu bao nhiêu phần trăm dân số (làm tròn đến <code>1</code> chữ số thập phân)? (b) Nếu virus đột biến kháng nguyên làm hiệu lực vắc-xin giảm xuống chỉ còn <code>E₂ = 75%</code>, liệu tiêm vắc-xin này cho cả <code>100%</code> dân số có đạt được miễn dịch cộng đồng không? Vì sao?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Gọi <code>p<sub>v</sub></code> là tỷ lệ dân số được tiêm vắc-xin có hiệu lực bảo vệ <code>E</code>; khi đó tỷ lệ dân số thực sự có miễn dịch trong cộng đồng là <code>p = p<sub>v</sub> × E</code>. Để đạt ngưỡng miễn dịch cộng đồng cần <code>p<sub>v</sub> × E ≥ p<sub>c</sub> = 1 − 1/R₀ = 0,80</code>. (a) Với <code>E₁ = 85% = 0,85</code>: tỷ lệ dân số tối thiểu cần tiêm chủng là <code>p<sub>v1</sub> = 0,80 ÷ 0,85 = 16/17 ≈ 0,9412 = 94,1%</code> dân số! (b) Với <code>E₂ = 75% = 0,75 &lt; p<sub>c</sub> (0,80)</code>: ngay cả khi tiêm phủ tối đa <code>p<sub>v2</sub> = 100%</code> toàn bộ dân số thì tỷ lệ người có miễn dịch thực sự cũng chỉ đạt <code>100% × 75% = 75% &lt; 80%</code> (khi đó <code>R<sub>e</sub> = 5,0 × (1 − 0,75) = 1,25 &gt; 1</code>), nên <b>không thể đạt miễn dịch cộng đồng</b> nếu không kết hợp thêm khẩu trang, cách ly giảm <code>R₀</code> hoặc nâng cấp vắc-xin đa giá mới!</p>`
        },
        4: {
          howToThinkHtml: `Trong mọi bài toán chu kỳ bán hủy sinh học của kháng thể <code>IgG</code>, hormone hay dược chất, hãy luôn tìm thương số <code>n = t ÷ t₁/₂</code> trước tiên: nó biến phép tính hàm mũ phức tạp thành phép chia lũy thừa cơ số <code>2</code> quen thuộc (<code>2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32, 2⁶ = 64, 2⁷ = 128</code>)!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa thanh thải bậc nhất kháng thể IgG huyết thanh:</b> Xuất phát từ đỉnh <code>C₀ = 128 IU/mL</code> với <code>t₁/₂ = 21 ngày</code> không có nguồn tiết mới, sau <code>t = 84 ngày</code> trôi qua đúng <code>n = 84 ÷ 21 = 4</code> chu kỳ bán hủy, nồng độ huyết thanh còn lại <code>C = 128 ÷ 2⁴ = 8 IU/mL</code>. <b>Kiểm tra biên miễn dịch thụ động:</b> Đây chính là động học thực tế của huyết thanh kháng độc tố uốn ván hoặc kháng thể mẹ truyền qua nhau thai (không có tế bào nhớ tự sản xuất tiếp nên giảm thuần túy theo hàm mũ).`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 4 (Xác định cửa sổ thời gian bảo vệ miễn dịch thụ động trên ngưỡng tối thiểu):</b> Một bệnh nhân bị vết thương sâu có nguy cơ nhiễm trực khuẩn uốn ván được tiêm truyền khẩn cấp globulin miễn dịch kháng uốn ván (bản chất là kháng thể <code>IgG</code> người có chu kỳ bán hủy <code>t<sub>1/2</sub> = 21 ngày</code>), đạt nồng độ đỉnh ngay sau truyền trong huyết tương là <code>C₀ = 6,4 IU/mL</code>. Biết ngưỡng nồng độ kháng thể tối thiểu trong máu để bảo vệ cơ thể an toàn trước độc tố uốn ván là <code>C<sub>min</sub> = 0,20 IU/mL</code>. Hỏi liều kháng thể thụ động này duy trì hiệu lực bảo vệ bệnh nhân trong tối đa bao nhiêu ngày?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Vì đây là miễn dịch thụ động (cơ thể bệnh nhân chưa tự tổng hợp kháng thể đó), nồng độ <code>IgG</code> giảm thuần túy theo quy luật phân rã bậc nhất <code>C(t) = C₀ ÷ 2<sup>n</sup></code>. Hiệu lực bảo vệ kéo dài cho tới thời điểm <code>t<sub>max</sub></code> khi nồng độ chạm ngưỡng tối thiểu <code>C(t<sub>max</sub>) = C<sub>min</sub> = 0,20 IU/mL</code>. Ta lập tỉ số suy giảm: <code>2<sup>n</sup> = C₀ ÷ C<sub>min</sub> = 6,4 ÷ 0,20 = 64 ÷ 2 = 32 = 2⁵</code> ⇒ số chu kỳ bán hủy tối đa là <code>n = 5</code> chu kỳ! Nhân với độ dài một chu kỳ bán hủy <code>t<sub>1/2</sub> = 21 ngày</code>, thời gian bảo vệ tối đa của mũi huyết thanh là <code>t<sub>max</sub> = 5 × 21 = 105 ngày</code> (<code>3,5 tháng</code> — đủ thời gian vàng để các mũi vắc-xin giải độc tố uốn ván tiêm song song kịp kích hoạt đáp ứng miễn dịch chủ động bền vững!).</p>`
        }
      }
    },
    215: {
      theoryConditionsHtml: `Phương pháp chai sáng – chai tối của Gaarder &amp; Gran giả định cường độ hô hấp của quần xã phù du trong chai sáng bằng với trong chai tối (bỏ qua hô hấp sáng tăng thêm ở cường độ bức xạ quá cao) và mật độ vi khuẩn/tảo không thay đổi đột biến trong <code>6 giờ</code> ủ mẫu. Các phương trình ngân sách năng lượng <code>I = A + F</code>, <code>A = P + R</code> và <code>NEP = GPP − R_hệ</code> dựa trên định luật I nhiệt động lực học trong hệ sinh thái không có xuất nhập khẩu sinh khối đáng kể qua biên.`,
      applicationsBoostHtml: `<b>Liên hệ Tháp Đo Dòng Xoáy Khí Tượng (Eddy Covariance) &amp; Thị trường Tín chỉ Cacbon Rừng:</b> Ngày nay trên đỉnh các khu rừng nhiệt đới và ôn đới, hệ thống cảm biến hồng ngoại siêu nhạy đo trực tiếp dòng <code>CO₂</code> trao đổi từng phần mười giây để tích phân ra <code>NEP</code> suốt <code>365 ngày</code> (chính là phiên bản khí quyển quy mô lớn của "chai sáng ban ngày – chai tối ban đêm"!), làm cơ sở pháp lý định lượng mỗi hecta rừng trẻ hấp thụ bao nhiêu tấn Cacbon mỗi năm!`,
      problems: {
        1: {
          howToThinkHtml: `Gặp bài toán <b>Chai sáng – Chai tối</b> đo oxy hòa tan <code>(DO₀, DO_sáng, DO_tối)</code>, hãy vẽ ngay một cột nhiệt kế thẳng đứng có 3 vạch từ thấp lên cao: đáy là <code>DO_tối (5,6)</code> — giữa là <code>DO₀ (7,2)</code> — đỉnh là <code>DO_sáng (10,4)</code>! Khoảng trên <code>(10,4 − 7,2)</code> là <code>NPP</code>; khoảng dưới <code>(7,2 − 5,6)</code> là <code>R</code>; và <b>toàn bộ chiều dài từ đáy lên đỉnh <code>(10,4 − 5,6)</code> chính là quang hợp tổng <code>GPP</code></b>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa tách biến quang hợp – hô hấp trong thủy vực:</b> Trong <code>6 giờ</code> phơi mẫu cùng độ sâu, chai sáng tăng ròng <code>NPP = 10,4 − 7,2 = 3,2 mg O₂/L</code>, chai tối sụt giảm do hô hấp <code>R = 7,2 − 5,6 = 1,6 mg O₂/L</code>, khôi phục chính xác năng suất sơ cấp thô <code>GPP = 3,2 + 1,6 = 4,8 mg O₂/L</code>. <b>Kiểm tra biên độ sâu bù (Compensation depth):</b> Nếu thả cặp chai xuống độ sâu mà tại đó <code>DO_sáng = DO₀ = 7,2 mg O₂/L</code> thì <code>NPP = 0</code> và <code>GPP = R</code> (đúng điểm bù ánh sáng của tầng nước hồ!).`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 1 (Cân bằng Oxy suốt một ngày đêm 24 giờ &amp; Quy đổi sinh khối Glucozơ cố định):</b> Giả sử tại tầng nước mặt hồ ở Bài 1, một chu kỳ ngày đêm dài <code>24 giờ</code> gồm đúng <code>12 giờ</code> ban ngày có cường độ quang hợp và hô hấp trung bình ổn định như trong <code>6 giờ</code> thí nghiệm (<code>GPP<sub>6h</sub> = 4,8 mg O₂/L</code>; <code>R<sub>6h</sub> = 1,6 mg O₂/L</code>) và <code>12 giờ</code> ban đêm tối hoàn toàn (quang hợp ngừng, cường độ hô hấp mỗi giờ giữ nguyên như ban ngày). Tính lượng oxy hòa tan thay đổi ròng <code>ΔDO<sub>24h</sub></code> sau trọn <code>1</code> ngày đêm (theo <code>mg O₂/L</code>) và khối lượng glucozơ tương đương đã được lục lạp tảo tổng hợp thô trong cả ngày đó trên mỗi lít nước hồ (theo <code>mg/L</code>, biết <code>6 O₂ = 192 g ⟷ 1 C₆H₁₂O₆ = 180 g</code>)!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> (1) Trong <code>12 giờ</code> chiếu sáng ban ngày (gấp <code>2</code> lần thời đoạn <code>6 giờ</code> của thí nghiệm), tổng lượng oxy quang hợp thô sinh ra là <code>GPP<sub>24h</sub> = 2 × 4,8 = 9,6 mg O₂/L</code>. Trong khi đó, quá trình hô hấp diễn ra liên tục suốt cả <code>24 giờ</code> ngày và đêm (gấp <code>24 ÷ 6 = 4</code> lần thời đoạn <code>6 giờ</code>), tiêu thụ tổng lượng oxy là <code>R<sub>24h</sub> = 4 × 1,6 = 6,4 mg O₂/L</code>. Vậy độ biến thiên oxy hòa tan ròng sau trọn một ngày đêm là <code>ΔDO<sub>24h</sub> = 9,6 − 6,4 = +3,2 mg O₂/L</code>! (2) Theo phương trình <code>6 CO₂ + 6 H₂O ⟶ C₆H₁₂O₆ + 6 O₂</code>, cứ giải phóng <code>6 × 32 = 192 mg O₂</code> thì lục lạp tổng hợp được <code>180 mg</code> glucozơ (tỉ số <code>180 ÷ 192 = 15/16</code>). Do đó khối lượng glucozơ tổng hợp thô tương ứng với <code>GPP<sub>24h</sub> = 9,6 mg O₂/L</code> là <code>m(Glucozơ) = 9,6 × (15 ÷ 16) = 0,6 × 15 = 9,0 mg/L</code>!</p>`
        },
        2: {
          howToThinkHtml: `Khi làm bài toán năng suất sơ cấp của thảm thực vật trên cạn, hãy đọc cực kỹ xem con số phần trăm đề cho là <b>tỷ lệ hô hấp tự dưỡng <code>R_a / GPP</code></b> (như <code>36%</code> ở Bài 2, phải lấy <code>100% − 36% = 64%</code> để tính <code>NPP</code>) hay là <b>hiệu suất tích lũy ròng <code>NPP / GPP</code></b> để không bao giờ lấy nhầm phần bù!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa ngân sách năng lượng đồng cỏ ôn đới:</b> Với <code>GPP = 4500 kcal/(m²·năm)</code> và chi phí hô hấp thực vật <code>R_a = 36% GPP = 1620 kcal/(m²·năm)</code>, năng suất sơ cấp tinh tích lũy thành sinh khối đồng cỏ là <code>NPP = 4500 − 1620 = 2880 kcal/(m²·năm)</code>. <b>Kiểm tra biên tương quan hình thái thực vật:</b> Đồng cỏ thân thảo có tỷ lệ mô quang hợp cao nên đạt <code>NPP / GPP = 64%</code>, vượt trội so với rừng mưa nhiệt đới trưởng thành (nơi thân gỗ và rễ hô hấp mạnh làm <code>NPP / GPP</code> chỉ còn ~<code>35–45%</code>).`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 2 (Tính sức chứa đàn cừu chăn thả bền vững trên đồng cỏ):</b> Trên một trang trại đồng cỏ ôn đới rộng <code>10 ha</code> (<code>1 ha = 10 000 m²</code>) có năng suất sơ cấp tinh đúng như Bài 2 là <code>NPP = 2880 kcal/(m²·năm)</code>. Để bảo vệ thảm cỏ tái sinh bền vững chống suy thoái đất, quy định sinh thái chăn thả chỉ cho phép đàn cừu gặm ăn tối đa <code>25%</code> lượng sinh khối <code>NPP</code> hàng năm của đồng cỏ. Biết trung bình mỗi con cừu cần ăn nguồn thức ăn cỏ tương đương <code>3,6 × 10⁶ kcal/năm</code>. Hỏi trang trại <code>10 ha</code> này nuôi bền vững tối đa được bao nhiêu con cừu?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Diện tích toàn trang trại đổi ra mét vuông là <code>S = 10 ha × 10 000 m²/ha = 10⁵ m²</code>. Tổng năng suất sơ cấp tinh của toàn trang trại trong <code>1 năm</code> là <code>NPP<sub>tổng</sub> = 2880 kcal/(m²·năm) × 10⁵ m² = 2,88 × 10⁸ kcal/năm</code>. Theo ngưỡng khai thác bền vững <code>25%</code>, nguồn năng lượng thức ăn cỏ tối đa được phép cung cấp cho đàn cừu ăn là <code>I<sub>đàn cừu</sub> = 25% × (2,88 × 10⁸) = 0,72 × 10⁸ = 7,2 × 10⁷ kcal/năm</code> (<code>72 triệu kcal/năm</code>). Chia cho nhu cầu thức ăn hàng năm của mỗi con cừu (<code>3,6 × 10⁶ kcal/con</code>), quy mô đàn cừu tối đa nuôi bền vững trên <code>10 ha</code> là <code>N<sub>max</sub> = (7,2 × 10⁷) ÷ (3,6 × 10⁶) = 20 con cừu</code> (mật độ chuẩn <code>2 con cừu/ha</code>)!</p>`
        },
        3: {
          howToThinkHtml: `Trước <code>3</code> thuật ngữ hiệu suất sinh thái cá thể rất dễ lẫn trong đề thi BBO / USABO, hãy ghim chặt 3 mẫu số của chúng: (1) Hiệu suất đồng hóa <code>AE = A / I</code> (mẫu là ăn vào <code>I</code>); (2) Hiệu suất sản xuất thô <code>GPE = P / I</code> (mẫu vẫn là ăn vào <code>I</code>); và (3) <b>Hiệu suất sinh trưởng tinh <code>NPE = P / A</code> (mẫu BẮT BUỘC là đồng hóa <code>A = I − F</code>)</b>!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa hiệu suất sinh trưởng tinh NPE của ấu trùng sâu ăn lá biến nhiệt:</b> Từ <code>I = 250 J</code> trừ phân thải <code>F = 150 J</code> được năng lượng đồng hóa <code>A = 100 J</code>; trừ tiếp hô hấp <code>R = 64 J</code> còn sản lượng sinh khối mới <code>P = 36 J</code>, cho <code>NPE = (36 ÷ 100) × 100% = 36%</code>. <b>Kiểm tra biên hằng đẳng thức nhân:</b> Tích <code>AE × NPE = 40% × 36% = 14,4%</code> khớp chính xác với hiệu suất chuyển hóa thức ăn tổng thể <code>P / I = 36 / 250 = 14,4%</code>.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 3 (Đối chiếu sâu biến nhiệt với chim sẻ đẳng nhiệt ăn sâu):</b> Một con chim sẻ non (động vật đẳng nhiệt có thân nhiệt <code>41 °C</code>) bắt ăn một lượng ấu trùng sâu bướm chứa tổng năng lượng <code>I<sub>chim</sub> = 250 J</code> (cùng mức năng lượng ăn vào như con sâu ở Bài 3!). Tuy nhiên, do thức ăn thịt sâu giàu prôtêin–lipit dễ tiêu hóa nên chim sẻ chỉ thải qua phân và axit uric tổng cộng <code>F<sub>chim</sub> = 50 J</code>, trong khi phải đốt tới <code>R<sub>chim</sub> = 196 J</code> cho hô hấp duy trì thân nhiệt và bay lượn. Hãy tính hiệu suất đồng hóa <code>AE<sub>chim</sub></code> và hiệu suất sinh trưởng tinh <code>NPE<sub>chim</sub></code> (theo <code>%</code>) của chim sẻ để thấy sự tương phản sinh lý đảo chiều kỳ thú với con sâu ở Bài 3!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> Ở con chim sẻ ăn sâu: năng lượng thực sự đồng hóa qua ruột là <code>A<sub>chim</sub> = I<sub>chim</sub> − F<sub>chim</sub> = 250 − 50 = 200 J</code> ⇒ Hiệu suất đồng hóa của chim đạt tới <code>AE<sub>chim</sub> = (200 ÷ 250) × 100% = 80%</code> (cao gấp đôi mức <code>40%</code> của sâu ăn lá giàu xenlulozơ!). Ngược lại, do chi phí điều nhiệt đắt đỏ <code>R<sub>chim</sub> = 196 J</code>, năng lượng tích lũy thành sinh khối mới chỉ còn <code>P<sub>chim</sub> = A<sub>chim</sub> − R<sub>chim</sub> = 200 − 196 = 4 J</code> ⇒ Hiệu suất sinh trưởng tinh của chim tụt xuống chỉ còn <code>NPE<sub>chim</sub> = (4 ÷ 200) × 100% = 2,0%</code> (thấp hơn <code>18</code> lần so với mức <code>36%</code> của con sâu biến nhiệt!). Phép so sánh định lượng này khắc họa hoàn hảo định luật đánh đổi nhiệt động lực học của tiến hóa động vật!</p>`
        },
        4: {
          howToThinkHtml: `Khi đề bài diễn thế sinh thái nhắc tới <b>Năng suất hệ sinh thái ròng <code>NEP</code></b> (hoặc cân bằng Cacbon toàn rừng), hãy kiểm tra ngay xem lượng hô hấp đề cho là của riêng cây xanh (<code>R_a</code>) hay của <b>toàn bộ quần xã (<code>R_hệ = R_a + R_h</code>)</b>, đồng thời gạt bỏ con số chỉ "năm thứ bao nhiêu của diễn thế" ra khỏi phép tính tốc độ hàng năm!`,
          theoryApplyHtml: `<b>Điều kiện &amp; Chuyên biệt hóa cán cân NEP tại pha rừng trẻ năm thứ 120:</b> Với <code>GPP = 40 tấn/(ha·năm)</code> và tổng hô hấp toàn hệ <code>R_hệ = 90% GPP = 36 tấn/(ha·năm)</code>, khu rừng tích lũy ròng thêm <code>NEP = 40 − 36 = 4 tấn/(ha·năm)</code> sinh khối gỗ và mùn đất. <b>Kiểm tra biên diễn thế cực đỉnh (Climax):</b> Khi khu rừng bước sang tuổi <code>400 – 500 năm</code> đạt trạng thái đỉnh cực đỉnh ổn định, lượng sinh khối gỗ chết mục phân giải bởi nấm và vi khuẩn tăng lên làm <code>R_hệ ⟶ 40 tấn/(ha·năm) = GPP</code>, đưa <code>NEP ⟶ 0</code>.`,
          extensionHtml: `<b>Bài toán mở rộng từ Bài 4 (Định lượng Hô hấp dị dưỡng R_h &amp; Sự đảo dấu NEP thành nguồn phát thải Cacbon sau cháy rừng):</b> Tại khu rừng trẻ năm thứ <code>120</code> ở Bài 4 (có <code>GPP = 40 tấn/(ha·năm)</code>, tổng hô hấp <code>R<sub>hệ</sub> = 36 tấn/(ha·năm)</code> và <code>NEP = +4 tấn/(ha·năm)</code>): (a) Biết riêng thảm thực vật rừng tiêu dùng <code>55%</code> lượng <code>GPP</code> cho hô hấp tự dưỡng <code>R<sub>a</sub></code>, hãy tính năng suất sơ cấp tinh <code>NPP</code> và tổng lượng hô hấp dị dưỡng <code>R<sub>h</sub></code> của động vật cùng vi sinh vật phân giải trong rừng! (b) Nếu sang năm sau xảy ra một đợt hạn hán kèm sâu hại làm <code>GPP</code> sụt giảm một nửa xuống còn <code>20 tấn/(ha·năm)</code> (nhưng <code>R<sub>a</sub></code> vẫn chiếm <code>55% GPP</code> mới, còn vi sinh vật đất vẫn phân giải kho cành lá mục cũ nên <code>R<sub>h</sub></code> giữ nguyên như câu a), hãy tính giá trị <code>NEP'</code> mới và cho biết khu rừng lúc đó là bể hấp thụ hay nguồn phát thải Cacbon ròng!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải chi tiết:</b> (a) Ở năm thứ <code>120</code> bình thường: hô hấp tự dưỡng của cây rừng là <code>R<sub>a</sub> = 55% × 40 = 22 tấn/(ha·năm)</code> ⇒ năng suất sơ cấp tinh là <code>NPP = 40 − 22 = 18 tấn/(ha·năm)</code>; từ <code>R<sub>hệ</sub> = R<sub>a</sub> + R<sub>h</sub> = 36</code> suy ra hô hấp dị dưỡng là <code>R<sub>h</sub> = 36 − 22 = 14 tấn/(ha·năm)</code> (kiểm tra: <code>NEP = NPP − R<sub>h</sub> = 18 − 14 = +4 tấn/(ha·năm)</code>!). (b) Trong năm hạn hán – sâu hại: <code>GPP' = 20 tấn/(ha·năm)</code>, <code>R'<sub>a</sub> = 55% × 20 = 11 tấn/(ha·năm)</code> và <code>R'<sub>h</sub> = 14 tấn/(ha·năm)</code> ⇒ tổng hô hấp toàn hệ là <code>R'<sub>hệ</sub> = 11 + 14 = 25 tấn/(ha·năm) &gt; GPP' (20)</code>! Năng suất hệ sinh thái ròng đảo dấu thành <code>NEP' = 20 − 25 = −5 tấn/(ha·năm)</code>: dấu âm chứng tỏ khu rừng đã tạm thời chuyển từ bể hấp thụ sang <b>nguồn phát thải Cacbon ròng</b> ra khí quyển (mất ròng <code>5 tấn</code> chất khô/ha trong năm đó)!</p>`
        }
      }
    }
  };

  window.DEEP_PEDAGOGY_LEVEL_2 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_2 || {}, EXT3_DEEP_PEDAGOGY);
})();

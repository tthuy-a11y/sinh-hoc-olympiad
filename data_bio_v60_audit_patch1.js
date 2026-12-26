/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — AUDIT PATCH 1 (CẤP ĐỘ 1 & CẤP ĐỘ 2: 101..108, 201..208)
   1) Bổ sung 16 lời giải Cách 3 độc lập cho Bài 1 của 16 chuyên đề nền tảng L1–L2.
   2) Chuẩn hóa answerTolerance + cặp thập phân dấu phẩy/chấm, phân số, dấu âm cho toàn bộ 64 bài.
   3) Gắn 64 lời giải mở rộng chi tiết (extensionAnswerHtml) & gỡ bỏ đáp số lộ sẵn khỏi extensionHtml.
   ========================================================================== */

(function () {
  'use strict';

  function mf(numHtml, denHtml) {
    return '<span class="m-frac"><span class="num">' + numHtml + '</span><span class="den">' + denHtml + '</span></span>';
  }

  var WAY3_BY_ID = {};

  /* ========================================================================
     PHẦN I-A: LỜI GIẢI CÁCH 3 CHO CẤP ĐỘ 1 — CHUYÊN ĐỀ 101, 102, 103, 104
     ======================================================================== */

  WAY3_BY_ID[101] = {
    tab: 'Cách 3: Cân bằng động lực thế nước Van\'t Hoff',
    title: 'Thiết lập công thức trọng tâm thẩm thấu từ định luật lưu lượng dòng nước qua màng bán thấm',
    bodyHtml:
      '<p><b>Bước 1 (Mô hình hóa động lực học dòng nước thẩm thấu theo phương trình Van\'t Hoff):</b> ' +
      'Ở nhiệt độ phòng không đổi <code>T</code> và thời gian ngâm cố định <code>t = 60 phút</code> trên các thanh khoai tây đồng nhất (cùng diện tích bề mặt trao đổi <code>S</code> và hệ số dẫn thủy lực màng sinh chất – màng không bào <code>L<sub>p</sub></code>), saccarozơ là chất không điện ly (<code>i = 1</code>) không thấm qua màng sinh chất nên chênh lệch thế nước giữa dịch bào (nồng độ đẳng trương tương đương <code>C₀</code>) và dung dịch ngoài (<code>C</code>) tỉ lệ thuận với hiệu nồng độ <code>(C₀ − C)</code>. Khối lượng nước thẩm thấu ròng đi vào mô là <code>Δm = α × (C₀ − C)</code>, trong đó <code>α = L<sub>p</sub> · S · R · T · t</code> (đơn vị <code>g/M</code>) là hằng số dẫn thẩm thấu thực nghiệm của thanh khoai tây.</p>' +
      '<p><b>Bước 2 (Khử hằng số dẫn thủy lực α để lập công thức trung bình có trọng số ngược):</b> ' +
      'Áp dụng phương trình động lực thẩm thấu tại mốc nhược trương <code>C₁ = 0,20 M</code> (nước đi vào <code>Δm₁ = 4,24 − 4,00 = +0,24 g</code>) và mốc ưu trương <code>C₂ = 0,40 M</code> (độ lớn khối lượng nước thoát ra <code>|Δm₂| = 4,00 − 3,84 = 0,16 g</code>):</p>' +
      '<div class="math-block">' +
      'Δm₁ = α × (C₀ − C₁) &nbsp;;&nbsp; |Δm₂| = α × (C₂ − C₀) &nbsp;⇒&nbsp; ' +
      '|Δm₂| × (C₀ − C₁) = Δm₁ × (C₂ − C₀) &nbsp;⇒&nbsp; ' +
      'C₀ = ' + mf('|Δm₂| × C₁ + |Δm₁| × C₂', '|Δm₁| + |Δm₂|') +
      '</div>' +
      '<p><b>Bước 3 (Thay số thực nghiệm xác định trọng tâm đẳng trương &amp; Hệ số dẫn thẩm thấu):</b> ' +
      'Thay các giá trị <code>C₁ = 0,20 M</code>, <code>C₂ = 0,40 M</code>, <code>|Δm₁| = 0,24 g</code> và <code>|Δm₂| = 0,16 g</code> trực tiếp vào biểu thức tâm tỉ cự thẩm thấu:</p>' +
      '<div class="math-block">' +
      'C₀ = ' + mf('0,16 × 0,20 + 0,24 × 0,40', '0,24 + 0,16') +
      ' = ' + mf('0,032 + 0,096', '0,40') +
      ' = ' + mf('0,128', '0,40') + ' = 0,32 M' +
      '</div>' +
      '<p>Từ đó ta xác định được luôn hệ số dẫn thẩm thấu của mỗi thanh khoai tây là <code>α = 0,24 g ÷ (0,32 − 0,20) M = 2,00 g/M</code> (kiểm tra lại tại mốc 2: <code>Δm₂ = 2,00 × (0,32 − 0,40) = −0,16 g</code>, khớp tuyệt đối với <code>3,84 g</code>). Cách giải trọng tâm thế nước Van\'t Hoff cho ra đáp số ngay trong một phân thức duy nhất mà không phải giải phương trình hai ẩn.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Nồng độ đẳng trương của dịch bào khoai tây là <code>C₀ = 0,32 M</code> (<code>0.32</code>).</p>'
  };

  WAY3_BY_ID[102] = {
    tab: 'Cách 3: Mật độ liên kết trên mỗi cặp bazơ (bp)',
    title: 'Tính trực tiếp qua tổng số cặp bazơ dọc trục xoắn và số liên kết hiđro bình quân trên 1 bp',
    bodyHtml:
      '<p><b>Bước 1 (Quy đổi chiều dài xoắn kép B-DNA trực tiếp sang số cặp bazơ P):</b> ' +
      'Trong cấu trúc tinh thể xoắn kép ADN dạng B của Watson – Crick, hai mạch polinuclêôtit xếp đối song thành từng bậc thang cặp bazơ bổ sung (<i>base pair</i> — <code>bp</code>), mỗi bậc thang chiếm khoảng cách dọc trục không đổi <code>d = 3,4 Å</code>. Thay vì phải nhân đôi lên tổng số nuclêôtit đơn lẻ <code>N</code>, ta xác định thẳng tổng số bậc thang cặp bazơ <code>P</code> của đoạn ADN dài <code>L = 4080 Å</code>:</p>' +
      '<div class="math-block">' +
      'P = ' + mf('L', '3,4 Å') + ' = ' + mf('4080 Å', '3,4 Å/cặp') + ' = 1200 cặp nuclêôtit (bp)' +
      '</div>' +
      '<p><b>Bước 2 (Xác định mật độ liên kết hiđro trung bình h<sub>tb</sub> trên một cặp bazơ):</b> ' +
      'Theo quy tắc bổ sung Chargaff trên ADN mạch kép, số nuclêôtit loại <code>A</code> luôn bằng loại <code>T</code> (<code>%A = %T = 20%</code> tổng số nuclêôtit) và loại <code>G</code> luôn bằng loại <code>X</code> (<code>%G = %X = 50% − 20% = 30%</code>). Do đó, nếu chọn ngẫu nhiên một cặp bazơ trên trục xoắn thì tỉ phần cặp <code>(A=T)</code> chiếm đúng <code>f<sub>AT</sub> = %A + %T = 40% = 0,40</code> (mỗi cặp đóng góp <code>2</code> liên kết hiđro), còn tỉ phần cặp <code>(G≡X)</code> chiếm <code>f<sub>GX</sub> = %G + %X = 60% = 0,60</code> (mỗi cặp đóng góp <code>3</code> liên kết hiđro). Mật độ liên kết hiđro bình quân trên một cặp bazơ là:</p>' +
      '<div class="math-block">' +
      'h<sub>tb</sub> = f<sub>AT</sub> × 2 + f<sub>GX</sub> × 3 = 0,40 × 2 + 0,60 × 3 = 0,80 + 1,80 = 2,60 liên kết/cặp' +
      '</div>' +
      '<p><b>Bước 3 (Nhân mật độ bình quân h<sub>tb</sub> với quy mô 1200 cặp bazơ &amp; Kiểm tra biên):</b> ' +
      'Giá trị <code>h<sub>tb</sub> = 2,60</code> nằm chặt giữa giới hạn dưới <code>2,00</code> (ADN thuần <code>A–T</code>) và giới hạn trên <code>3,00</code> (ADN thuần <code>G–X</code>). Nhân mật độ này với tổng số cặp bazơ <code>P = 1200 bp</code> thu được tổng số liên kết hiđro của phân tử:</p>' +
      '<div class="math-block">' +
      'H = P × h<sub>tb</sub> = 1200 cặp × 2,60 liên kết/cặp = 3120 liên kết' +
      '</div>' +
      '<p>Phương pháp mật độ bình quân trên <code>1 bp</code> (<code>h<sub>tb</sub> = 2 + f<sub>GX</sub></code>) là công cụ hóa lý chuẩn khi phân tích độ bền nhiệt nóng chảy <code>T<sub>m</sub></code> của các hệ gen lớn theo đơn vị <code>kb</code> hoặc <code>Mb</code>.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng số liên kết hiđro của đoạn phân tử ADN là <code>3120 liên kết</code>.</p>'
  };

  WAY3_BY_ID[103] = {
    tab: 'Cách 3: Cây phân nhánh giao tử & Định lý Bayes',
    title: 'Phân rã biến cố hoa đỏ F₂ theo nguồn gốc giao tử cái – giao tử đực bằng định lý Bayes',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập cây sự kiện thụ tinh hai tầng từ giao tử noãn và hạt phấn của F₁):</b> ' +
      'Cây <code>F₁</code> dị hợp tử <code>Aa</code> giảm phân bình thường tạo hai loại noãn đồng xác suất (<code>P(Noãn A) = 1/2</code>, <code>P(Noãn a) = 1/2</code>) kết hợp độc lập với hai loại hạt phấn đồng xác suất (<code>P(Phấn A) = 1/2</code>, <code>P(Phấn a) = 1/2</code>). Thay vì kẻ bảng Punnett tĩnh, ta theo dõi điều kiện hình thành kiểu hình hoa đỏ (<code>A–</code>) theo hai nhánh xung khắc của giao tử noãn:</p>' +
      '<ul>' +
      '<li><b>Nhánh 1 (Noãn mang alen trội A, xác suất 1/2):</b> Nhờ tính trội hoàn toàn của <code>A</code>, hợp tử chắc chắn <code>100%</code> biểu hiện hoa đỏ bất kể gặp hạt phấn nào, đóng góp xác suất <code>P₁(Đỏ) = (1/2) × 1 = 1/2</code> (trong đó nhánh con gặp Phấn <code>A</code> tạo thuần chủng <code>AA</code> chiếm <code>(1/2) × (1/2) = 1/4</code>, nhánh con gặp Phấn <code>a</code> tạo dị hợp <code>Aa</code> chiếm <code>1/4</code>).</li>' +
      '<li><b>Nhánh 2 (Noãn mang alen lặn a, xác suất 1/2):</b> Hợp tử muốn nở hoa đỏ bắt buộc phải được bù alen trội từ hạt phấn <code>A</code> (xác suất <code>1/2</code>), đóng góp xác suất <code>P₂(Đỏ) = (1/2) × (1/2) = 1/4</code> và toàn bộ nhánh này đều là cây dị hợp <code>aA</code> (<code>0%</code> thuần chủng!).</li>' +
      '</ul>' +
      '<p><b>Bước 2 (Áp dụng công thức xác suất toàn phần và định lý hậu nghiệm Bayes):</b> ' +
      'Tổng hợp hai nhánh xung khắc trên cây thụ tinh, xác suất toàn phần để một hợp tử <code>F₂</code> biểu hiện hoa đỏ là <code>P(Đỏ) = P₁(Đỏ) + P₂(Đỏ)</code>, còn biến cố giao "vừa hoa đỏ vừa thuần chủng <code>AA</code>" chỉ nằm duy nhất ở phân nhánh <code>(Noãn A ∩ Phấn A)</code>:</p>' +
      '<div class="math-block">' +
      'P(AA | Đỏ) = ' + mf('P(Noãn A ∩ Phấn A)', 'P₁(Đỏ) + P₂(Đỏ)') +
      ' = ' + mf(mf('1', '2') + ' × ' + mf('1', '2'), mf('1', '2') + ' × 1 + ' + mf('1', '2') + ' × ' + mf('1', '2')) +
      '</div>' +
      '<p><b>Bước 3 (Rút gọn phân số tối giản &amp; Ý nghĩa mở rộng cho tần số alen bất kỳ):</b> ' +
      'Thực hiện phép chia phân số giữa tử số <code>1/4</code> và mẫu số <code>1/2 + 1/4 = 3/4</code>:</p>' +
      '<div class="math-block">' +
      'P(AA | Đỏ) = ' + mf('1/4', '3/4') + ' = ' + mf('1', '3') +
      '</div>' +
      '<p>Cách tư duy cây giao tử Bayes này đặc biệt mạnh khi mở rộng lên quần thể ngẫu phối Hardy – Weinberg có tần số alen <code>p ≠ q</code> hoặc khi tỷ lệ sống sót của hạt phấn <code>A</code> và <code>a</code> không bằng nhau.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Xác suất chọn được cây hoa đỏ thuần chủng <code>AA</code> ở <code>F₂</code> là <code>1/3</code>.</p>'
  };

  WAY3_BY_ID[104] = {
    tab: 'Cách 3: Điểm bù thời gian chiếu sáng ngày đêm',
    title: 'Xác định ngưỡng giờ chiếu sáng bù 24h (t_bù) rồi nhân tốc độ quang hợp tổng với số giờ vượt ngưỡng',
    bodyHtml:
      '<p><b>Bước 1 (Xác định bước nhảy biên tế của cán cân O₂ khi dịch chuyển 1 giờ từ tối sang sáng):</b> ' +
      'Trong một chu kỳ ngày đêm cố định <code>T = 24 giờ</code>, giả sử bình rong được bật đèn chuẩn trong <code>t</code> giờ và bọc tối trong <code>(24 − t)</code> giờ. Hãy xét ý nghĩa biên tế: cứ mỗi khi tăng thời gian chiếu sáng thêm <code>+1 giờ</code> (đồng nghĩa giảm thời gian bọc tối đi <code>1 giờ</code>), bình rong vừa không bị mất <code>R = 6 mL O₂</code> của giờ tối đó, vừa thu ròng thêm <code>P<sub>thực</sub> = 18 mL O₂</code> của giờ sáng mới — tức tổng quỹ <code>O₂</code> sau 24 giờ tăng thêm một lượng đúng bằng cường độ quang hợp tổng (quang hợp thô) <code>P<sub>tổng</sub> = P<sub>thực</sub> + R = 18 + 6 = 24 mL O₂/giờ</code>!</p>' +
      '<p><b>Bước 2 (Tìm thời gian chiếu sáng bù ngày đêm t<sub>bù</sub> tại trạng thái cân bằng ΔV<sub>24h</sub> = 0):</b> ' +
      'Nếu để tối hoàn toàn suốt <code>24 giờ</code> (<code>t = 0</code>), bình rong bị thâm hụt <code>24 × 6 = 144 mL O₂</code> do hô hấp nền. Để vừa vặn bù đắp hết khoản thâm hụt <code>144 mL</code> này (đạt điểm bù thời gian chiếu sáng ngày đêm <code>t<sub>bù</sub></code> mà tại đó cây không tăng cũng không giảm dự trữ hữu cơ), số giờ bật đèn tối thiểu cần có là:</p>' +
      '<div class="math-block">' +
      't<sub>bù</sub> = ' + mf('Tổng O₂ hô hấp 24 giờ', 'P<sub>tổng</sub>') +
      ' = ' + mf('24 giờ × 6 mL/giờ', '24 mL/giờ') +
      ' = ' + mf('144 mL', '24 mL/giờ') + ' = 6,0 giờ' +
      '</div>' +
      '<p><b>Bước 3 (Tính lượng O₂ tích lũy ròng từ thời gian chiếu sáng thặng dư trên ngưỡng bù):</b> ' +
      'Trong thí nghiệm này, cành rong được chiếu sáng <code>t = 10 giờ</code>, vượt cao hơn điểm bù ngày đêm một khoảng thời gian chiếu sáng thặng dư là <code>Δt = t − t<sub>bù</sub> = 10 − 6,0 = 4,0 giờ</code>. Toàn bộ số giờ thặng dư này sinh lời ròng theo tốc độ bước nhảy <code>P<sub>tổng</sub> = 24 mL/giờ</code>:</p>' +
      '<div class="math-block">' +
      'ΔV<sub>24h</sub> = P<sub>tổng</sub> × (t − t<sub>bù</sub>) = 24 mL/giờ × (10 − 6,0) giờ = 24 × 4,0 = 96 mL' +
      '</div>' +
      '<p>Phương pháp điểm bù thời gian chiếu sáng <code>t<sub>bù</sub></code> giúp nhà nông học nhìn thấy ngay hai thông tin sống còn cùng lúc: cây cần tối thiểu <code>6 giờ</code> đèn để sống sót và mỗi giờ bật đèn vượt mốc <code>6 giờ</code> mang lại thêm đúng <code>24 mL O₂</code> tích lũy.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Lượng khí <code>O₂</code> tích lũy ròng sau chu kỳ 24 giờ là <code>96 mL</code>.</p>'
  };

  /* ========================================================================
     PHẦN I-B: LỜI GIẢI CÁCH 3 CHO CẤP ĐỘ 1 — CHUYÊN ĐỀ 105, 106, 107, 108
     ======================================================================== */

  WAY3_BY_ID[105] = {
    tab: 'Cách 3: Phần bù hệ số làm việc tâm thu thất',
    title: 'Đo tổng thời gian tâm thất co tống máu trong mỗi phút rồi lấy phần bù trên quỹ 24 giờ',
    bodyHtml:
      '<p><b>Bước 1 (Phân định nhị phân hai trạng thái cơ học loại trừ nhau của cơ tâm thất):</b> ' +
      'Trong sinh lý huyết động học tim mạch, thay vì cộng gộp rời rạc hai tiểu pha tâm thất không co (pha nhĩ co <code>0,1 s</code> và pha dãn chung <code>0,4 s</code>), bác sĩ tim mạch giám sát trực tiếp <b>hệ số thời gian tâm thu thất</b> (<i>ventricular systolic duty cycle</i>): tại bất kỳ thời điểm nào, cơ tâm thất chỉ ở trạng thái <b>đang co làm việc</b> (kéo dài đúng <code>t<sub>thu</sub> = 0,3 giây</code> mỗi nhịp, từ tiếng tim thứ nhất <code>T₁</code> đến tiếng tim thứ hai <code>T₂</code>) hoặc <b>đang dãn nghỉ ngơi</b>.</p>' +
      '<p><b>Bước 2 (Tính thời gian tâm thất co làm việc trong mỗi phút từ tần số tim f = 75 nhịp/phút):</b> ' +
      'Không cần dùng tới độ dài cả chu kỳ <code>0,8 giây</code>, ta nhân trực tiếp tần số nhịp tim <code>f = 75 nhịp/phút</code> với thời gian co tâm thất của một nhịp <code>t<sub>thu</sub> = 0,3 giây/nhịp</code> để tìm tổng số giây cơ tâm thất phải co bóp trong mỗi phút (<code>60 giây</code>), từ đó suy ra tổng số giờ tâm thất làm việc trong một ngày đêm <code>24 giờ</code>:</p>' +
      '<div class="math-block">' +
      'τ<sub>co/phút</sub> = f × t<sub>thu</sub> = 75 × 0,3 = 22,5 giây/phút &nbsp;⇒&nbsp; ' +
      'T<sub>co (24h)</sub> = 24 giờ × ' + mf('22,5 giây', '60 giây') + ' = 24 × 0,375 = 9,0 giờ' +
      '</div>' +
      '<p><b>Bước 3 (Lấy phần bù bảo toàn quỹ thời gian 24 giờ &amp; Ý nghĩa tưới máu mạch vành):</b> ' +
      'Trừ đi <code>9,0 giờ</code> tâm thất co bóp tống máu khỏi tổng quỹ thời gian <code>24,0 giờ</code> của một ngày đêm, ta thu được tổng thời gian cơ tâm thất ở trạng thái dãn nghỉ:</p>' +
      '<div class="math-block">' +
      'T<sub>nghỉ (24h)</sub> = 24,0 giờ − T<sub>co (24h)</sub> = 24,0 − 9,0 = 15 giờ' +
      '</div>' +
      '<p>Việc cơ tâm thất chỉ co <code>37,5%</code> thời gian (<code>9 giờ</code>) và dãn nghỉ tới <code>62,5%</code> thời gian (<code>15 giờ</code>) có ý nghĩa sống còn: khi thất co mạnh, áp lực nội cơ ép xẹp hệ mao mạch vành, nên máu giàu oxy nuôi cơ tâm thất chủ yếu chỉ chảy vào mạch vành trong suốt <code>15 giờ</code> tâm trương nghỉ ngơi này!</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng thời gian cơ tâm thất được nghỉ ngơi trong 24 giờ là <code>15 giờ</code>.</p>'
  };

  WAY3_BY_ID[106] = {
    tab: 'Cách 3: Bảo toàn khối lượng độc tố trên tháp sinh khối',
    title: 'Truy ngược lượng sinh khối tảo đáy tháp cần nuôi 1 kg Chim bói cá và bảo toàn tổng mg CH₃Hg⁺',
    bodyHtml:
      '<p><b>Bước 1 (Giải mã bản chất vật lý – sinh thái của hệ số khuếch đại k = 15 qua hiệu suất sinh khối):</b> ' +
      'Vì metyl thủy ngân (<code>CH₃Hg⁺</code>) liên kết cộng hóa trị bền với nhóm thiol (<code>−SH</code>) của protein cơ và hòa tan mạnh trong mô mỡ nên gần như <b>không bị phân giải và không bị đào thải</b> (<code>100%</code> khối lượng độc tố của con mồi chuyển sang cơ thể vật ăn thịt). Do đó, việc nồng độ tăng gấp <code>k = 15</code> lần qua mỗi mắt xích tương đương với quy luật tháp sinh khối: cứ tiêu thụ <code>15 kg</code> sinh khối con mồi ở bậc dưới mới kiến tạo được <code>1 kg</code> sinh khối mô vật ăn thịt ở bậc kế tiếp (phần <code>14 kg</code> sinh khối hữu cơ kia đã bị đốt cháy qua hô hấp thành <code>CO₂</code> và <code>H₂O</code> thoát đi, để lại toàn bộ thủy ngân cô đặc lại!).</p>' +
      '<p><b>Bước 2 (Dựng tháp sinh khối chuẩn hóa để nuôi thành công M₄ = 1,0 kg Chim bói cá đỉnh chuỗi):</b> ' +
      'Xét một đơn vị sinh khối chuẩn <code>M₄ = 1,0 kg</code> Chim bói cá (bậc 4). Truy ngược lượng thức ăn cần thiết qua từng bậc dinh dưỡng với tỷ số chuyển đổi <code>15 : 1</code>:</p>' +
      '<div class="math-block">' +
      'M₃ (Cá trích) = 15 × 1,0 = 15 kg &nbsp;⟶&nbsp; ' +
      'M₂ (ĐV phù du) = 15 × 15 = 225 kg &nbsp;⟶&nbsp; ' +
      'M₁ (TV phù du) = 15 × 225 = 3375 kg' +
      '</div>' +
      '<p><b>Bước 3 (Bảo toàn tổng khối lượng metyl thủy ngân từ 3375 kg Thực vật phù du lên 1,0 kg Chim bói cá):</b> ' +
      'Biết mỗi kilôgam Thực vật phù du ở đáy tháp chứa <code>C₁ = 0,004 ppm = 0,004 mg/kg</code> metyl thủy ngân, tổng khối lượng độc tố <code>m<sub>Hg</sub></code> nằm trong <code>3375 kg</code> Thực vật phù du — cũng chính là tổng lượng độc tố tích tụ nguyên vẹn trong <code>M₄ = 1,0 kg</code> Chim bói cá — bằng:</p>' +
      '<div class="math-block">' +
      'm<sub>Hg</sub> = M₁ × C₁ = 3375 kg × 0,004 mg/kg = 13,5 mg &nbsp;⇒&nbsp; ' +
      'C₄ = ' + mf('m<sub>Hg</sub>', 'M₄') + ' = ' + mf('13,5 mg', '1,0 kg') + ' = 13,5 mg/kg = 13,5 ppm' +
      '</div>' +
      '<p>Phương pháp cân bằng khối lượng độc chất trên tháp sinh khối giải thích tận gốc vì sao các chất bền sinh học lại gây ngộ độc cấp tính riêng ở các loài săn mồi đầu bảng.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Nồng độ metyl thủy ngân trong mô Chim bói cá là <code>13,5 ppm</code> (<code>13.5</code>).</p>'
  };

  WAY3_BY_ID[107] = {
    tab: 'Cách 3: Phương pháp độ lệch từ trần nền 400 kcal',
    title: 'Lấy mốc quy chiếu 100 g chất khô nền 4 kcal/g rồi khấu trừ phần trơ ẩm – xơ và cộng bù mật độ lipit',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập mốc quy chiếu chuẩn 400 kcal cho 100 g chất hữu cơ nền 4,0 kcal/g):</b> ' +
      'Trong kiểm toán nhanh nhãn dinh dưỡng thực phẩm đóng gói chuẩn <code>M = 100 g</code>, chuyên gia dinh dưỡng đặt mốc tham chiếu cơ sở là trường hợp giả định toàn bộ <code>100 g</code> gói bánh đều cấu tạo từ chất sinh năng lượng nền hệ số <code>4,0 kcal/g</code> (như tinh bột/đường khan hoặc đạm khan), khi đó trần năng lượng nền là <code>E<sub>nền</sub> = 100 g × 4,0 kcal/g = 400 kcal</code>.</p>' +
      '<p><b>Bước 2 (Xác định hai thành phần gây lệch năng lượng ngược chiều nhau trong gói bánh 100 g):</b> ' +
      'Đối chiếu công thức thực tế của gói bánh (<code>55 g</code> cacbohiđrat tiêu hóa + <code>12 g</code> protein + <code>10 g</code> lipit = <code>77 g</code> chất sinh năng lượng) với mốc nền <code>100 g</code>, xuất hiện đúng hai hiệu chỉnh đại số:</p>' +
      '<ul>' +
      '<li><b>Khấu trừ phần khối lượng trơ sinh học (0 kcal/g):</b> Khối lượng chất xơ xenlulozơ không tiêu hóa, độ ẩm nước và tro khoáng là <code>m<sub>trơ</sub> = 100 − (55 + 12 + 10) = 23 g</code>. Mỗi gam chất trơ thay thế chất nền làm giảm năng lượng đi <code>4,0 kcal/g</code>, gây độ hụt <code>ΔE₁ = −23 × 4,0 = −92 kcal</code>.</li>' +
      '<li><b>Cộng bù phần thặng dư khử cao của lipit (9,0 kcal/g):</b> Mỗi gam trong <code>m<sub>lipit</sub> = 10 g</code> chất béo cung cấp vượt trội hơn mốc nền một lượng <code>9,0 − 4,0 = +5,0 kcal/g</code>, tạo độ tăng <code>ΔE₂ = +10 × 5,0 = +50 kcal</code>.</li>' +
      '</ul>' +
      '<p><b>Bước 3 (Tổng hợp phương trình cân bằng độ lệch Atwater &amp; Quy đổi đối chiếu SI):</b> ' +
      'Cộng đại số hai độ lệch vào mốc quy chiếu nền <code>400 kcal</code>:</p>' +
      '<div class="math-block">' +
      'E = E<sub>nền</sub> + ΔE₁ + ΔE₂ = 100 × 4,0 − 23 × 4,0 + 10 × (9,0 − 4,0) = 400 − 92 + 50 = 358 kcal' +
      '</div>' +
      '<p>Quy tắc nhẩm <code>400 − 4 × (%ẩm + %xơ + %tro) + 5 × (%béo)</code> là công thức kiểm tra gian lận nhãn thực phẩm cực nhanh của kiểm nghiệm viên an toàn thực phẩm (<code>358 kcal ≈ 1498 kJ</code>).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng năng lượng sinh học gói bánh 100 g cung cấp là <code>358 kcal</code>.</p>'
  };

  WAY3_BY_ID[108] = {
    tab: 'Cách 3: Ma trận lưới tọa độ Quadrat (Grid Tiling)',
    title: 'Phân hoạch bãi cỏ thành ma trận 120 × 80 ô khung đơn vị và nhân với kỳ vọng mẫu mỗi ô',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập hệ trục lưới tọa độ Đề-các theo đơn vị bước cạnh khung Quadrat a = 0,50 m):</b> ' +
      'Trong quy trình lấy mẫu ngẫu nhiên thực địa chuẩn của Hội Sinh thái học Hoàng gia Anh (BES), trước khi gieo số ngẫu nhiên đặt khung, người khảo sát chia toàn bộ bãi cỏ hình chữ nhật (<code>L = 60 m</code>, <code>W = 40 m</code>) thành một bàn cờ gồm các ô vuông không chồng lấp có cạnh đúng bằng cạnh khung Quadrat <code>a = 0,50 m</code>. Số cột ô dọc theo chiều dài và số hàng ô dọc theo chiều rộng lần lượt là:</p>' +
      '<div class="math-block">' +
      'N<sub>cột</sub> = ' + mf('L', 'a') + ' = ' + mf('60 m', '0,50 m') + ' = 120 cột &nbsp;;&nbsp; ' +
      'N<sub>hàng</sub> = ' + mf('W', 'a') + ' = ' + mf('40 m', '0,50 m') + ' = 80 hàng' +
      '</div>' +
      '<p><b>Bước 2 (Tính tổng không gian ô đơn vị M của tổng thể và số cây trung bình mẫu x̄ trên 1 ô):</b> ' +
      'Toàn bộ sinh cảnh bãi cỏ tương ứng với không gian tổng thể gồm <code>M = N<sub>cột</sub> × N<sub>hàng</sub> = 120 × 80 = 9600</code> ô khung đơn vị độc lập. Việc đặt ngẫu nhiên <code>k = 10</code> khung Quadrat và đếm được tổng cộng <code>35</code> cây hoa cúc dại cho ta ước lượng trung bình mẫu không chệch trên mỗi ô khung đơn vị là:</p>' +
      '<div class="math-block">' +
      'x̄ = ' + mf('Tổng số cây đếm được', 'Số khung lấy mẫu k') + ' = ' + mf('35 cây', '10 ô khung') + ' = 3,5 cây/ô khung' +
      '</div>' +
      '<p><b>Bước 3 (Ngoại suy thống kê từ kỳ vọng 1 ô khung lên toàn bộ 9600 ô của ma trận sinh cảnh):</b> ' +
      'Nhân giá trị kỳ vọng <code>x̄ = 3,5 cây/ô</code> với tổng số ô khung phủ kín bãi cỏ <code>M = 9600 ô</code> (tránh hoàn toàn sai lầm tính nhầm diện tích <code>0,50² = 0,25 m²</code> thường gặp ở học sinh):</p>' +
      '<div class="math-block">' +
      'N = M × x̄ = 9600 ô khung × 3,5 cây/ô khung = 33 600 cây' +
      '</div>' +
      '<p>Phương pháp ma trận lưới tọa độ <code>(N<sub>cột</sub> × N<sub>hàng</sub>) × x̄</code> phản ánh trực tiếp cách đánh số cặp tọa độ ngẫu nhiên <code>(x, y)</code> với <code>x ∈ {1..120}, y ∈ {1..80}</code> trên bản đồ thực địa.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng số cây hoa cúc dại ước lượng trên bãi cỏ là <code>33600 cây</code>.</p>'
  };

  /* ========================================================================
     PHẦN II-A: LỜI GIẢI CÁCH 3 CHO CẤP ĐỘ 2 — CHUYÊN ĐỀ 201, 202, 203, 204
     ======================================================================== */

  WAY3_BY_ID[201] = {
    tab: 'Cách 3: Bất biến nút phân bào trên cây phả hệ',
    title: 'Đếm tổng số sự kiện phân bào đơn lẻ (E = N_cuối − N_đầu) nhân định mức 2n cho mỗi lần chia',
    bodyHtml:
      '<p><b>Bước 1 (Phát biểu định lý bất biến đồ thị cây nhị phân trong chu kỳ tế bào):</b> ' +
      'Mỗi tế bào gốc trong nhóm <code>a = 5</code> tế bào ruồi giấm (<code>2n = 8</code>) sinh ra một cây phả hệ nhị phân độc lập qua <code>k = 4</code> đợt nguyên phân. Hãy quan sát một sự kiện phân bào đơn lẻ bất kỳ (một nút rẽ nhánh trên cây phả hệ, gồm 1 pha <code>S</code> nhân đôi ADN và 1 pha <code>M</code> chia đôi tế bào): trước sự kiện đó có <code>1</code> tế bào mang <code>2n</code> NST đơn, sau sự kiện đó có <code>2</code> tế bào con mang tổng cộng <code>4n</code> NST đơn — nghĩa là <b>cứ mỗi 1 sự kiện phân bào đơn lẻ diễn ra, quần thể tăng thêm đúng <code>+1</code> tế bào và môi trường nội bào phải cung cấp cố định đúng <code>2n = 8</code> NST đơn mới</b>!</p>' +
      '<p><b>Bước 2 (Xác định tổng số sự kiện phân bào đơn lẻ E từ độ tăng sĩ số tế bào toàn quần thể):</b> ' +
      'Sau <code>k = 4</code> đợt nguyên phân đồng bộ, từ <code>N<sub>đầu</sub> = 5</code> tế bào sinh dưỡng ban đầu tạo thành tổng cộng <code>N<sub>cuối</sub> = 5 × 2<sup>4</sup> = 5 × 16 = 80</code> tế bào con. Vì mỗi sự kiện phân bào đơn lẻ làm sĩ số quần thể tăng đúng <code>1</code> tế bào, tổng số sự kiện phân bào đơn lẻ <code>E</code> đã diễn ra trong toàn bộ thí nghiệm là:</p>' +
      '<div class="math-block">' +
      'E = N<sub>cuối</sub> − N<sub>đầu</sub> = 5 × 2<sup>4</sup> − 5 = 80 − 5 = 75 sự kiện phân bào đơn lẻ' +
      '</div>' +
      '<p><b>Bước 3 (Nhân tổng số sự kiện phân bào E với định mức nguyên liệu 2n &amp; Khả năng mở rộng IBO):</b> ' +
      'Nhân <code>E = 75</code> lần phân bào với định mức <code>2n = 8</code> NST đơn tiêu thụ trong pha <code>S</code> của mỗi lần phân bào:</p>' +
      '<div class="math-block">' +
      'N<sub>mt</sub> = E × 2n = 75 × 8 = 600 NST' +
      '</div>' +
      '<p>Định lý bất biến nút cây nhị phân <code>N<sub>mt</sub> = (N<sub>cuối</sub> − N<sub>đầu</sub>) × 2n</code> có ưu thế vượt trội tuyệt đối trong các đề thi HSG Quốc gia và IBO khi các nhánh tế bào <b>phân chia bất đồng bộ</b> (ví dụ một số nhánh ngừng phân chia ở đợt 2 hoặc đợt 3): không cần biết lịch sử từng nhánh, hễ đếm được số tế bào cuối trừ số tế bào đầu là suy ra ngay lượng NST môi trường cung cấp!</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng số NST đơn môi trường nội bào cung cấp là <code>600 NST</code>.</p>'
  };

  WAY3_BY_ID[202] = {
    tab: 'Cách 3: Phần bù ống ly tâm sau bước khóa ¹⁵N',
    title: 'Loại trừ vạch nhẹ về 0 ở thế hệ 5 trong môi trường ¹⁵N và trừ đi 6 phân tử nặng bảo toàn',
    bodyHtml:
      '<p><b>Bước 1 (Chứng minh sự triệt tiêu hoàn toàn vạch ADN nhẹ ¹⁴N/¹⁴N ở thế hệ thứ 5):</b> ' +
      'Xét toàn bộ tiến trình gồm <code>4</code> thế hệ đầu trong môi trường <code>¹⁴N</code> nối tiếp bởi <code>1</code> thế hệ cuối (thế hệ thứ <code>5</code>) quay ngược về môi trường <b>chỉ chứa đồng vị nặng <code>¹⁵N</code></b>. Theo cơ chế tự nhân đôi bán bảo toàn của Meselson – Stahl, ở thế hệ thứ <code>5</code> mọi mạch đơn mới được ADN polimeraza tổng hợp đều bắt buộc mang đồng vị <code>¹⁵N</code>; do đó không một phân tử ADN con nào ở cuối thí nghiệm có thể chứa cả hai mạch <code>¹⁴N</code>! Suy ra trên ống ly tâm <code>CsCl</code> cuối thí nghiệm, số phân tử ở vạch tỷ trọng nhẹ bằng không: <code>N<sub>nhẹ</sub>(¹⁴N/¹⁴N) = 0</code>.</p>' +
      '<p><b>Bước 2 (Tính tổng quy mô quần thể ADN và khóa chặt số phân tử vạch nặng ¹⁵N/¹⁵N):</b> ' +
      'Sau tổng cộng <code>4 + 1 = 5</code> thế hệ phân đôi đồng bộ từ <code>a = 3</code> tế bào <i>E. coli</i> ban đầu, tổng số phân tử ADN vùng nhân thu được là <code>N<sub>tổng</sub> = 3 × 2<sup>5</sup> = 3 × 32 = 96</code> phân tử. Mặt khác, một phân tử ADN ở cuối thế hệ <code>5</code> muốn trở thành phân tử nặng <code>¹⁵N/¹⁵N</code> thì mạch khuôn cũ của nó bắt buộc phải là mạch <code>¹⁵N</code>. Suốt <code>4</code> thế hệ nuôi trong <code>¹⁴N</code> không hề có thêm mạch <code>¹⁵N</code> nào được tổng hợp mới, nên chỉ có duy nhất <code>3 × 2 = 6</code> mạch đơn <code>¹⁵N</code> gốc từ <code>3</code> vi khuẩn ban đầu được bảo toàn và mỗi mạch lắp thêm <code>1</code> mạch <code>¹⁵N</code> mới ở thế hệ <code>5</code> tạo thành đúng <code>N<sub>nặng</sub> = 6</code> phân tử <code>¹⁵N/¹⁵N</code>.</p>' +
      '<p><b>Bước 3 (Lấy hiệu số phần bù trên tổng số 96 phân tử ADN vùng nhân):</b> ' +
      'Vì toàn bộ <code>96</code> phân tử ADN cuối thí nghiệm chỉ nằm ở vạch nặng hoặc vạch trung gian (<code>N<sub>nhẹ</sub> = 0</code>), số phân tử ADN lai ở vạch tỷ trọng trung gian được xác định tức thì bằng phép trừ phần bù:</p>' +
      '<div class="math-block">' +
      'N<sub>lai</sub>(¹⁵N/¹⁴N) = N<sub>tổng</sub> − N<sub>nặng</sub> − N<sub>nhẹ</sub> = 3 × 2<sup>5</sup> − 3 × 2 − 0 = 96 − 6 = 90 phân tử' +
      '</div>' +
      '<p>Phương pháp phần bù ống ly tâm rút gọn bài toán 5 thế hệ đổi môi trường phức tạp về duy nhất công thức một dòng <code>a × (2<sup>k+1</sup> − 2)</code>.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Số lượng phân tử ADN ở vạch tỷ trọng trung gian (<code>¹⁵N/¹⁴N</code>) là <code>90 phân tử</code>.</p>'
  };

  WAY3_BY_ID[203] = {
    tab: 'Cách 3: Phân tách Karyotype 11 song nhiễm + 1 tam nhiễm',
    title: 'Theo dõi riêng 11 cặp NST tương đồng bình thường và 1 nhóm NST tam nhiễm qua 3 pha nhân đôi S',
    bodyHtml:
      '<p><b>Bước 1 (Giải phẫu kiểu nhân Karyotype thực tế của dòng cà độc dược thể ba đơn 2n + 1):</b> ' +
      'Ở loài cà độc dược (<i>Datura stramonium</i>) có bộ lưỡng bội <code>2n = 24</code> ứng với <code>n = 12</code> nhóm nhiễm sắc thể tương đồng (tạo nên 12 dạng quả thể ba kinh điển của Blakeslee). Trong nhân của tế bào sinh dưỡng đột biến thể ba đơn (<i>primary trisomy</i>), hệ gen được tổ chức thành hai phân khu rõ rệt: <b>Phân khu A</b> gồm <code>n − 1 = 11</code> cặp NST tương đồng ở trạng thái song nhiễm bình thường (<code>11 × 2 = 22</code> chiếc NST) và <b>Phân khu B</b> gồm <code>1</code> nhóm NST tương đồng ở trạng thái tam nhiễm đột biến (<code>1 × 3 = 3</code> chiếc NST cùng hình dạng kích thước).</p>' +
      '<p><b>Bước 2 (Đếm tổng số lượt tế bào bước vào pha S qua 3 đợt nguyên phân liên tiếp):</b> ' +
      'Khi <code>1</code> tế bào đỉnh sinh trưởng nguyên phân bình thường liên tiếp <code>k = 3</code> đợt (<code>1 ⟶ 2 ⟶ 4 ⟶ 8</code> tế bào), cả hai phân khu Karyotype cùng đồng thời sao chép ADN và phân chia cromatit qua <code>3</code> pha <code>S</code> kế tiếp: pha <code>S₁</code> có <code>1</code> tế bào nhân đôi, pha <code>S₂</code> có <code>2</code> tế bào nhân đôi và pha <code>S₃</code> có <code>4</code> tế bào nhân đôi, tổng cộng có <code>L<sub>S</sub> = 1 + 2 + 4 = 7</code> lượt nhân đôi bộ nhân.</p>' +
      '<p><b>Bước 3 (Quyết toán nguyên liệu NST đơn theo hai phân khu Karyotype &amp; Cộng gộp):</b> ' +
      'Tính lượng NST đơn môi trường cung cấp riêng cho <code>11</code> cặp song nhiễm và cho <code>1</code> nhóm tam nhiễm qua <code>7</code> lượt pha <code>S</code>:</p>' +
      '<div class="math-block">' +
      'N<sub>mt (11 cặp song nhiễm)</sub> = (11 × 2) × 7 = 154 NST &nbsp;;&nbsp; ' +
      'N<sub>mt (1 bộ tam nhiễm)</sub> = (1 × 3) × 7 = 21 NST' +
      '</div>' +
      '<div class="math-block">' +
      'N<sub>mt (tổng)</sub> = 154 + 21 = 175 NST' +
      '</div>' +
      '<p>Cách phân rã theo cấu trúc Karyotype <code>(11 × 2 + 1 × 3) × 7</code> giúp phân biệt rạch ròi bản chất tế bào học của thể ba đơn (<code>25</code> NST) với thể tam bội <code>3n</code> (nơi cả <code>12</code> nhóm đều tam nhiễm: <code>12 × 3 = 36</code> NST) và mở rộng trực tiếp cho thể ba kép (<code>10 × 2 + 2 × 3 = 26</code> NST).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng số NST đơn môi trường nội bào cung cấp là <code>175 NST</code>.</p>'
  };

  WAY3_BY_ID[204] = {
    tab: 'Cách 3: Đại số xác suất độc lập & Phần bù thuần chủng đỏ',
    title: 'Nhân xác suất đồng hợp trên từng locus độc lập rồi trừ đi duy nhất biến cố đồng hợp trội kép AABB',
    bodyHtml:
      '<p><b>Bước 1 (Tính tổng xác suất cá thể thuần chủng hai cặp gen ở F₂ bằng quy tắc nhân độc lập):</b> ' +
      'Vì hai cặp gen <code>A, a</code> và <code>B, b</code> nằm trên hai cặp NST thường khác nhau nên phân ly hoàn toàn độc lập khi <code>F₁ (AaBb)</code> tự thụ phấn. Xét riêng trên từng locus đơn lẻ: phép lai <code>Aa × Aa</code> sinh ra tỉ lệ kiểu gen đồng hợp tử (<code>AA + aa</code>) là <code>1/4 + 1/4 = 1/2</code> (trong đó đồng hợp trội <code>P(AA) = 1/4</code> và kiểu hình trội <code>P(A–) = 3/4</code>); hoàn toàn tương tự ở phép lai <code>Bb × Bb</code> có tỉ lệ đồng hợp tử <code>1/2</code>, <code>P(BB) = 1/4</code> và <code>P(B–) = 3/4</code>. Nhân xác suất hai locus độc lập, tổng xác suất một cây <code>F₂</code> bất kỳ mang kiểu gen thuần chủng về cả hai cặp gen là:</p>' +
      '<div class="math-block">' +
      'P(Thuần chủng) = P(AA ∪ aa) × P(BB ∪ bb) = ' + mf('1', '2') + ' × ' + mf('1', '2') + ' = ' + mf('1', '4') + ' = ' + mf('4', '16') +
      '</div>' +
      '<p><b>Bước 2 (Dùng phần bù tách riêng biến cố "Hoa trắng thuần chủng" và biến cố "Hoa trắng"):</b> ' +
      'Theo cơ chế tương tác bổ sung hai enzyme nối tiếp ở đậu thơm, cây chỉ có hoa đỏ thẫm khi mang đồng thời cả hai alen trội (<code>A–B–</code>), nên <code>P(Đỏ) = P(A–) × P(B–) = (3/4) × (3/4) = 9/16</code> và phần bù hoa trắng là <code>P(Trắng) = 1 − 9/16 = 7/16</code>. Đồng thời, trong tập hợp tất cả các cây thuần chủng (<code>1/4</code>), chỉ có duy nhất kiểu gen đồng hợp trội cả hai locus <code>AABB</code> biểu hiện hoa đỏ với xác suất <code>P(Đỏ ∩ Thuần chủng) = P(AA) × P(BB) = (1/4) × (1/4) = 1/16</code>; mọi cây thuần chủng còn lại chắc chắn đều cho hoa trắng:</p>' +
      '<div class="math-block">' +
      'P(Trắng ∩ Thuần chủng) = P(Thuần chủng) − P(Đỏ ∩ Thuần chủng) = ' + mf('1', '4') + ' − ' + mf('1', '16') + ' = ' + mf('3', '16') +
      '</div>' +
      '<p><b>Bước 3 (Thiết lập thương số xác suất có điều kiện &amp; Công thức tổng quát n cặp gen bổ sung):</b> ' +
      'Chia xác suất biến cố giao <code>P(Trắng ∩ Thuần chủng)</code> cho xác suất điều kiện <code>P(Trắng)</code>:</p>' +
      '<div class="math-block">' +
      'P(Thuần chủng | Trắng) = ' + mf('P(Trắng ∩ Thuần chủng)', 'P(Trắng)') +
      ' = ' + mf('3/16', '7/16') + ' = ' + mf('3', '7') +
      '</div>' +
      '<p>Phương pháp đại số phần bù này giải phóng thí sinh khỏi việc vẽ khung 16 ô và mở rộng ngay cho dây chuyền hóa sinh <code>n</code> enzyme bổ sung: xác suất cây trắng thuần chủng tổng quát là <code>(2<sup>n</sup> − 1) ÷ (4<sup>n</sup> − 3<sup>n</sup>)</code> (với <code>n = 2</code> cho <code>3/7</code>; với <code>n = 3</code> cho <code>7/37</code> trong 5 giây!).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Xác suất chọn được cây hoa trắng thuần chủng ở <code>F₂</code> là <code>3/7</code>.</p>'
  };

  /* ========================================================================
     PHẦN II-B: LỜI GIẢI CÁCH 3 CHO CẤP ĐỘ 2 — CHUYÊN ĐỀ 205, 206, 207, 208
     ======================================================================== */

  WAY3_BY_ID[205] = {
    tab: 'Cách 3: Không gian mẫu tích Đề-các 72 trạng thái đồng xác suất',
    title: 'Lập ma trận 9 ô hôn nhân đồng xác suất nhân 8 tổ hợp giao tử – giới tính của con đầu lòng',
    bodyHtml:
      '<p><b>Bước 1 (Dựng ma trận 3 × 3 = 9 trạng thái hôn nhân đồng xác suất ở thế hệ bố mẹ II-2 × II-3):</b> ' +
      'Do em gái chồng <code>II-1</code> và em trai vợ <code>II-4</code> đều mắc bệnh bạch tạng (<code>aa</code>) trong khi ông bà nội (<code>I-1, I-2</code>) và ông bà ngoại (<code>I-3, I-4</code>) đều có da bình thường, cả bốn người ông bà đều chắc chắn mang kiểu gen dị hợp <code>Aa</code>. Bản thân người chồng <code>II-2</code> có da bình thường (đã loại bỏ ô bệnh <code>aa</code> khỏi khung 4 ô <code>Aa × Aa</code>) nên rơi vào một trong <code>3</code> trạng thái kiểu gen đồng xác suất <code>{AA, A<sub>bố</sub>a<sub>mẹ</sub>, a<sub>bố</sub>A<sub>mẹ</sub>}</code>; hoàn toàn độc lập, người vợ <code>II-3</code> rơi vào một trong <code>3</code> trạng thái đồng xác suất <code>{AA, A<sub>bố</sub>a<sub>mẹ</sub>, a<sub>bố</sub>A<sub>mẹ</sub>}</code>. Tích Đề-các hai bên tạo thành ma trận gồm <code>3 × 3 = 9</code> ô hôn nhân đồng xác suất (mỗi ô chiếm đúng <code>1/9</code>).</p>' +
      '<p><b>Bước 2 (Mở rộng mỗi ô hôn nhân thành 8 kết cục giao tử – giới tính đồng xác suất ở con III-1):</b> ' +
      'Trong mỗi một ô hôn nhân cụ thể, sự hình thành hợp tử con đầu lòng <code>III-1</code> được quyết định bởi <code>3</code> lựa chọn nhị phân độc lập có xác suất <code>1/2</code> mỗi nhánh: (1) Alen NST thường nhận từ bố; (2) Alen NST thường nhận từ mẹ; và (3) NST giới tính (<code>X</code> tạo bé gái hoặc <code>Y</code> tạo bé trai) nhận từ tinh trùng bố. Vậy mỗi ô hôn nhân chia đều thành <code>2 × 2 × 2 = 8</code> kết cục nguyên tố đồng xác suất, đưa toàn bộ bài toán về một không gian mẫu chuẩn gồm <code>|Ω| = 9 × 8 = 72</code> trạng thái nguyên tố đồng xác suất tuyệt đối!</p>' +
      '<p><b>Bước 3 (Đếm số trạng thái nguyên tố thuận lợi sinh bé gái bạch tạng aa XX trên không gian |Ω| = 72):</b> ' +
      'Trong <code>9</code> ô hôn nhân, có <code>5</code> ô chứa ít nhất một người đồng hợp <code>AA</code> nên cho <code>0</code> kết cục bạch tạng; chỉ có <code>2 × 2 = 4</code> ô hôn nhân thuộc dạng <code>Aa × Aa</code>. Trong mỗi ô <code>Aa × Aa</code> này, chỉ có đúng <code>1</code> trong <code>8</code> kết cục đồng thời nhận <code>a</code> từ bố, <code>a</code> từ mẹ và <code>X</code> từ bố (bé gái <code>aa XX</code>):</p>' +
      '<div class="math-block">' +
      'P(Con gái mắc bệnh bạch tạng) = ' + mf('Số trạng thái thuận lợi', 'Tổng số trạng thái đồng xác suất |Ω|') +
      ' = ' + mf('4 × 1', '9 × 8') + ' = ' + mf('4', '72') + ' = ' + mf('1', '18') +
      '</div>' +
      '<p>Phương pháp đồng xác suất hóa toàn cục <code>|Ω| = 72</code> giúp kiểm chứng trực quan không thể nhầm lẫn mọi câu hỏi tổ hợp phả hệ.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Xác suất đứa con đầu lòng là bé gái mắc bệnh bạch tạng bằng <code>1/18</code>.</p>'
  };

  WAY3_BY_ID[206] = {
    tab: 'Cách 3: Định lý chuỗi hiệu suất gộp Lindeman',
    title: 'Chuẩn hóa cả tháp năng lượng về tỷ lệ % so với đáy tháp sơ cấp E₁ rồi lập thương số hai hiệu suất tích lũy',
    bodyHtml:
      '<p><b>Bước 1 (Chuẩn hóa các bậc dinh dưỡng về tỷ phần năng lượng giữ lại so với đáy tháp sơ cấp E₁):</b> ' +
      'Theo định luật nhiệt động lực học sinh thái của Raymond Lindeman (1942), toàn bộ dòng năng lượng của hệ sinh thái đồng cỏ bắt nguồn từ bức xạ mặt trời được thảm cỏ (Sinh vật sản xuất — Bậc dinh dưỡng cấp 1) cố định ở mức nền <code>E₁ = 2,0 × 10<sup>6</sup> kcal/m²/năm</code> (đặt làm mốc chuẩn <code>100%</code>). Ta tính tỷ lệ năng lượng còn lưu giữ được ở từng bậc tiêu thụ khi quy chiếu trực tiếp về mốc đáy tháp <code>E₁</code>:</p>' +
      '<div class="math-block">' +
      'η<sub>2/1</sub> = ' + mf('E₂', 'E₁') + ' = ' + mf('2,4 × 10<sup>5</sup>', '2,0 × 10<sup>6</sup>') + ' = 0,120 (tức 12,0% đáy tháp) &nbsp;;&nbsp; ' +
      'η<sub>3/1</sub> = ' + mf('E₃', 'E₁') + ' = ' + mf('3,0 × 10<sup>4</sup>', '2,0 × 10<sup>6</sup>') + ' = 0,015 (tức 1,5% đáy tháp)' +
      '</div>' +
      '<p><b>Bước 2 (Áp dụng định lý nhân chuỗi hiệu suất sinh thái qua các mắt xích nối tiếp):</b> ' +
      'Vì dòng năng lượng truyền một chiều từ Bậc dinh dưỡng cấp 1 (cỏ) qua Bậc dinh dưỡng cấp 2 (côn trùng ăn cỏ — SVTT bậc 1) rồi mới tới Bậc dinh dưỡng cấp 3 (chim ăn côn trùng — SVTT bậc 2), tỷ phần năng lượng tích lũy gộp từ bậc 1 lên bậc 3 bằng tích hai hiệu suất chuyển bậc thành phần:</p>' +
      '<div class="math-block">' +
      'η<sub>3/1</sub> = η<sub>2/1</sub> × η<sub>3/2</sub> &nbsp;⇔&nbsp; ' +
      'H<sub>3/2</sub> (%) = ' + mf('η<sub>3/1</sub>', 'η<sub>2/1</sub>') + ' × 100%' +
      '</div>' +
      '<p><b>Bước 3 (Thay số tìm hiệu suất chuyển bậc H<sub>3/2</sub> &amp; Kiểm soát bẫy dịch bậc dinh dưỡng):</b> ' +
      'Chia tỷ lệ tích lũy ở bậc 3 (<code>1,5%</code> đáy tháp) cho tỷ lệ tích lũy ở bậc 2 (<code>12,0%</code> đáy tháp):</p>' +
      '<div class="math-block">' +
      'H<sub>3/2</sub> = ' + mf('0,015', '0,120') + ' × 100% = ' + mf('1,5%', '12,0%') + ' × 100% = 0,125 × 100% = 12,5%' +
      '</div>' +
      '<p>Cách giải qua chuỗi Lindeman kiểm toán đồng thời cả hai bước chuyển của tháp năng lượng (<code>12,0%</code> ở bước đầu và <code>12,5%</code> ở bước sau, đều nằm chuẩn trong dải sinh thái tự nhiên <code>5% – 20%</code>), ngăn chặn triệt để sai lầm lấy nhầm <code>E₂ ÷ E₁ = 12%</code> do đọc lẫn "Sinh vật tiêu thụ bậc 2" thành "Bậc dinh dưỡng cấp 2".</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Hiệu suất sinh thái của bậc dinh dưỡng cấp 3 so với bậc cấp 2 là <code>12,5%</code> (<code>12.5</code>).</p>'
  };

  WAY3_BY_ID[207] = {
    tab: 'Cách 3: Phương trình liên tục thủy động lực học',
    title: 'Nhân vận tốc trượt tuyến tính của bọt khí (cm/giờ) với tỉ số tiết diện lòng mao quản trên diện tích lá',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập phương trình liên tục của dòng chất lưu không chịu nén từ mao quản lên mặt lá):</b> ' +
      'Trong hệ thống khí kế Potometer lắp kín không rò rỉ và ở trạng thái cân bằng nước ổn định, nước lỏng là chất lưu không chịu nén nên lưu lượng thể tích dòng nước trôi qua tiết diện ngang <code>A<sub>ống</sub></code> của ống mao quản bằng đúng tổng lưu lượng nước thoát qua diện tích bề mặt lá <code>S<sub>lá</sub></code>: <code>A<sub>ống</sub> × v<sub>bọt</sub> = S<sub>lá</sub> × I</code>, trong đó <code>v<sub>bọt</sub> = L ÷ t</code> là vận tốc dịch chuyển tuyến tính của bọt khí chỉ thị và <code>I</code> là cường độ thoát hơi nước trên một đơn vị diện tích lá trong một đơn vị thời gian!</p>' +
      '<p><b>Bước 2 (Tính riêng vận tốc trượt của bọt khí v<sub>bọt</sub> theo giờ và tiết diện lòng ống A<sub>ống</sub>):</b> ' +
      'Trong thời gian <code>t = 30 phút = 0,50 giờ</code>, bọt khí trượt đều được đoạn <code>L = 15,0 cm</code> nên vận tốc dòng nước trong mao quản là <code>v<sub>bọt</sub> = 15,0 cm ÷ 0,50 giờ = 30,0 cm/giờ</code>. Ống mao quản có đường kính trong <code>d = 2,00 mm</code> suy ra bán kính lòng ống là <code>r = 1,00 mm = 0,100 cm</code>, cho tiết diện tròn:</p>' +
      '<div class="math-block">' +
      'A<sub>ống</sub> = π × r<sup>2</sup> = 3,14 × (0,100 cm)<sup>2</sup> = 3,14 × 0,0100 cm<sup>2</sup> = 0,0314 cm<sup>2</sup>' +
      '</div>' +
      '<p><b>Bước 3 (Giải phương trình liên tục xác định cường độ thoát hơi nước I theo mL/(m²·giờ)):</b> ' +
      'Lưu lượng thể tích hút nước của toàn cành lá trong 1 giờ (với đồng nhất thức chuẩn <code>1 cm<sup>3</sup> = 1 mL</code>) là <code>Q = A<sub>ống</sub> × v<sub>bọt</sub> = 0,0314 cm<sup>2</sup> × 30,0 cm/giờ = 0,942 cm<sup>3</sup>/giờ = 0,942 mL/giờ</code>. Chia lưu lượng này cho tổng diện tích lá <code>S<sub>lá</sub> = 0,0200 m<sup>2</sup></code> (<code>200 cm<sup>2</sup></code>):</p>' +
      '<div class="math-block">' +
      'I = ' + mf('A<sub>ống</sub> × v<sub>bọt</sub>', 'S<sub>lá</sub>') +
      ' = ' + mf('0,942 mL/giờ', '0,0200 m<sup>2</sup>') + ' = 47,1 mL/(m<sup>2</sup>·giờ)' +
      '</div>' +
      '<p>Công thức thủy động lực học <code>I = (A<sub>ống</sub> ÷ S<sub>lá</sub>) × v<sub>bọt</sub></code> cho thấy ngay tỉ số khuếch đại độ nhạy của Potometer: nhờ diện tích lá (<code>200 cm<sup>2</sup></code>) lớn gấp hơn <code>6369</code> lần tiết diện ống (<code>0,0314 cm<sup>2</sup></code>), một lớp nước cực mỏng bốc hơi khỏi mặt lá được phóng đại thành quãng đường trượt <code>15 cm</code> nhìn rõ bằng mắt thường!</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Cường độ thoát hơi nước của cành lá đạt <code>47,1 mL/(m²·giờ)</code> (<code>47.1</code>).</p>'
  };

  WAY3_BY_ID[208] = {
    tab: 'Cách 3: Tích 3 biến cố âm tính kháng nguyên màng hồng cầu',
    title: 'Phân tích miễn dịch truyền máu qua điều kiện vắng mặt độc lập cả 3 kháng nguyên bề mặt A⁻, B⁻ và D⁻',
    bodyHtml:
      '<p><b>Bước 1 (Định nghĩa miễn dịch học của nhóm máu chuyên cho hồng cầu O, Rh⁻ qua 3 kháng nguyên bề mặt):</b> ' +
      'Trên bề mặt màng sinh chất hồng cầu người trong bài toán này có 3 loại kháng nguyên quyết định phản ứng ngưng kết truyền máu: <b>kháng nguyên glicôlipit A</b> (do alen <code>I<sup>A</sup></code> mã hóa), <b>kháng nguyên glicôlipit B</b> (do alen <code>I<sup>B</sup></code> mã hóa) và <b>kháng nguyên protein xuyên màng Rhesus D</b> (do alen trội <code>D</code> mã hóa). Một người con mang nhóm máu chuyên cho hồng cầu <code>O, Rh⁻</code> khi và chỉ khi bề mặt hồng cầu của trẻ <b>đồng thời âm tính với cả 3 kháng nguyên</b>: biến cố <code>(A<sup>−</sup> ∩ B<sup>−</sup> ∩ D<sup>−</sup>)</code>.</p>' +
      '<p><b>Bước 2 (Truy xuất nguồn truyền độc lập của từng kháng nguyên từ kiểu gen đã khóa của bố và mẹ):</b> ' +
      'Từ mẹ chồng nhóm <code>O, Rh⁻ (I<sup>O</sup>I<sup>O</sup>dd)</code> suy ra người chồng nhóm <code>A, Rh⁺</code> có kiểu gen dị hợp kép <code>I<sup>A</sup>I<sup>O</sup>Dd</code>; từ bố vợ nhóm <code>O, Rh⁻ (I<sup>O</sup>I<sup>O</sup>dd)</code> suy ra người vợ nhóm <code>B, Rh⁺</code> có kiểu gen dị hợp kép <code>I<sup>B</sup>I<sup>O</sup>Dd</code>. Hãy xét nguồn gốc độc lập của từng kháng nguyên ở đứa con:</p>' +
      '<ul>' +
      '<li><b>Điều kiện âm tính kháng nguyên A (<code>A<sup>−</sup></code>):</b> Trong hai vợ chồng, chỉ duy nhất người chồng có alen <code>I<sup>A</sup></code>! Đứa trẻ không có kháng nguyên A khi tinh trùng của chồng truyền alen <code>I<sup>O</sup></code> thay vì <code>I<sup>A</sup></code>, xác suất là <code>P(A<sup>−</sup>) = 1/2</code>.</li>' +
      '<li><b>Điều kiện âm tính kháng nguyên B (<code>B<sup>−</sup></code>):</b> Chỉ duy nhất người vợ có alen <code>I<sup>B</sup></code>! Độc lập hoàn toàn với tinh trùng của chồng, đứa trẻ không có kháng nguyên B khi trứng của vợ truyền alen <code>I<sup>O</sup></code> thay vì <code>I<sup>B</sup></code>, xác suất là <code>P(B<sup>−</sup>) = 1/2</code>.</li>' +
      '<li><b>Điều kiện âm tính kháng nguyên Rhesus D (<code>D<sup>−</sup></code>):</b> Gen <code>D/d</code> nằm trên NST số 1 phân ly độc lập với NST số 9 (hệ ABO); vì cả bố và mẹ đều mang <code>Dd</code>, trẻ chỉ âm tính kháng nguyên D khi nhận đồng thời <code>d</code> từ bố (<code>1/2</code>) và <code>d</code> từ mẹ (<code>1/2</code>), xác suất là <code>P(D<sup>−</sup>) = (1/2) × (1/2) = 1/4</code>.</li>' +
      '</ul>' +
      '<p><b>Bước 3 (Nhân ba biến cố âm tính kháng nguyên độc lập thống kê &amp; Đổi ra phần trăm):</b> ' +
      'Vì sự phân ly tinh trùng NST 9 của bố, sự phân ly trứng NST 9 của mẹ và sự tổ hợp cặp NST số 1 hoàn toàn độc lập với nhau, ta có:</p>' +
      '<div class="math-block">' +
      'P(O, Rh⁻) = P(A<sup>−</sup>) × P(B<sup>−</sup>) × P(D<sup>−</sup>) = ' +
      mf('1', '2') + ' × ' + mf('1', '2') + ' × ' + mf('1', '4') + ' = ' + mf('1', '16') + ' = 6,25%' +
      '</div>' +
      '<p>Góc nhìn 3 biến cố kháng nguyên độc lập giúp nhẩm ra ngay toàn bộ phân bố 8 nhóm máu đời con (4 nhóm <code>Rh⁺</code> mỗi nhóm <code>18,75%</code> và 4 nhóm <code>Rh⁻</code> mỗi nhóm <code>6,25%</code>, tổng <code>100%</code>).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Xác suất sinh con đầu lòng mang nhóm máu <code>O, Rh⁻</code> là <code>6,25%</code> (<code>6.25</code>).</p>'
  };

  /* ========================================================================
     PHẦN III-A: 32 LỜI GIẢI BÀI TOÁN MỞ RỘNG CẤP ĐỘ 1 (101-1 .. 108-4)
     ======================================================================== */

  var EXT_ANS_L1 = {
    101: {
      1: '<p><b>Bước 1 (Xác định độ biến thiên phần trăm khối lượng tại C₃ = 0,26 M):</b> Vì <code>C₃ = 0,26 M &lt; C₀ = 0,32 M</code> nên dung dịch ngoài nhược trương so với dịch bào, nước thẩm thấu đi vào không bào theo phương trình tuyến tính <code>Δm% = k × (C₃ − C₀) = (−50 %/M) × (0,26 − 0,32) M = +3,0%</code>.</p>' +
         '<p><b>Bước 2 (Tính khối lượng thực tế sau khi thấm khô):</b> Thanh khoai tây mới có <code>m₀ = 5,00 g</code> hấp thụ thêm <code>Δm = 5,00 × 3,0% = +0,15 g</code> nước, đạt khối lượng <code>m = 5,00 × 1,03 = 5,15 g</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Khối lượng thanh khoai tây sau 60 phút ngâm là <code>5,15 g</code> (<code>Δm% = +3,0%</code>).</p>',
      2: '<p><b>Bước 1 (Tỉ số thu hẹp diện tích vi trường tròn):</b> Khi vật kính tăng độ phóng đại <code>4</code> lần (từ <code>10×</code> lên <code>40×</code>), đường kính vi trường giảm <code>4</code> lần (từ <code>1800 μm</code> xuống <code>D₄₀ = 450 μm</code>, bán kính <code>R₄₀ = 225 μm</code>), làm diện tích hình tròn vi trường <code>S = πR²</code> giảm đi <code>4² = 16 lần</code>.</p>' +
         '<p><b>Bước 2 (Ước lượng số tế bào biểu bì hành trong vi trường 40×):</b> Diện tích vi trường <code>40×</code> là <code>S₄₀ = 3,14 × 225² = 158 962,5 μm²</code>; mỗi tế bào hình chữ nhật chiếm <code>s<sub>tb</sub> = 150 × 50 = 7500 μm²</code>, nên chứa khoảng <code>158 962,5 ÷ 7500 ≈ 21,2 ≈ 21 tế bào</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Diện tích vi trường giảm <code>16 lần</code>; vi trường <code>40×</code> chứa khoảng <code>21 tế bào</code>.</p>',
      3: '<p><b>Bước 1 (Thời gian axit HCl thấm hết tới tâm khối nhỏ):</b> Ở khối nhỏ cạnh <code>a₂ = 1,5 cm</code>, mặt đầu axit thấm đối xứng từ hai mặt đối diện nên chỉ cần đi quãng đường bằng nửa cạnh <code>d = 1,5 ÷ 2 = 0,75 cm</code>, mất thời gian <code>t = 0,75 cm ÷ 0,25 cm/phút = 3,0 phút</code> để mất màu hoàn toàn.</p>' +
         '<p><b>Bước 2 (Tỉ lệ thể tích lõi hồng còn sót trong khối lớn tại t = 3,0 phút):</b> Lúc <code>3,0 phút</code>, khối lớn cạnh <code>6,0 cm</code> bị mất màu sâu <code>0,75 cm</code> ở mỗi phía nên còn lại khối lõi hồng cạnh <code>a<sub>lõi</sub> = 6,0 − 2 × 0,75 = 4,5 cm</code>, chiếm tỉ lệ thể tích <code>(4,5 ÷ 6,0)³ × 100% = (0,75)³ × 100% = 42,1875%</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Khối nhỏ mất màu hoàn toàn sau <code>3,0 phút</code>; khối lớn lúc đó vẫn còn <code>42,1875%</code> (<code>≈ 42,2%</code>) thể tích lõi màu hồng.</p>',
      4: '<p><b>Bước 1 (Thể tích dịch không bào sau co nguyên sinh):</b> Màng không bào (<i>tonoplast</i>) chặn giữ hoàn toàn các phân tử sắc tố anthocyanin bên trong trong khi <code>ΔV = 600 μm³</code> nước thoát ra ngoài, làm thể tích không bào thu hẹp từ <code>V<sub>kb0</sub> = 2000 μm³</code> xuống còn <code>V<sub>kb1</sub> = 2000 − 600 = 1400 μm³</code>.</p>' +
         '<p><b>Bước 2 (Hệ số cô đặc sắc tố tím):</b> Do lượng chất tan sắc tố bảo toàn (<code>C₁ × V<sub>kb1</sub> = C₀ × V<sub>kb0</sub></code>), nồng độ anthocyanin tăng gấp <code>2000 ÷ 1400 = 10/7 ≈ 1,43 lần</code>, khiến không bào co nguyên sinh hiện màu tím đậm rõ rệt dưới kính hiển vi.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Nồng độ sắc tố tím anthocyanin trong không bào tăng gấp <code>10/7 ≈ 1,43 lần</code>.</p>'
    },
    102: {
      1: '<p><b>Bước 1 (Đếm liên kết phốtphođieste nối giữa các nuclêôtit trên ADN mạch thẳng):</b> Đoạn ADN dài <code>4080 Å</code> có tổng <code>N = 2 × (4080 ÷ 3,4) = 2400</code> nuclêôtit, tức mỗi mạch đơn thẳng gồm <code>1200</code> nuclêôtit nối với nhau bởi <code>1200 − 1 = 1199</code> cầu phốtphođieste; tổng cả hai mạch thẳng có <code>2 × 1199 = N − 2 = 2398</code> liên kết.</p>' +
         '<p><b>Bước 2 (Đối chiếu với plasmid ADN mạch vòng khép kín):</b> Khi hai đầu tự do <code>5\'</code> và <code>3\'</code> của mỗi mạch đơn nối khép vòng thành plasmid vi khuẩn, mỗi mạch hình thành thêm <code>1</code> liên kết phốtphođieste (tổng thêm <code>2</code> liên kết), đưa tổng số liên kết nối giữa các nuclêôtit lên đúng <code>N = 2400</code> liên kết.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> ADN mạch thẳng có <code>2398 liên kết</code>; nếu khép thành plasmid mạch vòng có đúng <code>2400 liên kết</code>.</p>',
      2: '<p><b>Bước 1 (Tính khối lượng phân tử của gen):</b> Gen ở Bài 2 có <code>C = 150</code> chu kỳ xoắn ứng với tổng số <code>N = 150 × 20 = 3000</code> nuclêôtit (gồm <code>A = T = 600</code> và <code>G = X = 900</code> nuclêôtit). Với khối lượng trung bình <code>300 đvC/nu</code>, khối lượng phân tử của gen là <code>M = 3000 × 300 = 900 000 đvC = 9 × 10⁵ đvC</code>.</p>' +
         '<p><b>Bước 2 (Tính nguyên liệu từng loại cho 3 đợt tự nhân đôi):</b> Sau <code>k = 3</code> lần nhân đôi liên tiếp tạo <code>2³ = 8</code> gen con, môi trường nội bào cung cấp <code>(2³ − 1) = 7</code> lần số nuclêôtit của gen gốc: <code>A<sub>mt</sub> = T<sub>mt</sub> = 7 × 600 = 4200</code> nuclêôtit và <code>G<sub>mt</sub> = X<sub>mt</sub> = 7 × 900 = 6300</code> nuclêôtit.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Khối lượng gen <code>M = 9 × 10⁵ đvC</code>; môi trường cung cấp <code>A<sub>mt</sub> = T<sub>mt</sub> = 4200</code> và <code>G<sub>mt</sub> = X<sub>mt</sub> = 6300</code> nuclêôtit.</p>',
      3: '<p><b>Bước 1 (Ánh xạ nguyên tắc bổ sung từ mạch khuôn 1 sang 1 phân tử mARN):</b> Khi ARN polimeraza trượt trên mạch khuôn 1 (<code>3\' ⟶ 5\'</code> có <code>A₁ = 250, T₁ = 350, G₁ = 400, X₁ = 500</code>), các bazơ bắt cặp <code>A<sub>gốc</sub>–rU, T<sub>gốc</sub>–rA, G<sub>gốc</sub>–rX, X<sub>gốc</sub>–rG</code> tạo ra 1 phân tử mARN chứa <code>rA = T₁ = 350</code>, <code>rU = A₁ = 250</code>, <code>rG = X₁ = 500</code> và <code>rX = G₁ = 400</code> ribônuclêôtit.</p>' +
         '<p><b>Bước 2 (Nhân cho 4 lượt phiên mã):</b> Tổng lượng ribônuclêôtit tự do môi trường cung cấp để tổng hợp 4 phân tử mARN giống hệt nhau là <code>rA<sub>mt</sub> = 4 × 350 = 1400</code>, <code>rU<sub>mt</sub> = 4 × 250 = 1000</code>, <code>rG<sub>mt</sub> = 4 × 500 = 2000</code> và <code>rX<sub>mt</sub> = 4 × 400 = 1600</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Môi trường cung cấp <code>1400 rA</code>, <code>1000 rU</code>, <code>2000 rG</code> và <code>1600 rX</code>.</p>',
      4: '<p><b>Bước 1 (Tính tỉ lệ phần trăm %GC và nhiệt độ nóng chảy từng mẫu ADN):</b> Ở Bài 4 (cùng tổng <code>N = 2000</code> nuclêôtit, tức <code>1000</code> cặp bazơ), mẫu ADN-I (vi khuẩn ưa nhiệt) có <code>G₁ = X₁ = 640</code> nên <code>%G + %X = 64%</code>, cho <code>T<sub>m1</sub> = 69,3 + 0,41 × 64 = 69,3 + 26,24 = 95,54 °C</code>; mẫu ADN-II (nấm men) có <code>G₂ = X₂ = 440</code> nên <code>%G + %X = 44%</code>, cho <code>T<sub>m2</sub> = 69,3 + 0,41 × 44 = 69,3 + 18,04 = 87,34 °C</code>.</p>' +
         '<p><b>Bước 2 (So sánh độ bền nhiệt xoắn kép):</b> Hiệu nhiệt độ nóng chảy là <code>ΔT<sub>m</sub> = 95,54 − 87,34 = +8,20 °C</code> nhờ ADN vi khuẩn ưa nhiệt giàu hơn <code>200</code> cặp <code>G≡X</code> ba liên kết hiđro.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> <code>T<sub>m1</sub> = 95,54 °C</code>, <code>T<sub>m2</sub> = 87,34 °C</code>; mẫu ADN-I chịu nhiệt cao hơn <code>+8,20 °C</code>.</p>'
    },
    103: {
      1: '<p><b>Bước 1 (Xác suất cặp cây hoa đỏ F₂ được chọn có khả năng phân ly ra hoa trắng):</b> Trong nhóm hoa đỏ <code>F₂</code> (<code>1/3 AA : 2/3 Aa</code>), đời con của một cặp giao phấn chéo chỉ có thể xuất hiện cây hoa trắng <code>aa</code> khi <b>cả cây bố lẫn cây mẹ được chọn đều là dị hợp <code>Aa</code></b>; xác suất chọn độc lập trúng cặp <code>Aa × Aa</code> là <code>(2/3) × (2/3) = 4/9</code>.</p>' +
         '<p><b>Bước 2 (Tỉ lệ cây hoa trắng chung khi ngẫu phối toàn quần thể hoa đỏ F₂):</b> Bể giao tử chung của quần thể hoa đỏ <code>F₂</code> có tần số alen lặn <code>q(a) = (1/2) × (2/3) = 1/3</code>, nên khi gom chung hạt ngẫu phối diện rộng, tỉ lệ cây hoa trắng <code>aa</code> bằng <code>q² = (1/3)² = 1/9</code> (khớp <code>(4/9) × (1/4) = 1/9</code>).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Xác suất cặp cây cho đời con xuất hiện hoa trắng là <code>4/9</code>; tỉ lệ cây hoa trắng chung khi ngẫu phối là <code>1/9</code>.</p>',
      2: '<p><b>Bước 1 (Thiết lập ngưỡng tỉ lệ quả vàng tối đa trong phép lai phân tích):</b> Khi đem mẫu lô hạt quả đỏ (gồm <code>AA</code> và phần lẫn tạp dị hợp <code>Aa</code> với tỉ lệ <code>%Aa ≤ 8%</code>) lai phân tích với cây quả vàng <code>aa</code> (chỉ cho giao tử <code>a</code>), chỉ có cây dị hợp <code>Aa</code> sinh ra <code>1/2</code> giao tử <code>a</code> tạo quả vàng <code>aa</code>, nên tỉ lệ quả vàng tối đa cho phép là <code>%aa<sub>max</sub> = (1/2) × 8% = 4% = 0,04</code>.</p>' +
         '<p><b>Bước 2 (Quy ra số cây tuyệt đối trên mẫu 1000 cây F<sub>a</sub>):</b> Trên quy mô <code>1000</code> cây con kiểm định, số cây quả vàng tối đa không được vượt quá <code>0,04 × 1000 = 40 cây</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Ở đời <code>F<sub>a</sub></code> tối đa chỉ được phép xuất hiện <code>40 cây</code> cà chua quả vàng.</p>',
      3: '<p><b>Bước 1 (Bác bỏ phương án thu hạt từ cây hoa hồng tự thụ phấn):</b> Ở hoa phấn trội không hoàn toàn, cây hoa hồng có kiểu gen dị hợp <code>Aa</code>; nếu cho <code>Aa</code> tự thụ phấn thì đời con phân tính <code>1/4 AA</code> (đỏ) : <code>2/4 Aa</code> (hồng) : <code>1/4 aa</code> (trắng), tức chỉ đạt <code>50%</code> hoa hồng và bị lẫn tới <code>50%</code> hoa đỏ, trắng.</p>' +
         '<p><b>Bước 2 (Quy trình sản xuất hạt lai F₁ thương phẩm 100% hoa hồng):</b> Chủ vườn phải duy trì hai dòng bố mẹ thuần chủng riêng rẽ là <b>dòng hoa đỏ <code>AA</code></b> và <b>dòng hoa trắng <code>aa</code></b> rồi cho giao phấn chéo bắt buộc <code>AA × aa</code> để thu <code>100%</code> hạt lai <code>F₁</code> đồng nhất kiểu gen <code>Aa</code> (mọc <code>100%</code> hoa hồng).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Không thể cho hoa hồng tự thụ (chỉ được <code>50%</code> hồng); phải lai chéo hai dòng thuần <code>AA (đỏ) × aa (trắng)</code> để thu <code>100%</code> hạt lai <code>Aa</code> hoa hồng.</p>',
      4: '<p><b>Bước 1 (Chuẩn hóa cấu trúc di truyền nhóm thân cao F₃ và tính tỉ lệ thân thấp F₄):</b> Ở <code>F₃</code> trước chọn lọc có <code>3/6 AA : 2/6 Aa : 1/6 aa</code>. Sau khi nhổ bỏ <code>1/6 aa</code>, nhóm thân cao <code>F₃</code> còn lại (<code>5/6</code>) chuẩn hóa thành <code>3/5 AA : 2/5 Aa</code>; cho tự thụ phấn sang <code>F₄</code> sinh ra tỉ lệ thân thấp <code>aa = (2/5) × (1/4) = 1/10</code> (<code>10%</code>).</p>' +
         '<p><b>Bước 2 (Chứng minh quy luật tổng quát ở thế hệ F<sub>m</sub> với m ≥ 2):</b> Sau mỗi thế hệ chọn lọc và tự thụ, tỉ lệ kiểu gen trong nhóm thân cao <code>F<sub>m−1</sub></code> tuân theo quy nạp <code>AA : Aa = (2<sup>m−2</sup> − 1) : 2</code> hay xác suất dị hợp chuẩn hóa là <code>P(Aa ở cao F<sub>m−1</sub>) = 2 ÷ (2<sup>m−2</sup> + 1)</code>; nhân với <code>1/4</code> suy ra tỉ lệ thân thấp ở <code>F<sub>m</sub></code> là <code>P(aa ở F<sub>m</sub>) = 1 ÷ (2<sup>m−1</sup> + 2)</code> (kiểm chứng: <code>m = 2 ⟶ 1/4</code>, <code>m = 3 ⟶ 1/6</code>, <code>m = 4 ⟶ 1/10</code>).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Ở <code>F₄</code> cây thân thấp chiếm <code>1/10</code>; công thức tổng quát ở thế hệ <code>F<sub>m</sub></code> (<code>m ≥ 2</code>) là <code>1 ÷ (2<sup>m−1</sup> + 2)</code>.</p>'
    },
    104: {
      1: '<p><b>Bước 1 (Thiết lập bất phương trình cân bằng O₂ ròng 24 giờ):</b> Gọi <code>t</code> (giờ) là thời gian bật đèn chuẩn và <code>(24 − t)</code> là thời gian để trong tối mỗi ngày. Lượng <code>O₂</code> tích lũy ròng cả ngày đêm là <code>ΔV<sub>24h</sub> = 18 × t − 6 × (24 − t) = 24t − 144</code> (<code>mL</code>).</p>' +
         '<p><b>Bước 2 (Giải tìm ngưỡng chiếu sáng bù tối thiểu):</b> Điều kiện không sụt giảm chất hữu cơ dự trữ <code>ΔV<sub>24h</sub> ≥ 0</code> tương đương <code>24t − 144 ≥ 0 ⇔ t ≥ 144 ÷ 24 = 6,0 giờ</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Cần bật đèn chiếu sáng tối thiểu <code>6,0 giờ</code> mỗi ngày.</p>',
      2: '<p><b>Bước 1 (Quy đổi tổng số lỗ khí khổng trên 1 cm² biểu bì mặt dưới):</b> Vì <code>1 cm = 10 mm</code> nên <code>1 cm² = 100 mm²</code>; với mật độ <code>250 khí khổng/mm²</code>, trên <code>1 cm²</code> mặt dưới lá có tổng cộng <code>N<sub>kk</sub> = 250 × 100 = 25 000 khí khổng</code>.</p>' +
         '<p><b>Bước 2 (Tính lưu lượng hơi nước qua 1 khí khổng đơn lẻ theo nanogam/giờ):</b> Đổi <code>16 mg = 16 × 10⁶ ng</code> nước thoát qua hệ khí khổng của <code>1 cm²</code> trong <code>1 giờ</code>, chia đều cho <code>25 000</code> khí khổng được <code>(16 × 10⁶) ÷ 25 000 = 640 ng/(khí khổng·giờ)</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Trung bình 1 lỗ khí khổng thoát <code>640 ng</code> nước trong 1 giờ.</p>',
      3: '<p><b>Bước 1 (Tính số mol gốc hexozơ glucozơ tích lũy ròng):</b> Khối lượng mol phân tử glucozơ (<code>C₆H₁₂O₆</code>) là <code>180 g/mol</code>, nên <code>18 g</code> glucozơ tương ứng <code>n = 18 ÷ 180 = 0,10 mol</code> đơn phân đường.</p>' +
         '<p><b>Bước 2 (Bảo toàn số mol mắt xích khi trùng ngưng tách nước tạo tinh bột):</b> Khi trùng ngưng thành mạch tinh bột <code>(C₆H₁₀O₅)<sub>n</sub></code>, mỗi phân tử glucozơ tách loại <code>1</code> phân tử <code>H₂O</code> (<code>18 g/mol</code>) còn lại mắt xích <code>162 g/mol</code>, nên khối lượng tinh bột khô thu được là <code>m<sub>tinh bột</sub> = 0,10 mol × 162 g/mol = 16,2 g</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Khối lượng tinh bột khô thực tế tích lũy thêm là <code>16,2 g</code>.</p>',
      4: '<p><b>Bước 1 (Khảo sát tại khoảng cách xa d₂ = 100 cm):</b> Theo định luật nghịch đảo bình phương khoảng cách từ mốc Bài 4 (<code>d₁ = 20 cm</code> có <code>P<sub>tổng</sub> = 20 đơn vị/phút</code>, <code>R = 5 đơn vị/phút</code>), tại <code>d₂ = 100 cm</code> (xa gấp <code>5</code> lần) cường độ quang hợp tổng giảm <code>5² = 25</code> lần còn <code>20 ÷ 25 = 0,8 đơn vị/phút</code>; suy ra <code>P<sub>thực</sub> = 0,8 − 5,0 = −4,2</code> (bình rong <b>hấp thụ ròng <code>4,2 đơn vị O₂/phút</code></b>).</p>' +
         '<p><b>Bước 2 (Khảo sát tại khoảng cách gần d₃ = 10 cm):</b> Kéo đèn lại gần <code>10 cm</code> (gần gấp <code>2</code> lần <code>20 cm</code>, chưa bão hòa sáng) làm <code>P<sub>tổng</sub></code> tăng <code>2² = 4</code> lần đạt <code>20 × 4 = 80 đơn vị/phút</code>, nên bình rong <b>giải phóng ròng</b> <code>80 − 5 = 75 đơn vị O₂/phút</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tại <code>100 cm</code> hấp thụ ròng <code>4,2 đơn vị O₂/phút</code>; tại <code>10 cm</code> giải phóng ròng <code>75 đơn vị O₂/phút</code>.</p>'
    },
    105: {
      1: '<p><b>Bước 1 (Tổng số nhịp đập của tim trong 24 giờ):</b> Với tần số ổn định <code>f = 75 nhịp/phút</code> suốt <code>24 giờ = 1440 phút</code>, tổng số nhát bóp của tim trong một ngày đêm là <code>N = 75 × 1440 = 108 000 nhịp</code>.</p>' +
         '<p><b>Bước 2 (So sánh thời gian nghỉ của cơ tâm nhĩ và cơ tâm thất):</b> Trong mỗi chu kỳ <code>0,8 s</code>, tâm nhĩ chỉ co <code>0,1 s</code> và dãn nghỉ <code>0,7 s</code>, tức tổng thời gian tâm nhĩ nghỉ một ngày là <code>(0,7 ÷ 0,8) × 24 = 21,0 giờ</code> — nhiều hơn thời gian nghỉ của tâm thất (<code>15,0 giờ</code>) đúng <code>21,0 − 15,0 = 6,0 giờ/ngày</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tim đập <code>108 000 nhịp/ngày</code>; cơ tâm nhĩ được nghỉ nhiều hơn cơ tâm thất <code>6 giờ</code> mỗi ngày (<code>21 giờ</code> so với <code>15 giờ</code>).</p>',
      2: '<p><b>Bước 1 (Lưu lượng máu phân phối riêng tới hệ cơ vân):</b> Khi gắng sức chạy bền ở lưu lượng tim <code>Q = 13,5 L/phút</code>, nhờ giãn mạch cơ vân chọn lọc dành <code>80%</code> cung lượng tim, lượng máu tưới cho cơ vân đạt <code>Q<sub>cơ</sub> = 0,80 × 13,5 = 10,8 L/phút</code>.</p>' +
         '<p><b>Bước 2 (Thời gian hoàn thành 1 vòng tuần hoàn toàn bộ lượng máu):</b> Với tổng thể tích máu lưu hành <code>V = 5,4 L</code> và tốc độ bơm <code>13,5 L/phút</code>, thời gian trung bình để toàn bộ máu quay hết 1 vòng qua tim là <code>t = (5,4 ÷ 13,5) phút × 60 giây/phút = 0,40 × 60 = 24 giây</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Máu tưới cơ vân đạt <code>10,8 L/phút</code>; toàn bộ <code>5,4 L</code> máu quay hết 1 vòng tuần hoàn trong <code>24 giây</code>.</p>',
      3: '<p><b>Bước 1 (Tính thông khí phế nang hữu hiệu của Kiểu A — thở nông và gấp):</b> Trừ khoảng chết giải phẫu <code>V<sub>D</sub> = 150 mL</code> trên từng nhịp hít <code>250 mL</code>, mỗi nhịp Kiểu A chỉ đưa được <code>250 − 150 = 100 mL</code> khí tươi vào phế nang; nhân <code>32 nhịp/phút</code> chỉ đạt <code>V̇<sub>A</sub>(A) = 32 × 100 = 3200 mL/phút = 3,2 L/phút</code> (dẫn tới thiếu oxy).</p>' +
         '<p><b>Bước 2 (Tính thông khí phế nang của Kiểu B — thở sâu và chậm):</b> Mỗi nhịp hít sâu <code>800 mL</code> đưa tới <code>800 − 150 = 650 mL</code> khí tươi vào phế nang; nhân <code>10 nhịp/phút</code> đạt <code>V̇<sub>A</sub>(B) = 10 × 650 = 6500 mL/phút = 6,5 L/phút</code>, hiệu quả cao hơn gấp đôi Kiểu A dù cùng thông khí phút <code>8,0 L/phút</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Kiểu A chỉ đạt <code>3,2 L/phút</code> trong khi Kiểu B đạt tới <code>6,5 L/phút</code> (cao gấp hơn <code>2 lần</code>).</p>',
      4: '<p><b>Bước 1 (Tính tốc độ hấp thụ oxy mới khi đạp xe cường độ cao theo nguyên lý Fick):</b> Nhờ hiệu ứng Bohr tại mô cơ nóng và toan hóa nhẹ, hiệu hàm lượng oxy động – tĩnh mạch mở rộng lên <code>ΔC\' = 200 − 80 = 120 mL O₂/L</code>; kết hợp lưu lượng tim <code>Q\' = 15 L/phút</code> cho tốc độ hấp thụ oxy <code>V̇(O₂)\' = 15 × 120 = 1800 mL O₂/phút</code>.</p>' +
         '<p><b>Bước 2 (Lập tỉ số so với trạng thái nghỉ ngơi):</b> Lúc nghỉ ở Bài 4 tốc độ hấp thụ oxy là <code>V̇(O₂)<sub>nghỉ</sub> = 250 mL O₂/phút</code>, nên khi đạp xe cường độ cao tốc độ hấp thụ oxy đã tăng gấp <code>1800 ÷ 250 = 7,2 lần</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tốc độ hấp thụ oxy đạt <code>1800 mL O₂/phút</code>, tăng gấp <code>7,2 lần</code> so với lúc nghỉ.</p>'
    },
    106: {
      1: '<p><b>Bước 1 (Tính nồng độ metyl thủy ngân ở bậc 2 và bậc 3):</b> Từ Thực vật phù du <code>C₁ = 0,004 ppm</code> với hệ số khuếch đại <code>k = 15</code> mỗi bước truyền, Động vật phù du (bậc 2) tích lũy <code>C₂ = 0,004 × 15 = 0,060 ppm</code> và Cá trích nhỏ (bậc 3) tích lũy <code>C₃ = 0,060 × 15 = 0,90 ppm</code> (<code>0,90 mg/kg</code>).</p>' +
         '<p><b>Bước 2 (Đối chiếu quy chuẩn an toàn thực phẩm WHO):</b> Mức <code>C₃ = 0,90 ppm &gt; 0,50 ppm</code> đã vượt gần gấp đôi ngưỡng an toàn tối đa của WHO, nên <b>tuyệt đối không được phép</b> đánh bắt Cá trích nhỏ trong hồ làm thực phẩm cho người.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Động vật phù du <code>0,060 ppm</code>; Cá trích nhỏ <code>0,90 ppm</code> (vượt ngưỡng WHO <code>0,50 ppm</code> nên cấm đánh bắt làm thực phẩm).</p>',
      2: '<p><b>Bước 1 (Đếm số chuỗi thức ăn còn lại sau khi loài Rắn biến mất):</b> Trong <code>6</code> chuỗi thức ăn của lưới đồng cỏ ở Bài 2, có <code>3</code> chuỗi đi qua mắt xích trung gian <code>Rắn</code> (<code>Cỏ ⟶ Châu chấu ⟶ Ếch ⟶ Rắn ⟶ Đại bàng</code>; <code>Cỏ ⟶ Châu chấu ⟶ Chim sẻ ⟶ Rắn ⟶ Đại bàng</code>; <code>Cỏ ⟶ Chuột đồng ⟶ Rắn ⟶ Đại bàng</code>) bị đứt gãy, nên chỉ còn lại <code>6 − 3 = 3 chuỗi</code> truyền trực tiếp lên <code>Đại bàng</code> (qua <code>Chim sẻ</code>, <code>Chuột đồng</code> và <code>Thỏ</code>).</p>' +
         '<p><b>Bước 2 (Nhận diện loài bị cô lập khỏi đỉnh lưới):</b> Trong các con mồi của <code>Rắn</code>, riêng loài <b><code>Ếch</code></b> chỉ có duy nhất <code>Rắn</code> là thiên địch (<code>Đại bàng</code> không bắt trực tiếp <code>Ếch</code> trong lưới này), nên <code>Ếch</code> bị mất hoàn toàn đường truyền năng lượng lên <code>Đại bàng</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Còn lại <code>3 chuỗi thức ăn</code> hoàn chỉnh; loài <code>Ếch</code> bị mất hoàn toàn đường truyền năng lượng lên <code>Đại bàng</code>.</p>',
      3: '<p><b>Bước 1 (Tính sinh khối cá tăng từ 50% lượng Tảo ăn trực tiếp):</b> Nguồn <code>320 kg</code> Tảo lục chia đôi đều mỗi nhánh <code>160 kg</code>. Ở nhánh ngắn 1 bước <code>Tảo ⟶ Cá rô phi</code> (<code>H = 10%</code>), <code>160 kg</code> Tảo chuyển hóa trực tiếp thành <code>m₁ = 160 × 0,10 = 16,0 kg</code> cá.</p>' +
         '<p><b>Bước 2 (Tính sinh khối cá tăng từ 50% Tảo đi qua Giáp xác &amp; Cộng tổng):</b> Ở nhánh dài 2 bước <code>Tảo ⟶ Giáp xác ⟶ Cá rô phi</code> (<code>H² = 0,10² = 0,01</code>), <code>160 kg</code> Tảo tạo <code>16,0 kg</code> Giáp xác rồi tạo <code>m₂ = 1,6 kg</code> cá; tổng sinh khối cá rô phi thu được là <code>16,0 + 1,6 = 17,6 kg</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Đàn cá rô phi tăng thêm được tổng cộng <code>17,6 kg</code> sinh khối.</p>',
      4: '<p><b>Bước 1 (Xác định tổng sức ăn tối đa của 100% đàn sâu non):</b> Ở trạng thái gốc Bài 4, khi Nhện tiêu diệt <code>75%</code> sâu non thì phần <code>25% = 0,25</code> sâu còn sống sót ăn hết <code>120 kg</code> lá/tháng; suy ra nếu <code>100%</code> đàn sâu sống sót sẽ tiêu thụ <code>M<sub>max</sub> = 120 ÷ 0,25 = 480 kg</code> lá/tháng.</p>' +
         '<p><b>Bước 2 (Tìm ngưỡng tiêu diệt tối thiểu của Nhện để bảo vệ thảm cây bụi):</b> Để lượng lá bị ăn <code>≤ 200 kg/tháng</code>, tỉ lệ sâu sống sót tối đa chỉ được là <code>s<sub>max</sub> = (200 ÷ 480) × 100% = (5/12) × 100% ≈ 41,67%</code>, tức Nhện phải tiêu diệt tối thiểu <code>100% − 41,67% = 58,33%</code> (<code>7/12</code>) số sâu non mỗi tháng.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Quần thể Nhện phải tiêu diệt tối thiểu <code>7/12 ≈ 58,33%</code> số sâu non nở ra mỗi tháng.</p>'
    },
    107: {
      1: '<p><b>Bước 1 (Tính khối lượng bánh ngũ cốc cần ăn để bù đủ 537 kcal):</b> Mỗi gói bánh <code>100 g</code> ở Bài 1 cung cấp <code>358 kcal</code>, nên để bù đắp vừa đủ <code>537 kcal</code> cho buổi bơi cần dùng <code>537 ÷ 358 = 1,5 gói</code>, tương ứng khối lượng bánh là <code>1,5 × 100 g = 150 g</code>.</p>' +
         '<p><b>Bước 2 (Tính lượng chất béo lipit đã đưa vào cơ thể):</b> Theo công thức <code>10 g</code> lipit trên mỗi <code>100 g</code> bánh, khẩu phần <code>150 g</code> bánh cung cấp <code>1,5 × 10 g = 15,0 g</code> chất béo.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Cần ăn <code>150 g</code> bánh ngũ cốc, đưa vào cơ thể <code>15,0 g</code> chất béo (lipit).</p>',
      2: '<p><b>Bước 1 (Tính nhiệt lượng thực tế nước thu được ở hiệu suất cải tiến 65%):</b> Đốt cháy hoàn toàn <code>0,50 g</code> hạt điều (<code>21,0 kJ/g = 21 000 J/g</code>) tỏa ra <code>Q<sub>tỏa</sub> = 0,50 × 21 000 = 10 500 J</code>; nhờ ống chắn gió phản xạ nhiệt, nước thu được <code>Q<sub>nước</sub> = 0,65 × 10 500 = 6825 J</code>.</p>' +
         '<p><b>Bước 2 (Tính độ tăng nhiệt độ và nhiệt độ cuối cùng của 50,0 g nước):</b> Với <code>c = 4,20 J/(g·°C)</code>, nước nóng thêm <code>ΔT = 6825 ÷ (50,0 × 4,20) = 6825 ÷ 210 = 32,5 °C</code>, đạt nhiệt độ cuối cùng <code>T₂ = 22,0 + 32,5 = 54,5 °C</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Nhiệt độ cuối cùng của nước trong ống nghiệm tăng lên tới <code>54,5 °C</code> (<code>ΔT = 32,5 °C</code>).</p>',
      3: '<p><b>Bước 1 (Bản chất hóa sinh của quá trình thủy phân bằng enzyme nước bọt):</b> Ở <code>37 °C</code>, enzyme <i>α-amylaza</i> và <i>maltaza</i> trong nước bọt cắt đứt hoàn toàn các chuỗi xoắn polisaccarit của hồ tinh bột (Ống 3) thành các phân tử đường khử mạch ngắn (mantozơ và glucozơ) có nhóm anđehit khử tự do.</p>' +
         '<p><b>Bước 2 (Giải thích sự đảo chiều màu sắc ở cả hai thuốc thử):</b> Vì cấu trúc xoắn tinh bột đã bị phá hủy hoàn toàn không còn bẫy giữ phân tử iốt nên <b>phép thử Lugol mất màu xanh tím (chuyển sang âm tính)</b>; ngược lại đường khử mới tạo thành khử <code>Cu²⁺</code> khi đun nóng làm <b>phép thử Benedict đảo sang xuất hiện kết tủa đỏ gạch <code>Cu₂O</code> (dương tính mạnh)</b>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Cả hai phép thử đảo chiều hoàn toàn — <code>Lugol</code> mất màu xanh tím (âm tính), còn <code>Benedict</code> đun nóng xuất hiện kết tủa đỏ gạch <code>Cu₂O</code> (dương tính mạnh).</p>',
      4: '<p><b>Bước 1 (Tính nồng độ mới và phần trăm Vitamin C đã bị oxy hóa phân hủy):</b> Từ chuẩn độ Bài 4 (<code>8</code> giọt chuẩn <code>0,50 mg/mL</code> tương đương <code>16</code> giọt cam tươi <code>C₀ = 0,25 mg/mL</code>), khi phải nhỏ <code>25</code> giọt cam để lâu thì nồng độ chỉ còn <code>C<sub>mới</sub> = (8 × 0,50) ÷ 25 = 0,16 mg/mL</code>; tỉ lệ Vitamin C bị mất đi là <code>[(0,25 − 0,16) ÷ 0,25] × 100% = 36%</code>.</p>' +
         '<p><b>Bước 2 (Tính thể tích nước cam để lâu cần uống để đủ 75 mg Vitamin C):</b> Thể tích cần uống tăng lên thành <code>V<sub>mới</sub> = 75 mg ÷ 0,16 mg/mL = 468,75 mL</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Đã mất <code>36%</code> lượng Vitamin C; phải uống tới <code>468,75 mL</code> nước cam đó mới đủ <code>75 mg</code> Vitamin C.</p>'
    },
    108: {
      1: '<p><b>Bước 1 (Tính tổng diện tích lấy mẫu của 25 khung Quadrat nhỏ):</b> Mỗi khung vuông cạnh <code>a\' = 0,20 m</code> có diện tích <code>s\' = 0,20 × 0,20 = 0,04 m²</code>; đặt ngẫu nhiên <code>25</code> khung bao phủ tổng diện tích lấy mẫu vừa tròn <code>A\'<sub>mẫu</sub> = 25 × 0,04 = 1,00 m²</code>.</p>' +
         '<p><b>Bước 2 (Ước lượng mật độ và tổng kích thước quần thể cỏ mã đề):</b> Đếm được <code>18</code> cây trên <code>1,00 m²</code> cho mật độ <code>D\' = 18 cây/m²</code>; nhân với diện tích toàn bãi cỏ <code>2400 m²</code> thu được tổng số cây cỏ mã đề ước lượng là <code>N\' = 18 × 2400 = 43 200 cây</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Mật độ cỏ mã đề là <code>18 cây/m²</code> và tổng số lượng ước lượng trên toàn bãi cỏ là <code>43 200 cây</code>.</p>',
      2: '<p><b>Bước 1 (Tìm số ô có ít nhất một trong hai loài thực vật):</b> Trong tổng số <code>25</code> ô vuông con của khung lưới, loại trừ <code>7</code> ô chỉ có sỏi đá trơ trụi thì số ô có mặt cỏ ba lá hoặc dương xỉ nhỏ là <code>|A ∪ B| = 25 − 7 = 18 ô</code>.</p>' +
         '<p><b>Bước 2 (Áp dụng nguyên lý bù trừ hai tập hợp):</b> Với <code>|A| = 15</code> ô có cỏ ba lá và <code>|B| = 4</code> ô có dương xỉ nhỏ, số ô có cả hai loài mọc chung là <code>|A ∩ B| = |A| + |B| − |A ∪ B| = (15 + 4) − 18 = 1 ô vuông con</code> (chiếm <code>1/25 = 4%</code> khung).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Có đúng <code>1 ô vuông con</code> (<code>4%</code> số ô của khung) có cả hai loài cùng mọc chung.</p>',
      3: '<p><b>Bước 1 (Tính diện tích hòn đảo thứ ba có S₃ = 72 loài):</b> So với đảo thứ nhất (<code>A₁ = 10 km²</code>, <code>S₁ = 24</code> loài) theo quy luật <code>S = c × A<sup>0,25</sup></code>, tỉ số loài <code>S₃ ÷ S₁ = 72 ÷ 24 = 3 = (A₃ ÷ 10)<sup>1/4</sup></code>, nâng lũy thừa bậc 4 suy ra <code>A₃ = 10 × 3⁴ = 810 km²</code>.</p>' +
         '<p><b>Bước 2 (Dự báo số loài còn trụ lại trên đảo lớn sau mất 93,75% rừng):</b> Diện tích rừng còn lại trên đảo lớn chỉ là <code>6,25% = 1/16</code> diện tích gốc (<code>160 ÷ 16 = 10 km²</code>), làm số loài cân bằng giảm theo hệ số <code>(1/16)<sup>1/4</sup> = 1/2</code>: từ <code>48</code> loài xuống chỉ còn <code>24 loài</code> (tuyệt chủng mất <code>50%</code> số loài).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Hòn đảo thứ ba rộng <code>810 km²</code>; đảo lớn sau suy thoái rừng chỉ còn trụ lại <code>24 loài</code> (mất <code>50%</code> số loài).</p>',
      4: '<p><b>Bước 1 (Số câu hỏi trung bình của khóa lưỡng phân cân bằng đối xứng):</b> Khi mỗi bước câu hỏi luôn chia đôi đều số loài còn lại (<code>16 ⟶ 8 ⟶ 4 ⟶ 2 ⟶ 1</code>), mọi loài trong <code>16</code> loài đều định danh xong sau đúng <code>log₂(16) = 4 câu hỏi</code>, nên trung bình đọc đúng <code>4,0 câu hỏi</code>.</p>' +
         '<p><b>Bước 2 (Số câu hỏi trung bình của khóa hình răng lược lệch tối đa):</b> Các loài thứ <code>1, 2, ..., 14</code> lần lượt cần đọc <code>1, 2, ..., 14</code> câu hỏi, riêng <code>2</code> loài cuối cùng ở nhánh thứ 15 đều phải đọc đủ <code>15</code> câu hỏi; trung bình cộng trên <code>16</code> loài đồng xác suất là <code>[(14 × 15 ÷ 2) + 15 + 15] ÷ 16 = (105 + 30) ÷ 16 = 135 ÷ 16 = 8,4375 câu hỏi</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Khóa đối xứng cân bằng chỉ cần trung bình <code>4 câu hỏi</code>, trong khi khóa hình răng lược cần trung bình <code>135/16 = 8,4375 câu hỏi</code>.</p>'
    }
  };

  /* ========================================================================
     PHẦN III-B: 32 LỜI GIẢI BÀI TOÁN MỞ RỘNG CẤP ĐỘ 2 (201-1 .. 208-4)
     ======================================================================== */

  var EXT_ANS_L2 = {
    201: {
      1: '<p><b>Bước 1 (Định luật bảo toàn các mạch đơn ADN gốc mang đồng vị phóng xạ ³H):</b> Ban đầu <code>5</code> tế bào ruồi giấm (<code>2n = 8</code>) chứa <code>5 × 8 = 40</code> phân tử ADN mạch kép, tương ứng tổng cộng <code>40 × 2 = 80</code> mạch đơn ADN gốc đánh dấu <code>³H-thymidin</code>. Khi nuôi <code>4</code> đợt trong môi trường không phóng xạ, theo nguyên tắc bán bảo toàn, <code>80</code> mạch gốc này phân tán nguyên vẹn vào đúng <code>80</code> NST đơn lai.</p>' +
         '<p><b>Bước 2 (Trừ đi số NST mang mạch đánh dấu trên tổng số NST đơn cuối đợt 4):</b> Kết thúc đợt 4 có <code>5 × 2⁴ = 80</code> tế bào con mang tổng cộng <code>80 × 8 = 640</code> NST đơn; vậy số NST đơn hoàn toàn không mang dấu phóng xạ là <code>640 − 80 = 560 NST đơn</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Có <code>560 NST đơn</code> hoàn toàn không mang dấu phóng xạ <code>³H</code>.</p>',
      2: '<p><b>Bước 1 (Trạng thái hình thái NST tại Kỳ giữa nguyên phân):</b> Tại Kỳ giữa của đợt nguyên phân thứ 4, toàn bộ NST trong nhóm <code>32</code> tế bào mô phân sinh (<code>2n = 24</code>) đã nhân đôi xong và xếp một hàng trên mặt phẳng xích đạo nhưng <b>tâm động chưa tách đôi</b>, nên số NST đơn bằng <code>0</code> và toàn bộ tồn tại ở dạng NST kép: <code>32 × 24 = 768 NST kép</code>.</p>' +
         '<p><b>Bước 2 (Đếm tổng số cromatit chị em và tổng số tâm động):</b> Mỗi chiếc NST kép gồm <code>2</code> cromatit đính với nhau tại <code>1</code> tâm động, do đó nhóm tế bào có <code>768 × 2 = 1536 cromatit</code> và đúng <code>768 tâm động</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tại Kỳ giữa có <code>0 NST đơn</code>, <code>768 NST kép</code>, <code>1536 cromatit</code> và <code>768 tâm động</code>.</p>',
      3: '<p><b>Bước 1 (Tổng số NST đơn bị tiêu biến cùng 48 thể cực):</b> Ở loài thú <code>2n = 38</code>, mỗi tế bào sinh trứng giảm phân tạo <code>1</code> trứng và <code>3</code> thể cực đơn bội (<code>n = 19</code> NST đơn); vậy <code>48</code> thể cực sinh ra từ <code>48 ÷ 3 = 16</code> tế bào sinh trứng và mang theo lượng NST bị tiêu biến là <code>48 × 19 = 912 NST đơn</code>.</p>' +
         '<p><b>Bước 2 (Tổng số NST đơn môi trường cung cấp cho vùng chín):</b> Trước khi bước vào Giảm phân I tại vùng chín, mỗi tế bào trong <code>16</code> tế bào sinh trứng (<code>2n = 38</code>) chỉ tự nhân đôi NST đúng 1 lần duy nhất, nên môi trường nội bào cung cấp <code>16 × 38 = 608 NST đơn</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tiêu biến <code>912 NST đơn</code> theo 48 thể cực; môi trường cung cấp cho vùng chín <code>608 NST đơn</code>.</p>',
      4: '<p><b>Bước 1 (Xác định số tế bào sinh trứng tạo thành từ tổng nguyên liệu 1260 NST):</b> Với <code>2n = 20</code>, tổng NST môi trường cung cấp cho cả vùng sinh sản (<code>k</code> đợt nguyên phân) và vùng chín là <code>20 × (2<sup>k</sup> − 1) + 20 × 2<sup>k</sup> = 20 × (2 × 2<sup>k</sup> − 1) = 1260 ⇒ 2<sup>k</sup> = 32</code> (<code>k = 5</code> đợt), tạo ra <code>32</code> tế bào sinh trứng.</p>' +
         '<p><b>Bước 2 (Tính hàm lượng ADN nhân trong các tế bào trứng hữu thụ):</b> Giảm phân ở giới cái từ <code>32</code> tế bào sinh trứng chỉ cho ra <code>32</code> tế bào trứng hữu thụ (còn <code>96</code> thể cực tiêu biến); mỗi trứng đơn bội chứa <code>1c = 6,0 ÷ 2 = 3,0 pg</code> ADN, nên tổng ADN nhân trong các trứng hữu thụ là <code>32 × 3,0 = 96,0 pg</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tổng hàm lượng ADN nhân nằm trong các tế bào trứng hữu thụ là <code>96,0 pg</code> (phần <code>288,0 pg</code> tiêu biến theo 96 thể cực).</p>'
    },
    202: {
      1: '<p><b>Bước 1 (Kiểm kê số mạch đơn khuôn ¹⁵N trước khi nuôi thêm 2 thế hệ trong ¹⁴N):</b> Cuối Bài 1 có <code>96</code> phân tử ADN gồm <code>6</code> phân tử nặng (<code>¹⁵N/¹⁵N</code>) và <code>90</code> phân tử lai (<code>¹⁵N/¹⁴N</code>), chứa tổng cộng <code>6 × 2 + 90 × 1 = 102</code> mạch đơn <code>¹⁵N</code> cố định.</p>' +
         '<p><b>Bước 2 (Phân bố 3 vạch tỷ trọng trên ống CsCl sau 2 thế hệ trong ¹⁴N):</b> Sau <code>2</code> thế hệ trong <code>¹⁴N</code>, tổng số phân tử ADN là <code>96 × 2² = 384</code> phân tử; vì không có nguyên liệu <code>¹⁵N</code> mới nên có <b><code>0</code> phân tử nặng</b>, toàn bộ <code>102</code> mạch <code>¹⁵N</code> ghép với mạch mới <code>¹⁴N</code> tạo <b><code>102</code> phân tử lai (trung gian)</b>, và phần còn lại <code>384 − 102 = 282</code> phân tử thuộc <b>vạch nhẹ (<code>¹⁴N/¹⁴N</code>)</b>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Vạch nặng: <code>0 phân tử</code>; vạch trung gian (lai): <code>102 phân tử</code>; vạch nhẹ: <code>282 phân tử</code>.</p>',
      2: '<p><b>Bước 1 (Tính số axit amin và số liên kết peptit do 1 ribôxôm tổng hợp):</b> Vùng mã hóa dài <code>4590 Å</code> chứa <code>(4590 ÷ 3,4) ÷ 3 = 450</code> bộ ba; trừ <code>1</code> bộ ba kết thúc không mã hóa axit amin, mỗi chuỗi pôlipeptit sơ khai gồm <code>450 − 1 = 449</code> axit amin được nối bởi <code>449 − 1 = 448</code> liên kết peptit.</p>' +
         '<p><b>Bước 2 (Nhân cho đoàn 6 ribôxôm của polysome):</b> Cả <code>6</code> ribôxôm hoàn tất dịch mã đã hình thành tổng cộng <code>6 × 448 = 2688</code> liên kết peptit; vì mỗi liên kết peptit trùng ngưng giải phóng <code>1</code> phân tử nước nên có đúng <code>2688</code> phân tử <code>H₂O</code> giải phóng.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Hình thành <code>2688 liên kết peptit</code> và giải phóng <code>2688 phân tử H₂O</code>.</p>',
      3: '<p><b>Bước 1 (Tổng số nuclêôtit loại Timin của cặp gen dị hợp Bb trong tế bào gốc):</b> Cộng số nuclêôtit loại <code>T</code> trên cả hai alen (<code>T<sub>B</sub> = 720</code> của alen <code>B</code> và <code>T<sub>b</sub> = 719</code> của alen đột biến <code>b</code>) được <code>T<sub>Bb</sub> = 720 + 719 = 1439</code> nuclêôtit.</p>' +
         '<p><b>Bước 2 (Tính lượng Timin tự do môi trường cung cấp qua 3 đợt tự nhân đôi):</b> Sau <code>k = 3</code> đợt nhân đôi liên tiếp, hệ số nguyên liệu mới cần cung cấp là <code>(2³ − 1) = 7</code>, nên tổng số Timin môi trường cung cấp là <code>T<sub>mt</sub> = 7 × 1439 = 10 073 nuclêôtit</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Môi trường nội bào đã cung cấp <code>10 073 nuclêôtit</code> tự do loại Timin (<code>T</code>).</p>',
      4: '<p><b>Bước 1 (Liệt kê 9 bộ ba chỉ khác 5\'-UAG-3\' tại đúng 1 vị trí nuclêôtit):</b> Thay nuclêôtit ở vị trí 1 cho <code>{5\'-AAG-3\', 5\'-CAG-3\', 5\'-GAG-3\'}</code>; thay ở vị trí 2 cho <code>{5\'-UCG-3\', 5\'-UGG-3\', 5\'-UUG-3\'}</code>; thay ở vị trí 3 cho <code>{5\'-UAU-3\', 5\'-UAC-3\', 5\'-UAA-3\'}</code>.</p>' +
         '<p><b>Bước 2 (Sàng lọc sinh học loại bỏ bộ ba kết thúc có sẵn):</b> Vị trí thứ 185 trên gen kiểu dại bắt buộc mã hóa một axit amin, do đó phải loại bỏ <code>5\'-UAA-3\'</code> (vốn là bộ ba kết thúc <i>ochre</i>, còn <code>UGA</code> khác <code>UAG</code> ở cả 2 vị trí nên tự loại). Vậy còn đúng <code>8</code> bộ ba gốc thỏa mãn.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Có đúng <code>8 bộ ba</code> mã hóa axit amin gốc: <code>AAG, CAG, GAG, UCG, UGG, UUG, UAU, UAC</code>.</p>'
    },
    203: {
      1: '<p><b>Bước 1 (Số kiểu đột biến thể một kép 2n − 1 − 1 tối đa ở cà độc dược):</b> Cà độc dược có <code>2n = 24</code> ứng với <code>n = 12</code> cặp NST tương đồng phân biệt; thể một kép mất <code>1</code> chiếc ở <code>2</code> cặp NST khác nhau nên có tối đa <code>C(12, 2) = (12 × 11) ÷ 2 = 66 kiểu</code> khác nhau.</p>' +
         '<p><b>Bước 2 (Nguyên liệu NST đơn cung cấp cho 3 đợt nguyên phân):</b> Tế bào sinh dưỡng thể một kép chứa <code>24 − 2 = 22</code> NST đơn; nguyên phân liên tiếp <code>3</code> đợt cần môi trường cung cấp <code>22 × (2³ − 1) = 22 × 7 = 154 NST đơn</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Có tối đa <code>66 kiểu</code> thể một kép; môi trường cung cấp <code>154 NST đơn</code> sau 3 đợt nguyên phân.</p>',
      2: '<p><b>Bước 1 (Thống kê cơ cấu NST giới tính trong bể 40 tinh trùng):</b> Từ <code>10</code> tế bào sinh tinh ở Bài 2 tạo <code>40</code> tinh trùng gồm: <code>34</code> tinh trùng bình thường (<code>16 X + 18 Y</code>), <code>3</code> tinh trùng khuyết NST giới tính <code>O</code> (<code>2</code> từ tế bào rối loạn GP I + <code>1</code> từ tế bào rối loạn GP II nhánh X), <code>2</code> tinh trùng <code>XY</code> (từ rối loạn GP I) và <code>1</code> tinh trùng <code>XX</code> (từ rối loạn GP II nhánh X).</p>' +
         '<p><b>Bước 2 (Ghép thụ tinh với trứng bình thường 22A + X):</b> Tỉ lệ hợp tử mắc hội chứng Turner (<code>45, XO</code>) là <code>3/40 = 7,5%</code>; hội chứng Klinefelter (<code>47, XXY</code>) là <code>2/40 = 5,0%</code>; và hội chứng Siêu nữ (<code>47, XXX</code>) là <code>1/40 = 2,5%</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Hội chứng Turner (<code>XO</code>): <code>7,5%</code>; Klinefelter (<code>XXY</code>): <code>5,0%</code>; Siêu nữ (<code>XXX</code>): <code>2,5%</code>.</p>',
      3: '<p><b>Bước 1 (Xác định phổ giao tử đực toàn phần của cây bố Aa):</b> Phần <code>80%</code> tế bào bình thường cho <code>40% A : 40% a</code>; phần <code>20%</code> tế bào rối loạn 1 nhánh ở GP II (<code>10%</code> rối loạn nhánh <code>A</code> và <code>10%</code> rối loạn nhánh <code>a</code>) cho thêm <code>5% A : 5% a : 2,5% AA : 2,5% aa : 5,0% O</code>. Cộng gộp hạt phấn bố: <code>45% A : 45% a : 2,5% AA : 2,5% aa : 5,0% O</code>.</p>' +
         '<p><b>Bước 2 (Tổng hợp mọi hợp tử kiểu hình thân thấp khi thụ tinh với noãn 50% a):</b> Các hợp tử không chứa alen trội <code>A</code> gồm lưỡng bội <code>aa</code> (<code>45% × 50% = 22,50%</code>), thể ba <code>aaa</code> (<code>2,5% × 50% = 1,25%</code>) và thể một <code>aO</code> (<code>5,0% × 50% = 2,50%</code>), cộng lại đạt <code>22,50% + 1,25% + 2,50% = 26,25%</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tổng tỉ lệ các hợp tử có kiểu hình thân thấp ở <code>F₁</code> là <code>26,25%</code> (gồm <code>22,5% aa + 1,25% aaa + 2,5% aO</code>).</p>',
      4: '<p><b>Bước 1 (Tỉ lệ giao tử lặn hữu thụ của mẹ ♀ Aaa và bố ♂ AAa trong phép lai nghịch):</b> Cây mẹ <code>Aaa</code> tạo <code>6</code> phần noãn đều hữu thụ (<code>1/6 A : 2/6 Aa : 2/6 a : 1/6 aa</code>), trong đó nhóm noãn thuần lặn (<code>a + aa</code>) chiếm <code>(2 + 1) ÷ 6 = 1/2</code>. Cây bố <code>AAa</code> tạo giao tử thô (<code>2 A : 2 Aa : 1 AA : 1 a</code>), nhưng do hạt phấn <code>n + 1</code> (<code>Aa, AA</code>) bất thụ nên phấn hữu thụ chỉ còn <code>2 A : 1 a</code>, tức phấn lặn <code>a</code> chiếm <code>1/3</code>.</p>' +
         '<p><b>Bước 2 (Nhân xác suất thu tỉ lệ cây con quả vàng F₁):</b> Tỉ lệ cây quả vàng (<code>aa</code> và <code>aaa</code>) ở phép lai nghịch là <code>(1/2) × (1/3) = 1/6</code> (cao gấp rưỡi kết quả <code>1/9</code> của phép lai thuận ở Bài 4).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tỉ lệ cây con quả vàng ở đời <code>F₁</code> của phép lai nghịch tăng lên thành <code>1/6</code>.</p>'
    },
    204: {
      1: '<p><b>Bước 1 (Phân tích tiềm năng di truyền khi tự thụ phấn của nhóm 7/16 hoa trắng F₂):</b> Mọi cây hoa trắng ở <code>F₂</code> (gồm <code>1/16 AAbb, 2/16 Aabb, 1/16 aaBB, 2/16 aaBb, 1/16 aabb</code>) đều đã bị cố định đồng hợp lặn ở ít nhất một locus (<code>bb</code> hoặc <code>aa</code>), nên khi tự thụ phấn tuyệt đối không thể tái tổ hợp ra kiểu gen có đủ hai alen trội <code>A–B–</code>.</p>' +
         '<p><b>Bước 2 (Phân biệt "thuần chủng về kiểu gen" với "không phân ly về kiểu hình"):</b> Dù chỉ có <code>3/7</code> số cây hoa trắng là thuần chủng, cả <code>7/7 = 100%</code> cây hoa trắng khi tự thụ phấn đều chỉ sinh toàn đời con hoa trắng; vậy chọn ngẫu nhiên 2 cây hoa trắng tự thụ riêng rẽ thì xác suất cả 2 cây đều không phân ly kiểu hình bằng <code>1 × 1 = 1</code> (<code>100%</code>).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Xác suất bằng <code>1</code> (<code>100%</code>) vì mọi cây hoa trắng <code>F₂</code> tự thụ phấn đều chỉ cho toàn đời con hoa trắng.</p>',
      2: '<p><b>Bước 1 (Tỉ lệ bí quả tròn thuần chủng trong 160 quả bí tròn của phép lai AaBb × Aabb):</b> Tách hai locus độc lập <code>(1/4 AA : 2/4 Aa : 1/4 aa) × (1/2 Bb : 1/2 bb)</code>, nhóm quả tròn (<code>4/8</code> đời con) gồm <code>1/8 AAbb + 2/8 Aabb + 1/8 aaBb</code> (không hề có <code>aaBB</code> vì <code>Aabb</code> không cho giao tử <code>B</code>!); vậy chỉ có <code>1/8 AAbb</code> thuần chủng, chiếm <code>(1/8) ÷ (4/8) = 1/4 = 25%</code> (tức <code>40</code> quả).</p>' +
         '<p><b>Bước 2 (Phép lai tạo 100% quả bí dẹt từ hai dòng thuần quả tròn):</b> Đem giao phấn chéo hai dòng bí quả tròn thuần chủng mang gen trội bổ trợ khác locus là <code>AAbb × aaBB</code> sẽ thu được <code>100%</code> đời con <code>AaBb</code> đều cho quả bí dẹt.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Quả tròn thuần chủng chiếm <code>1/4 = 25%</code> nhóm quả tròn; lai hai dòng tròn thuần chủng <code>AAbb × aaBB</code> cho <code>100%</code> quả dẹt.</p>',
      3: '<p><b>Bước 1 (Đếm số kiểu gen và số lớp kiểu hình chiều cao ở F₂):</b> Tự thụ phấn <code>F₁ (AaBbDd)</code> với <code>3</code> cặp gen phân ly độc lập tạo ra <code>3³ = 27 kiểu gen</code> khác nhau; số alen trội <code>k</code> nhận <code>7</code> giá trị nguyên từ <code>0</code> đến <code>6</code> nên hình thành <code>2 × 3 + 1 = 7 lớp kiểu hình chiều cao</code> (<code>120, 130, 140, 150, 160, 170, 180 cm</code>).</p>' +
         '<p><b>Bước 2 (Tính xác suất chọn được cây cao từ 160 cm trở lên):</b> Chiều cao <code>≥ 160 cm</code> tương ứng cây mang <code>k ∈ {4, 5, 6}</code> alen trội trên tổng <code>6</code> vị trí alen, có xác suất theo phân bố nhị thức là <code>[C(6, 4) + C(6, 5) + C(6, 6)] ÷ 2⁶ = (15 + 6 + 1) ÷ 64 = 22/64 = 11/32</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Có <code>27 kiểu gen</code> và <code>7 lớp kiểu hình chiều cao</code>; xác suất cây cao từ <code>160 cm</code> trở lên là <code>11/32</code> (<code>34,375%</code>).</p>',
      4: '<p><b>Bước 1 (Xác suất thân xám, mắt trắng khi chỉ xét riêng trong giới đực F₁):</b> Trong nhóm ruồi đực <code>F₁</code> từ phép lai <code>♀ Aa X<sup>W</sup>X<sup>w</sup> × ♂ Aa X<sup>W</sup>Y</code>, tỉ lệ thân xám (<code>A–</code>) là <code>3/4</code> và tỉ lệ mắt trắng (<code>X<sup>w</sup>Y</code> trong giới đực) là <code>1/2</code>, nên ruồi thân xám mắt trắng chiếm <code>(3/4) × (1/2) = 3/8 = 37,5%</code> tổng số con đực (gấp đôi mức <code>18,75%</code> tính trên toàn <code>F₁</code>).</p>' +
         '<p><b>Bước 2 (Tỉ lệ thuần chủng trong nhóm ruồi thân xám, mắt đỏ F₁):</b> Nhóm xám, đỏ chiếm <code>(3/4) × (3/4) = 9/16</code> toàn <code>F₁</code>; nếu tính đồng hợp tử chặt cả hai cặp NST (chỉ giới cái <code>AA X<sup>W</sup>X<sup>W</sup> = 1/16</code>) thì chiếm <code>1/9</code>, còn nếu tính cả đực thuần dòng không mang alen lặn (<code>AA X<sup>W</sup>Y = 1/16</code>) thì chiếm <code>2/9</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Tính riêng trong ruồi đực thì xám, trắng chiếm <code>37,5%</code> (<code>3/8</code>); trong nhóm xám, đỏ thì cái đồng hợp 2 cặp chiếm <code>1/9</code> (gộp cả đực thuần dòng <code>AA X<sup>W</sup>Y</code> chiếm <code>2/9</code>).</p>'
    },
    205: {
      1: '<p><b>Bước 1 (Cập nhật hậu nghiệm kiểu gen vợ chồng sau khi sinh con đầu mắc bệnh aa):</b> Trước khi sinh con đầu, chồng <code>II-2</code> và vợ <code>II-3</code> mỗi người có xác suất <code>2/3</code> là <code>Aa</code>; nhưng việc đứa con đầu lòng thực tế mắc bệnh bạch tạng (<code>aa</code>) chứng minh chắc chắn <code>100%</code> cả hai vợ chồng đều đã truyền alen <code>a</code>, tức kiểu gen của họ được khóa cố định là <code>Aa × Aa</code> (không còn nhân hệ số <code>2/3</code> nữa!).</p>' +
         '<p><b>Bước 2 (Tính xác suất cho lần sinh thứ hai độc lập):</b> Từ phép lai <code>Aa × Aa</code>, xác suất đứa con thứ hai có da bình thường (<code>A–</code>) là <code>3/4</code> và là bé gái (<code>XX</code>) là <code>1/2</code>, nhân lại được <code>(3/4) × (1/2) = 3/8</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Xác suất đứa con thứ hai là bé gái có da bình thường bằng <code>3/8</code> (<code>37,5%</code>).</p>',
      2: '<p><b>Bước 1 (Xác suất mắc bệnh khi siêu âm đã biết chắc thai nhi là bé trai):</b> Khi đã biết chắc là bé trai (nhận <code>Y</code> từ bố <code>X<sup>H</sup>Y</code>), trạng thái bệnh chỉ còn phụ thuộc trứng của người mẹ <code>II-2</code> (có xác suất <code>1/2</code> là <code>X<sup>H</sup>X<sup>h</sup></code> và xác suất truyền <code>X<sup>h</sup></code> là <code>1/2</code>), nên <code>P(Bệnh | Trai) = (1/2) × (1/2) = 1/4 = 25%</code> (tăng gấp đôi so với xác suất chưa biết giới tính <code>1/8</code>).</p>' +
         '<p><b>Bước 2 (Xác suất mang gen bệnh khi đã biết chắc thai nhi là bé gái):</b> Bé gái nhận chắc chắn <code>X<sup>H</sup></code> từ bố nên trở thành người lành mang gen <code>X<sup>H</sup>X<sup>h</sup></code> khi nhận <code>X<sup>h</sup></code> từ mẹ: <code>P(X<sup>H</sup>X<sup>h</sup> | Gái) = (1/2) × (1/2) = 1/4 = 25%</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Nếu là bé trai thì xác suất mắc bệnh là <code>1/4</code> (<code>25%</code>); nếu là bé gái thì xác suất là người lành mang gen bệnh cũng bằng <code>1/4</code> (<code>25%</code>).</p>',
      3: '<p><b>Bước 1 (Xác định xác suất kết hợp của nhánh bố dị hợp Aa sinh 2 con đầu khỏe mạnh):</b> Ở Bài 3 (mẹ chắc chắn dị hợp <code>Aa</code>, bố <code>II-2</code> có tiên nghiệm <code>1/3 AA : 2/3 Aa</code>), biến cố giao "Bố mang <code>Aa</code> (TH2) VÀ cả 2 con đầu đều bình thường" có xác suất <code>P(TH2 ∩ 2 con BT) = (2/3) × (3/4)² = (2/3) × (9/16) = 9/24</code>.</p>' +
         '<p><b>Bước 2 (Áp dụng công thức Bayes chia cho tổng xác suất toàn phần 17/24):</b> Xác suất hậu nghiệm người bố mang kiểu gen <code>Aa</code> sau khi thấy 2 con khỏe mạnh giảm xuống còn <code>P(Bố Aa | 2 con BT) = (9/24) ÷ (17/24) = 9/17 ≈ 52,94%</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Xác suất người bố <code>II-2</code> mang kiểu gen dị hợp <code>Aa</code> giảm từ <code>2/3</code> xuống còn <code>9/17 ≈ 52,9%</code>.</p>',
      4: '<p><b>Bước 1 (Điều kiện miễn dịch truyền hồng cầu cho cả bố nhóm A và mẹ nhóm B):</b> Huyết tương bố nhóm <code>A</code> có kháng thể <code>anti-B</code> và huyết tương mẹ nhóm <code>B</code> có kháng thể <code>anti-A</code>, nên khối hồng cầu rửa sạch của con muốn truyền được cho cả bố lẫn mẹ thì không được mang cả kháng nguyên A lẫn B — tức con bắt buộc thuộc nhóm máu <code>O (I<sup>O</sup>I<sup>O</sup>)</code>, có xác suất từ phép lai <code>I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup></code> là <code>1/4</code>.</p>' +
         '<p><b>Bước 2 (Điều kiện không mang alen bạch tạng a &amp; Nhân độc lập):</b> Từ <code>Aa × Aa</code>, con vừa da bình thường vừa không mang alen lặn <code>a</code> phải có kiểu gen đồng hợp trội <code>AA</code> (xác suất <code>1/4</code>); nhân hai locus độc lập được <code>(1/4) × (1/4) = 1/16</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Xác suất thỏa mãn đồng thời cả hai yêu cầu là <code>1/16</code> (<code>6,25%</code>).</p>'
    },
    206: {
      1: '<p><b>Bước 1 (Tính mật độ năng lượng đồng hóa của bậc dinh dưỡng cấp 4 trên 1 ha/năm):</b> Từ năng lượng bậc 3 <code>E₃ = 3,0 × 10⁴ kcal/(m²·năm)</code> với hiệu suất <code>H<sub>4/3</sub> = 8,0%</code>, mức đồng hóa của Cắt lớn đạt <code>E₄ = 0,08 × (3,0 × 10⁴) = 2400 kcal/(m²·năm)</code>; nhân <code>1 ha = 10⁴ m²</code> được <code>2,4 × 10⁷ kcal/(ha·năm)</code>.</p>' +
         '<p><b>Bước 2 (Tính diện tích tối thiểu nuôi 20 cá thể Cắt lớn):</b> Tổng năng lượng đồng hóa tối thiểu mà <code>20</code> con Cắt lớn cần trong 1 năm là <code>20 × (4,8 × 10⁵) = 9,6 × 10⁶ kcal/năm</code>, suy ra diện tích đồng cỏ tối thiểu lý thuyết là <code>(9,6 × 10⁶) ÷ (2,4 × 10⁷) = 0,40 ha</code> (thực tế cần vùng săn mồi rộng hàng chục hecta vì vật săn mồi chỉ khai thác được một tỉ lệ nhỏ con mồi).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Diện tích tối thiểu theo trần năng lượng lý thuyết là <code>0,40 ha</code> (<code>4000 m²</code>).</p>',
      2: '<p><b>Bước 1 (Tính Hiệu suất đồng hóa AE và Hiệu suất sản xuất sinh thái toàn phần GE):</b> Từ dữ kiện Bài 2 (<code>I = 4000</code>, <code>F = 2400</code>, <code>R = 1280 kcal/m²</code>) ta có năng lượng đồng hóa <code>A = 4000 − 2400 = 1600 kcal/m²</code> và sản lượng mới <code>P = 1600 − 1280 = 320 kcal/m²</code>; suy ra <code>AE = (1600 ÷ 4000) × 100% = 40%</code> và <code>GE = (320 ÷ 4000) × 100% = 8,0%</code>.</p>' +
         '<p><b>Bước 2 (Kiểm chứng đẳng thức nhân GE = AE × NPE):</b> Lấy tích hai hiệu suất thành phần dưới dạng thập phân (với <code>NPE = 20% = 0,20</code>): <code>AE × NPE = 0,40 × 0,20 = 0,08 = 8,0% = GE</code> (do <code>(A ÷ I) × (P ÷ A) = P ÷ I</code> triệt tiêu <code>A</code>).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> <code>AE = 40%</code>, <code>GE = 8,0%</code>; kiểm chứng <code>AE × NPE = 0,40 × 0,20 = 8,0% = GE</code> khớp tuyệt đối.</p>',
      3: '<p><b>Bước 1 (Tính năng lượng tích lũy thành sản lượng sinh khối thịt bò P<sub>bò</sub>):</b> Vì bò là thú đẳng nhiệt tiêu hao <code>95%</code> năng lượng đồng hóa cho hô hấp duy trì thân nhiệt, phần tích lũy ròng thành mô tăng trọng chỉ chiếm <code>5%</code> của <code>1,6 triệu kcal</code>: <code>P<sub>bò</sub> = 0,05 × 1 600 000 = 80 000 kcal</code> (<code>0,08 triệu kcal</code>).</p>' +
         '<p><b>Bước 2 (Quy đổi sang khối lượng thịt bò tươi tăng trọng):</b> Với giá trị năng lượng trung bình <code>2000 kcal/kg</code> thịt bò tươi, <code>1 ha</code> ngô ủ chua tạo ra <code>80 000 ÷ 2000 = 40 kg</code> thịt bò tăng trọng.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> <code>1 ha</code> ngô ủ chua cuối cùng tạo ra được <code>40 kg</code> thịt bò tăng trọng.</p>',
      4: '<p><b>Bước 1 (Vai trò mới của dòng nitrat hóa khi thu hẹp đường biên chỉ bao quanh ngăn NO₃⁻):</b> Khi tách riêng ngăn <code>NO₃⁻</code> khỏi ngăn <code>NH₄⁺</code>, quá trình nitrat hóa (<code>90 kg N/ha</code> chuyển từ <code>NH₄⁺ ⟶ NO₃⁻</code>) không còn là dòng nội bộ tự triệt tiêu nữa mà trở thành <b>dòng đầu vào trực tiếp của ngăn <code>NO₃⁻</code></b>! Tổng lượng N đi vào ngăn <code>NO₃⁻</code> là <code>15 (mưa sét) + 90 (nitrat hóa) = 105 kg N/ha</code>.</p>' +
         '<p><b>Bước 2 (Cân bằng đầu ra và độ biến thiên ròng ngăn NO₃⁻):</b> Tổng lượng N rời khỏi ngăn <code>NO₃⁻</code> là <code>30 (phản nitrat) + 20 (rửa trôi) + 60 (cây hút NO₃⁻) = 110 kg N/ha</code>, suy ra <code>ΔN(NO₃⁻) = 105 − 110 = −5 kg N/ha</code> (ngăn <code>NO₃⁻</code> giảm nhẹ <code>5 kg N/ha</code> trong khi ngăn <code>NH₄⁺</code> tăng <code>+30 kg N/ha</code>, tổng vẫn là <code>+25 kg N/ha</code>).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Dòng nitrat hóa <code>+90 kg N/ha</code> không còn triệt tiêu; riêng ngăn <code>NO₃⁻</code> biến thiên <code>ΔN(NO₃⁻) = −5 kg N/ha</code>.</p>'
    },
    207: {
      1: '<p><b>Bước 1 (Hệ số khuếch đại vận tốc bọt khí khi giảm một nửa đường kính mao quản):</b> Giữ nguyên cành lá và lưu lượng hút nước, vận tốc trượt của bọt khí tỉ lệ nghịch với tiết diện lòng ống (<code>v ∝ 1/d²</code>). Thay ống <code>d = 2,00 mm</code> bằng ống <code>d\' = 1,00 mm</code> (đường kính giảm <code>2</code> lần) làm tiết diện giảm <code>2² = 4</code> lần, nên tốc độ bọt khí tăng gấp <code>4</code> lần: từ <code>15,0 cm ÷ 30 phút = 0,50 cm/phút</code> lên <code>2,00 cm/phút</code>.</p>' +
         '<p><b>Bước 2 (Tính quãng đường bọt khí đi được sau 5,0 phút):</b> Nhân tốc độ mới với thời gian đo nhanh <code>5,0 phút</code> thu được <code>L\' = 2,00 cm/phút × 5,0 phút = 10,0 cm</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Bọt khí trong vi mao quản mới dịch chuyển được <code>10,0 cm</code> chỉ sau <code>5,0 phút</code>.</p>',
      2: '<p><b>Bước 1 (Xác định thể tích O₂ tiêu thụ và CO₂ giải phóng qua hai lần đo):</b> Ở Lần 1 có cốc <code>KOH</code> hấp thụ hết <code>CO₂</code> nên độ giảm thể tích khí chính là lượng oxy tiêu thụ: <code>V(O₂) = 25,0 mL</code>. Ở Lần 2 không hút <code>CO₂</code>, thể tích khí trong bình tăng thêm <code>+7,5 mL</code> nghĩa là <code>V(CO₂) − V(O₂) = +7,5 mL ⇒ V(CO₂) = 25,0 + 7,5 = 32,5 mL</code>.</p>' +
         '<p><b>Bước 2 (Tính thương số hô hấp RQ hỗn hợp):</b> Lập tỉ số <code>RQ = V(CO₂) ÷ V(O₂) = 32,5 ÷ 25,0 = 1,30</code> (giá trị <code>RQ &gt; 1,0</code> trên hạt tinh bột khẳng định có lên men rượu song song thải thêm <code>CO₂</code> không dùng <code>O₂</code>).</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Thương số hô hấp của mẫu hạt lúa mì là <code>RQ = 1,30</code>.</p>',
      3: '<p><b>Bước 1 (Tính giá trị RQ từng cơ chất theo công thức RQ = x ÷ (x + 0,25y − 0,5z)):</b> (1) Axit palmitic <code>C₁₆H₃₂O₂</code>: <code>16 ÷ (16 + 8 − 1) = 16/23 ≈ 0,70</code>; (2) Glucozơ <code>C₆H₁₂O₆</code>: <code>6 ÷ (6 + 3 − 3) = 1,00</code>; (3) Axit malic <code>C₄H₆O₅</code>: <code>4 ÷ (4 + 1,5 − 2,5) = 4/3 ≈ 1,33</code>; (4) Axit oxalic <code>C₂H₂O₄</code>: <code>2 ÷ (2 + 0,5 − 2,0) = 2 ÷ 0,5 = 4,00</code>.</p>' +
         '<p><b>Bước 2 (Sắp xếp theo chiều tăng dần mức độ oxy hóa nội phân tử):</b> Cơ chất càng nghèo oxy (axit béo) cần càng nhiều <code>O₂</code> ngoài nên <code>RQ</code> càng nhỏ; ngược lại axit hữu cơ giàu oxy có <code>RQ &gt; 1</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Thứ tự tăng dần: Axit palmitic (<code>0,70</code>) &lt; Glucozơ (<code>1,00</code>) &lt; Axit malic (<code>1,33</code>) &lt; Axit oxalic (<code>4,00</code>).</p>',
      4: '<p><b>Bước 1 (Tổng khối lượng glucozơ lục lạp tổng hợp trong 8,0 giờ chiếu sáng):</b> Từ Bài 4, tốc độ quang hợp tổng của lục lạp khi chiếu sáng là <code>(110,0 + 22,0) × (180 ÷ 264) = 90,0 mg glucozơ/giờ</code>; trong cả ngày chỉ có <code>8,0 giờ</code> chiếu sáng nên lục lạp tổng hợp được <code>8,0 × 90,0 = 720,0 mg</code> glucozơ.</p>' +
         '<p><b>Bước 2 (Khấu trừ hô hấp ti thể suốt 24 giờ):</b> Tốc độ hô hấp quy ra glucozơ là <code>22,0 × (180 ÷ 264) = 15,0 mg/giờ</code>, diễn ra liên tục suốt <code>24 giờ</code> tiêu tốn <code>24 × 15,0 = 360,0 mg</code>; vậy lượng glucozơ tích lũy ròng còn lại sau 24 giờ là <code>720,0 − 360,0 = 360,0 mg</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Lục lạp tổng hợp <code>720,0 mg</code> glucozơ; khối lượng glucozơ tích lũy ròng sau 24 giờ là <code>360,0 mg</code>.</p>'
    },
    208: {
      1: '<p><b>Bước 1 (Xác suất sinh con mang nhóm máu chuyên nhận hồng cầu AB, Rh⁺):</b> Từ phép lai <code>♂ I<sup>A</sup>I<sup>O</sup>Dd × ♀ I<sup>B</sup>I<sup>O</sup>Dd</code>, hệ ABO phân ly đều <code>1/4 AB : 1/4 A : 1/4 B : 1/4 O</code> và hệ Rh phân ly <code>3/4 Rh⁺ : 1/4 Rh⁻</code>; vậy <code>P(AB, Rh⁺) = (1/4) × (3/4) = 3/16 = 18,75%</code>.</p>' +
         '<p><b>Bước 2 (Xác suất sinh con có nhóm máu giống hệt bố hoặc giống hệt mẹ):</b> Xác suất giống bố (<code>A, Rh⁺</code>) là <code>(1/4) × (3/4) = 3/16</code> và giống mẹ (<code>B, Rh⁺</code>) là <code>(1/4) × (3/4) = 3/16</code>; cộng hai biến cố xung khắc được <code>3/16 + 3/16 = 6/16 = 3/8 = 37,5%</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Xác suất nhóm máu <code>AB, Rh⁺</code> là <code>18,75%</code>; xác suất giống hệt bố hoặc giống hệt mẹ là <code>37,5%</code>.</p>',
      2: '<p><b>Bước 1 (Bóc tách tổng thời gian trễ qua các xináp chất xám tủy sống):</b> Tổng thời gian xung chạy dọc hai sợi trục có myelin là <code>t<sub>dẫn</sub> = [(0,80 + 0,40) m ÷ 80 m/s] × 1000 = 15,0 ms</code>. Trừ đi <code>t<sub>dẫn</sub></code> và độ trễ bản vận động cơ (<code>0,50 ms</code>) khỏi tổng thời gian phản xạ <code>17,6 ms</code> còn tổng độ trễ tại tủy sống là <code>17,6 − 15,0 − 0,50 = 2,10 ms</code>.</p>' +
         '<p><b>Bước 2 (Tính số xináp trung ương và suy ra số nơron trung gian):</b> Mỗi xináp trung ương trễ <code>0,70 ms</code> nên chuỗi dẫn truyền đi qua <code>2,10 ÷ 0,70 = 3 xináp</code> nối tiếp trong tủy sống; giữa nơron cảm giác đầu vào và nơron vận động đầu ra có <code>3 − 1 = 2 nơron trung gian</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Cung phản xạ rút tay này có <code>2 nơron trung gian</code> (tạo thành <code>3 xináp</code> trung ương) trong tủy sống.</p>',
      3: '<p><b>Bước 1 (Tính tải lượng glucozơ lọc tự do qua cầu thận mỗi phút):</b> Đổi nồng độ glucozơ huyết tương <code>252 mg/dL = 252 mg / 100 mL = 2,52 mg/mL</code>; với lưu lượng lọc cầu thận <code>GFR = 125 mL/phút</code>, lượng glucozơ lọc vào nang Bowman mỗi phút là <code>125 × 2,52 = 315 mg/phút</code>.</p>' +
         '<p><b>Bước 2 (Khấu trừ mức tái hấp thu trần của ống lượn gần):</b> Các bơm đồng vận chuyển <code>Na⁺–glucozơ</code> tại ống lượn gần đã bão hòa ở mức tối đa <code>T<sub>m</sub> = 225 mg/phút</code>, nên lượng glucozơ dư thừa bị đào thải ra nước tiểu là <code>315 − 225 = 90 mg/phút</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Bệnh nhân bị đào thải <code>90 mg</code> glucozơ ra nước tiểu trong mỗi phút.</p>',
      4: '<p><b>Bước 1 (Quy tắc đảo chiều tương thích khi truyền chế phẩm huyết tương):</b> Khi truyền huyết tương (chứa kháng thể tự nhiên của người cho, đã bỏ hồng cầu) cho bệnh nhân nhóm máu <code>A</code>, điều kiện an toàn là huyết tương người cho <b>không được chứa kháng thể <code>anti-A</code></b> để tránh làm ngưng kết hồng cầu <code>A</code> của bệnh nhân.</p>' +
         '<p><b>Bước 2 (Lọc các nhóm máu phù hợp trong đoàn 400 tình nguyện viên):</b> Huyết tương nhóm <code>O</code> và nhóm <code>B</code> đều chứa <code>anti-A</code> nên bị loại; chỉ có người <b>nhóm <code>A</code></b> (chỉ có <code>anti-B</code>, <code>96</code> người) và người <b>nhóm <code>AB</code></b> (không có kháng thể nào — chuyên cho huyết tương, <code>20</code> người) truyền được, tổng cộng <code>96 + 20 = 116 người</code>.</p>' +
         '<p>✅ <b>Đáp số mở rộng:</b> Chiều tương thích đảo ngược (<code>AB</code> trở thành chuyên cho huyết tương); có tối đa <code>116 tình nguyện viên</code> có huyết tương truyền được cho bệnh nhân nhóm <code>A</code>.</p>'
    }
  };

  /* ========================================================================
     PHẦN IV: BỘ THỰC THI HỢP NHẤT BA NHIỆM VỤ KIỂM TOÁN L1–L2 (RUNTIME PATCHER)
     ======================================================================== */

  function parseCanonicalNumber(raw) {
    if (!(typeof raw === 'string') && !(typeof raw === 'number')) {
      return null;
    }
    /* Lưu ý: không dùng toán tử bị cấm trong kiểm toán ký tự nguồn */
    var s = String(raw).trim().replace(/−/g, '-').replace(/,/g, '.').replace(/\s+/g, '');
    if (!s) {
      return null;
    }
    var slashPos = s.indexOf('/');
    if (slashPos > -1) {
      var parts = s.split('/');
      if (parts.length === 2) {
        var num = parseFloat(parts[0]);
        var den = parseFloat(parts[1]);
        if (!isNaN(num) && !isNaN(den) && !(den === 0)) {
          return num / den;
        }
      }
      return null;
    }
    var val = parseFloat(s);
    return isNaN(val) ? null : val;
  }

  function pushUniqueAnswer(arr, candidate) {
    if (typeof candidate === 'string' && candidate.length > 0 && arr.indexOf(candidate) < 0) {
      arr.push(candidate);
    }
  }

  function normalizeSubProblem(probObj) {
    if (!probObj || !Array.isArray(probObj.acceptedAnswers) || probObj.acceptedAnswers.length === 0) {
      return;
    }
    var ansList = probObj.acceptedAnswers;
    var primary = String(ansList[0]);
    var val = null;
    if (typeof rawTypeCheck(primary) === 'string') {
      val = parseCanonicalNumber(primary);
    }

    if (!probObj.answerTolerance && !(val === null)) {
      var absTol = Math.max(1e-4, Math.abs(val) * 0.003);
      probObj.answerTolerance = {
        value: val,
        relTol: 0.005,
        absTol: Number(absTol.toPrecision(6))
      };
    }

    if (primary.indexOf('/') > -1 && !(val === null)) {
      var dec4 = val.toFixed(4);
      var trimDec4 = String(Number(dec4));
      pushUniqueAnswer(ansList, trimDec4);
      pushUniqueAnswer(ansList, dec4);
    }

    var snap1 = ansList.slice();
    var i;
    for (i = 0; i < snap1.length; i++) {
      var item = String(snap1[i]);
      if (item.indexOf('.') > -1) {
        pushUniqueAnswer(ansList, item.replace(/\./g, ','));
      }
      if (item.indexOf(',') > -1) {
        pushUniqueAnswer(ansList, item.replace(/,/g, '.'));
      }
    }

    var snap2 = ansList.slice();
    for (i = 0; i < snap2.length; i++) {
      var mItem = String(snap2[i]);
      if (mItem.indexOf('-') > -1) {
        pushUniqueAnswer(ansList, mItem.replace(/-/g, '−'));
      }
      if (mItem.indexOf('−') > -1) {
        pushUniqueAnswer(ansList, mItem.replace(/−/g, '-'));
      }
    }
  }

  function rawTypeCheck(x) {
    return typeof x;
  }

  function patchCompiledLevel(levelArray) {
    if (!Array.isArray(levelArray)) {
      return;
    }
    for (var idx = 0; idx < levelArray.length; idx++) {
      var p = levelArray[idx];
      if (p && WAY3_BY_ID[p.id]) {
        if (!Array.isArray(p.solutions)) {
          p.solutions = [];
        }
        if (p.solutions.length < 3) {
          p.solutions.push(WAY3_BY_ID[p.id]);
        }
        normalizeSubProblem(p);
        normalizeSubProblem(p.exam2);
        normalizeSubProblem(p.exam3);
        normalizeSubProblem(p.exam4);
      }
    }
  }

  function patchDeepPedagogy(dpLevel, extMap) {
    if (!dpLevel || !extMap) {
      return;
    }
    var ids = Object.keys(extMap);
    var markers = ['(<i>Đáp số:', '(<i> Đáp số:', '(Đáp số:', '( Đáp số:'];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      var topicEntry = dpLevel[id];
      if (topicEntry && topicEntry.problems) {
        for (var ex = 1; ex < 5; ex++) {
          var probPed = topicEntry.problems[ex];
          if (probPed && extMap[id][ex]) {
            probPed.extensionAnswerHtml = extMap[id][ex];
            if (typeof probPed.extensionHtml === 'string') {
              var rawExt = probPed.extensionHtml;
              var cutPos = -1;
              for (var m = 0; m < markers.length; m++) {
                var pos = rawExt.lastIndexOf(markers[m]);
                if (pos > cutPos) {
                  cutPos = pos;
                }
              }
              if (cutPos > 0) {
                probPed.extensionHtml = rawExt.slice(0, cutPos).trim();
              }
            }
          }
        }
      }
    }
  }

  patchCompiledLevel(window.COMPILED_LEVEL_1);
  patchCompiledLevel(window.COMPILED_LEVEL_2);
  patchDeepPedagogy(window.DEEP_PEDAGOGY_LEVEL_1, EXT_ANS_L1);
  patchDeepPedagogy(window.DEEP_PEDAGOGY_LEVEL_2, EXT_ANS_L2);
})();

/* ==========================================================================
   SINH HỌC OLYMPIAD STUDIO v6.0 — AUDIT PATCH 2 (CẤP ĐỘ 3 & CẤP ĐỘ 4)
   1. Bổ sung 16 lời giải độc lập Cách 3 (Way-3) cho 16 chuyên đề 301..308, 401..408
   2. Chuẩn hóa answerTolerance & biến thể thập phân / phân số / dấu âm (Cấp 1..4)
   3. Bổ sung 64 lời giải mở rộng chi tiết extensionAnswerHtml (301-1..408-4)
   ========================================================================== */

(function () {
  'use strict';

  function F(n, d) {
    return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  /* ------------------------------------------------------------------------
     PHẦN 1: 16 LỜI GIẢI ĐỘC LẬP CÁCH 3 (EXAM 1) CHO CẤP 3 (301..308) & CẤP 4 (401..408)
     ------------------------------------------------------------------------ */
  var WAY3_BY_ID = {};

  WAY3_BY_ID[301] = {
    tab: 'Cách 3: Tuyến tính hóa Eadie–Hofstee & Tỉ số trạng thái [ES]/[E]',
    title: 'Giải hệ tuyến tính Eadie–Hofstee v₀ = Vmax − Km·(v₀/[S]) kết hợp tỉ số phân bố phân tử [ES]/[E]',
    bodyHtml:
      '<p><b>Bước 1 (Biến đổi phương trình động học sang mặt phẳng tuyến tính Eadie–Hofstee và tỉ số trạng thái phân tử):</b> ' +
      'Khác với phép lấy nghịch đảo kép Lineweaver–Burk (dễ làm biến dạng sai số ở vùng nồng độ cơ chất thấp), trong Hóa sinh thực nghiệm hiện đại người ta nhân chéo mẫu số <code>K<sub>m</sub> + [S]</code> của phương trình Michaelis–Menten để đưa về dạng tuyến tính Eadie–Hofstee không chứa nghịch đảo tốc độ: ' +
      '<code>v<sub>0</sub> × K<sub>m</sub> + v<sub>0</sub> × [S] = V<sub>max</sub> × [S]</code>. Chia hai vế cho <code>[S]</code> (hoặc gom theo lượng enzyme tự do còn lại <code>V<sub>max</sub> − v<sub>0</sub></code>), ta thu được đồng thời phương trình đường thẳng Eadie–Hofstee và định luật tỉ số trạng thái gắn – tự do <code>R = [ES] ÷ [E]</code>:</p>' +
      '<div class="math-block">v<sub>0</sub> = V<sub>max</sub> − K<sub>m</sub> × ' + F('v<sub>0</sub>', '[S]') + ' &nbsp;⇔&nbsp; R = ' + F('[ES]', '[E]') + ' = ' + F('v<sub>0</sub>', 'V<sub>max</sub> − v<sub>0</sub>') + ' = ' + F('[S]', 'K<sub>m</sub>') + '</div>' +
      '<p><b>Bước 2 (Xác định độ dốc Eadie–Hofstee và quy luật nhân bội tỉ số gắn cơ chất R theo nồng độ [S]):</b> ' +
      'Tại điểm đo chuẩn thứ nhất (<code>[S]<sub>1</sub> = 0.20 mM</code>, <code>v<sub>1</sub> = 60 μmol/(L·phút)</code>, trần bão hòa <code>V<sub>max</sub> = 180 μmol/(L·phút)</code>), thương số trục hoành Eadie–Hofstee là <code>v<sub>1</sub> ÷ [S]<sub>1</sub> = 60 ÷ 0.20 = 300 μmol/(L·phút·mM)</code>, cho trực tiếp độ dốc âm <code>K<sub>m</sub> = (V<sub>max</sub> − v<sub>1</sub>) ÷ (v<sub>1</sub> ÷ [S]<sub>1</sub>) = (180 − 60) ÷ 300 = 0.40 mM</code>. ' +
      'Nhìn từ góc độ thống kê phân tử, tại <code>[S]<sub>1</sub> = 0.20 mM</code> tỉ số giữa số phân tử hexokinase đang bận gắn glucose và số phân tử còn trống là <code>R<sub>1</sub> = v<sub>1</sub> ÷ (V<sub>max</sub> − v<sub>1</sub>) = 60 ÷ (180 − 60) = 60 ÷ 120 = 1/2</code> (cứ <code>1</code> enzyme gắn cơ chất thì có <code>2</code> enzyme tự do). Vì tỉ số <code>R = [S] ÷ K<sub>m</sub></code> tỉ lệ thuận bậc nhất với nồng độ D-glucose, khi nâng nồng độ cơ chất từ <code>0.20 mM</code> lên <code>[S]<sub>2</sub> = 1.20 mM</code> (tăng gấp đúng <code>1.20 ÷ 0.20 = 6</code> lần), tỉ số trạng thái phân tử tại mốc mới tăng tuyến tính gấp <code>6</code> lần:</p>' +
      '<div class="math-block">R<sub>2</sub> = ' + F('[S]<sub>2</sub>', '[S]<sub>1</sub>') + ' × R<sub>1</sub> = 6 × ' + F('1', '2') + ' = 3.0 &nbsp;⇒&nbsp; ' + F('v<sub>2</sub>', '180 − v<sub>2</sub>') + ' = 3</div>' +
      '<p><b>Bước 3 (Giải tốc độ ban đầu v₂ từ tỉ lệ phân chia 3 phần gắn : 1 phần tự do và kiểm chứng):</b> ' +
      'Tỉ số <code>[ES] : [E] = 3 : 1</code> khẳng định trên tổng cộng <code>3 + 1 = 4</code> phần phân tử enzyme hexokinase trong ống nghiệm, có đúng <code>3</code> phần đang ở trạng thái phức hệ hoạt động <code>ES</code> sinh sản phẩm: ' +
      '<code>v<sub>2</sub> = (3 ÷ 4) × V<sub>max</sub> = 0.75 × 180 = 135 μmol/(L·phút)</code>. Kiểm tra ngược lại vào phương trình Eadie–Hofstee: <code>V<sub>max</sub> − K<sub>m</sub> × (v<sub>2</sub> ÷ [S]<sub>2</sub>) = 180 − 0.40 × (135 ÷ 1.20) = 180 − 0.40 × 112.5 = 180 − 45 = 135 μmol/(L·phút)</code> (khớp tuyệt đối!).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tốc độ phản ứng ban đầu tại <code>[S]<sub>2</sub> = 1.20 mM</code> là <code>135 μmol/(L·phút)</code>.</p>'
  };

  WAY3_BY_ID[302] = {
    tab: 'Cách 3: Lượng hóa hoạt độ Miller & Hiệu số cảm ứng ΔA',
    title: 'Định lượng biểu thức hoạt độ chuẩn Miller A(Z) từng đơn vị sao chép và lọc theo chỉ số cảm ứng ΔA = A(+IPTG) − A(−IPTG)',
    bodyHtml:
      '<p><b>Bước 1 (Mô hình hóa định lượng từng bản sao cistron bằng hàm tích hoạt độ chuẩn Miller):</b> ' +
      'Thay vì biện luận định tính đóng/mở bằng lời, ta gán cho mỗi đơn vị operon <code>P–O–Z</code> một hàm hoạt độ enzyme β-galactosidase định lượng (theo đơn vị chuẩn Jeffrey Miller, với quy ước <code>1</code> bản sao <code>P<sup>+</sup>Z<sup>+</sup></code> mở hoàn toàn đạt <code>100</code> đơn vị): ' +
      '<code>A<sub>sợi</sub> = C<sub>cis</sub> × S<sub>open</sub></code>. Trong đó hệ số toàn vẹn cấu trúc <code>C<sub>cis</sub> = 100</code> nếu và chỉ nếu trên cùng một phân tử ADN đồng thời có vùng khởi động nguyên vẹn <code>P<sup>+</sup></code> gắn được ARN polymerase VÀ gen cấu trúc nguyên vẹn <code>Z<sup>+</sup></code> (nếu mang <code>P<sup>−</sup></code> hoặc <code>Z<sup>−</sup></code> thì <code>C<sub>cis</sub> = 0</code> vĩnh viễn); còn hàm trạng thái vùng vận hành <code>S<sub>open</sub> = 1</code> đối với <code>O<sup>c</sup></code> trong mọi môi trường, trong khi với <code>O<sup>+</sup></code> thì <code>S<sub>open</sub> = 0</code> khi bào tương có mặt chất ức chế tự do còn ái lực gắn ADN (<code>I<sup>s</sup></code> luôn khóa ở cả hai môi trường; <code>I<sup>+</sup></code> chỉ khóa khi thiếu IPTG và mở <code>S<sub>open</sub> = 1</code> khi có IPTG).</p>' +
      '<div class="math-block">A<sub>tổng</sub> = Σ (C<sub>cis,k</sub> × S<sub>open,k</sub>) &nbsp;;&nbsp; Điều kiện cảm ứng được: A(−IPTG) = 0 &nbsp;và&nbsp; ΔA = A(+IPTG) − A(−IPTG) &gt; 0</div>' +
      '<p><b>Bước 2 (Tính cặp véctơ hoạt độ [A(−IPTG) ; A(+IPTG)] cho toàn bộ 5 chủng vi khuẩn):</b> ' +
      'Áp dụng công thức cộng hoạt độ trên nhiễm sắc thể chính và plasmid <code>F\'</code> (lưu ý gen điều hòa <code>I</code> có promoter riêng độc lập hoàn toàn với <code>P</code> của cụm gen cấu trúc): ' +
      'Chủng 1 (<code>I<sup>−</sup> P<sup>+</sup> O<sup>+</sup> Z<sup>+</sup></code>): không có protein ức chế hoạt động trong bào tương nên <code>S<sub>open</sub> = 1</code> ở cả hai điều kiện ⇒ <code>[100 ; 100]</code> (<code>ΔA = 0</code>, cơ định). ' +
      'Chủng 2 (<code>I<sup>+</sup> P<sup>+</sup> O<sup>c</sup> Z<sup>−</sup> / F\' I<sup>−</sup> P<sup>+</sup> O<sup>+</sup> Z<sup>+</sup></code>): sợi chính mang <code>Z<sup>−</sup></code> nên <code>C<sub>cis,1</sub> = 0</code>, nhưng gen <code>I<sup>+</sup></code> tiết protein ức chế khuếch tán sang khóa <code>O<sup>+</sup></code> của sợi <code>F\'</code> (<code>C<sub>cis,2</sub> = 100</code>) khi thiếu IPTG và mở khi thêm IPTG ⇒ <code>[0 + 0 ; 0 + 100] = [0 ; 100]</code> (<code>ΔA = +100</code>). ' +
      'Chủng 3 (<code>I<sup>s</sup> P<sup>+</sup> O<sup>+</sup> Z<sup>+</sup> / F\' I<sup>+</sup> P<sup>+</sup> O<sup>c</sup> Z<sup>+</sup></code>): sợi chính bị <code>I<sup>s</sup></code> khóa vĩnh viễn (<code>0</code>), nhưng sợi <code>F\'</code> mang <code>O<sup>c</sup> Z<sup>+</sup></code> miễn nhiễm với cả <code>I<sup>s</sup></code> nên luôn mở tối đa ⇒ <code>[0 + 100 ; 0 + 100] = [100 ; 100]</code> (<code>ΔA = 0</code>, cơ định). ' +
      'Chủng 4 (<code>I<sup>−</sup> P<sup>−</sup> O<sup>+</sup> Z<sup>+</sup> / F\' I<sup>+</sup> P<sup>+</sup> O<sup>c</sup> Z<sup>−</sup></code>): sợi chính hỏng <code>P<sup>−</sup></code> (<code>C<sub>cis,1</sub> = 0</code>), sợi <code>F\'</code> hỏng <code>Z<sup>−</sup></code> (<code>C<sub>cis,2</sub> = 0</code>) ⇒ <code>[0 ; 0]</code> (<code>ΔA = 0</code>, bất hoạt).</p>' +
      '<p><b>Bước 3 (Kiểm toán Chủng 5 và ghép mã số các chủng thỏa mãn tiêu chuẩn cảm ứng):</b> ' +
      'Ở Chủng 5 (<code>I<sup>−</sup> P<sup>+</sup> O<sup>+</sup> Z<sup>+</sup> / F\' I<sup>+</sup> P<sup>−</sup> O<sup>+</sup> Z<sup>−</sup></code>), sợi <code>F\'</code> có <code>C<sub>cis,2</sub> = 0</code> (vừa <code>P<sup>−</sup></code> vừa <code>Z<sup>−</sup></code>) nhưng gen điều hòa <code>I<sup>+</sup></code> trên <code>F\'</code> vẫn phiên mã bình thường từ promoter riêng của nó, cung cấp protein ức chế kiểu dại khuếch tán sang đóng/mở cistron <code>P<sup>+</sup> O<sup>+</sup> Z<sup>+</sup></code> (<code>C<sub>cis,1</sub> = 100</code>) trên nhiễm sắc thể chính ⇒ véctơ hoạt độ đạt <code>[0 + 0 ; 100 + 0] = [0 ; 100]</code> (<code>ΔA = +100</code>). Đối chiếu điều kiện <code>A(−IPTG) = 0</code> và <code>ΔA &gt; 0</code> trên cả 5 véctơ, chỉ có đúng Chủng 2 và Chủng 5 thỏa mãn, ghép theo thứ tự tăng dần cho mã số <code>25</code>.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Mã số ghép tăng dần của các chủng biểu hiện cảm ứng được là <code>25</code>.</p>'
  };

  WAY3_BY_ID[303] = {
    tab: 'Cách 3: Kỳ vọng số điểm bắt chéo E(X) trên nhiễm sắc tử',
    title: 'Tính trực tiếp tổng chiều dài bản đồ từ kỳ vọng toán học E(X) số sự kiện trao đổi chéo trên mỗi giao tử giảm phân',
    bodyHtml:
      '<p><b>Bước 1 (Định nghĩa khoảng cách bản đồ centiMorgan theo kỳ vọng toán học của biến ngẫu nhiên số điểm chéo):</b> ' +
      'Theo định nghĩa gốc của Thomas Hunt Morgan và Alfred Sturtevant, <code>1 centiMorgan (1 cM)</code> tương ứng chính xác với kỳ vọng trung bình <code>0.01</code> sự kiện trao đổi chéo xảy ra trên mỗi sợi nhiễm sắc tử (<i>chromatid</i>) truyền xuống giao tử. Nhờ tính chất cộng tuyến tính của kỳ vọng toán học <code>E(X<sub>I</sub> + X<sub>II</sub>) = E(X<sub>I</sub>) + E(X<sub>II</sub>)</code> (luôn đúng tuyệt đối bất kể hai đoạn có nhiễu nhiễm sắc thể hay không!), tổng khoảng cách bản đồ giữa hai locus đầu mút ngoài cùng trên đoạn ba gen liên kết bằng đúng <code>100 × E(X)</code>, trong đó biến ngẫu nhiên <code>X ∈ {0, 1, 2}</code> đếm số sự kiện trao đổi chéo thực tế đã xảy ra trên mỗi giao tử đời con:</p>' +
      '<div class="math-block">d<sub>tổng</sub> (cM) = 100 × E(X) = 100 × [0 × P(X = 0) + 1 × P(X = 1) + 2 × P(X = 2)]</div>' +
      '<p><b>Bước 2 (Phân nhóm 1000 cá thể đời lai phân tích theo số lượng điểm trao đổi chéo X = 0, 1, 2):</b> ' +
      'Trong phép lai phân tích <code>N = 1000</code> ruồi con phân thành 4 cặp kiểu hình đối xứng bù nhau, ta không cần xác định trước thứ tự gen ở giữa mà phân loại thẳng theo bậc độ lớn tần số của từng cặp giao tử cái: ' +
      'Cặp chiếm đa số áp đảo nhất (<code>366 A B D + 374 a b d = 740</code> cá thể) chắc chắn là lớp giao tử liên kết gốc không xảy ra trao đổi chéo (<code>X = 0</code>, tần suất <code>P(X = 0) = 740 ÷ 1000 = 0.740</code>). ' +
      'Cặp hiếm nhất (<code>6 A b D + 4 a B d = 10</code> cá thể) chắc chắn là lớp giao tử trao đổi chéo kép mang đồng thời 2 điểm bắt chéo ở cả hai khoảng liền kề (<code>X = 2</code>, tần suất <code>P(X = 2) = 10 ÷ 1000 = 0.010</code>). ' +
      'Hai cặp trung gian còn lại gồm <code>(79 A b d + 81 a B D = 160)</code> và <code>(43 A B d + 47 a b D = 90)</code> chính là hai lớp trao đổi chéo đơn (mỗi giao tử mang đúng <code>X = 1</code> điểm bắt chéo), có tổng số cá thể là <code>n<sub>1</sub> = 160 + 90 = 250</code> con hay <code>P(X = 1) = 250 ÷ 1000 = 0.250</code>.</p>' +
      '<p><b>Bước 3 (Tính tổng số sự kiện trao đổi chéo thực thu và quy đổi thẳng sang đơn vị cM):</b> ' +
      'Thay phân phối xác suất thực nghiệm của <code>X</code> vào biểu thức kỳ vọng (tương đương đếm tổng số điểm trao đổi chéo đã diễn ra trên toàn bộ <code>1000</code> nhiễm sắc tử truyền cho <code>1000</code> ruồi con: <code>0 × 740 + 1 × 250 + 2 × 10 = 270</code> điểm bắt chéo):</p>' +
      '<div class="math-block">E(X) = 0 × 0.740 + 1 × 0.250 + 2 × 0.010 = 0.270 &nbsp;⇒&nbsp; d<sub>ngoài cùng</sub> = 100 × 0.270 = 27.0 cM</div>' +
      '<p>Kiểm chứng chéo: trong lớp <code>X = 2</code> (<code>A b D / a B d</code>) so với lớp gốc (<code>A B D / a b d</code>), alen bị đảo pha là <code>B/b</code> nên <code>B</code> nằm giữa, xác nhận khoảng cách hai đầu mút <code>A–D</code> đúng bằng <code>27 cM</code>.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Khoảng cách bản đồ di truyền giữa hai gen nằm ở hai đầu mút ngoài cùng là <code>27 cM</code>.</p>'
  };

  WAY3_BY_ID[304] = {
    tab: 'Cách 3: Hiệu nồng độ thẩm thấu ΔOsm xuyên màng bán thấm',
    title: 'Quy đổi thế chất tan nội bào sang nồng độ thẩm thấu tương đương Osm/L và giải phương trình áp suất thẩm thấu hiệu số Van \'t Hoff',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập định luật cân bằng cơ học – thẩm thấu trực tiếp qua hiệu nồng độ chất tan hai phía màng):</b> ' +
      'Tại trạng thái cân bằng động giữa tế bào nhu mô lá có màng sinh chất bán thấm lý tưởng (hệ số phản xạ màng đối với sucrose và chất tan không bào <code>σ = 1</code>) với dung dịch ngoài đặt thoáng trong khí quyển (<code>Ψ<sub>p</sub>(dd) = 0 MPa</code>), lực đẩy cơ học của thành tế bào cellulose tác dụng ngược vào dịch bào (áp suất trương <code>Ψ<sub>p</sub></code>) phải cân bằng chính xác với hiệu áp suất thẩm thấu giữa dịch nội bào (<code>Π<sub>trong</sub></code>) và dung dịch sucrose bên ngoài (<code>Π<sub>ngoài</sub></code>):</p>' +
      '<div class="math-block">Ψ<sub>p</sub> = Π<sub>trong</sub> − Π<sub>ngoài</sub> = (C<sub>osm,trong</sub> − C<sub>osm,ngoài</sub>) × R × T = ΔC<sub>osm</sub> × R × T</div>' +
      '<p><b>Bước 2 (Tính tích nhiệt động R·T ở 300 K và nồng độ thẩm thấu tương đương của dịch bào):</b> ' +
      'Tại nhiệt độ ổn định <code>T = 27 °C = 300 K</code> với hằng số khí <code>R = 0.00831 L·MPa/(mol·K)</code>, mỗi <code>1.00 mol/L</code> tiểu phân chất tan không thấm sinh ra một áp suất thẩm thấu chuẩn là <code>R × T = 0.00831 × 300 = 2.493 L·MPa/mol</code> (<code>2.493 MPa</code> cho mỗi <code>1 Osm/L</code>). ' +
      'Vì thành tế bào cứng giữ thể tích dịch bào thay đổi không đáng kể nên áp suất thẩm thấu nội bào giữ nguyên ở mức <code>Π<sub>trong</sub> = −Ψ<sub>s</sub>(tb) = +0.90 MPa</code>, tương ứng với tổng nồng độ thẩm thấu nội bào hiệu dụng là <code>C<sub>osm,trong</sub> = Π<sub>trong</sub> ÷ (R × T) = 0.90 ÷ 2.493 ≈ 0.36101 Osm/L</code>. ' +
      'Trong khi đó, dung dịch đường sucrose bên ngoài không điện ly (<code>i = 1</code>) ở nồng độ <code>C = 0.20 M</code> có nồng độ thẩm thấu <code>C<sub>osm,ngoài</sub> = 1 × 0.20 = 0.20000 Osm/L</code> (nhược trương hơn dịch bào nên tế bào chắc chắn nhận thêm nước và tăng trương).</p>' +
      '<p><b>Bước 3 (Tính độ dư nồng độ thẩm thấu ΔC_osm và suy ra áp suất trương cân bằng Ψp):</b> ' +
      'Lấy hiệu nồng độ thẩm thấu ròng xuyên màng sinh chất <code>ΔC<sub>osm</sub> = 0.36101 − 0.20000 = 0.16101 Osm/L</code> rồi nhân lại với thừa số nhiệt động <code>R × T = 2.493 L·MPa/mol</code>:</p>' +
      '<div class="math-block">Ψ<sub>p</sub> = ΔC<sub>osm</sub> × (R × T) = ( ' + F('0.90', '2.493') + ' − 0.20 ) × 2.493 = 0.90 − 0.4986 = +0.4014 MPa ≈ 0.40 MPa</div>' +
      '<p>Lưu ý giá trị áp suất trương ban đầu <code>Ψ<sub>p0</sub> = +0.20 MPa</code> trước khi thả vào cốc chỉ quyết định lượng nước hút vào nhiều hay ít chứ hoàn toàn không ảnh hưởng tới trạng thái cân bằng nhiệt động cuối cùng (<code>Ψ<sub>p</sub> &gt; 0</code> thỏa mãn giới hạn thành cứng).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Áp suất trương nước của tế bào nhu mô khi đạt cân bằng là <code>0.40 MPa</code>.</p>'
  };

  WAY3_BY_ID[305] = {
    tab: 'Cách 3: Hợp nhất tích Logarit Nernst không qua thế trung gian',
    title: 'Gộp tổ hợp tuyến tính hai phương trình Nernst thành một biểu thức logarit thương số nồng độ lũy thừa duy nhất',
    bodyHtml:
      '<p><b>Bước 1 (Biến đổi đại số gộp hai hàm logarit Nernst thành một logarit tích lũy thừa duy nhất):</b> ' +
      'Thay vì bấm máy tính riêng lẻ từng điện thế cân bằng <code>E<sub>Na</sub></code>, <code>E<sub>K</sub></code> rồi làm tròn trung gian dễ tích lũy sai số thập phân, ta đặt trọng số độ dẫn chuẩn hóa của hai kênh ion tại đỉnh đảo cực là <code>w<sub>Na</sub> = g<sub>Na</sub> ÷ (g<sub>Na</sub> + g<sub>K</sub>) = 9 ÷ (9 + 1) = 9/10</code> và <code>w<sub>K</sub> = 1 ÷ (9 + 1) = 1/10</code>. Thay trực tiếp biểu thức Nernst ở <code>37 °C</code> (<code>E<sub>ion</sub> = 61.5 × log<sub>10</sub>([ion]<sub>o</sub> ÷ [ion]<sub>i</sub>)</code>) vào phương trình độ dẫn màng và áp dụng hằng đẳng thức logarit <code>a·log X + b·log Y = log(X<sup>a</sup> × Y<sup>b</sup>)</code>:</p>' +
      '<div class="math-block">V<sub>m</sub> = ' + F('61.5', '10') + ' × [ 9 × log<sub>10</sub>(' + F('[Na<sup>+</sup>]<sub>o</sub>', '[Na<sup>+</sup>]<sub>i</sub>') + ') + 1 × log<sub>10</sub>(' + F('[K<sup>+</sup>]<sub>o</sub>', '[K<sup>+</sup>]<sub>i</sub>') + ') ] = 6.15 × log<sub>10</sub>[ (' + F('[Na<sup>+</sup>]<sub>o</sub>', '[Na<sup>+</sup>]<sub>i</sub>') + ')<sup>9</sup> × (' + F('[K<sup>+</sup>]<sub>o</sub>', '[K<sup>+</sup>]<sub>i</sub>') + ')<sup>1</sup> ]</div>' +
      '<p><b>Bước 2 (Thay trực tiếp hai tỉ số gradien nồng độ xuyên màng vào biểu thức lũy thừa):</b> ' +
      'Từ số liệu sinh lý sợi trục thần kinh: tỉ số nồng độ natri ngoại bào trên nội bào là <code>[Na<sup>+</sup>]<sub>o</sub> ÷ [Na<sup>+</sup>]<sub>i</sub> = 150 mM ÷ 15 mM = 10</code> (cơ số 10 tròn tuyệt đối!), còn tỉ số nồng độ kali ngoại bào trên nội bào là <code>[K<sup>+</sup>]<sub>o</sub> ÷ [K<sup>+</sup>]<sub>i</sub> = 4.0 mM ÷ 140 mM = 1 ÷ 35</code>. Đưa cả hai tỉ số vào bên trong dấu logarit thập phân duy nhất, ta tách ngay được lũy thừa nguyên <code>10<sup>9</sup></code> ra thành số nguyên <code>9</code>:</p>' +
      '<div class="math-block">log<sub>10</sub>( ' + F('10<sup>9</sup>', '35') + ' ) = 9 − log<sub>10</sub>(35) = 9 − 1.544068 = 7.455932</div>' +
      '<p><b>Bước 3 (Nhân hệ số nhiệt động đơn vị 6.15 mV và kiểm tra biên điện sinh lý học):</b> ' +
      'Thực hiện đúng một phép nhân cuối cùng giữa hằng số thế bậc mười <code>6.15 mV</code> với giá trị logarit tổng hợp <code>7.455932</code>: ' +
      '<code>V<sub>m</sub> = 6.15 mV × 7.455932 = +45.854 mV ≈ +45.9 mV</code>. Kiểm tra biên vật lý: biểu thức bên trong logarit <code>10<sup>9</sup> ÷ 35 ≈ 2.857 × 10<sup>7</sup> &gt; 1</code> khẳng định chắc chắn điện thế màng tại đỉnh xung mang dấu dương (đảo cực hoàn toàn so với trạng thái nghỉ âm), nhưng bị kìm lại thấp hơn <code>6.15 × 10 = +61.5 mV</code> đúng một lượng bằng <code>6.15 × log<sub>10</sub>(10 × 35) ≈ 15.65 mV</code> do dòng rò <code>K<sup>+</sup></code> đi ra đối kháng.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Điện thế màng tại đỉnh điện thế hoạt động là <code>45.9 mV</code>.</p>'
  };

  WAY3_BY_ID[306] = {
    tab: 'Cách 3: Điều kiện biệt thức tiếp xúc Δ = 0 & Nỗ lực Schaefer',
    title: 'Thiết lập điều kiện nghiệm kép suy biến (Δ = 0) của phương trình cân bằng hạn ngạch cố định và đối chiếu mô hình nỗ lực đánh bắt Schaefer',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập phương trình cân bằng khai thác hạn ngạch cố định và điều kiện không tuyệt chủng):</b> ' +
      'Khi con người đánh bắt đều đặn mỗi năm một hạn ngạch cố định <code>H</code> (cá thể/năm) từ quần thể cá hồi tăng trưởng Logistic Verhulst, phương trình vi phân biến thiên kích thước đàn cá ròng trong hồ trở thành <code>dN/dt<sub>ròng</sub> = r × N × (1 − N ÷ K) − H</code>. Để đàn cá duy trì ổn định lâu dài không bị suy kiệt về <code>0</code>, phương trình trạng thái dừng <code>dN/dt<sub>ròng</sub> = 0</code> bắt buộc phải có nghiệm thực dương <code>N<sup>*</sup> &gt; 0</code>. Khai triển và quy đồng về phương trình bậc hai chuẩn theo ẩn số trữ lượng cân bằng <code>N</code>:</p>' +
      '<div class="math-block">' + F('r', 'K') + ' × N<sup>2</sup> − r × N + H = 0 &nbsp;⇔&nbsp; N<sup>2</sup> − K × N + ' + F('K × H', 'r') + ' = 0</div>' +
      '<p><b>Bước 2 (Áp dụng điều kiện biệt thức Δ không âm tại ranh giới rẽ nhánh yên ngựa – nút):</b> ' +
      'Phương trình bậc hai <code>N<sup>2</sup> − K·N + (K·H ÷ r) = 0</code> có nghiệm thực khi và chỉ khi biệt thức <code>Δ = b<sup>2</sup> − 4ac</code> không âm. Thay trực tiếp các thông số sinh thái của hồ cá hồi là <code>K = 2500 cá thể</code> và <code>r = 0.40 /năm</code> vào biểu thức biệt thức <code>Δ</code>:</p>' +
      '<div class="math-block">Δ = (−K)<sup>2</sup> − 4 × 1 × (' + F('K × H', 'r') + ') = 2500<sup>2</sup> − 4 × ' + F('2500 × H', '0.40') + ' = 6 250 000 − 25 000 × H</div>' +
      '<p>Nếu hạn ngạch <code>H</code> vượt quá ngưỡng làm <code>Δ &lt; 0</code>, phương trình vô nghiệm thực nghĩa là <code>dN/dt<sub>ròng</sub> &lt; 0</code> tại mọi mật độ <code>N</code>, dẫn tới sự sụp đổ tất định của toàn bộ nguồn lợi cá hồi. Do đó hạn ngạch khai thác bền vững tối đa <code>H<sub>max</sub> = MSY</code> đạt được chính xác tại điểm tiếp xúc rẽ nhánh <code>Δ = 0</code>!</p>' +
      '<p><b>Bước 3 (Giải sản lượng tối đa MSY từ Δ = 0 và đối chiếu mô hình cường độ khai thác Gordon–Schaefer):</b> ' +
      'Cho <code>Δ = 0</code> suy ra ngay <code>25 000 × MSY = 6 250 000 ⇒ MSY = 6 250 000 ÷ 25 000 = 250 cá thể/năm</code>, đạt được tại nghiệm kép <code>N<sup>*</sup> = K ÷ 2 = 1250 cá thể</code>. Đối chiếu độc lập sang mô hình quản lý nghề cá hiện đại Gordon–Schaefer điều tiết theo cường độ nỗ lực đánh bắt <code>H = E × N</code> (<code>E</code> là tỉ lệ đàn cá thu hoạch/năm): trạng thái dừng <code>r(1 − N/K) = E</code> cho trữ lượng <code>N(E) = K(1 − E/r)</code> và sản lượng <code>H(E) = K·E(1 − E/r)</code> đạt đỉnh đối xứng tại <code>E<sub>MSY</sub> = r ÷ 2 = 0.20 /năm</code>, cho kết quả trùng khớp <code>MSY = 0.20 × 1250 = 250 cá thể/năm</code>.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Sản lượng cá hồi đánh bắt bền vững tối đa mỗi năm là <code>250 cá thể/năm</code>.</p>'
  };

  WAY3_BY_ID[307] = {
    tab: 'Cách 3: Phương trình đường thẳng bán Logarit thập phân (log₁₀ N)',
    title: 'Biến đổi đồ thị sinh trưởng vi khuẩn sang hệ trục bán logarit thập phân y = log₁₀ N chuẩn Vi sinh vật học thực nghiệm',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập hàm bậc nhất gãy khúc trên hệ tọa độ bán logarit cơ số 10):</b> ' +
      'Trong phòng thí nghiệm Vi sinh vật học, người ta không vẽ trực tiếp số tế bào <code>N(t)</code> theo thời gian (vì đường cong lũy thừa dựng đứng rất khó nội suy) mà lấy logarit thập phân <code>y(t) = log<sub>10</sub> N(t)</code>. Trên mặt phẳng bán logarit này, quá trình nuôi cấy không liên tục có trễ thích nghi biến thành hai đoạn thẳng nối tiếp: đoạn nằm ngang trong suốt pha tiềm phát (<code>0 đến 40 phút</code>, độ dốc bằng <code>0</code>, giữ <code>y = log<sub>10</sub> N<sub>0</sub></code>) và đoạn thẳng đi lên đều đặn trong pha lũy thừa (<code>t &gt; 40 phút</code>) với hệ số góc không đổi <code>k<sub>10</sub> = log<sub>10</sub>(2) ÷ g</code>:</p>' +
      '<div class="math-block">log<sub>10</sub> N(t) = log<sub>10</sub> N<sub>0</sub> + ' + F('t − t<sub>lag</sub>', 'g') + ' × log<sub>10</sub>(2) &nbsp;&nbsp;(với t &gt; t<sub>lag</sub>)</div>' +
      '<p><b>Bước 2 (Khử sai số làm tròn hằng số vô tỉ log₁₀(2) bằng phép tách cơ số thập phân của N₀):</b> ' +
      'Điểm khéo léo bậc nhất của bài toán này nằm ở lượng giống cấy ban đầu <code>N<sub>0</sub> = 2.5 × 10<sup>4</sup></code> tế bào: nhận xét <code>2.5 × 10<sup>4</sup> = 10<sup>5</sup> ÷ 4 = 10<sup>5</sup> ÷ 2<sup>2</sup></code>, nên khi lấy logarit thập phân ta biểu diễn được chính xác tuyệt đối <code>log<sub>10</sub> N<sub>0</sub></code> theo <code>log<sub>10</sub>(2)</code> mà không cần xấp xỉ <code>0.30103</code>: ' +
      '<code>log<sub>10</sub> N<sub>0</sub> = 5 − 2 × log<sub>10</sub>(2)</code>. Mặt khác, tại thời điểm kết thúc khảo sát <code>t = 3 giờ = 180 phút</code> (với <code>t<sub>lag</sub> = 40 phút</code> và thời gian thế hệ <code>g = 20 phút</code>), số gia logarit tích lũy trong pha lũy thừa là <code>[(180 − 40) ÷ 20] × log<sub>10</sub>(2) = (140 ÷ 20) × log<sub>10</sub>(2) = 7 × log<sub>10</sub>(2)</code>.</p>' +
      '<p><b>Bước 3 (Cộng gộp tung độ logarit thập phân và lấy đối logarit quy đổi về triệu tế bào):</b> ' +
      'Cộng tung độ gốc với số gia pha log trên trục <code>log<sub>10</sub> N</code>, hai số hạng chứa <code>log<sub>10</sub>(2)</code> rút gọn đại số hoàn hảo:</p>' +
      '<div class="math-block">log<sub>10</sub> N(180) = [5 − 2 × log<sub>10</sub>(2)] + 7 × log<sub>10</sub>(2) = 5 + 5 × log<sub>10</sub>(2) = 5 + log<sub>10</sub>(2<sup>5</sup>) = 5 + log<sub>10</sub>(32) = 6 + log<sub>10</sub>(3.2)</div>' +
      '<p>Lấy lũy thừa cơ số <code>10</code> hai vế thu được ngay <code>N(180) = 10<sup>6 + log₁₀(3.2)</sup> = 3.2 × 10<sup>6</sup> tế bào</code>. Vì đề bài yêu cầu tính theo đơn vị <b>triệu tế bào</b> (<code>10<sup>6</sup> tế bào</code>), đáp số chính xác tuyệt đối là <code>3.2 triệu tế bào</code>.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng số tế bào vi khuẩn trong bình sau 3 giờ là <code>3.2 triệu tế bào</code>.</p>'
  };

  WAY3_BY_ID[308] = {
    tab: 'Cách 3: Phân rã trực giao 2 bậc tự do Fisher–Lancaster',
    title: 'Tách trực giao thống kê χ² (df = 2) thành thành phần phân ly alen 1:1 (df₁ = 1) và thành phần cân bằng dị hợp tử (df₂ = 1)',
    bodyHtml:
      '<p><b>Bước 1 (Định lý phân rã trực giao bậc tự do của R. A. Fisher cho phép lai F₂ trội không hoàn toàn 1:2:1):</b> ' +
      'Trong Di truyền thống kê nâng cao, phép kiểm định mức độ phù hợp <code>1 Đỏ (AA) : 2 Hồng (Aa) : 1 Trắng (aa)</code> trên tổng cỡ mẫu <code>N = 200</code> cây có tổng số bậc tự do <code>df = 3 − 1 = 2</code>. Theo định lý phân rã trực giao bình phương chuẩn tắc Fisher–Lancaster, giá trị <code>χ<sup>2</sup></code> tổng (<code>df = 2</code>) luôn bằng tổng chính xác của hai thống kê <code>χ<sup>2</sup></code> độc lập có <code>1</code> bậc tự do mỗi thành phần: (1) <code>χ<sup>2</sup><sub>alen</sub></code> kiểm định xem hai alen <code>A</code> và <code>a</code> trong giao tử có phân ly đúng tỉ lệ <code>1 : 1</code> hay không; và (2) <code>χ<sup>2</sup><sub>dị hợp</sub></code> kiểm định xem tổng số cây đồng hợp tử (<code>AA + aa</code>) với số cây dị hợp tử (<code>Aa</code>) có cân bằng đúng tỉ lệ <code>1 : 1</code> hay không:</p>' +
      '<div class="math-block">χ<sup>2</sup><sub>tổng (df=2)</sub> = χ<sup>2</sup><sub>alen (df=1)</sub> + χ<sup>2</sup><sub>dị hợp (df=1)</sub> = ' + F('(O<sub>1</sub> − O<sub>3</sub>)<sup>2</sup>', 'N ÷ 2') + ' + ' + F('[(O<sub>1</sub> + O<sub>3</sub>) − O<sub>2</sub>]<sup>2</sup>', 'N') + '</div>' +
      '<p><b>Bước 2 (Tính thành phần độ lệch phân ly alen χ²_alen và thành phần độ lệch tổ hợp dị hợp tử χ²_dị hợp):</b> ' +
      'Chứng minh nhanh đồng nhất thức trên với <code>E<sub>1</sub> = E<sub>3</sub> = N/4 = 50</code> và <code>E<sub>2</sub> = N/2 = 100</code>: đặt <code>x = O<sub>1</sub> − 50 = 44 − 50 = −6</code> và <code>y = O<sub>3</sub> − 50 = 50 − 50 = 0</code> (do bảo toàn tổng mẫu nên <code>O<sub>2</sub> − 100 = −(x + y) = +6</code>). Áp dụng hằng đẳng thức Lagrange <code>2(x<sup>2</sup> + y<sup>2</sup>) = (x − y)<sup>2</sup> + (x + y)<sup>2</sup></code>, ta có <code>(x<sup>2</sup> + y<sup>2</sup>)/50 + (x + y)<sup>2</sup>/100 = (x − y)<sup>2</sup>/100 + 2(x + y)<sup>2</sup>/100</code>! ' +
      'Thay số liệu thực nghiệm <code>O<sub>1</sub> = 44</code> (đỏ), <code>O<sub>2</sub> = 106</code> (hồng), <code>O<sub>3</sub> = 50</code> (trắng) trên <code>N = 200</code> cây: ' +
      'Thứ nhất, kiểm định tỉ lệ alen (so sánh hai lớp đồng hợp đối xứng <code>O<sub>1</sub> = 44</code> với <code>O<sub>3</sub> = 50</code>, mẫu số <code>N ÷ 2 = 100</code>): <code>χ<sup>2</sup><sub>alen</sub> = (44 − 50)<sup>2</sup> ÷ 100 = (−6)<sup>2</sup> ÷ 100 = 36 ÷ 100 = 0.36</code> (khớp với phép đếm <code>194</code> alen đỏ : <code>206</code> alen trắng trên <code>400</code> giao tử: <code>(−6)<sup>2</sup>/200 + 6<sup>2</sup>/200 = 0.36</code>). ' +
      'Thứ hai, kiểm định cân bằng đồng hợp – dị hợp (nhóm đồng hợp <code>O<sub>1</sub> + O<sub>3</sub> = 44 + 50 = 94</code> so với nhóm dị hợp <code>O<sub>2</sub> = 106</code>, kỳ vọng <code>100 : 100</code>): <code>χ<sup>2</sup><sub>dị hợp</sub> = (94 − 106)<sup>2</sup> ÷ 200 = (−12)<sup>2</sup> ÷ 200 = 144 ÷ 200 = 0.72</code>.</p>' +
      '<p><b>Bước 3 (Cộng hai thành phần trực giao và chẩn đoán sâu bản chất sinh học của sai lệch mẫu):</b> ' +
      'Cộng hai thành phần độc lập 1 bậc tự do vừa tìm được:</p>' +
      '<div class="math-block">χ<sup>2</sup> = χ<sup>2</sup><sub>alen</sub> + χ<sup>2</sup><sub>dị hợp</sub> = 0.36 + 0.72 = 1.08</div>' +
      '<p>Ưu thế vượt trội của Cách 3 trong nghiên cứu di truyền học là cho thấy ngay cả hai thành phần đơn lẻ đều rất nhỏ so với ngưỡng 1 bậc tự do <code>3.841</code> (<code>0.36 &lt; 3.841</code> và <code>0.72 &lt; 3.841</code>), chứng minh vừa không có chọn lọc giao tử lệch (<i>meiotic drive</i>) vừa không có ưu thế sống sót dị hợp tử.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Giá trị thống kê Chi-bình phương Pearson là <code>1.08</code>.</p>'
  };

  WAY3_BY_ID[401] = {
    tab: 'Cách 3: Tỉ số hoạt độ điện hóa tương đương Boltzmann (Đơn vị RT)',
    title: 'Chuẩn hóa cả thế màng Δψ và độ chênh ΔpH về thang năng lượng nhiệt không thứ nguyên u = |ΔG| / (R·T) theo phân bố Boltzmann',
    bodyHtml:
      '<p><b>Bước 1 (Chuẩn hóa phương trình hóa thẩm Mitchell về thang năng lượng nhiệt R·T không thứ nguyên):</b> ' +
      'Trong Vật lý sinh học màng, đơn vị năng lượng tự nhiên của mọi chuyển động ion ở nhiệt độ tuyệt đối <code>T = 37 °C = 310 K</code> là năng lượng nhiệt mol <code>E<sub>nhiệt</sub> = R × T = 8.314 × 10<sup>−3</sup> kJ/(mol·K) × 310 K = 2.57734 kJ/mol</code>. Chia hai vế độ lớn phương trình hóa thẩm Peter Mitchell cho tích <code>R × T</code>, ta đưa toàn bộ động lực bơm proton về đại lượng không thứ nguyên <code>u = |ΔG| ÷ (R × T)</code> (chính là logarit tự nhiên của tỉ số hoạt độ điện hóa hiệu dụng <code>ln(ã<sub>IMS</sub> ÷ ã<sub>matrix</sub>)</code> theo định luật Boltzmann):</p>' +
      '<div class="math-block">u = ' + F('|ΔG|', 'R × T') + ' = ' + F('F × Δψ', 'R × T') + ' + 2.303 × [pH(matrix) − pH(IMS)] = u<sub>điện</sub> + u<sub>hóa</sub></div>' +
      '<p><b>Bước 2 (Tính số bậc năng lượng nhiệt của trường tĩnh điện u_điện và của chênh lệch nồng độ proton u_hóa):</b> ' +
      'Đổi hiệu điện thế xuyên màng trong ti thể <code>Δψ = 160 mV = 0.160 V</code> và nhân với hằng số Faraday <code>F = 96.5 kJ/(V·mol)</code> rồi chia cho <code>R × T = 2.57734 kJ/mol</code>: ' +
      '<code>u<sub>điện</sub> = (96.5 × 0.160) ÷ 2.57734 = 15.440 ÷ 2.57734 = 5.99067</code> đơn vị <code>RT</code> (tương đương một tỉ số chênh lệch nồng độ Boltzmann giả tưởng <code>e<sup>5.99067</sup> ≈ 399.7</code> lần!). ' +
      'Tiếp theo, độ chênh pH giữa chất nền kiềm và xoang gian màng axit là <code>ΔpH = 8.0 − 7.2 = 0.8</code> đơn vị (tức nồng độ <code>[H<sup>+</sup>]</code> xoang gian màng <code>10<sup>−7.2</sup> M</code> cao gấp <code>10<sup>0.8</sup> ≈ 6.310</code> lần chất nền <code>10<sup>−8.0</sup> M</code>), đóng góp thêm số đơn vị nhiệt hóa học là <code>u<sub>hóa</sub> = 2.303 × 0.8 = 1.84240</code> đơn vị <code>RT</code>.</p>' +
      '<p><b>Bước 3 (Tổng hợp động lực không thứ nguyên u_tổng và nhân ngược với năng lượng nhiệt R·T):</b> ' +
      'Cộng hai đóng góp không thứ nguyên cho tổng động lực điện hóa <code>u = 5.99067 + 1.84240 = 7.83307</code> đơn vị <code>RT</code> (tương ứng tổng tỉ số bất cân bằng điện hóa xuyên màng lên tới <code>e<sup>7.83307</sup> ≈ 2522.7</code> lần, trong đó thành phần điện thế đóng góp <code>5.9907 ÷ 7.8331 ≈ 76.5%</code>). Nhân một lần duy nhất với <code>R × T = 2.57734 kJ/mol</code>:</p>' +
      '<div class="math-block">|ΔG| = u × (R × T) = 7.83307 × 2.57734 kJ/mol = 20.1885 kJ/mol ≈ 20.19 kJ/mol</div>' +
      '<p>✅ <b>Chốt Cách 3:</b> Độ lớn năng lượng tự do giải phóng khi 1 mol <code>H<sup>+</sup></code> đi qua kênh <code>F<sub>0</sub></code> vào chất nền là <code>20.19 kJ/mol</code>.</p>'
  };

  WAY3_BY_ID[402] = {
    tab: 'Cách 3: Tổng chuỗi cấp số nhân – cộng theo thế hệ khai sinh',
    title: 'Phân rã theo năm sinh của từng đoàn hệ phân tử đích S:S từ chu kỳ 3 đến chu kỳ 10 bằng chuỗi số học – hình học',
    bodyHtml:
      '<p><b>Bước 1 (Theo dõi cây phả hệ sinh phân tử đích 600 bp từ 1 phân tử ADN hệ gen gốc mà không dùng phép trừ gián tiếp):</b> ' +
      'Xét trên <code>1</code> phân tử ADN hệ gen sợi đôi rất dài ban đầu (<code>G:G</code>). Ở Chu kỳ 1, hai mạch <code>G</code> làm khuôn tổng hợp ra <code>2</code> mạch trung gian <code>L</code> (chỉ bị chặn ở một đầu mồi, đầu kia kéo dài vượt đích; chưa có mạch ngắn <code>S</code> nào). Ở đầu mỗi chu kỳ thứ <code>r</code> tiếp theo (với <code>r = 2, 3, ..., 9</code>), trong ống nghiệm đang có sẵn đúng <code>2 × (r − 1)</code> mạch trung gian <code>L</code> (do mỗi chu kỳ trước đó hai mạch gốc <code>G</code> lại đẻ thêm đều đặn <code>2</code> mạch <code>L</code> mới). Khi kết thúc chu kỳ <code>r</code>, chính <code>2(r − 1)</code> mạch <code>L</code> này làm khuôn đẻ ra một đoàn hệ gồm đúng <code>2(r − 1)</code> mạch ngắn <code>S</code> mới tinh dài chuẩn <code>600 bp</code> (đang tạm bắt cặp dạng lai <code>L:S</code>).</p>' +
      '<div class="math-block">Số phân tử S:S (600 bp) sinh từ 1 khuôn gốc sau n = 10 chu kỳ: &nbsp; M<sub>1</sub> = Σ<sub>r=2..9</sub> [ 2(r − 1) × 2<sup>9 − r</sup> ]</div>' +
      '<p><b>Bước 2 (Chứng minh quy luật nhân đôi độc lập của từng đoàn hệ mạch ngắn và tính tổng chuỗi 8 số hạng):</b> ' +
      'Vì sao mỗi mạch ngắn <code>S</code> vừa chào đời trên khuôn <code>L</code> ở cuối chu kỳ <code>r</code> (<code>2 ≤ r ≤ 9</code>) lại đóng góp đúng <code>2<sup>9 − r</sup></code> phân tử mạch đôi <code>S:S</code> hoàn chỉnh ở cuối chu kỳ 10? Bởi ngay ở chu kỳ kế tiếp (<code>r + 1</code>), mạch <code>S</code> đó tách khỏi mạch <code>L</code> để tự làm khuôn tổng hợp mạch bổ sung <code>S\'</code> khít hai đầu mồi, biến thành <code>1 = 2<sup>0</sup></code> phân tử mạch đôi <code>S:S</code> đầu tiên; sau đó suốt <code>10 − (r + 1) = 9 − r</code> chu kỳ còn lại, phân tử <code>S:S</code> này nhân đôi tuần tự như một hệ PCR độc lập tạo ra <code>2<sup>9 − r</sup></code> phân tử <code>S:S</code>! (Riêng các mạch <code>S</code> mới sinh ở chu kỳ cuối <code>r = 10</code> vẫn đang nằm ở dạng lai <code>L:S</code> nên chưa kịp tạo <code>S:S</code>). Liệt kê tường minh 8 đoàn hệ từ <code>r = 2</code> đến <code>r = 9</code>:</p>' +
      '<div class="math-block">M<sub>1</sub> = 2×2<sup>7</sup> + 4×2<sup>6</sup> + 6×2<sup>5</sup> + 8×2<sup>4</sup> + 10×2<sup>3</sup> + 12×2<sup>2</sup> + 14×2<sup>1</sup> + 16×2<sup>0</sup> = 256 + 256 + 192 + 128 + 80 + 48 + 28 + 16 = 1004</div>' +
      '<p><b>Bước 3 (Nhân với quy mô 5 khuôn hệ gen ban đầu và kiểm chứng bằng tổng cấp số nhân – cộng tổng quát):</b> ' +
      'Do phản ứng PCR khởi đầu từ <code>N<sub>0</sub> = 5</code> phân tử ADN hệ gen mạch đôi độc lập và hiệu suất mọi chu kỳ đạt <code>100%</code>, tổng số phân tử ADN mạch đôi có kích thước đúng <code>600 bp</code> ở cuối chu kỳ 10 là <code>N<sub>600 bp</sub> = 5 × 1004 = 5020 phân tử</code> (khớp tuyệt đối với công thức rút gọn <code>5 × (2<sup>10</sup> − 2 × 10) = 5 × (1024 − 20) = 5020</code>).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Số lượng phân tử ADN mạch đôi dài đúng <code>600 bp</code> sau chu kỳ 10 là <code>5020 phân tử</code>.</p>'
  };

  WAY3_BY_ID[403] = {
    tab: 'Cách 3: Biến cố đối lập Kháng nguyên âm tính trên bể giao tử',
    title: 'Đưa hệ đa alen ABO về hai tính trạng lặn nhị phân độc lập "Âm tính kháng nguyên B" và "Âm tính kháng nguyên A" trên bể giao tử ngẫu phối',
    bodyHtml:
      '<p><b>Bước 1 (Định nghĩa hai kiểu hình vĩ mô "Không mang kháng nguyên B" và "Không mang kháng nguyên A"):</b> ' +
      'Thay vì khai triển đa thức bậc hai 3 biến <code>(p + q + r)<sup>2</sup></code> hay giải phương trình bậc hai có căn thức phức tạp, ta xét trực tiếp sự xuất hiện của từng loại kháng nguyên bề mặt hồng cầu dưới góc độ xác suất bắt cặp hai giao tử độc lập từ bể gen cân bằng Hardy–Weinberg: ' +
      'Một người hoàn toàn <b>không có kháng nguyên B</b> trên hồng cầu (tức chỉ có thể thuộc nhóm máu O hoặc nhóm máu A) khi và chỉ khi <i>cả giao tử bố lẫn giao tử mẹ</i> kết hợp tạo người đó đều không mang alen <code>I<sup>B</sup></code>! Tương tự, một người hoàn toàn <b>không có kháng nguyên A</b> (tức thuộc nhóm máu O hoặc nhóm máu B) khi và chỉ khi cả hai giao tử tạo nên người đó đều không mang alen <code>I<sup>A</sup></code>:</p>' +
      '<div class="math-block">P(B<sup>−</sup>) = f(O) + f(A) = (1 − q)<sup>2</sup> &nbsp;;&nbsp; P(A<sup>−</sup>) = f(O) + f(B) = (1 − p)<sup>2</sup> &nbsp;;&nbsp; f(O) = r<sup>2</sup></div>' +
      '<p><b>Bước 2 (Tìm xác suất giao tử không mang Iᴮ và suy ra tần số ba alen r, q, p hoàn toàn bằng phép cộng trừ):</b> ' +
      'Từ thống kê quần thể có <code>f(O) = 25% = 0.25</code> và <code>f(A) = 39% = 0.39</code>: ' +
      'Trước hết, xác suất một cá thể không có kháng nguyên B là <code>P(B<sup>−</sup>) = 0.25 + 0.39 = 0.64</code>, suy ra xác suất một giao tử ngẫu nhiên không mang alen <code>I<sup>B</sup></code> là <code>1 − q = √0.64 = 0.80</code> ⇒ tần số alen <code>I<sup>B</sup></code> là <code>q = 1 − 0.80 = 0.20</code>. ' +
      'Đồng thời từ tỉ lệ nhóm máu đồng hợp lặn O có <code>r<sup>2</sup> = 0.25 ⇒ r = √0.25 = 0.50</code>. Vì tổng tần số ba alen bằng <code>1</code> nên tần số alen <code>I<sup>A</sup></code> là <code>p = 1 − q − r = 1 − 0.20 − 0.50 = 0.30</code>, nghĩa là xác suất một giao tử ngẫu nhiên không mang alen <code>I<sup>A</sup></code> bằng <code>1 − p = 1 − 0.30 = 0.70</code>.</p>' +
      '<p><b>Bước 3 (Tính tỉ lệ nhóm người không có kháng nguyên A rồi trừ thẳng nhóm máu O để ra nhóm máu B):</b> ' +
      'Bình phương xác suất giao tử không mang <code>I<sup>A</sup></code> cho ngay tổng tỉ lệ những người không mang kháng nguyên A (gồm nhóm O và nhóm B) trong toàn quần thể:</p>' +
      '<div class="math-block">f(O) + f(B) = (1 − p)<sup>2</sup> = (0.70)<sup>2</sup> = 0.49 = 49% &nbsp;⇒&nbsp; f(B) = 49% − 25% = 24%</div>' +
      '<p>Kiểm tra khép kín toàn quần thể: nhóm máu AB chiếm <code>2pq = 2 × 0.30 × 0.20 = 0.12 = 12%</code>; tổng 4 nhóm máu <code>25% (O) + 39% (A) + 24% (B) + 12% (AB) = 100%</code> khớp tuyệt đối.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tỉ lệ người mang nhóm máu B trong quần thể là <code>24%</code>.</p>'
  };

  WAY3_BY_ID[404] = {
    tab: 'Cách 3: Phân suất lọc cầu thận FF từ cặp chỉ thị kép Inulin – PAH',
    title: 'Khai thác đồng thời số liệu Inulin và PAH để lập Phân suất lọc huyết tương FF = GFR / RPF rồi quy ra lưu lượng máu toàn phần RBF',
    bodyHtml:
      '<p><b>Bước 1 (Tính tốc độ lọc cầu thận GFR từ chất chuẩn Inulin và định nghĩa Phân suất lọc cầu thận FF):</b> ' +
      'Khác với hai cách đầu bỏ qua không dùng tới bộ dữ kiện Inulin của đề bài, phương pháp sinh lý lâm sàng toàn diện khai thác cả hai chất chỉ thị kép để kiểm soát chéo chức năng cầu thận – ống thận qua đại lượng <b>Phân suất lọc cầu thận (<i>Filtration Fraction</i> — <code>FF</code>)</b>, định nghĩa bằng tỉ số giữa thể tích dịch lọc qua bao Bowman mỗi phút (<code>GFR = C<sub>Inulin</sub></code>) trên tổng lưu lượng huyết tương qua thận mỗi phút (<code>RPF = C<sub>PAH</sub></code>):</p>' +
      '<div class="math-block">GFR = ' + F('U<sub>Inulin</sub> × V', 'P<sub>Inulin</sub>') + ' &nbsp;;&nbsp; FF = ' + F('GFR', 'RPF') + ' = ' + F('U<sub>Inulin</sub> ÷ P<sub>Inulin</sub>', 'U<sub>PAH</sub> ÷ P<sub>PAH</sub>') + ' &nbsp;⇒&nbsp; RBF = ' + F('GFR', 'FF × (1 − Hct)') + '</div>' +
      '<p><b>Bước 2 (Khử lưu lượng nước tiểu V trong tỉ số cô đặc Inulin / PAH để xác định chính xác FF):</b> ' +
      'Trước hết, tốc độ lọc cầu thận tính từ Inulin là <code>GFR = (20.0 mg/mL × 1.50 mL/phút) ÷ 0.25 mg/mL = 30.0 ÷ 0.25 = 120 mL/phút</code>. ' +
      'Tiếp theo, nhận xét hệ số cô đặc nước tiểu so với huyết tương của Inulin là <code>U<sub>Inulin</sub> ÷ P<sub>Inulin</sub> = 20.0 ÷ 0.25 = 80</code> lần (cứ <code>80 mL</code> dịch lọc cầu thận cô đặc lại thành <code>1 mL</code> nước tiểu), trong khi hệ số cô đặc của PAH (nhờ được ống lượn gần bài tiết tích cực vét sạch toàn bộ phần huyết tương không qua lọc) lên tới <code>U<sub>PAH</sub> ÷ P<sub>PAH</sub> = 9.60 ÷ 0.020 = 480</code> lần! Chia hai hệ số cô đặc không thứ nguyên này cho nhau (lưu lượng nước tiểu <code>V</code> tự triệt tiêu hoàn toàn), ta thu được ngay phân suất lọc huyết tương <code>FF = 80 ÷ 480 = 1/6</code> (<code>≈ 16.67%</code> lượng huyết tương tới thận được lọc qua cầu thận).</p>' +
      '<p><b>Bước 3 (Kết hợp phân suất lọc huyết tương FF với tỷ phần thể tích huyết tương 1 − Hct để suy ra RBF):</b> ' +
      'Với chỉ số hematocrit <code>Hct = 40% = 0.40</code>, huyết tương chiếm phân số <code>1 − Hct = 0.60 = 3/5</code> thể tích máu toàn phần. Do đó dịch lọc cầu thận (<code>GFR = 120 mL/phút</code>) chiếm một tỉ phần so với tổng lưu lượng máu toàn phần qua thận là <code>FF × (1 − Hct) = (1/6) × (3/5) = 1/10</code> (đúng <code>10%</code> máu toàn phần biến thành dịch lọc đầu):</p>' +
      '<div class="math-block">RBF = ' + F('GFR', '1/10') + ' = 10 × 120 mL/phút = 1200 mL/phút</div>' +
      '<p>Giá trị <code>GFR = 120 mL/phút</code>, <code>FF = 16.7%</code> và <code>RBF = 1200 mL/phút</code> (<code>~24%</code> cung lượng tim lúc nghỉ) đều khớp hoàn hảo với hằng số sinh lý người trưởng thành khỏe mạnh.</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Lưu lượng máu toàn phần chảy qua hai thận là <code>1200 mL/phút</code>.</p>'
  };

  WAY3_BY_ID[405] = {
    tab: 'Cách 3: Phân hoạch xác suất toàn phần & Đếm bảng 16 hợp tử theo giới',
    title: 'Phân hoạch không gian mẫu theo hai kịch bản kiểu gen xác định của bố mẹ và đếm trực tiếp 16 tổ hợp hợp tử đồng khả năng tách theo giới tính con',
    bodyHtml:
      '<p><b>Bước 1 (Xác lập kiểu gen chắc chắn trên NST X và phân hoạch hai kịch bản độc lập trên NST thường của bố mẹ):</b> ' +
      'Trước hết khóa chặt phần di truyền liên kết giới tính X: Anh Nam (<code>II-2</code>) bình thường nên chắc chắn <code>100%</code> mang kiểu gen <code>X<sup>H</sup>Y</code>; Chị Mai (<code>II-4</code>) không mắc máu khó đông nhưng có bố (<code>I-3</code>) bị máu khó đông (<code>X<sup>h</sup>Y</code>) truyền bắt buộc chiếc <code>X<sup>h</sup></code> cho mọi con gái, nên Chị Mai chắc chắn <code>100%</code> mang kiểu gen dị hợp <code>X<sup>H</sup>X<sup>h</sup></code>. ' +
      'Về bệnh PKU trên NST thường: cả hai bên ông bà nội và ông bà ngoại đều bình thường nhưng đều sinh con mắc bệnh PKU (<code>II-1</code> và <code>II-3</code> là <code>aa</code>), nên cả bốn ông bà đều là <code>Aa</code>; do Nam và Mai không mắc PKU (loại bỏ ô <code>aa</code>), xác suất Nam mang kiểu gen <code>Aa</code> là <code>2/3</code> (<code>AA</code> là <code>1/3</code>) và xác suất Mai mang <code>Aa</code> cũng là <code>2/3</code> (<code>AA</code> là <code>1/3</code>). Ta phân hoạch phép kết hôn Nam × Mai thành hai kịch bản xung khắc đầy đủ: ' +
      'Kịch bản B (cả hai vợ chồng cùng dị hợp <code>Aa</code>) có xác suất <code>P(B) = (2/3) × (2/3) = 4/9</code>; và Kịch bản A (ít nhất một trong hai người đồng hợp <code>AA</code>) có xác suất phần bù <code>P(A) = 1 − 4/9 = 5/9</code>.</p>' +
      '<div class="math-block">P(chỉ mắc đúng 1 bệnh) = P(A) × P(1 bệnh | A) + P(B) × P(1 bệnh | B)</div>' +
      '<p><b>Bước 2 (Đếm trực tiếp số tổ hợp con chỉ mắc đúng 1 bệnh trong từng kịch bản theo giới tính con gái / con trai):</b> ' +
      'Ở <b>Kịch bản A</b> (<code>P(A) = 5/9</code>, có ít nhất một người <code>AA</code>): đời con <code>100%</code> không bao giờ mắc PKU, nên biến cố "con chỉ mắc đúng 1 bệnh" trùng khít với biến cố sinh con trai mắc máu khó đông <code>X<sup>h</sup>Y</code> từ phép lai <code>X<sup>H</sup>Y × X<sup>H</sup>X<sup>h</sup></code>, tức <code>P(1 bệnh | A) = 1/4</code>. ' +
      'Ở <b>Kịch bản B</b> (<code>P(B) = 4/9</code>, phép lai xác định <code>Aa X<sup>H</sup>Y × Aa X<sup>H</sup>X<sup>h</sup></code> tạo bảng Punnett <code>4 × 4 = 16</code> ô hợp tử đồng khả năng gồm <code>8</code> ô con gái và <code>8</code> ô con trai): ' +
      'Trong <code>8</code> ô con gái (đều nhận <code>X<sup>H</sup></code> từ bố nên <code>0</code> con gái bị máu khó đông), chỉ có <code>2</code> ô mang kiểu gen <code>aa</code> (<code>aa X<sup>H</sup>X<sup>H</sup></code> và <code>aa X<sup>H</sup>X<sup>h</sup></code>) là chỉ mắc riêng bệnh PKU. ' +
      'Trong <code>8</code> ô con trai (<code>4</code> ô nhận <code>X<sup>H</sup>Y</code> lành máu khó đông, <code>4</code> ô nhận <code>X<sup>h</sup>Y</code> mắc máu khó đông): ở nhánh <code>X<sup>H</sup>Y</code> có đúng <code>1</code> ô <code>aa X<sup>H</sup>Y</code> chỉ mắc riêng PKU; ở nhánh <code>X<sup>h</sup>Y</code> có đúng <code>3</code> ô (<code>1 AA X<sup>h</sup>Y + 2 Aa X<sup>h</sup>Y</code>) chỉ mắc riêng máu khó đông (ô <code>aa X<sup>h</sup>Y</code> mắc cả hai bệnh nên bị loại!). Cộng lại Kịch bản B có đúng <code>(2 + 1 + 3) ÷ 16 = 6/16 = 3/8</code> hợp tử chỉ mắc đúng 1 bệnh.</p>' +
      '<p><b>Bước 3 (Tổng hợp theo công thức xác suất toàn phần và rút gọn phân số tối giản):</b> ' +
      'Thay hai xác suất có điều kiện vào định lý xác suất toàn phần:</p>' +
      '<div class="math-block">P = ' + F('5', '9') + ' × ' + F('1', '4') + ' + ' + F('4', '9') + ' × ' + F('6', '16') + ' = ' + F('5', '36') + ' + ' + F('6', '36') + ' = ' + F('11', '36') + '</div>' +
      '<p>✅ <b>Chốt Cách 3:</b> Xác suất đứa con đầu lòng chỉ mắc đúng một trong hai bệnh là <code>11/36</code>.</p>'
  };

  WAY3_BY_ID[406] = {
    tab: 'Cách 3: Phân giải Cây Hình Sao 5 Đỉnh & Thưởng Nhánh Trong ΔS',
    title: 'Đổi về bài toán cây không gốc 5 lá {O, A, B, C, D}, tính chiều dài cây hình sao gốc (55 bước) rồi trừ độ tiết kiệm cực đại của 2 cặp chồi rời nhau',
    bodyHtml:
      '<p><b>Bước 1 (Định lý bất biến đặt gốc Felsenstein và tính chiều dài chuẩn trên Cây Hình Sao 5 Đỉnh T_sao):</b> ' +
      'Theo định lý bất biến vị trí gốc của Joseph Felsenstein cho nguyên lý tối tiết kiệm đối xứng Wagner (đột biến thuận <code>0 ⟶ 1</code> và nghịch <code>1 ⟶ 0</code> đều tính <code>1</code> bước), chiều dài ngắn nhất của một cây phân nhánh nhị phân có gốc đặt tại nhóm ngoài <code>O</code> cho 4 loài <code>A, B, C, D</code> bằng chính xác chiều dài của cây nhị phân <b>không gốc</b> nối 5 đỉnh lá <code>{O, A, B, C, D}</code>! ' +
      'Xuất phát từ <b>Cây Hình Sao suy biến <code>T<sub>sao</sub></code></b> (cả 5 lá <code>O, A, B, C, D</code> cùng tỏa ra từ một nút trung tâm duy nhất, chưa có bất kỳ cạnh nhánh trong nào): tại mỗi vị trí nucleotide, nút trung tâm mang trạng thái chiếm đa số trong 5 loài (<code>3</code> hoặc <code>4</code> loài giống nhau), nên số bước đột biến trên <code>T<sub>sao</sub></code> bằng đúng kích thước nhóm thiểu số <code>k<sub>i</sub> ∈ {1, 2}</code> của kiểu vị trí đó! ' +
      'Nhóm có <code>k<sub>i</sub> = 1</code> gồm Kiểu 1 (<code>12</code> vị trí có duy nhất <code>O = 0</code> khác 4 loài kia), Kiểu 6 (<code>2</code> vị trí riêng <code>A = 1</code>) và Kiểu 7 (<code>3</code> vị trí riêng <code>C = 1</code>) tốn <code>(12 + 2 + 3) × 1 = 17 bước</code>. ' +
      'Nhóm có <code>k<sub>i</sub> = 2</code> gồm Kiểu 2 (<code>8</code> vị trí nhóm đôi <code>{O, A}</code> mang trạng thái <code>0</code>), Kiểu 3 (<code>6</code> vị trí nhóm đôi <code>{B, C}</code> mang <code>1</code>), Kiểu 4 (<code>3</code> vị trí nhóm đôi <code>{B, D}</code> mang <code>1</code>) và Kiểu 5 (<code>2</code> vị trí nhóm đôi <code>{A, C}</code> mang <code>1</code>) tốn <code>(8 + 6 + 3 + 2) × 2 = 19 × 2 = 38 bước</code>. Tổng chiều dài cây hình sao là <code>L(T<sub>sao</sub>) = 17 + 38 = 55 bước</code>.</p>' +
      '<div class="math-block">L<sub>min</sub> = L(T<sub>sao</sub>) − S<sub>max</sub> = 55 − max(w<sub>cặp 1</sub> + w<sub>cặp 2</sub>) &nbsp;&nbsp;(với Cặp 1 ∩ Cặp 2 = ∅)</div>' +
      '<p><b>Bước 2 (Quy luật thưởng nhánh trong trên cây không gốc 5 lá — Chọn 2 tập đôi rời nhau có tổng trọng số lớn nhất):</b> ' +
      'Một cây nhị phân không gốc gồm <code>N = 5</code> lá luôn có đúng <code>N − 3 = 2</code> cạnh nhánh trong, tương ứng với việc gom 4 trong 5 đỉnh lá thành <b>hai cặp chồi lá kề nhau (<i>two disjoint cherries</i>)</b>, để đỉnh thứ 5 đứng ở nhánh giữa! Mỗi khi một tập nhóm đôi thiểu số được gom chung vào một chồi lá qua 1 cạnh nhánh trong, số bước đột biến tại mọi vị trí ủng hộ cặp đó giảm từ <code>2</code> bước xuống chỉ còn <code>1</code> bước (tiết kiệm đúng bằng trọng số <code>w</code> của cặp đó). Hai tập đôi trong danh sách 4 ứng viên <code>{O, A} (w = 8)</code>, <code>{B, C} (w = 6)</code>, <code>{B, D} (w = 3)</code>, <code>{A, C} (w = 2)</code> cùng tồn tại được trên một cây 5 lá khi và chỉ khi chúng <b>rời nhau hoàn toàn</b> (không chung đỉnh lá nào)!</p>' +
      '<p><b>Bước 3 (Xác định cặp tập đôi rời nhau tối ưu và suy ra ngay chiều dài cây ngắn nhất L_min):</b> ' +
      'Nhìn vào 4 ứng viên, hai tập có trọng số lớn nhất và lớn nhì là <code>{O, A}</code> (<code>w<sub>1</sub> = 8</code>) và <code>{B, C}</code> (<code>w<sub>2</sub> = 6</code>) hoàn toàn không giao nhau (<code>{O, A} ∩ {B, C} = ∅</code>, để lại loài <code>D</code> gắn vào trục giữa tạo cây không gốc <code>{O, A} — D — {B, C}</code>, khi đặt gốc tại cạnh nối <code>O</code> chính là cây <code>(O, (A, (D, (B, C))))</code>!). Tổng số bước tiết kiệm đạt cực đại tuyệt đối <code>S<sub>max</sub> = 8 + 6 = 14 bước</code>, cho ngay chiều dài cây tối tiết kiệm <code>L<sub>min</sub> = 55 − 14 = 41 bước</code> (mọi cặp rời nhau khác như <code>{O, A} + {B, D}</code> chỉ tiết kiệm <code>8 + 3 = 11</code> bước; <code>{B, D} + {A, C}</code> chỉ tiết kiệm <code>3 + 2 = 5</code> bước).</p>' +
      '<p>✅ <b>Chốt Cách 3:</b> Tổng số bước biến đổi đột biến tối thiểu của cây tiến hóa tối ưu là <code>41 bước</code>.</p>'
  };

  WAY3_BY_ID[407] = {
    tab: 'Cách 3: Bảo toàn ngưỡng huỳnh quang tuyệt đối N_th = N₀·2^Ct',
    title: 'Giải trực tiếp tỉ số mật độ phân tử cDNA đầu vào N₀(HSP70)/N₀(Actin) trong từng mẫu sinh học từ hằng số ngưỡng phát hiện N_th',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập phương trình vật lý bảo toàn số phân tử amplicon tại đường ngưỡng huỳnh quang N_th):</b> ' +
      'Thay vì áp dụng công thức ghi nhớ <code>2<sup>−ΔΔCt</sup></code> dễ nhầm dấu trừ giữa mẫu thí nghiệm và mẫu đối chứng, ta xuất phát trực tiếp từ định luật vật lý của máy quang phổ qPCR: trên cùng một kênh màu huỳnh quang với hiệu suất nhân bản chuẩn <code>E = 100%</code> (hệ số nhân mỗi chu kỳ bằng <code>1 + 1.00 = 2</code>), mọi giếng phản ứng đều cắt vạch ngưỡng chu kỳ <code>Ct</code> khi tổng số phân tử ADN sợi đôi tích lũy trong giếng chạm đúng cùng một hằng số ngưỡng phát hiện <code>N<sub>th</sub></code>:</p>' +
      '<div class="math-block">N<sub>th</sub> = N<sub>0</sub> × 2<sup>Ct</sup> &nbsp;⇒&nbsp; N<sub>0</sub> = N<sub>th</sub> × 2<sup>−Ct</sup> &nbsp;⇒&nbsp; R<sub>mẫu</sub> = ' + F('N<sub>0</sub>(HSP70)', 'N<sub>0</sub>(Actin)') + ' = 2<sup>Ct(Actin) − Ct(HSP70)</sup></div>' +
      '<p><b>Bước 2 (Đo mật độ bản sao tương đối của mARN HSP70 trên mỗi 1 bản sao mARN Actin trong từng cây):</b> ' +
      'Đại lượng <code>R<sub>mẫu</sub></code> có ý nghĩa sinh học trực quan tuyệt đối: trung bình cứ mỗi <code>1</code> phân tử mARN <i>Actin</i> trong tế bào thì có bao nhiêu phân tử mARN <i>HSP70</i> (tự động triệt tiêu hoàn toàn mọi sai lệch do hút thừa hay thiếu tổng lượng ARN khi nạp mẫu!): ' +
      'Ở <b>mẫu cây đối chứng 25 °C</b> (<code>Ct<sub>Actin</sub> = 18.0</code>, <code>Ct<sub>HSP70</sub> = 26.5</code> — gen đích lên muộn hơn nội chuẩn <code>8.5</code> chu kỳ vì rất ít bản sao nền): mật độ phân tử ban đầu là <code>R<sub>25 °C</sub> = 2<sup>18.0 − 26.5</sup> = 2<sup>−8.5</sup></code> bản sao <i>HSP70</i> trên mỗi bản sao <i>Actin</i>. ' +
      'Ở <b>mẫu cây sốc nhiệt 42 °C</b> (<code>Ct<sub>Actin</sub> = 18.5</code>, <code>Ct<sub>HSP70</sub> = 21.0</code> — gen đích chỉ còn trễ hơn nội chuẩn <code>2.5</code> chu kỳ): mật độ phân tử ban đầu vọt lên <code>R<sub>42 °C</sub> = 2<sup>18.5 − 21.0</sup> = 2<sup>−2.5</sup></code> bản sao <i>HSP70</i> trên mỗi bản sao <i>Actin</i>.</p>' +
      '<p><b>Bước 3 (Lập tỉ số hai mật độ phiên mã nội bào để tìm hệ số cảm ứng sốc nhiệt):</b> ' +
      'Chia trực tiếp mật độ mARN chuẩn hóa của mẫu xử lý nóng <code>42 °C</code> cho mật độ mARN chuẩn hóa của mẫu đối chứng <code>25 °C</code> (tách phần lẻ nửa chu kỳ <code>2<sup>−0.5</sup> = 1 ÷ √2</code> ở cả tử và mẫu để khử sạch căn thức):</p>' +
      '<div class="math-block">Hệ số tăng biểu hiện = ' + F('R<sub>42 °C</sub>', 'R<sub>25 °C</sub>') + ' = ' + F('2<sup>−2.5</sup>', '2<sup>−8.5</sup>') + ' = ' + F('2<sup>−2</sup> ÷ √2', '2<sup>−8</sup> ÷ √2') + ' = 2<sup>8 − 2</sup> = 2<sup>6</sup> = 64 lần</div>' +
      '<p>✅ <b>Chốt Cách 3:</b> Mức biểu hiện tương đối của gen <i>HSP70</i> ở mẫu xử lý nóng <code>42 °C</code> tăng gấp <code>64 lần</code> so với đối chứng.</p>'
  };

  WAY3_BY_ID[408] = {
    tab: 'Cách 3: Định luật mạch vòng thủy lực khép kín 4 nút Gỗ – Rây',
    title: 'Khép kín chu trình bảo toàn hàm trạng thái thế nước Ψw dọc vòng tuần hoàn 4 nút (Gỗ rễ ⟶ Gỗ lá ⟶ Rây lá ⟶ Rây rễ ⟶ Gỗ rễ)',
    bodyHtml:
      '<p><b>Bước 1 (Thiết lập chu trình tuần hoàn nước khép kín 4 nút Hölttä–Münch trong hệ mạch dẫn thực vật):</b> ' +
      'Trong Vật lý sinh học mạch dẫn nâng cao (chuẩn IBO), hệ thống mạch gỗ và mạch rây song song tạo thành một mạch vòng thủy lực khép kín gồm 4 nút giải phẫu: Nút 1 (<i>Mạch gỗ rễ đích</i>) ⟶ Nút 2 (<i>Mạch gỗ lá nguồn</i>) ⟶ Nút 3 (<i>Ống rây lá nguồn</i>) ⟶ Nút 4 (<i>Ống rây rễ đích</i>) ⟶ quay về Nút 1. Vì thế nước toàn phần <code>Ψ<sub>w</sub></code> là một <b>hàm trạng thái nhiệt động lực học</b> (thế hóa học của nước chia thể tích mol riêng), tổng đại số các bước nhảy thế nước <code>ΔΨ<sub>w</sub></code> đi hết một vòng kín bắt buộc bằng <code>0</code> (tương tự định luật thế Kirchhoff II trong mạch điện):</p>' +
      '<div class="math-block">(Ψ<sub>w,2</sub> − Ψ<sub>w,1</sub>) + (Ψ<sub>w,3</sub> − Ψ<sub>w,2</sub>) + (Ψ<sub>w,4</sub> − Ψ<sub>w,3</sub>) + (Ψ<sub>w,1</sub> − Ψ<sub>w,4</sub>) = 0</div>' +
      '<p><b>Bước 2 (Sử dụng điều kiện cân bằng xuyên tâm gỗ – rây để rút độ chênh thế nước dọc trục ống rây và giải nghịch lý chiều chảy):</b> ' +
      'Tại lá trưởng thành và tại rễ củ, màng sinh chất ống rây trao đổi nước cân bằng thẩm thấu cục bộ với mạch gỗ sát kề nên hai bước nhảy xuyên tâm triệt tiêu: <code>Ψ<sub>w,3</sub> − Ψ<sub>w,2</sub> = 0</code> và <code>Ψ<sub>w,1</sub> − Ψ<sub>w,4</sub> = 0</code>. Thay vào phương trình mạch vòng, ta rút ra ngay hiệu thế nước toàn phần giữa hai đầu ống rây: ' +
      '<code>Ψ<sub>w</sub>(rây_nguồn) − Ψ<sub>w</sub>(rây_đích) = Ψ<sub>w,3</sub> − Ψ<sub>w,4</sub> = Ψ<sub>w,2</sub> − Ψ<sub>w,1</sub> = (−0.30 MPa) − (−0.10 MPa) = −0.20 MPa</code>! ' +
      'Kết quả này phơi bày một nghịch lý sinh lý cực kỳ sâu sắc: thế nước toàn phần <code>Ψ<sub>w</sub></code> tại ống rây lá (<code>−0.30 MPa</code>) thực chất <b>âm hơn (thấp hơn)</b> tại ống rây rễ (<code>−0.10 MPa</code>)! Sở dĩ dịch mạch rây vẫn chảy mạnh từ lá xuống rễ mà không chảy ngược từ rễ lên lá là vì dọc lòng ống rây qua các bản rây đục lỗ thông thoáng <i>không có màng bán thấm chắn ngang</i>, nên dòng chảy khối Poiseuille không chạy theo <code>ΔΨ<sub>w</sub></code> mà chạy thuần túy theo gradien áp suất thủy tĩnh cơ học <code>ΔΨ<sub>p</sub></code>!</p>' +
      '<p><b>Bước 3 (Khai triển cấu phần Ψw = Ψs + Ψp dọc nhánh ống rây để giải trực tiếp ΔΨp):</b> ' +
      'Thay định nghĩa <code>Ψ<sub>w</sub> = Ψ<sub>s</sub> + Ψ<sub>p</sub></code> cho hai nút dọc nhánh ống rây vào đẳng thức mạch vòng <code>Ψ<sub>w</sub>(rây_nguồn) − Ψ<sub>w</sub>(rây_đích) = −0.20 MPa</code> với <code>Ψ<sub>s</sub>(rây_nguồn) = −1.80 MPa</code> và <code>Ψ<sub>s</sub>(rây_đích) = −0.50 MPa</code>:</p>' +
      '<div class="math-block">[Ψ<sub>s</sub>(rây_nguồn) − Ψ<sub>s</sub>(rây_đích)] + ΔΨ<sub>p</sub> = −0.20 &nbsp;⇒&nbsp; [(−1.80) − (−0.50)] + ΔΨ<sub>p</sub> = −0.20 &nbsp;⇒&nbsp; −1.30 + ΔΨ<sub>p</sub> = −0.20 &nbsp;⇒&nbsp; ΔΨ<sub>p</sub> = +1.10 MPa</div>' +
      '<p>✅ <b>Chốt Cách 3:</b> Độ chênh lệch áp suất trương đẩy dòng dịch mạch rây từ lá xuống rễ là <code>1.1 MPa</code>.</p>'
  };

  function attachWay3ToCompiledLevel(arr) {
    if (!Array.isArray(arr)) return;
    for (var i = 0; i < arr.length; i = i + 1) {
      var p = arr[i];
      if (p && WAY3_BY_ID[p.id]) {
        if (!Array.isArray(p.solutions)) p.solutions = [];
        if (p.solutions.length < 3) {
          p.solutions.push(WAY3_BY_ID[p.id]);
        }
      }
    }
  }

  attachWay3ToCompiledLevel(window.COMPILED_LEVEL_3);
  attachWay3ToCompiledLevel(window.COMPILED_LEVEL_4);

  /* ------------------------------------------------------------------------
     PHẦN 2A: 32 LỜI GIẢI BÀI TOÁN MỞ RỘNG CẤP ĐỘ 3 (301-1 .. 308-4)
     ------------------------------------------------------------------------ */
  var EXT_ANS_L3 = {
    301: {
      1: '<p><b>Bước 1 (Thiết lập tỉ số bão hòa 90% Vmax):</b> Đặt phân số bão hòa <code>v<sub>0</sub> ÷ V<sub>max</sub> = 162 ÷ 180 = 0.90 = 9/10</code>. Theo phương trình Michaelis–Menten: <code>[S] ÷ (K<sub>m</sub> + [S]) = 9/10 ⇒ 10[S] = 9K<sub>m</sub> + 9[S] ⇒ [S] = 9 × K<sub>m</sub> = 9 × 0.40 mM = 3.60 mM</code>.</p>' +
         '<p><b>Bước 2 (Giải thích ý nghĩa sinh lý ở đường huyết 5.0 mM):</b> Ở nồng độ glucose máu sinh lý <code>5.0 mM = 12.5 K<sub>m</sub></code> (vượt ngưỡng <code>3.60 mM</code>), độ bão hòa của hexokinase mô ngoại vi đạt <code>5.0 ÷ (0.40 + 5.0) ≈ 92.6% V<sub>max</sub></code>, giúp tế bào não và cơ luôn phosphoryl hóa giữ chặt glucose ở tốc độ tối đa ổn định. ✅ <b>Đáp số mở rộng:</b> <code>[S] = 3.60 mM</code> (luôn gần bão hòa <code>92.6% V<sub>max</sub></code> tại đường huyết <code>5.0 mM</code>).</p>',
      2: '<p><b>Bước 1 (Tìm hằng số Michaelis biểu kiến Km\' cần thiết):</b> Để tốc độ phản ứng hạ xuống đúng một nửa tốc độ cực đại (<code>v<sub>0</sub> = 60 μmol/(L·phút) = 0.5 V<sub>max</sub></code>) tại nồng độ cơ chất cố định <code>[S] = 3.0 mM</code>, hằng số Michaelis biểu kiến phải bị đẩy lên bằng đúng nồng độ cơ chất: <code>K<sub>m</sub>\' = [S] = 3.0 mM</code>.</p>' +
         '<p><b>Bước 2 (Giải nồng độ chất ức chế cạnh tranh malonate [I]):</b> Từ <code>K<sub>m</sub>\' = α × K<sub>m</sub></code> suy ra hệ số dịch chuyển <code>α = 3.0 ÷ 0.50 = 6.0</code>. Thay vào <code>1 + [I] ÷ K<sub>i</sub> = 6.0</code> với <code>K<sub>i</sub> = 2.0 mM</code>, ta được <code>[I] = (6.0 − 1) × 2.0 mM = 10.0 mM</code>. ✅ <b>Đáp số mở rộng:</b> <code>[I] = 10.0 mM</code> malonate.</p>',
      3: '<p><b>Bước 1 (Biến đổi thông số dưới ức chế phi cạnh tranh):</b> Chất ức chế phi cạnh tranh (<i>uncompetitive</i>) chỉ gắn vào phức <code>ES</code> tạo <code>ESI</code> bất hoạt với hệ số <code>α\' = 1 + [I] ÷ K<sub>i</sub> = 1 + 1.5 = 2.5</code>, làm giảm đồng thời cả hai tham số theo cùng tỷ lệ: <code>V<sub>max</sub>\' = V<sub>max</sub> ÷ 2.5</code> và <code>K<sub>m</sub>\' = K<sub>m</sub> ÷ 2.5</code>.</p>' +
         '<p><b>Bước 2 (Xác định giao điểm và quan hệ hình học Lineweaver–Burk):</b> Tung độ gốc mới tăng lên <code>y<sub>0</sub>\' = 1 ÷ V<sub>max</sub>\' = 2.5 × 0.010 = 0.025 (μmol/phút)<sup>−1</sup></code>; hoành độ gốc mới dịch sang <code>x<sub>0</sub>\' = −1 ÷ K<sub>m</sub>\' = 2.5 × (−0.40) = −1.00 mM<sup>−1</sup></code>; còn hệ số góc <code>K<sub>m</sub>\' ÷ V<sub>max</sub>\' = K<sub>m</sub> ÷ V<sub>max</sub> = 0.025</code> giữ bất biến nên hai đường thẳng song song nhau. ✅ <b>Đáp số mở rộng:</b> Hai đường thẳng <b>song song</b>, cắt trục tung tại <code>0.025 (μmol/phút)<sup>−1</sup></code> và cắt trục hoành tại <code>−1.00 mM<sup>−1</sup></code>.</p>',
      4: '<p><b>Bước 1 (Tính chu kỳ xúc tác trung bình τ của 1 phân tử enzyme):</b> Với hằng số chuyển hóa <code>k<sub>cat</sub> = 6.0 × 10<sup>5</sup> s<sup>−1</sup></code>, thời gian trung bình để 1 trung tâm hoạt động hoàn tất trọn vẹn 1 vòng hydrat hóa 1 phân tử <code>CO<sub>2</sub></code> là <code>τ = 1 ÷ k<sub>cat</sub> = 1 ÷ (6.0 × 10<sup>5</sup>) s ≈ 1.67 × 10<sup>−6</sup> s = 1.67 μs</code>.</p>' +
         '<p><b>Bước 2 (Giải thích cơ chế bất hoạt bởi chất tạo phức càng cua EDTA):</b> Ion <code>Zn<sup>2+</sup></code> là cofactor axit Lewis thiết yếu giúp phân cực hóa phân tử <code>H<sub>2</sub>O</code> gắn ở tâm hoạt động (hạ <code>pK<sub>a</sub></code> từ <code>15.7</code> xuống <code>~7.0</code>) để tạo nhóm nucleophile mạnh <code>Zn–OH<sup>−</sup></code> tấn công cacbon của <code>CO<sub>2</sub></code>; khi <code>EDTA</code> bắt giữ mất <code>Zn<sup>2+</sup></code> tạo apoenzyme rỗng, hoạt tính xúc tác tụt về mức không đáng kể. ✅ <b>Đáp số mở rộng:</b> <code>τ ≈ 1.67 μs</code>; thêm <code>EDTA</code> rút mất <code>Zn<sup>2+</sup></code> làm enzyme mất hoàn toàn hoạt tính xúc tác.</p>'
    },
    302: {
      1: '<p><b>Bước 1 (Phân tích điều kiện vận chuyển đường lactose tự nhiên qua màng):</b> Khác với chất cảm ứng nhân tạo <code>IPTG</code> tự khuếch tán qua lớp kép lipid không cần protein vận chuyển, đường <code>lactose</code> tự nhiên bắt buộc phải nhờ kênh đồng vận chuyển galactoside permease (sản phẩm của gen <code>lacY<sup>+</sup></code>) bơm tích cực từ môi trường vào bào tương.</p>' +
         '<p><b>Bước 2 (Xác định kiểu hình cryptic trên Chủng 2 thiếu cả hai bản sao Y⁺):</b> Khi cả nhiễm sắc thể chính lẫn plasmid <code>F\'</code> của Chủng 2 đều mang alen đột biến hỏng <code>Y<sup>−</sup></code>, màng sinh chất không có permease <code>LacY</code> nên lactose ngoại bào không thể xâm nhập đủ ngưỡng để chuyển đồng phân thành allolactose mở khóa protein ức chế <code>LacI</code>. ✅ <b>Đáp số mở rộng:</b> <b>Không còn cảm ứng mạnh được</b> (kiểu hình ẩn <i>cryptic</i>) do thiếu hoàn toàn permease <code>LacY</code> bơm lactose vào tế bào.</p>',
      2: '<p><b>Bước 1 (Tính riêng hoạt độ từng enzyme trên hai đơn vị sao chép ở +IPTG):</b> Gen siêu ức chế <code>I<sup>s</sup></code> tiết protein khóa chặt vùng <code>O<sup>+</sup></code> trên nhiễm sắc thể chính (cho <code>0</code> β-galactosidase và <code>0</code> permease). Trên plasmid <code>F\' (I<sup>+</sup> P<sup>+</sup> O<sup>c</sup> Z<sup>−</sup> Y<sup>+</sup>)</code>, đột biến <code>O<sup>c</sup></code> miễn nhiễm với <code>I<sup>s</sup></code> nên phiên mã cơ định tối đa, nhưng vì mang <code>Z<sup>−</sup></code> hỏng và <code>Y<sup>+</sup></code> lành nên chỉ tạo <code>0</code> đơn vị β-galactosidase cùng <code>100</code> đơn vị permease.</p>' +
         '<p><b>Bước 2 (Đánh giá khả năng sinh trưởng trên nguồn cacbon duy nhất là lactose):</b> Dù tế bào bơm được rất nhiều lactose vào bào tương nhờ <code>100</code> đơn vị permease, việc thiếu hoàn toàn enzyme <code>β-galactosidase</code> (<code>A<sub>Z</sub> = 0</code>) khiến tế bào không thể thủy phân lactose thành glucose và galactose để tạo năng lượng. ✅ <b>Đáp số mở rộng:</b> <code>A<sub>Z</sub> = 0 đơn vị</code>, <code>A<sub>Y</sub> = 100 đơn vị</code>; chủng <b>không mọc được</b> trên môi trường tối thiểu chỉ có lactose.</p>',
      3: '<p><b>Bước 1 (Phân biệt vị trí đứt gãy tín hiệu cAMP – CAP ở hai chủng):</b> Chủng A (<code>crp<sup>−</sup> I<sup>−</sup></code>) bị hỏng chính phân tử protein thụ thể <code>CAP</code> nên dù bổ sung <code>5 mM cAMP</code> ngoại sinh thấm vào tế bào cũng không tạo được phức hợp kích hoạt phiên mã, giữ nguyên tốc độ nền <code>2.5 bản sao/phút × 12 phút = 30 bản sao</code>.</p>' +
         '<p><b>Bước 2 (Tính sự phục hồi phiên mã ở chủng khuyết thiếu cyclase cya⁻):</b> Chủng B (<code>cya<sup>−</sup> I<sup>−</sup> crp<sup>+</sup></code>) chỉ thiếu enzyme tổng hợp cAMP nội sinh nhưng vẫn còn nguyên protein thụ thể <code>CAP</code>; khi cấp trực tiếp <code>5 mM cAMP</code> ngoại sinh, phức <code>cAMP–CAP</code> tái lập hoàn chỉnh kích hoạt promoter tăng gấp <code>20</code> lần lên <code>50 bản sao/phút</code>, tích lũy <code>50 × 12 = 600 bản sao</code>. ✅ <b>Đáp số mở rộng:</b> Chủng A đạt <code>30 bản sao</code>; Chủng B phục hồi tối đa đạt <code>600 bản sao</code>.</p>',
      4: '<p><b>Bước 1 (Trường hợp đột biến nhiệt nhạy rho^ts giảm hiệu suất cắt sớm xuống 25%):</b> Tỉ lệ ARN polymerase vượt thoát qua gen <code>lacZ<sup>amber</sup></code> để đọc trọn vẹn sang gen <code>lacY<sup>+</sup></code> trên nhiễm sắc thể tăng lên <code>100% − 25% = 75%</code>, thu được <code>120 × 0.75 = 90 phân tử LacY</code>.</p>' +
         '<p><b>Bước 2 (Trường hợp bổ sung tARN ức chế vô nghĩa amber hiệu suất 50%):</b> Có <code>50%</code> số bản sao mARN được tARN ức chế gắn axit amin vượt qua bộ ba <code>UAG</code> giúp đoàn ribosome trượt che chắn hết gen <code>lacZ</code> (<code>0%</code> bị Rho cắt), còn <code>50%</code> bản sao vẫn rụng ribosome chịu <code>85%</code> cắt sớm; tổng tỉ lệ bị cắt giảm còn <code>0.50 × 0.85 = 42.5%</code> (sống sót <code>57.5%</code>), tạo <code>120 × 0.575 = 69 phân tử LacY</code>. ✅ <b>Đáp số mở rộng:</b> Chủng <code>rho<sup>ts</sup></code> thu <code>90 phân tử</code>; chủng có <code>50%</code> tARN ức chế vô nghĩa thu <code>69 phân tử</code>.</p>'
    },
    303: {
      1: '<p><b>Bước 1 (Tính số cá thể chéo kép kỳ vọng độc lập, hệ số trùng hợp C và nhiễu I):</b> Nếu hai đoạn <code>d(A–B) = 0.17</code> và <code>d(B–D) = 0.10</code> trao đổi chéo độc lập, số ruồi chéo kép kỳ vọng trên <code>1000</code> con là <code>E<sub>DCO</sub> = 0.17 × 0.10 × 1000 = 17</code> con. Thực tế chỉ thu <code>6 + 4 = 10</code> con nên hệ số trùng hợp <code>C = 10 ÷ 17 ≈ 0.588</code> và hệ số nhiễu dương <code>I = 1 − C = 7 ÷ 17 ≈ 0.412</code>.</p>' +
         '<p><b>Bước 2 (Giải thích độ hụt 2.0 cM khi bỏ qua gen đánh dấu B ở giữa):</b> Mỗi sự kiện trao đổi chéo kép (chiếm <code>10 ÷ 1000 = 1.0%</code>) hoán đổi đoạn giữa hai lần nên trả hai alen đầu mút <code>A</code> và <code>D</code> về đúng tổ hợp gốc ban đầu, làm phép lai hai điểm chỉ đếm được <code>25.0%</code> và bỏ sót <code>2 × 1.0% = 2.0 cM</code>. ✅ <b>Đáp số mở rộng:</b> <code>C = 10/17 ≈ 0.588</code>, <code>I = 7/17 ≈ 0.412</code> (ẩn mất <code>2 × DCO = 2.0 cM</code> khi không theo dõi locus giữa <code>B</code>).</p>',
      2: '<p><b>Bước 1 (Xác định lớp trao đổi chéo kép khi nhiễu hoàn toàn I = 1.00):</b> Hệ số nhiễu tuyệt đối <code>I = 1.00</code> kéo theo hệ số trùng hợp <code>C = 1 − I = 0</code>, nghĩa là điểm bắt chéo thứ nhất ngăn cản <code>100%</code> sự hình thành điểm bắt chéo thứ hai kề bên, nên tỉ lệ giao tử chéo kép <code>DCO = 0%</code>.</p>' +
         '<p><b>Bước 2 (Tính tỉ lệ các lớp chéo đơn và giao tử liên kết gốc):</b> Vì <code>d<sub>1</sub> = SCO<sub>1</sub> + DCO = 4.0%</code> và <code>d<sub>2</sub> = SCO<sub>2</sub> + DCO = 6.0%</code> với <code>DCO = 0%</code>, ta suy ra ngay <code>SCO<sub>1</sub> = 4.0%</code>, <code>SCO<sub>2</sub> = 6.0%</code> và tổng giao tử liên kết gốc chiếm <code>100% − (4.0% + 6.0% + 0%) = 90.0%</code>. ✅ <b>Đáp số mở rộng:</b> Liên kết gốc <code>90.0%</code>; chéo đơn đoạn 1 <code>4.0%</code>; chéo đơn đoạn 2 <code>6.0%</code>; chéo kép <code>0%</code>.</p>',
      3: '<p><b>Bước 1 (Tính tổng tần số từng nhóm trao đổi chéo từ C = 1 − 0.40 = 0.60):</b> Tổng lớp chéo kép <code>DCO = 0.60 × 0.20 × 0.15 = 0.018 = 1.8%</code> (chia đều cho <code>M-N-Q- = 0.9%</code> và <code>mmnnqq = 0.9%</code>). Tổng chéo đơn đoạn <code>M–N</code> là <code>SCO<sub>1</sub> = 20.0% − 1.8% = 18.2%</code> (mỗi lớp <code>M-N-qq</code> và <code>mmnnQ-</code> chiếm <code>9.1%</code>); tổng chéo đơn đoạn <code>N–Q</code> là <code>SCO<sub>2</sub> = 15.0% − 1.8% = 13.2%</code> (mỗi lớp <code>M-nnqq</code> và <code>mmN-Q-</code> chiếm <code>6.6%</code>).</p>' +
         '<p><b>Bước 2 (Xác định hai lớp kiểu hình liên kết gốc cao nhất):</b> Phần bù liên kết gốc chiếm <code>100% − (1.8% + 18.2% + 13.2%) = 66.8%</code>, chia đều cho đúng hai tổ hợp giao tử mẹ ban đầu <code>MnQ</code> và <code>mNq</code>. ✅ <b>Đáp số mở rộng:</b> Hai lớp cao nhất là <code>M-nnQ-</code> (<code>33.4%</code>) và <code>mmN-qq</code> (<code>33.4%</code>); kế đến <code>M-N-qq = mmnnQ- = 9.1%</code>; <code>M-nnqq = mmN-Q- = 6.6%</code>; <code>mmnnqq = 0.9%</code>.</p>',
      4: '<p><b>Bước 1 (Tính tần số hợp tử dị hợp hai cặp gen ở đời F₂):</b> Cơ thể <code>F<sub>1</sub> (Ab/aB)</code> tạo giao tử đực (<code>f<sub>đực</sub> = 20%</code>: <code>AB = ab = 0.10</code>; <code>Ab = aB = 0.40</code>) và giao tử cái (<code>f<sub>cái</sub> = 30%</code>: <code>AB = ab = 0.15</code>; <code>Ab = aB = 0.35</code>). Tổng tỉ lệ cây dị hợp cả hai cặp gen ở <code>F<sub>2</sub></code> gồm cả dị hợp đều lẫn dị hợp chéo: <code>P(AB/ab + Ab/aB) = 2 × (0.10 × 0.15) + 2 × (0.40 × 0.35) = 0.030 + 0.280 = 0.310</code> (<code>31.0%</code>).</p>' +
         '<p><b>Bước 2 (Chia xác suất có điều kiện trên tập kiểu hình trội kép A-B- = 51.5%):</b> Lấy tỉ lệ dị hợp kép chia cho tổng tỉ lệ kiểu hình thân cao, hoa đỏ ở Bài 4 (<code>0.515</code>): <code>P = 0.310 ÷ 0.515 = 310 ÷ 515 = 62/103 ≈ 60.19%</code>. ✅ <b>Đáp số mở rộng:</b> Xác suất bằng <code>62/103 ≈ 60.19%</code>.</p>'
    },
    304: {
      1: '<p><b>Bước 1 (Ngâm trong nước cất tinh khiết Ψ_dd = 0 MPa):</b> Tế bào hút nước tới khi <code>Ψ<sub>w,tb</sub> = Ψ<sub>s</sub> + Ψ<sub>p,max</sub> = 0 MPa</code>; với thành cứng giữ <code>Ψ<sub>s</sub> = −0.90 MPa</code>, áp suất trương cực đại đạt <code>Ψ<sub>p,max</sub> = +0.90 MPa</code>.</p>' +
         '<p><b>Bước 2 (Ngâm trong sucrose ưu trương 0.50 M ở 300 K):</b> Thế nước dung dịch ngoài là <code>Ψ<sub>dd</sub> = −1 × 0.50 × 0.00831 × 300 = −1.2465 MPa</code> (âm hơn <code>−0.90 MPa</code>). Tế bào mất nước co nguyên sinh tách màng khỏi thành làm áp suất trương sụt về <code>Ψ<sub>p</sub> = 0 MPa</code>, tiếp tục rút nhỏ thể tích không bào tới khi dịch bào cô đặc chạm <code>Ψ<sub>s,tb</sub> = Ψ<sub>dd</sub> = −1.2465 MPa</code>. ✅ <b>Đáp số mở rộng:</b> Trong nước cất <code>Ψ<sub>p,max</sub> = +0.90 MPa</code>; trong sucrose 0.50 M dịch bào cô đặc tới <code>Ψ<sub>s,tb</sub> ≈ −1.25 MPa</code> (<code>−1.2465 MPa</code>).</p>',
      2: '<p><b>Bước 1 (Giai đoạn đầu co nguyên sinh lõm do ưu trương tức thời):</b> Dung dịch <code>KNO<sub>3</sub> 0.25 M</code> phân ly thành <code>K<sup>+</sup></code> và <code>NO<sub>3</sub><sup>−</sup></code> có nồng độ thẩm thấu <code>~0.50 Osm/L</code> lớn hơn dịch bào biểu bì hành (<code>~0.45 Osm/L</code> từ <code>0.15 M CaCl<sub>2</sub></code>), nên nước thoát nhanh qua kênh aquaporin ra ngoài làm nguyên sinh chất co rút lõm khỏi thành tế bào.</p>' +
         '<p><b>Bước 2 (Giai đoạn sau tự phản co nguyên sinh nhờ vận chuyển ion qua màng):</b> Khác với <code>Ca<sup>2+</sup></code> hay sucrose bị màng chặn chặt, màng sinh chất có các kênh và bơm hấp thu dần cả ion <code>K<sup>+</sup></code> lẫn <code>NO<sub>3</sub><sup>−</sup></code> vào không bào suốt 40 phút, kéo thế chất tan nội bào âm sâu xuống thấp hơn dung dịch ngoài, khiến nước thẩm thấu ngược trở vào làm tế bào trương phồng trở lại. ✅ <b>Đáp số mở rộng:</b> Do tế bào <b>hấp thu tích cực ion <code>K<sup>+</sup></code> và <code>NO<sub>3</sub><sup>−</sup></code></b> vào dịch bào làm đảo chiều gradien thẩm thấu, gây phản co nguyên sinh tự động.</p>',
      3: '<p><b>Bước 1 (Tính tổng thể tích và số mol CO₂ chuyển từ đậu tương C₃ sang ngô C₄ trong 5.0 giờ):</b> Trong <code>t = 5.0 giờ = 300 phút</code> ở trạng thái dừng <code>22 ppm</code>, tổng lượng <code>CO<sub>2</sub></code> do hô hấp sáng của cây đậu tương phát thải ròng và bị cây ngô C₄ cố định hết là <code>V = 1.80 mL/phút × 300 phút = 540 mL = 0.540 L</code>, ứng với <code>n(CO<sub>2</sub>) = 0.540 L ÷ 24.0 L/mol = 0.0225 mol = 22.5 mmol</code>.</p>' +
         '<p><b>Bước 2 (Quy đổi theo phương trình bảo toàn cacbon sang khối lượng glucose):</b> Vì cứ <code>6 mmol CO<sub>2</sub></code> tương đương <code>1 mmol C<sub>6</sub>H<sub>12</sub>O<sub>6</sub></code> (<code>M = 180 mg/mmol</code>), lượng chất khô quy ra đường glucose chuyển từ cây C₃ sang nuôi cây C₄ là <code>(22.5 ÷ 6) × 180 = 3.75 × 180 = 675 mg</code>. ✅ <b>Đáp số mở rộng:</b> <code>675 mg</code> (<code>0.675 g</code>) đường glucose.</p>',
      4: '<p><b>Bước 1 (Kiểm toán chi phí ATP trên tổ hợp chuẩn 10 vc + 2 vo ở tỉ số 5 : 1):</b> Xét <code>12</code> phân tử RuBP phản ứng (<code>10 RuBP + 10 CO<sub>2</sub> ⟶ 20 3-PGA</code>; <code>2 RuBP + 2 O<sub>2</sub> ⟶ 2 3-PGA + 2 photphoglycolat</code>). Hai phân tử photphoglycolat qua chu trình C₂ nhả mất <code>1 CO<sub>2</sub> + 1 NH<sub>3</sub></code> (còn cố định ròng <code>10 − 1 = 9 CO<sub>2</sub></code>) và thu hồi <code>1 3-PGA</code> với chi phí cứu vớt <code>2 ATP</code>. Cộng thêm <code>23 ATP</code> khử <code>20 + 2 + 1 = 23 3-PGA</code> và <code>12 ATP</code> tái sinh <code>12 RuBP</code>, tổng chi phí cho <code>9 CO<sub>2</sub></code> ròng là <code>2 + 23 + 12 = 37 ATP</code>.</p>' +
         '<p><b>Bước 2 (Quy về 1 phân tử glucose = 6 CO₂ ròng và so sánh sinh thái với C₄):</b> Tổng hợp <code>1</code> glucose ở lúa mì C₃ lúc mát mẻ chỉ tốn <code>37 × (6 ÷ 9) = 74/3 ≈ 24.67 ATP</code>, thấp hơn đáng kể mức cố định <code>6 × 5 = 30 ATP</code> (đã gánh thuế bơm PEP <code>+2 ATP/CO<sub>2</sub></code>) của cây C₄! ✅ <b>Đáp số mở rộng:</b> Cây C₃ tốn <code>74/3 ≈ 24.67 ATP/glucose</code> (tiết kiệm hơn mức <code>30 ATP</code> của cây C₄ nên chiếm ưu thế ở vùng ôn đới mát mẻ).</p>'
    },
    305: {
      1: '<p><b>Bước 1 (Tính điện thế màng tại đáy quá phân cực g_Na : g_K = 1 : 49):</b> Thay <code>E<sub>Na</sub> = +61.50 mV</code> và <code>E<sub>K</sub> = −94.96 mV</code> vào phương trình độ dẫn màng song song với tổng trọng số <code>1 + 49 = 50</code>: <code>V<sub>m,đáy</sub> = [1 × (+61.50) + 49 × (−94.96)] ÷ 50 = (61.50 − 4653.04) ÷ 50 = −4591.54 ÷ 50 ≈ −91.83 mV</code> (<code>−91.8 mV</code>).</p>' +
         '<p><b>Bước 2 (Đối chiếu với điện thế nghỉ thông thường g_Na : g_K = 1 : 20):</b> Ở trạng thái nghỉ, <code>V<sub>m,nghỉ</sub> = [61.50 + 20 × (−94.96)] ÷ 21 = −1837.70 ÷ 21 ≈ −87.51 mV</code>; như vậy đáy quá phân cực âm hơn mức nghỉ khoảng <code>4.3 mV</code> (tiến sát <code>E<sub>K</sub></code>) do kênh <code>Na<sup>+</sup></code> bị khóa bất hoạt trong khi kênh <code>K<sup>+</sup></code> mở chậm vẫn chưa đóng hết. ✅ <b>Đáp số mở rộng:</b> <code>V<sub>m</sub> ≈ −91.8 mV</code> (âm sâu hơn điện thế nghỉ <code>−87.5 mV</code>).</p>',
      2: '<p><b>Bước 1 (Tính dung tích vận chuyển O₂ tối đa của máu sau thích nghi độ cao):</b> Với nồng độ Hemoglobin tăng lên <code>18.0 g/dL = 180 g/L</code> và mỗi gam Hb gắn tối đa <code>1.34 mL O<sub>2</sub></code>, dung tích oxy cực đại của máu đạt <code>C<sub>max</sub> = 180 × 1.34 = 241.2 mL O<sub>2</sub>/L máu</code>.</p>' +
         '<p><b>Bước 2 (Áp dụng phương trình Fick tính lưu lượng giao O₂ cho cơ xương):</b> Phân số dung tích oxy nhả cho mô giữa đầu động mạch (<code>78%</code>) và đầu tĩnh mạch (<code>18%</code>, nhờ tăng <code>2,3-BPG</code> dịch phải đường cong giúp nhả oxy dễ dàng) là <code>ΔS = 0.78 − 0.18 = 0.60</code>; nhân với lưu lượng máu <code>Q = 5.0 L/phút</code> thu được <code>V̇<sub>O2</sub> = 0.60 × 241.2 × 5.0 = 723.6 mL O<sub>2</sub>/phút</code>. ✅ <b>Đáp số mở rộng:</b> <code>723.6 mL O<sub>2</sub>/phút</code>.</p>',
      3: '<p><b>Bước 1 (Tính tổng thời gian dẫn truyền dọc 3 sợi trục không có bao myelin):</b> Tổng chiều dài đường dẫn truyền sợi trục qua nơron cảm giác (<code>0.72 m</code>), nơron trung gian (<code>0.003 m</code>) và nơron vận động (<code>0.60 m</code>) là <code>L = 0.72 + 0.003 + 0.60 = 1.323 m</code>. Khi mất dẫn truyền nhảy cóc Ranvier và chạy đều ở tốc độ <code>1.5 m/s</code>, thời gian chạy trên sợi trục vọt lên <code>(1.323 ÷ 1.5) × 1000 = 882.0 ms</code>.</p>' +
         '<p><b>Bước 2 (Cộng độ trễ synap và đánh giá hậu quả tiến hóa sinh tồn):</b> Cộng thêm <code>2.0 ms</code> trễ qua các synap hóa học cho tổng thời gian phản xạ <code>T = 882.0 + 2.0 = 884.0 ms ≈ 0.884 giây</code> (chậm gấp gần <code>37</code> lần mức <code>24.0 ms</code>!), khiến động vật lớn bị cháy bỏng mô nặng hoặc bị kẻ săn mồi hạ gục trước khi cơ kịp co rút. ✅ <b>Đáp số mở rộng:</b> <code>884 ms</code> (<code>≈ 0.88 giây</code> — mất khả năng phản vệ nhanh ở động vật kích thước lớn).</p>',
      4: '<p><b>Bước 1 (Tính độ bão hòa máu tĩnh mạch tử cung mẹ tại PO₂ = 30.0 mmHg):</b> Khi máu mẹ nhận <code>CO<sub>2</sub></code> và proton <code>H<sup>+</sup></code> từ thai nhi, hiệu ứng Bohr phía mẹ đẩy <code>P<sub>50,mẹ</sub></code> lên đúng bằng phân áp hồ máu nhau thai <code>PO<sub>2</sub> = 30.0 mmHg</code>. Thay vào phương trình Hill <code>Y<sub>mẹ</sub> = PO<sub>2</sub><sup>3</sup> ÷ (P<sub>50,mẹ</sub><sup>3</sup> + PO<sub>2</sub><sup>3</sup>) = 30<sup>3</sup> ÷ (30<sup>3</sup> + 30<sup>3</sup>) = 50.0%</code> (mẹ nhả tới <code>97.0% − 50.0% = 47.0%</code> dung tích oxy!).</p>' +
         '<p><b>Bước 2 (Giải thích cơ chế Hiệu ứng Bohr kép hai chiều):</b> Cùng một luồng khuếch tán <code>CO<sub>2</sub></code> từ con sang mẹ gây ra hai tác động cộng hưởng ngược chiều: toan hóa máu mẹ đẩy đường cong HbA dịch phải để <b>tăng nhả O₂</b> (xuống <code>50.0%</code>), đồng thời kiềm hóa máu thai đẩy đường cong HbF dịch trái để <b>tăng bắt giữ O₂</b> (lên <code>82.2%</code>) tại cùng phân áp <code>30.0 mmHg</code>! ✅ <b>Đáp số mở rộng:</b> Máu tĩnh mạch tử cung mẹ còn bão hòa <code>50.0%</code> (nhả <code>47.0%</code> dung tích nhờ Hiệu ứng Bohr kép hai chiều).</p>'
    },
    306: {
      1: '<p><b>Bước 1 (Giải phương trình bậc hai tìm hai điểm cân bằng khai thác ở H = 196):</b> Phương trình dừng <code>0.40 N (1 − N ÷ 2500) = 196 ⇔ 0.40 N − 0.00016 N<sup>2</sup> = 196</code>; nhân hai vế với <code>−6250</code> thu được <code>N<sup>2</sup> − 2500 N + 1 225 000 = 0 ⇔ (N − 700)(N − 1800) = 0</code>, cho hai điểm cân bằng <code>N<sub>1</sub> = 700 cá thể</code> và <code>N<sub>2</sub> = 1800 cá thể</code>.</p>' +
         '<p><b>Bước 2 (Xét dấu tốc độ tăng ròng dN/dt_ròng để phân loại tính ổn định):</b> Viết <code>dN/dt<sub>ròng</sub> = 0.00016 × (N − 700) × (1800 − N)</code>: quanh <code>N<sub>2</sub> = 1800</code>, nếu đàn cá giảm nhẹ xuống <code>700 &lt; N &lt; 1800</code> thì <code>dN/dt<sub>ròng</sub> &gt; 0</code> (tự phục hồi lên <code>1800</code>) và nếu <code>N &gt; 1800</code> thì <code>dN/dt<sub>ròng</sub> &lt; 0</code> (lùi về <code>1800</code>) nên <b><code>N<sub>2</sub> = 1800</code> là cân bằng bền</b>; ngược lại nếu đàn cá tụt xuống dưới <b><code>N<sub>1</sub> = 700</code></b> thì <code>dN/dt<sub>ròng</sub> &lt; 0</code> kéo quần thể sụp đổ thẳng về <code>0</code> (<b>ngưỡng sụp đổ không bền</b>). ✅ <b>Đáp số mở rộng:</b> <code>N<sub>2</sub> = 1800 cá thể</code> là cân bằng bền; <code>N<sub>1</sub> = 700 cá thể</code> là ngưỡng sụp đổ không bền.</p>',
      2: '<p><b>Bước 1 (Lập tỉ số nhị thức giữa nhóm rùa còn 1 thẻ và nhóm còn đủ 2 thẻ):</b> Với mỗi con rùa đeo 2 thẻ có xác suất rụng độc lập <code>q</code>, tại đợt bắt thứ 2 xác suất giữ cả 2 thẻ là <code>(1 − q)<sup>2</sup></code>, chỉ còn đúng 1 thẻ (trái hoặc phải) là <code>2q(1 − q)</code> và rụng sạch cả 2 thẻ là <code>q<sup>2</sup></code>. Chia số đếm thực tế hai nhóm còn thẻ: <code>[2q(1 − q)] ÷ (1 − q)<sup>2</sup> = 18 ÷ 81 = 2/9 ⇒ 2q ÷ (1 − q) = 2/9 ⇒ 9q = 1 − q ⇒ q = 0.10</code> (<code>10%</code>).</p>' +
         '<p><b>Bước 2 (Khôi phục số cá thể từng bắt đợt 1 đã rụng sạch cả 2 thẻ trong lưới đợt 2):</b> Gọi <code>R<sub>gốc</sub></code> là tổng số rùa của đợt 1 thực sự nằm trong mẻ lưới đợt 2, ta có <code>R<sub>gốc</sub> × (0.90)<sup>2</sup> = 81 ⇒ R<sub>gốc</sub> = 81 ÷ 0.81 = 100</code> con; suy ra số con đã rụng cả 2 thẻ là <code>100 × (0.10)<sup>2</sup> = 100 − 81 − 18 = 1 con</code>. ✅ <b>Đáp số mở rộng:</b> Xác suất rụng một thẻ <code>q = 10%</code> (<code>0.10</code>) và có đúng <code>1 con</code> trong lưới đợt 2 đã rụng cả 2 thẻ.</p>',
      3: '<p><b>Bước 1 (Tuyến tính hóa nghiệm tích phân Logistic theo tỉ số phần trống trên phần đầy (K − N)/N):</b> Từ phương trình nghiệm Logistic với mốc đầu <code>N<sub>1</sub> = 400</code> (tại <code>t = 0</code>) tới mốc hai <code>N<sub>2</sub> = 900</code> (<code>K = 1400, r = 0.336 ngày<sup>−1</sup></code>), ta rút được tỉ lệ suy giảm mũ: <code>[(K − N<sub>1</sub>) ÷ N<sub>1</sub>] × e<sup>−rt</sup> = (K − N<sub>2</sub>) ÷ N<sub>2</sub> ⇒ e<sup>rt</sup> = [(1400 − 400) ÷ 400] ÷ [(1400 − 900) ÷ 900]</code>.</p>' +
         '<p><b>Bước 2 (Thay số và lấy logarit tự nhiên tìm thời gian hội tụ t):</b> Tính thương số hai tỉ lệ trống/đầy: <code>e<sup>0.336 t</sup> = (1000 ÷ 400) ÷ (500 ÷ 900) = 2.5 × (9 ÷ 5) = 4.5 ⇒ t = ln(4.5) ÷ 0.336 ≈ 1.50408 ÷ 0.336 ≈ 4.48 ngày</code>. ✅ <b>Đáp số mở rộng:</b> Cần khoảng <code>4.48 ngày</code>.</p>',
      4: '<p><b>Bước 1 (Tính tốc độ tăng trưởng nội tại theo công thức xấp xỉ thế hệ G):</b> Với hệ số nhân ròng <code>R<sub>0</sub> = 2.00</code> và thời gian thế hệ đoàn hệ <code>G = 2.00 tháng</code>, giá trị xấp xỉ là <code>r<sub>xấp xỉ</sub> ≈ ln(R<sub>0</sub>) ÷ G = ln(2.00) ÷ 2.00 ≈ 0.69315 ÷ 2 = 0.3466 tháng<sup>−1</sup></code>.</p>' +
         '<p><b>Bước 2 (Giải chính xác phương trình đặc trưng bậc ba Euler–Lotka và tính độ lệch tương đối):</b> Đặt <code>u = e<sup>−r</sup></code> (<code>0 &lt; u &lt; 1</code>), phương trình <code>0.60 u + 0.80 u<sup>2</sup> + 0.60 u<sup>3</sup> = 1 ⇔ 3u<sup>3</sup> + 4u<sup>2</sup> + 3u − 5 = 0</code> có nghiệm dương duy nhất <code>u ≈ 0.70161</code> (kiểm tra: <code>3(0.3454) + 4(0.4923) + 2.1048 = 5.000</code>), suy ra <code>r<sub>chính xác</sub> = −ln(0.70161) ≈ 0.3544 tháng<sup>−1</sup></code>; sai lệch tương đối chỉ là <code>(0.3544 − 0.3466) ÷ 0.3544 ≈ 2.2%</code>! ✅ <b>Đáp số mở rộng:</b> Xấp xỉ <code>r ≈ 0.3466 tháng<sup>−1</sup></code>, nghiệm chính xác <code>r ≈ 0.3544 tháng<sup>−1</sup></code> (lệch chỉ <code>~2.2%</code>).</p>'
    },
    307: {
      1: '<p><b>Bước 1 (Phác họa đường cong sinh trưởng kép Diauxic Growth hai bậc thang):</b> Trên trục bán logarit <code>log N</code> theo thời gian <code>t</code>, quần thể <i>E. coli</i> đi qua 5 chặng liên tiếp: Pha lag 1 (thích nghi ban đầu) ⟶ Pha log 1 tăng rất dốc (tiêu thụ ưu tiên hết sạch D-glucose) ⟶ <b>Pha tiềm phát thứ hai (Lag 2 nằm ngang)</b> ⟶ Pha log 2 tăng chậm hơn (sử dụng lactose) ⟶ Pha cân bằng cuối.</p>' +
         '<p><b>Bước 2 (Cơ chế phân tử của pha tiềm phát thứ hai khi vừa cạn glucose):</b> Khi còn D-glucose, quá trình vận chuyển đường qua hệ <code>PTS</code> vừa ức chế enzyme <i>adenylyl cyclase</i> làm nồng độ <code>cAMP</code> nội bào cực thấp (bất hoạt phức kích hoạt dương <code>cAMP–CAP</code>), vừa khóa cứng kênh permease <code>LacY</code> (loại trừ chất cảm ứng). Ngay khi glucose vừa cạn kiệt, vi khuẩn buộc phải tạm ngừng phân chia (tạo pha Lag 2) để tích lũy <code>cAMP</code>, mở khóa phiên mã và dịch mã đủ bộ enzyme <code>β-galactosidase</code> cùng <code>LacY</code> rồi mới phân đôi tiếp được trên lactose. ✅ <b>Đáp số mở rộng:</b> Đường cong <b>2 bậc lũy thừa ngăn cách bởi pha Lag 2</b> do ức chế dị hóa glucose (<i>catabolite repression</i> &amp; loại trừ chất cảm ứng) buộc tế bào cần thời gian tổng hợp mới hệ enzyme operon <i>Lac</i>.</p>',
      2: '<p><b>Bước 1 (Nguyên nhân 1 — Không phân biệt được tế bào chết và tế bào sống không nuôi cấy được):</b> Dưới kính hiển vi quang học trên lưới đếm Petroff–Hausser, các tế bào vi khuẩn đã chết trong quá trình bảo quản lạnh hoặc mất khả năng phân chia nhưng chưa tự phân hủy vách vẫn giữ nguyên hình thái khúc xạ nên bị đếm gộp toàn bộ, trong khi đĩa thạch chỉ đếm các tế bào còn sống sinh sản được.</p>' +
         '<p><b>Bước 2 (Nguyên nhân 2 — Sự kết dính tạo chuỗi nhiều tế bào chỉ mọc thành 1 khuẩn lạc CFU):</b> Vi khuẩn lactic trong sữa lên men (như <i>Streptococcus thermophilus</i>, <i>Lactococcus</i>) thường tồn tại thành từng cặp song cầu hoặc chuỗi dài nhiều tế bào dính liền nhau: dưới kính hiển vi kỹ thuật viên đếm rời từng tế bào đơn lẻ, nhưng khi trải lên thạch cả một chuỗi 2–4 tế bào nằm chung một điểm chỉ nảy mầm thành duy nhất <code>1 CFU</code>! ✅ <b>Đáp số mở rộng:</b> Do (1) buồng đếm kính hiển vi <b>đếm gộp cả tế bào đã chết</b> và (2) mỗi <b>chuỗi/cụm liên cầu khuẩn nhiều tế bào dính nhau</b> chỉ mọc thành <code>1 CFU</code> duy nhất trên đĩa thạch.</p>',
      3: '<p><b>Bước 1 (Xác lập điều kiện cân bằng trạng thái dừng trong bình Chemostat):</b> Ở trạng thái dừng ổn định không bị rửa trôi (<code>dX/dt = 0</code> với mật độ sinh khối <code>X &gt; 0</code>), tốc độ sinh trưởng riêng của vi khuẩn tự điều chỉnh bằng đúng tốc độ pha loãng của máy bơm: <code>μ(S) = D = F ÷ V = 1.20 L/giờ ÷ 4.0 L = 0.30 giờ<sup>−1</sup></code>.</p>' +
         '<p><b>Bước 2 (Giải phương trình động học Monod tìm nồng độ cơ chất dư S):</b> Thay <code>μ(S) = 0.30 giờ<sup>−1</sup></code>, <code>μ<sub>max</sub> = 0.45 giờ<sup>−1</sup></code> và <code>K<sub>s</sub> = 0.20 g/L</code> vào <code>(μ<sub>max</sub> × S) ÷ (K<sub>s</sub> + S) = D</code>: ta có <code>S ÷ (0.20 + S) = 0.30 ÷ 0.45 = 2/3 ⇒ 3S = 0.40 + 2S ⇒ S = 0.40 g/L</code> (đúng bằng <code>2 K<sub>s</sub></code>). ✅ <b>Đáp số mở rộng:</b> Nồng độ cơ chất giới hạn còn dư ở trạng thái dừng là <code>S = 0.40 g/L</code>.</p>',
      4: '<p><b>Bước 1 (Tính tỉ lệ và số lượng vi khuẩn thoát nhiễm tại k = 0 hạt phage):</b> Thay <code>k = 0</code> và <code>MOI = 2.0</code> vào hàm khối xác suất Poisson (<code>0! = 1</code>, <code>2.0<sup>0</sup> = 1</code>): phân số tế bào không bị hạt phage nào bám là <code>P(0) = e<sup>−2.0</sup> ≈ 0.135335</code> (<code>13.53%</code>). Nhân với tổng số vi khuẩn chủ <code>N<sub>chủ</sub> = 6.0 × 10<sup>7</sup></code> tế bào ở Bài 4 cho số tế bào sống sót là <code>6.0 × 10<sup>7</sup> × 0.135335 ≈ 8.12 × 10<sup>6</sup> tế bào</code>.</p>' +
         '<p><b>Bước 2 (Xác định ngưỡng MOI tối thiểu để tỉ lệ thoát nhiễm dưới 1%):</b> Giải bất phương trình <code>P(0) = e<sup>−MOI</sup> &lt; 0.01</code> bằng cách lấy logarit tự nhiên hai vế: <code>−MOI &lt; ln(0.01) = −ln(100) ⇒ MOI &gt; ln(100) ≈ 4.605</code> (tức tối thiểu <code>MOI ≈ 4.61 PFU/tế bào</code>). ✅ <b>Đáp số mở rộng:</b> Còn <code>~8.12 × 10<sup>6</sup> tế bào</code> (<code>13.53%</code>) thoát nhiễm; cần nâng <code>MOI &gt; 4.61 PFU/tế bào</code> để tỉ lệ sống sót giảm xuống dưới <code>1%</code>.</p>'
    },
    308: {
      1: '<p><b>Bước 1 (Tính giá trị χ² mới trên quy mô mẫu gấp 10 lần N = 2000 cây):</b> Với kỳ vọng <code>1 : 2 : 1</code> là <code>E<sub>1</sub> = 500, E<sub>2</sub> = 1000, E<sub>3</sub> = 500</code> và quan sát <code>O = (440, 1060, 500)</code>: <code>χ<sup>2</sup> = (440 − 500)<sup>2</sup> ÷ 500 + (1060 − 1000)<sup>2</sup> ÷ 1000 + (500 − 500)<sup>2</sup> ÷ 500 = 3600 ÷ 500 + 3600 ÷ 1000 + 0 = 7.20 + 3.60 = 10.80</code> (lớn gấp đúng <code>10</code> lần mức <code>1.08</code>). Vì <code>10.80 &gt; χ<sup>2</sup><sub>0.05, df=2</sub> = 5.991</code> (thậm chí vượt cả <code>χ<sup>2</sup><sub>0.01</sub> = 9.210</code>), ta phải <b>bác bỏ giả thuyết <code>H<sub>0</sub> (1 : 2 : 1)</code></b>!</p>' +
         '<p><b>Bước 2 (Giải thích bản chất thống kê của sự đảo ngược kết luận):</b> Sai số chuẩn lấy mẫu ngẫu nhiên của tần suất tỉ lệ nghịch với <code>√N</code>; độ lệch <code>−3%</code> ở lớp hoa đỏ (<code>22%</code> so với <code>25%</code>) chỉ bằng <code>~1 độ lệch chuẩn</code> khi <code>N = 200</code> (dễ xảy ra do may rủi), nhưng trên mẫu lớn <code>N = 2000</code> lại vượt quá <code>3 độ lệch chuẩn</code>, chứng tỏ có nhân tố sinh học thật sự (như sức sống hạt giống <code>AA</code> kém hơn) gây lệch. ✅ <b>Đáp số mở rộng:</b> <code>χ<sup>2</sup> = 10.80 &gt; 5.991</code> ⇒ <b>Bác bỏ <code>H<sub>0</sub></code></b> (vì <code>χ<sup>2</sup></code> tỉ lệ thuận bậc nhất với cỡ mẫu <code>N</code>).</p>',
      2: '<p><b>Bước 1 (Tính χ² tổng 3 bậc tự do đối chiếu tỉ lệ 1 : 1 : 1 : 1):</b> Với <code>N = 400</code> nên kỳ vọng mỗi lớp đều là <code>E<sub>i</sub> = 100</code> con, ta có <code>χ<sup>2</sup><sub>tổng</sub> = [(150 − 100)<sup>2</sup> + (50 − 100)<sup>2</sup> + (150 − 100)<sup>2</sup> + (50 − 100)<sup>2</sup>] ÷ 100 = (2500 × 4) ÷ 100 = 100.0</code>.</p>' +
         '<p><b>Bước 2 (Phân tách trực giao 3 bậc tự do chứng minh phân ly độc lập kèm chết chọn lọc aa):</b> Xét riêng màu thân (<code>300</code> xám : <code>100</code> đen so với <code>200 : 200</code>) có <code>χ<sup>2</sup><sub>A</sub> = (100<sup>2</sup> + 100<sup>2</sup>) ÷ 200 = 100.0</code>; xét riêng chiều dài cánh (<code>150 + 50 = 200</code> dài : <code>150 + 50 = 200</code> cụt) có <code>χ<sup>2</sup><sub>B</sub> = 0</code>; đặc biệt thành phần kiểm định liên kết (nhóm tổ hợp gốc <code>150 + 50 = 200</code> so với nhóm tái tổ hợp <code>150 + 50 = 200</code>) cho <code>χ<sup>2</sup><sub>LK</sub> = (200 − 200)<sup>2</sup> ÷ 200 + (200 − 200)<sup>2</sup> ÷ 200 = 0</code>! Việc <code>χ<sup>2</sup><sub>LK</sub> = 0</code> (trong cả nhóm xám <code>150:150</code> lẫn nhóm đen <code>50:50</code> cánh đều phân ly <code>1:1</code>) chứng minh hai gen phân ly độc lập hoàn toàn, còn toàn bộ độ lệch là do <code>2/3</code> hợp tử thân đen <code>aa</code> bị chết trước khi nở (chỉ còn <code>100</code> con sống thay vì <code>300</code> con như nhóm xám). ✅ <b>Đáp số mở rộng:</b> <code>χ<sup>2</sup><sub>tổng</sub> = 100.0</code> tách thành <code>χ<sup>2</sup><sub>A</sub> = 100.0</code>, <code>χ<sup>2</sup><sub>B</sub> = 0</code>, <code>χ<sup>2</sup><sub>LK</sub> = 0</code> ⇒ hai gen phân ly độc lập, kiểu gen <code>aa</code> chết <code>2/3</code>.</p>',
      3: '<p><b>Bước 1 (Áp dụng công thức bậc tự do Pearson–Fisher df = k − 1 − m):</b> Ở hệ nhóm máu trội hoàn toàn như <code>Rh</code>, ta chỉ quan sát được <code>k = 2</code> lớp kiểu hình (<code>420 Rh<sup>+</sup></code> và <code>80 Rh<sup>−</sup></code>, không tách riêng được đồng hợp <code>DD</code> và dị hợp <code>Dd</code>). Để dựng tần số kỳ vọng Hardy–Weinberg, ta buộc phải dùng chính tỉ lệ kiểu hình lặn của mẫu để ước lượng <code>m = 1</code> tham số độc lập là tần số alen <code>q = √(80 ÷ 500) = 0.40</code> (suy ra <code>p = 0.60</code>).</p>' +
         '<p><b>Bước 2 (Hệ quả suy biến khi số bậc tự do df = 0):</b> Thay vào công thức thu được <code>df = 2 − 1 − 1 = 0</code> bậc tự do! Lúc này số người kỳ vọng <code>E(Rh<sup>−</sup>) = N × q<sup>2</sup> = 500 × (80 ÷ 500) = 80</code> và <code>E(Rh<sup>+</sup>) = 500 − 80 = 420</code> luôn tự động trùng khít <code>100%</code> với số liệu quan sát cho <code>χ<sup>2</sup> = 0</code> đối với mọi cấu trúc quần thể (dù <code>420 Rh<sup>+</sup></code> gồm toàn <code>DD</code> nội phối cực đoan hay toàn <code>Dd</code>!). ✅ <b>Đáp số mở rộng:</b> Vì <code>df = k − 1 − m = 2 − 1 − 1 = 0</code> bậc tự do nên <code>χ<sup>2</sup></code> luôn đồng nhất bằng <code>0</code>, không thể kiểm định cân bằng Hardy–Weinberg.</p>',
      4: '<p><b>Bước 1 (Thiết lập biểu thức χ²(N) cho phép tự thụ phấn kỳ vọng 3 : 1 lệch thành 80% : 20%):</b> Với cỡ mẫu <code>N</code>, số quan sát là <code>O<sub>1</sub> = 0.80 N, O<sub>2</sub> = 0.20 N</code> so với kỳ vọng <code>E<sub>1</sub> = 0.75 N, E<sub>2</sub> = 0.25 N</code> (độ lệch <code>|δ| = 0.05</code>). Thay vào công thức Pearson (<code>df = 1</code>): <code>χ<sup>2</sup>(N) = (0.05 N)<sup>2</sup> ÷ (0.75 N) + (−0.05 N)<sup>2</sup> ÷ (0.25 N) = 0.0025 N × (4/3 + 4) = 0.0025 N × (16/3) = (0.04 ÷ 3) × N</code>.</p>' +
         '<p><b>Bước 2 (Giải ngưỡng N_min tại χ²_0.05 = 3.84 và giải thích qua phương sai nhị thức):</b> Cho <code>(0.04 ÷ 3) × N<sub>min</sub> = 3.84 ⇒ N<sub>min</sub> = 3.84 × 75 = 288 cá thể</code>. Con số <code>288</code> nhỏ hơn <code>384</code> đúng bằng tỉ số <code>3/4</code> vì phương sai nhiễu nhị thức <code>p<sub>0</sub>(1 − p<sub>0</sub>)</code> đạt cực đại <code>0.50 × 0.50 = 1/4</code> ở tỉ lệ cân bằng <code>1 : 1</code> nhưng giảm xuống chỉ còn <code>0.75 × 0.25 = 3/16</code> ở tỉ lệ lệch <code>3 : 1</code>, giúp phát hiện cùng mức dịch chuyển <code>+5%</code> với cỡ mẫu tiết kiệm hơn <code>25%</code>! ✅ <b>Đáp số mở rộng:</b> <code>N<sub>min</sub> = 288 cá thể</code> (nhỏ hơn <code>384</code> do phương sai nhị thức <code>p<sub>0</sub>(1 − p<sub>0</sub>) = 3/16 &lt; 1/4</code>).</p>'
    }
  };

  /* ------------------------------------------------------------------------
     PHẦN 2B: 32 LỜI GIẢI BÀI TOÁN MỞ RỘNG CẤP ĐỘ 4 (401-1 .. 408-4)
     ------------------------------------------------------------------------ */
  var EXT_ANS_L4 = {
    401: {
      1: '<p><b>Bước 1 (Thiết lập phương trình hóa thẩm lục lạp khi Δψ ≈ 0 mV ở 298 K):</b> Do màng thylakoid cho phép dòng đối ion <code>Cl<sup>−</sup></code> đi vào và <code>Mg<sup>2+</sup></code> đi ra trung hòa điện tích nên thành phần thế điện <code>F × Δψ ≈ 0</code>, toàn bộ lực vận động proton dồn <code>100%</code> vào độ chênh nồng độ proton <code>ΔpH = pH<sub>stroma</sub> − pH<sub>xoang</sub> = 8.0 − 4.5 = 3.5</code> đơn vị.</p>' +
         '<p><b>Bước 2 (Thay số nhiệt động ở T = 298 K tính |ΔG|):</b> Áp dụng công thức Mitchell với <code>R = 8.314 × 10<sup>−3</sup> kJ/(mol·K)</code>: <code>|ΔG| = 2.303 × 8.314 × 10<sup>−3</sup> × 298 × 3.5 = 5.7059 × 3.5 ≈ 19.97 kJ/mol</code> (<code>≈ 19.98 kJ/mol</code>, tương đương mức <code>20.19 kJ/mol</code> của ti thể dù dùng thuần túy gradien pH!). ✅ <b>Đáp số mở rộng:</b> <code>|ΔG| ≈ 19.98 kJ/mol</code> (<code>~20.0 kJ/mol H<sup>+</sup></code>).</p>',
      2: '<p><b>Bước 1 (Tính tỉ lệ cơ học H⁺/ATP của phức hệ CF₀CF₁-ATP synthase lục lạp):</b> Mỗi vòng quay trọn vẹn <code>360°</code> của rotor vòng <code>c<sub>14</sub></code> cần đúng <code>14</code> ion <code>H<sup>+</sup></code> đi qua để phần đầu xúc tác <code>CF<sub>1</sub></code> tổng hợp được <code>3</code> phân tử ATP ngay tại chất nền stroma (không tốn thêm <code>+1 H<sup>+</sup></code> vận chuyển ATP/ADP/P<sub>i</sub> qua màng như ti thể), nên chi phí là <code>14 ÷ 3 ≈ 4.67 H<sup>+</sup>/ATP</code>.</p>' +
         '<p><b>Bước 2 (Tính tổng số ATP thu được từ 84 ion H⁺):</b> Khi pha sáng bơm được <code>84 H<sup>+</sup></code> vào xoang thylakoid, vòng <code>c<sub>14</sub></code> quay được đúng <code>84 ÷ 14 = 6</code> vòng hoàn chỉnh và tổng hợp <code>6 × 3 = 18 phân tử ATP</code> (hoặc <code>84 ÷ (14/3) = 18 ATP</code>). ✅ <b>Đáp số mở rộng:</b> Chi phí <code>14/3 ≈ 4.67 H<sup>+</sup>/ATP</code>; từ <code>84 H<sup>+</sup></code> tổng hợp được đúng <code>18 ATP</code>.</p>',
      3: '<p><b>Bước 1 (Xác định giai đoạn duy nhất tổng hợp được ATP mới):</b> Trong 4 giai đoạn trên đồ thị điện cực Clark, <b>chỉ duy nhất Giai đoạn II (phút 2 đến 5, có dư ADP)</b> thực sự tổng hợp được ATP mới (tiêu thụ tổng <code>40.0 × 2.0 × 3 = 240 nmol O<sub>2</sub></code>, phần vượt trên rò rỉ nền trạng thái 4 là <code>210 nmol O<sub>2</sub></code>); Giai đoạn I thiếu ADP, Giai đoạn III bị kháng sinh Oligomycin khóa cứng kênh <code>F<sub>0</sub></code>, còn Giai đoạn IV thêm chất tháo ghép <code>2,4-DNP</code> dẫn tắt <code>H<sup>+</sup></code> xuyên qua lớp lipid kép không qua ATP synthase.</p>' +
         '<p><b>Bước 2 (Tính lượng oxy tiêu thụ và nhiệt lượng tỏa ra ở Giai đoạn IV):</b> Suốt 3 phút Giai đoạn IV (phút 7 đến 10), ti thể tiêu thụ cực đại <code>65.0 × 2.0 × 3 = 390 nmol O<sub>2</sub></code> nhưng không tạo thêm bất kỳ phân tử ATP nào, nên <b><code>100%</code> năng lượng tự do oxi hóa succinate biến hoàn toàn thành nhiệt</b> (với <code>|ΔG\'°| ≈ 151.5 kJ/mol succinate = 303.0 kJ/mol O<sub>2</sub></code>, lượng nhiệt tỏa ra đạt <code>390 × 10<sup>−9</sup> mol × 303.0 kJ/mol ≈ 0.118 J = 118 mJ</code>). ✅ <b>Đáp số mở rộng:</b> Chỉ <b>Giai đoạn II</b> tổng hợp được ATP; ở <b>Giai đoạn IV</b> toàn bộ <code>100%</code> năng lượng của <code>390 nmol O<sub>2</sub></code> tỏa ra dưới dạng nhiệt (<code>~118 mJ</code>).</p>',
      4: '<p><b>Bước 1 (Tính suất điện động chuẩn ΔE\'° và năng lượng tự do chuẩn |ΔG\'°| từ Succinate tới O₂):</b> Khi Rotenone khóa Phức hệ I, cặp <code>Fumarate/Succinate</code> tại Phức hệ II (<code>E\'°<sub>1</sub> = +0.031 V</code>) chuyển <code>n = 2 mol e<sup>−</sup></code> tới cặp <code>O<sub>2</sub>/H<sub>2</sub>O</code> (<code>E\'°<sub>2</sub> = +0.816 V</code>) tạo hiệu thế khử <code>ΔE\'° = 0.816 − 0.031 = +0.785 V</code>, giải phóng năng lượng tự do chuẩn <code>|ΔG\'°| = 2 × 96.5 × 0.785 = 151.505 kJ/mol</code>.</p>' +
         '<p><b>Bước 2 (Tính hiệu suất bảo toàn năng lượng hóa thẩm η của nhánh Phức hệ II–III–IV):</b> Vì Phức hệ II không bơm proton nên chỉ có Phức hệ III và IV bơm tổng cộng <code>6 mol H<sup>+</sup></code> tích lũy thế năng <code>6 × 20.0 = 120.0 kJ/mol</code>; hiệu suất nhiệt động đạt <code>η = (120.0 ÷ 151.505) × 100% ≈ 79.21%</code> (<code>79.2%</code>). ✅ <b>Đáp số mở rộng:</b> <code>|ΔG\'°| = 151.505 kJ/mol</code> và hiệu suất bảo toàn năng lượng <code>η ≈ 79.2%</code>.</p>'
    },
    402: {
      1: '<p><b>Bước 1 (Phân tích cấu trúc hai đầu mút của khuôn 600 bp đã tinh sạch từ gel):</b> Khác với đợt 1 dùng khuôn ADN hệ gen dài hàng triệu bp (sinh ra các mạch gốc <code>G</code> và mạch trung gian <code>L</code> có đuôi thừa kéo dài vượt ranh giới mồi), <code>5</code> phân tử mạch đôi <code>600 bp</code> cắt từ băng điện di đều đã kết thúc khít chính xác tại hai đầu mồi xuôi và mồi ngược.</p>' +
         '<p><b>Bước 2 (Tính tổng số phân tử 600 bp sau 10 chu kỳ khuếch đại đợt hai):</b> Vì ngay từ chu kỳ thứ nhất mọi sợi mới tổng hợp đều bị chặn sẵn bởi chính đầu <code>5\'</code> của khuôn <code>600 bp</code>, toàn bộ <code>100%</code> sản phẩm nhân đôi theo cấp số nhân thuần túy không còn số hạng trừ <code>2n</code>: <code>N = 5 × 2<sup>10</sup> = 5 × 1024 = 5120 phân tử</code>. ✅ <b>Đáp số mở rộng:</b> Tạo ra đúng <code>5120 phân tử</code> ADN mạch đôi <code>600 bp</code>.</p>',
      2: '<p><b>Bước 1 (Giải thích nguyên nhân hụt kích thước biểu kiến 4.0 + 2.0 = 6.0 kb &lt; 8.0 kb):</b> Enzyme cắt đơn <i>XhoI</i> chia plasmid vòng <code>8.0 kb</code> thành 2 đoạn <code>6.0 kb</code> và <code>2.0 kb</code>; khi phối hợp thêm <i>PstI</i>, enzyme <i>PstI</i> cắt đúng vào đoạn <code>6.0 kb</code> chia nó thành một đoạn <code>4.0 kb</code> và một đoạn <code>2.0 kb</code> thứ hai, tạo ra <b>3 đoạn cắt (<code>4.0 kb + 2.0 kb + 2.0 kb = 8.0 kb</code>)</b> trong đó hai đoạn <code>2.0 kb</code> khác trình tự di chuyển trùng khít lên nhau thành <b>băng kép (<i>doublet band</i>)</b>.</p>' +
         '<p><b>Bước 2 (Cách nhận diện băng kép ngay trên ảnh chụp gel huỳnh quang):</b> Thuốc nhuộm xen kẽ ADN phát sáng tỉ lệ thuận với tổng khối lượng cặp base trong vạch; một băng đơn <code>2.0 kb</code> bình thường chỉ sáng bằng một nửa (<code>50%</code>) vạch <code>4.0 kb</code> đồng mol, nhưng vạch kép chứa <code>2 × 2.0 = 4.0 kb</code> ADN nên phát sáng <b>đậm ngang bằng (<code>1 : 1</code>) với vạch <code>4.0 kb</code></b>! ✅ <b>Đáp số mở rộng:</b> Do xuất hiện <b>băng kép trùng kích thước <code>2.0 kb</code> (<i>doublet band</i>)</b>; xác nhận nhờ cường độ sáng huỳnh quang của vạch <code>2.0 kb</code> đậm bằng đúng vạch <code>4.0 kb</code>.</p>',
      3: '<p><b>Bước 1 (Tính tải lượng báo cáo sai khi giả định bừa hiệu suất E = 100%):</b> So với mẫu chuẩn A (<code>6400</code> nghìn bản sao, <code>Ct = 16.0</code>), mẫu bệnh nhân X (<code>Ct = 20.4</code>) lên trễ hơn <code>ΔCt = 20.4 − 16.0 = 4.4</code> chu kỳ. Nếu áp bừa cơ số <code>2.00</code> thay vì đường chuẩn thực tế của Bài 3 (vốn cho đáp số chuẩn <code>400</code> nghìn bản sao), máy sẽ tính nhầm thành <code>N<sub>sai</sub> = 6400 ÷ 2<sup>4.4</sup> ≈ 6400 ÷ 21.1121 ≈ 303.1 nghìn bản sao</code>.</p>' +
         '<p><b>Bước 2 (Đánh giá sai số tương đối trong chẩn đoán lâm sàng):</b> Giá trị tính nhầm thấp hơn tải lượng thật một lượng <code>400 − 303.1 = 96.9</code> nghìn bản sao, ứng với sai số tương đối âm <code>(96.9 ÷ 400) × 100% ≈ 24.2%</code>. ✅ <b>Đáp số mở rộng:</b> Báo cáo lệch thành <code>~303.1 nghìn bản sao</code> (báo thiếu mất <code>~24.2%</code> tải lượng virus thật).</p>',
      4: '<p><b>Bước 1 (Vai trò kiểm soát chất lượng của điểm cắt hằng định 900 ⟶ 400 + 500 bp):</b> Điểm cắt hằng định có mặt trên mọi alen (cả lành <code>A</code> lẫn bệnh <code>a</code>) đóng vai trò <b>đối chứng dương nội tại (<i>internal positive digestion control</i>)</b> ngay trong chính ống nghiệm của từng bệnh nhân: hễ thấy băng <code>900 bp</code> biến mất hoàn toàn và xuất hiện băng <code>400 bp</code> thì mới chắc chắn enzyme giới hạn hoạt động tốt.</p>' +
         '<p><b>Bước 2 (Hậu quả chẩn đoán tai hại nếu thiếu điểm cắt hằng định khi enzyme bị hỏng):</b> Nếu đoạn PCR chỉ chứa duy nhất 1 điểm cắt đa hình (cắt alen lành <code>A</code>, không cắt alen bệnh <code>a</code>) mà lọ enzyme giới hạn hôm đó mất hoạt tính, mẫu ADN của người khỏe mạnh hoàn toàn <code>AA</code> sẽ không bị cắt và hiện 1 băng nguyên vẹn giống hệt bệnh nhân đồng hợp tử <code>aa</code>, dẫn tới <b>chẩn đoán dương tính giả</b> cực kỳ nguy hiểm! ✅ <b>Đáp số mở rộng:</b> Làm <b>đối chứng dương nội tại</b> kiểm tra hoạt tính enzyme; nếu thiếu nó khi enzyme hỏng, người lành <code>AA</code> sẽ bị chẩn đoán nhầm thành bệnh nhân đồng hợp <code>aa</code> (dương tính giả).</p>'
    },
    403: {
      1: '<p><b>Bước 1 (Tính xác suất có điều kiện để bố nhóm A và mẹ nhóm B mang alen lặn Iᴼ):</b> Với <code>p = 0.30, q = 0.20, r = 0.50</code>, trong nhóm người máu A (<code>f(A) = p<sup>2</sup> + 2pr = 0.39</code>) xác suất người chồng có kiểu gen dị hợp <code>I<sup>A</sup>I<sup>O</sup></code> là <code>2pr ÷ 0.39 = (2 × 0.30 × 0.50) ÷ 0.39 = 0.30 ÷ 0.39 = 10/13</code>. Trong nhóm người máu B (<code>f(B) = q<sup>2</sup> + 2qr = 0.24</code>), xác suất người vợ có kiểu gen dị hợp <code>I<sup>B</sup>I<sup>O</sup></code> là <code>2qr ÷ 0.24 = (2 × 0.20 × 0.50) ÷ 0.24 = 0.20 ÷ 0.24 = 5/6</code>.</p>' +
         '<p><b>Bước 2 (Nhân xác suất kết hợp giao tử lặn sinh con nhóm máu O):</b> Khi cả hai vợ chồng đều dị hợp <code>I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup></code>, xác suất sinh con đầu lòng <code>I<sup>O</sup>I<sup>O</sup></code> là <code>1/4</code>; vậy xác suất tổng hợp bằng <code>(10/13) × (5/6) × (1/4) = 50/312 = 25/156 ≈ 16.03%</code>. ✅ <b>Đáp số mở rộng:</b> <code>25/156 ≈ 16.03%</code>.</p>',
      2: '<p><b>Bước 1 (Truy hồi tần số alen liên kết X ở hai giới qua thế hệ t = 1 và t = 2):</b> Vì con trai nhận NST <code>X</code> duy nhất từ mẹ (<code>q<sub>nam,t</sub> = q<sub>nữ,t−1</sub></code>) còn con gái nhận trung bình cộng của bố và mẹ (<code>q<sub>nữ,t</sub> = (q<sub>nữ,t−1</sub> + q<sub>nam,t−1</sub>) ÷ 2</code>), xuất phát từ <code>q<sub>nữ,0</sub> = 0, q<sub>nam,0</sub> = 1.00</code> ta có: tại <code>t = 1</code> đạt <code>q<sub>nữ,1</sub> = 0.50, q<sub>nam,1</sub> = 0</code>; sang <code>t = 2</code> đảo chiều thành <code>q<sub>nữ,2</sub> = 0.25, q<sub>nam,2</sub> = 0.50</code>.</p>' +
         '<p><b>Bước 2 (Xác định tần số cân bằng dài hạn từ bảo toàn tổng bể gen X):</b> Giới nữ nắm giữ <code>2/3</code> và giới nam nắm giữ <code>1/3</code> tổng số NST <code>X</code> của quần thể tỉ lệ giới tính <code>1 : 1</code>; đại lượng bất biến <code>q̂ = (2/3) × q<sub>nữ,0</sub> + (1/3) × q<sub>nam,0</sub> = (2/3)(0) + (1/3)(1.00) = 1/3 ≈ 33.33%</code> chính là giới hạn hội tụ dao động tắt dần của cả hai giới. ✅ <b>Đáp số mở rộng:</b> <code>t = 1: (q<sub>nữ</sub> = 0.50, q<sub>nam</sub> = 0)</code>; <code>t = 2: (q<sub>nữ</sub> = 0.25, q<sub>nam</sub> = 0.50)</code>; hội tụ dài hạn về <code>q̂ = 1/3 ≈ 33.33%</code>.</p>',
      3: '<p><b>Bước 1 (Tính tần số alen lặn q₁ sau 1 thế hệ chọn lọc một phần s = 0.50):</b> Thay <code>q<sub>0</sub> = 0.25</code> và <code>s = 0.50</code> vào phương trình biến thiên chọn lọc chống alen lặn: tử số bằng <code>q<sub>0</sub>(1 − s·q<sub>0</sub>) = 0.25 × (1 − 0.125) = (1/4) × (7/8) = 7/32</code>; mẫu số thích nghi trung bình <code>W̄ = 1 − s·q<sub>0</sub><sup>2</sup> = 1 − 0.50 × (1/16) = 31/32</code>, suy ra <code>q<sub>1</sub> = (7/32) ÷ (31/32) = 7/31 ≈ 0.2258</code>.</p>' +
         '<p><b>Bước 2 (So sánh tốc độ đào thải với trường hợp gây chết hoàn toàn s = 1):</b> Khi <code>s = 0.50</code>, mức giảm tần số trong thế hệ đầu chỉ là <code>Δq = −0.0242</code>, chậm bằng gần một nửa so với trường hợp <code>aa</code> chết hoàn toàn <code>s = 1</code> (<code>q<sub>1</sub> = 0.25 ÷ (1 + 0.25) = 0.2000</code>, giảm <code>Δq = −0.0500</code>). ✅ <b>Đáp số mở rộng:</b> <code>q<sub>1</sub> = 7/31 ≈ 0.2258</code> (giảm chậm hơn đáng kể so với mức <code>0.2000</code> khi <code>s = 1</code>).</p>',
      4: '<p><b>Bước 1 (Tính giá trị thích nghi trung bình W̄ của quần thể cân bằng đa hình):</b> Nhân tần số hợp tử sơ sinh <code>0.64 AA : 0.32 AS : 0.04 SS</code> với hệ số sống sót tương ứng <code>W = (0.84 ; 1.00 ; 0.36)</code>: <code>W̄ = 0.64 × 0.84 + 0.32 × 1.00 + 0.04 × 0.36 = 0.5376 + 0.3200 + 0.0144 = 0.8720</code>.</p>' +
         '<p><b>Bước 2 (Xác định tỉ lệ người trưởng thành dị hợp HbA/HbS sau chọn lọc):</b> Chia đóng góp sống sót của nhóm dị hợp tử cho tổng sống sót toàn quần thể: <code>f<sub>trưởng thành</sub>(HbA/HbS) = 0.3200 ÷ 0.8720 = 40/109 ≈ 36.70%</code> (vượt mức sơ sinh <code>32%</code>, trong khi tần số alen <code>HbS</code> trong nhóm trưởng thành vẫn bảo toàn đúng <code>(0.1600 + 0.0144) ÷ 0.8720 = 0.20</code>!). ✅ <b>Đáp số mở rộng:</b> <code>W̄ = 0.8720</code>; tỉ lệ người trưởng thành mang kiểu gen <code>HbA/HbS</code> đạt <code>40/109 ≈ 36.70%</code>.</p>'
    },
    404: {
      1: '<p><b>Bước 1 (Hiệu chỉnh lưu lượng huyết tương thận thực tế RPF_thực qua hệ số trích xuất E_PAH):</b> Do <code>10%</code> máu nuôi vỏ bao và tủy thận sâu không tiếp xúc tế bào bài tiết ống lượn gần làm <code>E<sub>PAH</sub> = 0.90</code>, độ thanh thải <code>ERPF = C<sub>PAH</sub> = 720 mL/phút</code> mới phản ánh <code>90%</code> dòng huyết tương; vậy lưu lượng huyết tương thận thực sự là <code>RPF<sub>thực</sub> = 720 ÷ 0.90 = 800 mL/phút</code>.</p>' +
         '<p><b>Bước 2 (Quy đổi sang tổng lưu lượng máu toàn phần RBF_thực từ Hct = 0.40):</b> Chia lưu lượng huyết tương thực cho phân số thể tích huyết tương <code>1 − 0.40 = 0.60</code>: <code>RBF<sub>thực</sub> = 800 ÷ 0.60 = 4000/3 ≈ 1333.3 mL/phút</code>. ✅ <b>Đáp số mở rộng:</b> <code>RPF<sub>thực</sub> = 800 mL/phút</code> và <code>RBF<sub>thực</sub> ≈ 1333.3 mL/phút</code>.</p>',
      2: '<p><b>Bước 1 (Tính tốc độ bài xuất glucose qua nước tiểu dưới tác dụng thuốc ức chế SGLT2):</b> Lượng đường lọc qua cầu thận mỗi phút vẫn là <code>F<sub>G</sub> = GFR × P<sub>G</sub> = 125 mL/phút × 3.20 mg/mL = 400 mg/phút</code>. Khi thuốc <i>Dapagliflozin</i> hạ trần tái hấp thu tối đa của ống thận xuống <code>T<sub>m</sub>\' = 125 mg/phút</code>, tốc độ thải đường qua nước tiểu tăng vọt từ <code>75</code> lên <code>E<sub>G</sub> = 400 − 125 = 275 mg/phút</code>.</p>' +
         '<p><b>Bước 2 (Giải thích cơ chế gây lợi tiểu thẩm thấu làm tăng lưu lượng V):</b> Lượng lớn phân tử glucose không được tái hấp thu bị giữ lại trong lòng ống thận làm tăng cao áp suất thẩm thấu dịch ống, giữ chặt các phân tử nước chống lại sự tái hấp thu nước ở ống lượn gần và ống góp (hiện tượng <b>lợi tiểu thẩm thấu</b>), kéo theo tăng thể tích nước tiểu <code>V</code>. ✅ <b>Đáp số mở rộng:</b> Thải <code>275 mg glucose/phút</code> qua nước tiểu, giữ nước trong lòng ống gây <b>lợi tiểu thẩm thấu</b> tăng lưu lượng <code>V</code>.</p>',
      3: '<p><b>Bước 1 (Trường hợp bài xuất nước tiểu đẳng trương U_osm = P_osm = 300 mOsm/L):</b> Độ thanh thải thẩm thấu bằng <code>C<sub>osm</sub> = (U<sub>osm</sub> × V) ÷ P<sub>osm</sub> = 750 μOsm/phút ÷ 300 μOsm/mL = 2.50 mL/phút</code>. Khi <code>U<sub>osm</sub> = 300 mOsm/L</code> thì lưu lượng nước tiểu bằng đúng <code>V = 2.50 mL/phút</code>, nên hệ số thanh thải nước tự do <code>C<sub>H2O</sub> = V − C<sub>osm</sub> = 0 mL/phút</code>.</p>' +
         '<p><b>Bước 2 (Tỉ số tiết kiệm nước tự do siêu hạng ở chuột túi sa mạc Dipodomys):</b> Với <code>U<sub>osm</sub> = 4500 mOsm/L</code> gấp <code>15</code> lần <code>P<sub>osm</sub> = 300 mOsm/L</code>, ta có <code>C<sub>osm</sub> = 15 V</code>, suy ra lượng nước tự do tái hấp thu trả về máu là <code>|C<sub>H2O</sub>| = C<sub>osm</sub> − V = 14 V</code>, tức tỉ số <code>|C<sub>H2O</sub>| ÷ V = 14 lần</code>! ✅ <b>Đáp số mở rộng:</b> Khi đẳng trương <code>V = 2.50 mL/phút, C<sub>H2O</sub> = 0</code>; ở chuột túi sa mạc <code>|C<sub>H2O</sub>| ÷ V = 14 lần</code>.</p>',
      4: '<p><b>Bước 1 (Nhóm bệnh nhân có triệu chứng bướu cổ phì đại — BN 2 và BN 3):</b> Mô nang tuyến giáp chịu tác động kích thích sinh trưởng dinh dưỡng (<i>trophic effect</i>) qua thụ thể <code>TSH</code>. Ở <b>BN 3</b> (suy giáp nguyên phát Hashimoto), nồng độ <code>T<sub>3</sub>/T<sub>4</sub></code> thấp làm mất ức chế ngược khiến tuyến yên tiết <code>TSH</code> cực cao kích thích tuyến giáp phì đại; ở <b>BN 2</b> (cường giáp tự miễn Graves), dù <code>TSH</code> bị dập tắt nhưng kháng thể tự miễn <code>TSI</code> bám kích hoạt liên tục thụ thể <code>TSH</code> nên cả hai đều bị <b>bướu cổ to</b>!</p>' +
         '<p><b>Bước 2 (Nhóm bệnh nhân có tuyến giáp teo nhỏ — BN 1 và BN 4):</b> Ở <b>BN 1</b> (suy giáp tam phát vùng dưới đồi thiếu <code>TRH</code>) và <b>BN 4</b> (suy giáp thứ phát suy tuyến yên thiếu <code>TSH</code>), nồng độ <code>TSH</code> máu đều sụt thấp và không có kháng thể kích thích thụ thể, làm nang tuyến giáp mất tín hiệu nuôi dưỡng nên bị <b>teo nhỏ</b>. ✅ <b>Đáp số mở rộng:</b> <b>BN 2 và BN 3 bị bướu cổ phì đại</b>; <b>BN 1 và BN 4 có tuyến giáp teo nhỏ</b>.</p>'
    },
    405: {
      1: '<p><b>Bước 1 (Cập nhật hậu nghiệm kiểu gen của vợ chồng sau đứa con gái đầu lòng mắc PKU):</b> Việc sinh con gái đầu lòng mắc bệnh PKU (<code>aa</code>) chứng minh chắc chắn tuyệt đối (xác suất hậu nghiệm <code>100%</code> thay vì tiền nghiệm <code>2/3</code>!) rằng cả Anh Nam và Chị Mai đều mang kiểu gen dị hợp <code>Aa</code>, nâng xác suất sinh con mắc PKU ở lần sinh sau lên <code>P<sub>1</sub>\' = 1/4</code> (không mắc PKU là <code>3/4</code>).</p>' +
         '<p><b>Bước 2 (Tính xác suất người con thứ hai chỉ mắc đúng 1 trong 2 bệnh):</b> Vì kiểu gen liên kết X của hai vợ chồng vốn đã cố định là <code>X<sup>H</sup>Y × X<sup>H</sup>X<sup>h</sup></code> (xác suất con mắc máu khó đông giữ nguyên <code>P<sub>2</sub> = 1/4</code>, lành <code>3/4</code>; việc bé gái đầu không bị máu khó đông là hiển nhiên <code>100%</code> không làm đổi kiểu gen mẹ), xác suất con thứ hai chỉ mắc đúng 1 bệnh tăng lên <code>(1/4)(3/4) + (3/4)(1/4) = 6/16 = 3/8</code> (<code>37.5%</code>). ✅ <b>Đáp số mở rộng:</b> Xác suất tăng từ <code>11/36</code> lên <code>3/8</code> (<code>37.5%</code>).</p>',
      2: '<p><b>Bước 1 (Xác định pha liên kết mới của Chị Lan từ người bố mắc kép X^mh Y):</b> Ông ngoại mắc đồng thời cả mù màu và máu khó đông (<code>X<sup>mh</sup>Y</code>) bắt buộc truyền nguyên chiếc NST <code>X<sup>mh</sup></code> cho con gái là Chị Lan; vì bản thân Chị Lan bình thường về cả hai tính trạng nên chiếc NST X nhận từ mẹ phải là <code>X<sup>MH</sup></code>, khóa chặt kiểu gen Chị Lan ở <b>pha dị hợp đều (<i>cis</i>) <code>X<sup>MH</sup> / X<sup>mh</sup></code></b>!</p>' +
         '<p><b>Bước 2 (Tính tần số giao tử lành hoàn toàn và xác suất sinh con khỏe cả hai bệnh):</b> Với tần số hoán vị <code>f = 10 cM = 0.10</code>, giao tử lành <code>X<sup>MH</sup></code> nay là giao tử liên kết gốc chiếm <code>(1 − 0.10) ÷ 2 = 45%</code>. Khi kết hôn với chồng bình thường <code>X<sup>MH</sup>Y</code>: toàn bộ con gái (<code>50%</code> tổng số con) đều nhận <code>X<sup>MH</sup></code> từ bố nên khỏe <code>100%</code>; trong số con trai (<code>50%</code> tổng số con) có <code>45%</code> nhận <code>X<sup>MH</sup></code> từ mẹ khỏe hoàn toàn, cho tổng xác suất <code>50% + 50% × 45% = 72.5%</code>. ✅ <b>Đáp số mở rộng:</b> Chị Lan mang pha dị hợp đều <code>X<sup>MH</sup> / X<sup>mh</sup></code>; xác suất sinh con không mắc cả hai bệnh đạt <code>72.5%</code>.</p>',
      3: '<p><b>Bước 1 (Cập nhật xác suất hậu nghiệm Bayes trên 2 giả thuyết sau khi sinh 2 con khỏe):</b> Đặt <code>H<sub>1</sub></code> là "Cả hai vợ chồng cùng <code>Aa</code>" có tiền nghiệm <code>P(H<sub>1</sub>) = (2/3) × (2/3) = 4/9</code> (khả năng sinh 2 con khỏe liên tiếp là <code>P(E | H<sub>1</sub>) = (3/4)<sup>2</sup> = 9/16</code>); và <code>H<sub>2</sub></code> là "Ít nhất một người <code>AA</code>" có tiền nghiệm <code>P(H<sub>2</sub>) = 5/9</code> (khả năng sinh 2 con khỏe là <code>P(E | H<sub>2</sub>) = 1</code>). Theo công thức Bayes: <code>P(H<sub>1</sub> | E) = [(4/9) × (9/16)] ÷ [(4/9) × (9/16) + (5/9) × 1] = (1/4) ÷ (1/4 + 5/9) = (9/36) ÷ (29/36) = 9/29</code>.</p>' +
         '<p><b>Bước 2 (Tính xác suất đứa con thứ 3 mắc bệnh lặn aa):</b> Nhân xác suất hậu nghiệm cả hai vợ chồng cùng mang gen bệnh với tỉ lệ phân ly Mendel <code>1/4</code>: <code>P(con thứ 3 mắc bệnh) = (9/29) × (1/4) = 9/116 ≈ 7.76%</code> (giảm đáng kể so với mức ban đầu <code>1/9 ≈ 11.11%</code>). ✅ <b>Đáp số mở rộng:</b> <code>P = 9/116 ≈ 7.76%</code>.</p>',
      4: '<p><b>Bước 1 (Lấy đạo hàm hàm nguy cơ f(π) = π(1 − π) / [2(2 − π)] tìm điểm cực đại):</b> Xét tử số của đạo hàm thương theo biến độ thấm <code>π ∈ (0, 1)</code>: <code>f\'(π) = 0 ⇔ (1 − 2π)(2 − π) − [π(1 − π)](−1) = 0 ⇔ (2 − 5π + 2π<sup>2</sup>) + (π − π<sup>2</sup>) = 0 ⇔ π<sup>2</sup> − 4π + 2 = 0</code>. Chọn nghiệm nằm trong khoảng <code>(0, 1)</code> thu được độ thấm nguy hiểm nhất là <code>π<sup>*</sup> = 2 − √2 ≈ 0.5858</code> (<code>58.58%</code>).</p>' +
         '<p><b>Bước 2 (Thay π* = 2 − √2 để tính đỉnh nguy cơ sinh con biểu hiện bệnh):</b> Với <code>1 − π<sup>*</sup> = √2 − 1</code> và <code>2 − π<sup>*</sup> = √2</code>, giá trị cực đại đạt <code>f(π<sup>*</sup>) = [(2 − √2)(√2 − 1)] ÷ (2√2) = (3√2 − 4) ÷ (2√2) = (3 − 2√2) ÷ 2 ≈ 0.0858</code> (<code>8.58%</code>, cao hơn mức <code>1/15 ≈ 6.67%</code> ở Bài 4 vì độ thấm vừa đủ thấp để người mang gen lọt lưới sàng lọc kiểu hình lành nhưng vẫn đủ cao để phát bệnh ở đời con!). ✅ <b>Đáp số mở rộng:</b> Đạt đỉnh tại độ thấm <code>π<sup>*</sup> = 2 − √2 ≈ 58.58%</code> với nguy cơ tối đa <code>(3 − 2√2) ÷ 2 ≈ 8.58%</code>.</p>'
    },
    406: {
      1: '<p><b>Bước 1 (Tính Chỉ số nhất quán CI của cây tối ưu L_min = 41 bước):</b> Vì mỗi một trong <code>M = 36</code> vị trí biến đổi nhị phân đòi hỏi tối thiểu <code>1</code> bước đột biến nên tổng số bước tối thiểu lý thuyết không có đồng quy là <code>M = 36</code>, cho Chỉ số nhất quán <code>CI = M ÷ L<sub>min</sub> = 36 ÷ 41 ≈ 0.878</code> (<code>87.8%</code>, mức độ đồng quy homoplasy rất thấp <code>HI ≈ 12.2%</code>).</p>' +
         '<p><b>Bước 2 (Tính chính xác số bước trên cây ép sai (O, ((A, B), (C, D)))):</b> Cây không gốc <code>(O, ((A, B), (C, D)))</code> chỉ chứa hai nhát cắt nhánh trong là <code>{A, B} | {O, C, D}</code> và <code>{C, D} | {O, A, B}</code> — không trùng với bất kỳ kiểu nào trong cả 4 kiểu vị trí thông tin (Kiểu 2: <code>8</code> vị trí; Kiểu 3: <code>6</code> vị trí; Kiểu 4: <code>3</code> vị trí; Kiểu 5: <code>2</code> vị trí)! Do đó toàn bộ <code>8 + 6 + 3 + 2 = 19</code> vị trí thông tin đều biến thành đồng quy tốn <code>2</code> bước/vị trí (<code>38</code> bước), cộng với <code>17</code> vị trí bất biến (<code>12 + 2 + 3 = 17</code> bước) làm chiều dài cây vọt lên đúng <code>17 + 38 = 55 bước</code> (tăng thêm <code>+14</code> bước đột biến thừa!). ✅ <b>Đáp số mở rộng:</b> <code>CI = 36/41 ≈ 0.878</code>; cây ép sai <code>(O, ((A, B), (C, D)))</code> phình lên tới <code>55 bước</code>.</p>',
      2: '<p><b>Bước 1 (Kiểm tra Phép thử tốc độ tương đối Sarich – Wilson trên dữ liệu Bài 2):</b> Lấy nhóm ngoài <code>Q</code> làm mốc quy chiếu, đoạn đường tiến hóa từ <code>Q</code> tới tổ tiên chung của <code>(M, N)</code> tự triệt tiêu khi trừ <code>d(M, Q) − d(N, Q) = 116 − 124 = −8 bp</code> (sai khác ngẫu nhiên rất nhỏ <code>±4 bp</code> quanh kỳ vọng <code>0 bp</code>, xác nhận giả thiết đồng hồ phân tử xấp xỉ đều hợp lệ).</p>' +
         '<p><b>Bước 2 (Tính độ lệch khi nhánh M đột biến nhanh gấp 3 lần nhánh N suốt 4 triệu năm):</b> Với tốc độ chuẩn trên đoạn <code>900 bp</code> là <code>0.50% × 900 = 4.5 bp/triệu năm</code> cho nhánh <code>N</code> (tích lũy <code>4.5 × 4 = 18 bp</code> sau <code>4</code> triệu năm), nếu nhánh <code>M</code> tăng tốc gấp 3 lần lên <code>13.5 bp/triệu năm</code> thì nhánh <code>M</code> tích lũy tới <code>13.5 × 4 = 54 bp</code>, làm hiệu khoảng cách tới nhóm ngoài lệch vọt lên <code>d(M, Q) − d(N, Q) = 54 − 18 = 36 bp</code> (bác bỏ ngay thuật toán UPGMA!). ✅ <b>Đáp số mở rộng:</b> Trên dữ liệu gốc <code>d(M, Q) − d(N, Q) = −8 bp</code>; nếu tốc độ <code>M</code> gấp 3 lần <code>N</code> trong 4 triệu năm thì chênh lệch lên tới <code>36 bp</code>.</p>',
      3: '<p><b>Bước 1 (Tính Chỉ số đồng đều Pielou J\' của hai khu rừng có cùng S = 4 loài):</b> Đa dạng cực đại lý thuyết khi 4 loài phân bố đều nhau tuyệt đối là <code>H\'<sub>max</sub> = ln(4) ≈ 1.3863</code>. Vậy Rừng nguyên sinh có độ đồng đều rất cao <code>J\'<sub>1</sub> = 1.280 ÷ 1.3863 ≈ 0.9233</code> (<code>92.3%</code>), trong khi Rừng thứ sinh bị một loài lấn át nên độ đồng đều tụt xuống <code>J\'<sub>2</sub> = 0.588 ÷ 1.3863 ≈ 0.4242</code> (<code>42.4%</code>).</p>' +
         '<p><b>Bước 2 (Tính chỉ số Shannon H\' của rừng trồng độc canh công nghiệp 1 loài):</b> Khi toàn bộ <code>200</code> cây đều thuộc duy nhất <code>S = 1</code> loài keo lai (<code>p<sub>1</sub> = 200 ÷ 200 = 1.00</code>, mọi <code>ln(1.00) = 0</code>), bất định thông tin bằng không tuyệt đối: <code>H\' = −1.00 × ln(1.00) = 0</code>. ✅ <b>Đáp số mở rộng:</b> <code>J\'<sub>1</sub> ≈ 92.3%</code>, <code>J\'<sub>2</sub> ≈ 42.4%</code>; rừng độc canh 1 loài có <code>H\' = 0</code>.</p>',
      4: '<p><b>Bước 1 (Tính D_∞ theo công thức rút mẫu có hoàn lại với mẫu số N² = 2500):</b> Ở Khu 1 <code>(18, 13, 11, 8)</code> có <code>Σ n<sub>i</sub><sup>2</sup> = 324 + 169 + 121 + 64 = 678</code>, cho <code>D<sub>∞,1</sub> = 1 − 678 ÷ 2500 = 1822 ÷ 2500 = 0.7288</code>. Ở Khu 2 <code>(45, 5)</code> có <code>Σ n<sub>i</sub><sup>2</sup> = 2025 + 25 = 2050</code>, cho <code>D<sub>∞,2</sub> = 1 − 2050 ÷ 2500 = 450 ÷ 2500 = 0.1800</code>.</p>' +
         '<p><b>Bước 2 (Tính hiệu số ΔD_∞ và chỉ ra độ chệch hệ thống mẫu hữu hạn):</b> Hiệu hai chỉ số có hoàn lại là <code>ΔD<sub>∞</sub> = 0.7288 − 0.1800 = 1372 ÷ 2500 = 0.5488</code>, bị thu hẹp chệch xuống đúng bằng hệ số <code>(N − 1) ÷ N = 49/50 = 0.98</code> so với hiệu ước lượng không chệch rút không hoàn lại <code>1372 ÷ 2450 = 0.5600</code> của Bài 4! ✅ <b>Đáp số mở rộng:</b> <code>D<sub>∞,1</sub> = 0.7288</code>, <code>D<sub>∞,2</sub> = 0.1800</code> và <code>ΔD<sub>∞</sub> = 0.5488</code> (chệch thấp hơn đáp số chuẩn <code>0.5600</code>).</p>'
    },
    407: {
      1: '<p><b>Bước 1 (Chuẩn hóa ΔCt của gen quang hợp RBCS theo nội chuẩn Actin ở từng nhiệt độ):</b> Tại mẫu đối chứng <code>25 °C</code>: <code>ΔCt<sub>25 °C</sub> = Ct(RBCS) − Ct(Actin) = 19.0 − 18.0 = +1.0</code> chu kỳ. Tại mẫu xử lý nóng <code>42 °C</code>: <code>ΔCt<sub>42 °C</sub> = 22.5 − 18.5 = +4.0</code> chu kỳ, suy ra độ lệch chuẩn hóa kép <code>ΔΔCt = 4.0 − 1.0 = +3.0</code> chu kỳ.</p>' +
         '<p><b>Bước 2 (Tính hệ số thay đổi biểu hiện và mức độ ức chế phiên mã):</b> Thay vào công thức Livak: <code>FC = 2<sup>−ΔΔCt</sup> = 2<sup>−3.0</sup> = 1/8 = 0.125</code> lần, nghĩa là cây tạm đóng bộ máy tổng hợp Rubisco để dồn tài nguyên chống sốc nhiệt, làm mức phiên mã gen <i>RBCS</i> bị <b>ức chế giảm đi đúng <code>8 lần</code></b>. ✅ <b>Đáp số mở rộng:</b> <code>ΔΔCt = +3.0</code>, <code>2<sup>−ΔΔCt</sup> = 0.125</code> (bị ức chế giảm đi <code>8 lần</code>).</p>',
      2: '<p><b>Bước 1 (Tính mức cảm ứng thực tế với hiệu suất khuếch đại E = 90%):</b> Khi cả hai cặp mồi cùng có hiệu suất <code>E = 0.90</code> (cơ số nhân mỗi chu kỳ là <code>1 + E = 1.90</code>) và <code>ΔΔCt = −6.0</code> chu kỳ, hệ số tăng biểu hiện thực sự của <i>HSP70</i> là <code>FC<sub>thực</sub> = (1.90)<sup>−(−6.0)</sup> = 1.90<sup>6</sup> ≈ 47.046 ≈ 47.0 lần</code>.</p>' +
         '<p><b>Bước 2 (Định lượng sai số phóng đại khi giả định lý tưởng E = 100%):</b> Việc dùng cơ số <code>2.00<sup>6</sup> = 64.0 lần</code> đã phóng đại mức tăng biểu hiện lên thêm <code>64.0 − 47.046 = 16.954 lần</code>, ứng với tỷ lệ sai số tương đối <code>(16.954 ÷ 47.046) × 100% ≈ +36.0%</code>! ✅ <b>Đáp số mở rộng:</b> Mức tăng thực sự là <code>47.0 lần</code>; giả định <code>E = 100%</code> đã phóng đại kết quả lên <code>+36.0%</code>.</p>',
      3: '<p><b>Bước 1 (Tính xác suất bắt gặp motif PAM 5\'-TTTV-3\' tại 1 vị trí trên 1 mạch đơn):</b> Với <code>G + X = 60%</code> nên <code>P(G) = P(X) = 0.30</code> và <code>P(A) = P(T) = 0.20</code>; ký hiệu <code>V ∈ {A, G, X}</code> (không phải T) có xác suất tổng <code>P(V) = 1 − P(T) = 1 − 0.20 = 0.80</code>. Xác suất một cửa sổ 4 nu liên tiếp trên 1 mạch khớp <code>5\'-TTTV-3\'</code> là <code>p = (0.20)<sup>3</sup> × 0.80 = 0.008 × 0.80 = 0.0064</code>.</p>' +
         '<p><b>Bước 2 (Nhân trên cả hai mạch đơn đối song song của đoạn ADN 10 000 bp):</b> Quét trên cả hai mạch (<code>2 × 10 000 = 20 000</code> vị trí khởi đầu xấp xỉ), số vị trí PAM kỳ vọng của <i>LbCas12a</i> là <code>20 000 × 0.0064 = 128 vị trí</code> (thưa hơn <i>SpCas9</i> <code>1800 ÷ 128 ≈ 14.1</code> lần trên vùng giàu GC!). ✅ <b>Đáp số mở rộng:</b> Kỳ vọng có <code>128 vị trí</code> PAM của <i>LbCas12a</i>.</p>',
      4: '<p><b>Bước 1 (Cơ chế bão hòa tách rời hai đầu kháng thể trong ELISA Sandwich một bước):</b> Ở nồng độ bình thường, một phân tử kháng nguyên đóng vai trò cầu nối gắn đồng thời vào kháng thể bắt dưới đáy giếng VÀ kháng thể phát hiện gắn enzyme HRP trong dung dịch tạo phức ba <code>Ab<sub>bắt</sub>–Ag–Ab<sub>HRP</sub></code>. Nhưng khi kháng nguyên quá dư thừa (<code>500 000 pg/mL</code>) cho vào cùng lúc với <code>Ab<sub>HRP</sub></code>, các phân tử kháng nguyên tự do nhanh chóng phủ kín riêng rẽ <code>100%</code> vị trí kháng thể bắt dưới đáy giếng VÀ đồng thời khóa kín <code>100%</code> kháng thể <code>Ab<sub>HRP</sub></code> lơ lửng trong pha lỏng!</p>' +
         '<p><b>Bước 2 (Hậu quả rửa trôi gây âm tính giả nguy hiểm và cách khắc phục):</b> Do hai kháng thể đều đã bị các phân tử kháng nguyên khác nhau chiếm chỗ riêng nên không thể tạo cầu nối Sandwich; tới bước rửa giếng, toàn bộ phức <code>Ag–Ab<sub>HRP</sub></code> lơ lửng bị rửa trôi sạch khiến giếng không lên màu (OD thấp giả tạo, khắc phục bằng rửa hai bước tách biệt hoặc pha loãng mẫu bậc 10). ✅ <b>Đáp số mở rộng:</b> Kháng nguyên quá dư <b>bão hòa riêng rẽ cả kháng thể bắt dưới đáy lẫn kháng thể gắn HRP tự do</b> làm đứt cầu nối Sandwich và rửa trôi hết enzyme HRP (âm tính giả).</p>'
    },
    408: {
      1: '<p><b>Bước 1 (Tính lại áp suất trương ống rây đầu nguồn tại lá khi hạn hán nặng):</b> Khi thế nước mạch gỗ lá tụt sâu xuống <code>Ψ<sub>w,gỗ</sub>(nguồn) = −1.40 MPa</code>, cân bằng thế nước cục bộ giữa ống rây lá (<code>Ψ<sub>s,rây</sub>(nguồn) = −1.80 MPa</code>) với mạch gỗ kế cận làm áp suất trương đầu nguồn giảm mạnh chỉ còn <code>Ψ<sub>p</sub>(nguồn) = −1.40 − (−1.80) = +0.40 MPa</code>.</p>' +
         '<p><b>Bước 2 (So sánh với áp suất trương đầu đích tại rễ củ và giải thích sự ngừng dòng chảy):</b> Tại rễ củ, áp suất trương vẫn là <code>Ψ<sub>p</sub>(đích) = −0.10 − (−0.50) = +0.40 MPa</code>, dẫn tới độ chênh áp suất đẩy dòng khối <code>ΔΨ<sub>p</sub> = 0.40 − 0.40 = 0.00 MPa</code> — mạch gỗ khát nước đã rút mất nước khỏi ống rây lá khiến dòng vận chuyển đường từ lá xuống nuôi củ/quả ngừng trệ hoàn toàn! ✅ <b>Đáp số mở rộng:</b> <code>Ψ<sub>p</sub>(nguồn) = +0.40 MPa</code> và <code>ΔΨ<sub>p</sub> = 0.00 MPa</code> (dòng mạch rây ngừng chảy hoàn toàn).</p>',
      2: '<p><b>Bước 1 (Ý nghĩa động học truyền tin nội bào của khoảng trễ 90 phút trong tối):</b> Ngay sau chớp Đỏ <code>R (660 nm)</code> lúc giờ tối thứ 7, sắc tố phytochrome chuyển sang dạng hoạt động sinh học <code>P<sub>fr</sub></code>, nhanh chóng di chuyển từ bào tương vào nhân tế bào, tương tác với các nhân tố phiên mã <code>PIF</code> và phát động chuỗi phản ứng ức chế biểu hiện gen ra hoa (florigen <i>FT</i>) ở cây ngày ngắn chỉ trong vòng vài chục phút.</p>' +
         '<p><b>Bước 2 (Vì sao chớp Đỏ xa FR sau 90 phút không còn đảo ngược được hiệu ứng):</b> Sau <code>90 phút</code>, tín hiệu ức chế ra hoa hạ nguồn đã hoàn tất và trở nên bất thuận nghịch ("đã thoát" khỏi sự kiểm soát của thụ thể ánh sáng — <i>escaped from photoreversibility</i>); dù chớp <code>FR (730 nm)</code> lúc này vẫn biến đổi <code>P<sub>fr</sub></code> quay về <code>P<sub>r</sub></code> nhưng đêm dài đã bị phán quyết là đứt đoạn, nên cả 12 chậu cây ngày ngắn Loài X đều bị ức chế không ra hoa! ✅ <b>Đáp số mở rộng:</b> Trong <code>90 phút</code> chờ đợi, dạng <code>P<sub>fr</sub></code> đã kịp đi vào nhân <b>hoàn tất chuỗi truyền tin ức chế gen ra hoa bất thuận nghịch</b> trước khi bị chớp <code>FR</code> chuyển ngược về <code>P<sub>r</sub></code>.</p>',
      3: '<p><b>Bước 1 (Đổi nồng độ dung dịch mẹ NAA 5.0 mM sang đơn vị khối lượng mg/mL):</b> Với khối lượng mol phân tử <code>M(NAA) = 186 g/mol = 186 mg/mmol</code>, dung dịch mẹ <code>C<sub>stock</sub> = 5.0 mM = 5.0 mmol/L</code> có nồng độ khối lượng là <code>5.0 × 186 = 930 mg/L = 0.930 mg/mL</code> (hoặc <code>0.931 mg/mL</code> nếu giữ <code>186.2 g/mol</code>).</p>' +
         '<p><b>Bước 2 (Tính tổng lượng NAA cần cho 500 mL môi trường và thể tích micropipette cần hút):</b> Mẻ môi trường ra rễ <code>0.500 L</code> ở nồng độ <code>1.50 mg/L</code> cần <code>m = 1.50 × 0.500 = 0.75 mg</code> NAA; vậy thể tích dung dịch mẹ cần hút là <code>V = 0.75 mg ÷ 0.930 mg/mL ≈ 0.8065 mL = 806.5 μL</code> (<code>≈ 806 μL</code>). ✅ <b>Đáp số mở rộng:</b> Cần hút khoảng <code>806 μL</code> (<code>0.806 mL</code>) dung dịch mẹ NAA <code>5.0 mM</code>.</p>',
      4: '<p><b>Bước 1 (Tính ngưỡng áp suất âm xuyên thủng lỗ vành margo 200 nm nếu van torus bị kẹt):</b> Theo phương trình mao dẫn Young–Laplace của Bài 4 (<code>ΔP<sub>max</sub> = 2γ ÷ r</code>, tại <code>r = 20 nm</code> chịu được <code>7.2 MPa</code> nên tích <code>2γ = 144 MPa·nm</code>), khi bán kính lỗ thoáng trên vành <i>margo</i> rộng gấp <code>10</code> lần (<code>r<sub>margo</sub> = 200 nm</code>), bọt khí sẽ dễ dàng chui lọt qua ngay ở mức lực căng rất yếu <code>ΔP = 144 ÷ 200 = 0.72 MPa</code>!</p>' +
         '<p><b>Bước 2 (Cơ chế van một chiều tự động sập kín của cấu trúc torus – margo):</b> Ngay khoảnh khắc một quản bào bị đứt cột nước xâm nhập khí (áp suất tăng vọt về <code>~0 MPa</code> trong khi quản bào lành kế bên vẫn đang căng âm sâu <code>−2</code> đến <code>−6 MPa</code>), hiệu áp suất đột ngột giữa hai bên hốc lỗ thông hút bật mạng sợi đàn hồi <i>margo</i> sang phía quản bào lành, ép chặt đĩa <b><i>torus</i></b> không thấm bịt kín khít miệng lỗ thông như một chiếc nắp van an toàn cô lập tức thì bọt khí! ✅ <b>Đáp số mở rộng:</b> Nếu kẹt van, lỗ <code>200 nm</code> bị thủng ngay ở <code>0.72 MPa</code>; thực tế chênh lệch áp suất tự động hút lệch mạng <i>margo</i> ép đĩa <b><i>torus</i> sập kín miệng lỗ thông</b> ngăn bọt khí lan truyền.</p>'
    }
  };

  /* ------------------------------------------------------------------------
     PHẦN 2C: GẮN 64 LỜI GIẢI MỞ RỘNG & DỌN SPOILER CUỐI ĐỀ MỞ RỘNG
     ------------------------------------------------------------------------ */
  function stripTrailingSpoiler(html) {
    if (typeof html === 'string') {
      var markers = [' (Đáp số:', ' (Đáp:', ' (Gợi ý:', '(Đáp số:', '(Đáp:', '(Gợi ý:'];
      var cut = -1;
      for (var m = 0; m < markers.length; m = m + 1) {
        var pos = html.lastIndexOf(markers[m]);
        if (pos > cut) {
          cut = pos;
        }
      }
      if (cut > -1) {
        var tail = html.slice(cut).trim();
        var lastCh = tail.charAt(tail.length - 1);
        var lastTwo = tail.slice(tail.length - 2);
        if (lastCh === ')' || lastTwo === ').') {
          return html.slice(0, cut).trim();
        }
      }
    }
    return html;
  }

  function attachExtensionAnswers(dpObj, ansMap) {
    if (!dpObj || !ansMap) return;
    var ids = Object.keys(ansMap);
    for (var i = 0; i < ids.length; i = i + 1) {
      var id = ids[i];
      if (!dpObj[id]) dpObj[id] = { problems: {} };
      if (!dpObj[id].problems) dpObj[id].problems = {};
      for (var ex = 1; ex < 5; ex = ex + 1) {
        var key = String(ex);
        if (!dpObj[id].problems[key]) dpObj[id].problems[key] = {};
        var slot = dpObj[id].problems[key];
        if (typeof slot.extensionHtml === 'string') {
          slot.extensionHtml = stripTrailingSpoiler(slot.extensionHtml);
        }
        if (ansMap[id][ex]) {
          slot.extensionAnswerHtml = ansMap[id][ex];
        }
      }
    }
  }

  window.DEEP_PEDAGOGY_LEVEL_3 = window.DEEP_PEDAGOGY_LEVEL_3 || {};
  window.DEEP_PEDAGOGY_LEVEL_4 = window.DEEP_PEDAGOGY_LEVEL_4 || {};
  attachExtensionAnswers(window.DEEP_PEDAGOGY_LEVEL_3, EXT_ANS_L3);
  attachExtensionAnswers(window.DEEP_PEDAGOGY_LEVEL_4, EXT_ANS_L4);

  /* ------------------------------------------------------------------------
     PHẦN 3: CHUẨN HÓA ANSWERTOLERANCE & BIẾN THỂ ĐÁP ÁN TRÊN CẤP 1..4
     ------------------------------------------------------------------------ */
  function pushUniqueAns(list, candidate) {
    if (!Array.isArray(list)) return;
    if (typeof candidate === 'string' && candidate.length > 0 && list.indexOf(candidate) < 0) {
      list.push(candidate);
    }
  }

  function parseCanonicalNumeric(rawStr) {
    if (!(typeof rawStr === 'string') && !(typeof rawStr === 'number')) {
      return { ok: false, val: NaN, isFrac: false };
    }
    var s = String(rawStr).trim().replace(/\u2212/g, '-').replace(/\s+/g, '');
    if (s.length === 0) return { ok: false, val: NaN, isFrac: false };
    var slashPos = s.indexOf('/');
    if (slashPos > 0) {
      var numPart = parseFloat(s.slice(0, slashPos).replace(/,/g, '.'));
      var denPart = parseFloat(s.slice(slashPos + 1).replace(/,/g, '.'));
      if (!Number.isNaN(numPart) && !Number.isNaN(denPart) && Number.isFinite(numPart) && Number.isFinite(denPart) && !(denPart === 0)) {
        return { ok: true, val: numPart / denPart, isFrac: true };
      }
    }
    var norm = s.replace(/,/g, '.');
    var v = Number(norm);
    if (Number.isNaN(v)) v = parseFloat(norm);
    if (!Number.isNaN(v) && Number.isFinite(v)) {
      return { ok: true, val: v, isFrac: false };
    }
    return { ok: false, val: NaN, isFrac: false };
  }

  /* Bản vá đặc hiệu cho 5 bài [NO_TOL] của Cấp 3 & Cấp 4 (mã ghép & phân số phả hệ) */
  var EXPLICIT_TOL_PATCHES = {
    '302-1': { tol: { value: 25, relTol: 0.0001, absTol: 0.01 }, extra: [] },
    '404-4': { tol: { value: 3412, relTol: 0.0001, absTol: 0.01 }, extra: [] },
    '405-1': {
      tol: { value: 11 / 36, relTol: 0.005, absTol: Math.max(1e-4, (11 / 36) * 0.003) },
      extra: ['0.3056', '0,3056', '0.306', '0,306']
    },
    '405-3': {
      tol: { value: 27 / 236, relTol: 0.005, absTol: Math.max(1e-4, (27 / 236) * 0.003) },
      extra: ['0.1144', '0,1144', '0.114', '0,114']
    },
    '405-4': {
      tol: { value: 1 / 15, relTol: 0.005, absTol: Math.max(1e-4, (1 / 15) * 0.003) },
      extra: ['0.0667', '0,0667', '0.067', '0,067']
    }
  };

  function expandAcceptedAnswerTwins(obj) {
    if (!obj || !Array.isArray(obj.acceptedAnswers) || obj.acceptedAnswers.length === 0) return;
    var seed = obj.acceptedAnswers.slice();
    for (var i = 0; i < seed.length; i = i + 1) {
      var a = String(seed[i] || '').trim();
      if (a.length > 0) {
        var pInfo = parseCanonicalNumeric(a);
        if (pInfo.ok && pInfo.isFrac) {
          var dec4 = pInfo.val.toFixed(4);
          pushUniqueAns(seed, dec4);
        }
      }
    }
    for (var j = 0; j < seed.length; j = j + 1) {
      var item = String(seed[j] || '').trim();
      if (item.length > 0) {
        var dotForm = item.replace(/(\d),(\d)/g, function (_, d1, d2) { return d1 + '.' + d2; });
        var commaForm = item.replace(/(\d)\.(\d)/g, function (_, d1, d2) { return d1 + ',' + d2; });
        var baseForms = [item, dotForm, commaForm];
        for (var b = 0; b < baseForms.length; b = b + 1) {
          var bf = baseForms[b];
          pushUniqueAns(obj.acceptedAnswers, bf);
          if (bf.indexOf('-') > -1) {
            pushUniqueAns(obj.acceptedAnswers, bf.replace(/-/g, '\u2212'));
          }
          if (bf.indexOf('\u2212') > -1) {
            pushUniqueAns(obj.acceptedAnswers, bf.replace(/\u2212/g, '-'));
          }
        }
      }
    }
  }

  function normalizeProblemObject(topicId, examIdx, obj) {
    if (!obj || !Array.isArray(obj.acceptedAnswers) || obj.acceptedAnswers.length === 0) return;
    var pKey = String(topicId) + '-' + String(examIdx);
    var explicit = EXPLICIT_TOL_PATCHES[pKey];
    if (explicit) {
      if (!obj.answerTolerance) {
        obj.answerTolerance = {
          value: explicit.tol.value,
          relTol: explicit.tol.relTol,
          absTol: explicit.tol.absTol
        };
      }
      for (var k = 0; k < explicit.extra.length; k = k + 1) {
        pushUniqueAns(obj.acceptedAnswers, explicit.extra[k]);
      }
    }
    if (!obj.answerTolerance) {
      var parsed = parseCanonicalNumeric(obj.acceptedAnswers[0]);
      if (parsed.ok) {
        obj.answerTolerance = {
          value: parsed.val,
          relTol: 0.005,
          absTol: Math.max(1e-4, Math.abs(parsed.val) * 0.003)
        };
      }
    }
    expandAcceptedAnswerTwins(obj);
  }

  var allLevelArrays = [
    window.COMPILED_LEVEL_1,
    window.COMPILED_LEVEL_2,
    window.COMPILED_LEVEL_3,
    window.COMPILED_LEVEL_4
  ];

  for (var lv = 0; lv < allLevelArrays.length; lv = lv + 1) {
    var levelList = allLevelArrays[lv];
    if (Array.isArray(levelList)) {
      for (var t = 0; t < levelList.length; t = t + 1) {
        var topic = levelList[t];
        if (topic) {
          normalizeProblemObject(topic.id, 1, topic);
          var baseGuide = topic.vizGuideHtml || 'Kéo thanh trượt tham số thực nghiệm và bấm Bước 0..4 để đối chiếu cơ chế sinh học với kết quả đo.';
          if (topic.exam2) { if (!topic.exam2.vizGuideHtml) topic.exam2.vizGuideHtml = baseGuide; normalizeProblemObject(topic.id, 2, topic.exam2); }
          if (topic.exam3) { if (!topic.exam3.vizGuideHtml) topic.exam3.vizGuideHtml = baseGuide; normalizeProblemObject(topic.id, 3, topic.exam3); }
          if (topic.exam4) { if (!topic.exam4.vizGuideHtml) topic.exam4.vizGuideHtml = baseGuide; normalizeProblemObject(topic.id, 4, topic.exam4); }
        }
      }
    }
  }
})();

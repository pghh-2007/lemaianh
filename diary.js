/* ============================================
   MY LITTLE DIARY — PHYSICAL BOOK EDITION
   ============================================
   Cấu trúc vật lý:
   - Sheet 0: bìa trước / mặt sau bìa trống
   - Sheet 1: trang lót DIARY / mặt sau trang lót trống
   - Các sheet tiếp theo: diary front/back
   - Sheet cuối: bìa sau đơn giản

   Mỗi object trong diaryEntries là một NỘI DUNG LOGIC.
   Nội dung dài sẽ tự chia sang mặt sau / sheet kế tiếp.
============================================ */

(function () {
  const diaryEntries = [
    {
      day: '20',
      month: '08',
      content: `      Sáng nay t với embe chơi liqi =)), chơi với embe vui lắmm, mà 2 đứa có xích mích 1 chút, tại ... t muốn embe chơi aya lên đầu t, nhma embe sợ thua =)), lúc đó t buồn lắm, tại embe thích lên đầu th ad chứ khong muốn lên taooo, aisss chỉ trách toy chơi khong đủ hay để embe khong tin tưởngg, nhma lúc sau t vẫn chủ động làm hòa, tại t bít embe là ebe hư ... à khong ngoann, ihiihi\n     Chiều thì embe vẫn iu t .. và t cũng thía =)), mìn vẫn iu nhau, những lúc nthe t càng thấy embe đáng yêu hơn baog hếtt, lúc 1ruoi chiều embe nhắn t là lịch học lùi đến 2ruoi, trông embe vui lắm =)), như bắt dc vàng í, fai t t cũng thế`
    },
    {
      day: '21',
      month: '08',
      content: `      Trời oii sáng nay mất điện, t khong call với embe dcc, embe nhớ cái lúc t ăn mì mà embe bảo t ăn nhìu ớt chuông áa, xog đang ăn thì sập át mất điện =)), nếu mà có nhìu pin là t call dc với embe ời, tại t toàn vứt dthoai cho th Bo để nó nộp hộ t chớ t lười xuống lắmm\n      T định sáng nay t rủ embe xem fim chung cơ, tại sáng mưa nên đc hủy lịch bóng đá sướng qaa =)), t định rủ embe xem cái fim the Sadness á, cái fim đấy là fim zombie, có thể là đúng thể loại embe thíc =))\n     Tầm gần trưa là cóa điện ời, lúc đó người t nó hơi ươn ướt =)))), nên là t di tắm, mà embe cứ bảo t kết hôn với "tắm" íiii, chả chịu, t yêu embe mà, "tắm" chỉ là đối tác qua đường của t thoii, hihi\n\n\n\n\n\n        Tối nay t khong vui lắm :<, t bị bme mắng vì chơi nhìu, t cảm thấy t dag trong gdoan nổi loạn, có thể nói là vạy, t cãi bme bằng dcc á, t thấy từ lúc có cam bme t cứ toàn soi t í, t khong thíc nthee, nhma t chả làm gi khác dc cả, qa buồnn`
    },
    {
      type: 'sticky-note-page',
      notes: [
        { content: `Lần đầu t viết nhật ký nnay trong đời luôn =)), mong là embe thíc .. tại từng câu từng chữ trong đây đều là cxuc thật nhất của t á` },
        { content: `Nó cóa nhìu tâm huyết của t để vào trong đó á, vui bùn gi cũng cóa nha nên nhớ đọc hết nhó` },
        { content: `Cuốn nhật ký này sẽ khá là dài đó, 1 quý cơ mà =)), nên là lúc nào chan chán thì cứ lôi ra đọc nha tại ...` }
      ]
    },
    {
      day: '22',
      month: '08',
      content: `  Nay t có nhắn là "để mà cưới mai anh thì chắc fai tuyệt giao với bme", t nói trêu thoiii =)))))), t khong nghĩ là mai anh sẽ buồn nthe, thsu rấc iu mai anh luon, sáng nay cũng xem dc fim the Sadness ròi, mie cái fim virut sếch, khiếp vl =)), xem mà ngại dùm, toàn cảnh máu me đâm chém kinh qá, nhma qtrong là nhiều lần trong lúc xiem t hỏi mai anh để tăng tương tác mà t khong nhận dc hồi âm :<, khá là bùn tại lúc đó khong biết lỗi của mình ở đâu nhma lúc sau mai anh nói ra là t biết vde nằm ở đâu ời, yêu mai anh lắm, mai anh cũng dặn t là sau thấy khác là hỏi luon tại mai anh sẽ nói, so cuteee =))
  Dạo này t thấy t vs mai anh bắt đầu nchuyen cởi mở hơn roii, có vẻ tyeu của mình nó càng ngày càng tnhien hơn ròi đấy =)), I like it, ối dồii giờ là 11g17' đêm ròi mà nhắn cgi đâyy:
"em cực kì cực cực cực kì yêu bạn, yêu bạn lắm lắm lắm luôn, và có thể trao hết cả cái trái tim này đi luôn ấy, muốn bạn giữ hộ, và muốn bạn giữ hộ cả đời", khong tính cho ngta ngủ hsao í, mà làm nvay hả troii, mất ngủ đấy biết khongg ... bạn yêu em, lê mai anh à
`
    },
    {
      day: '23',
      month: '08',
      content: `   Í sời, đọc chán chưa, chưa chán thì đọc tiếp mà chán ròi thì để lần khác đọc tiếp haa
   Nay t di học Lý từ 8g đến 11g còn mai anh thì đi tttm ăn dô li bi, thật là lâm li bi đát ..  =)))), t xaml cgi đấy, ờmmm, nhma thấy mai anh ăn dô li bi ngon qa, mẹ t bảo là trưa nay đc di ăn dooki nhma quên mất th bo có ca lúc 2ruoi nên hủy, mà delay thế nào đến tận t7 tsau, aaaaaa, khong đợi nổi luon, quá là chán ời, lúc đấy còn đang đói nữa chớ,dc ăn lun thì hết sẩy =))
 Lúc mai anh bảo là nhím dỗi mai anh vì mai anh suốt ngày "huy huy", t đọc bcuoi vl =)), tội nhím qa, nhma nhím ơi đấy là vợ anh mà nhím, nhím chỉ là em dâu thoi, hahahahahaha
 Nay t vs mai anh vẫn bàn về cái fim virut sét kia, t bcuoi qa, nhất là cái bà bếu, gặp cái th già kia lần 2 mặt chán đ buồn nói =)), nhìn chung thì fim nó bcuoi chứ khong sợ lắm, lần sau t sẽ tìm fim khác để t vs mai anh xem tiếp =))`
    },
    {
      day: '24',
      month: '08',
      content: `Nay t di dbong, sáng nay t ngủ dậy muộn, kiểu hqua cũng mưa to ấy, t nghĩ "chắc hnay mưa tiếp", mà thế nào sáng thấy th qchu gọi cháy máy =)), may mà t vx dậy dc, mà dậy là nhắn cho mai anh luonn =)), nhớ mai anh thoii, chứ qtam gi cái giải dbong, hqua t mơ đấy, t mơ mình dắt tay nhau giữa trời Hà Nội, di bộ dưới 1 buổi chiều tà lá rơi, nó lãng mạn lắm kìa, xog lúc sau kiểuuu .. t mơ t cõng mai anh =)), mà t cảm giác cõng mai anh nhẹ hều =)), xog ời mình nói chuyện nhìu thứ lắm, mà t quên hết ời =)), chỉ thấy t cứ nói gi là mai anh cũng cười =)), òoo thế mà lại hay
   Tối mai anh cứ diễn kịch câm íii, khong biết đến lúc mai anh đọc đc những dòng này thì mai anh còn nhớ khong =)), cứ vẽ vẽ xog ời dỗi t qua giấy =)), bcuoi thì vl, đáng yêu lắm, cái giấc mơ đêm qua lại càng làm t háo hức đến hôm dc di chơi Hồ Gươm cùng mai anh đấyy.`
    },
    {
      day: '25',
      month: '08',
      content: `Hí lô, vẫn như mọi ngày t đều dậy sau mai anh =)), sáng ra mà mai anh đã thoại cgi í, gì mà "lẹ lên khong là t mất kiên trì" =)), đúng là ebe tồ .. khong kém phần dyeu, ăn sáng xog thì có gọi lại cho ebe tồ ời, t thấy gọi mai anh là ebe tồ nghe dyeu qa =)), tối qua ngủ rõ nhìu mà sáng nay vẫn oải, xog là bảo mai anh là di ngủ=)), mà lên giường ngủ khong dc, lại dậy .. xog là di cắt tóc, cắt xog t vè t bảo mai anh là t cắt tóc hỏng, mà t nói ẩn ý nên chắc mai anh cũng khong để ý, nhma thra là toy hơi bị dtrai đấy hị hị
   Ờmm .. t vừa lướt full chat mess của mình hnay =)), t thấy nhắn toàn tào lao, chả hỉu sao nhma vẫn vui, cái vụ gu gồ ớt vẫn chưa xiem đc, chiều mai sẽ xem nhaa, tại t định xin nghỉ hóa og kia để trưa mai đi snhat th hiếu, xog chiều về nhà call với mai anh =))
  **P/s**: Ê lúc sau t tổng hợp nki để code mà sao t thấy nki ngày hnay nó ít với xàm vạy, anyways t vẫn copy full nha=))`
    },
    {
      day: '26',
      month: '08',
      content: `À nhong a sê ố, nay mai anh đi dọn vsinh lớp từ sáng, mà ebe tồ của t đang đến kì mà trường vẫn cứ bắt đi dọn, haiz .., thoi ebe cố gắng cứ học mãi ở CBQ xog sau t thành hiệu trưởng trường CBQ t cho mai anh miễn dọn vsinh nha =)), còn sáng nay t di đá giải chung kết, bùn lắm, thua ời, nhma cũng nén buồn để di ăn snhat th tài hiếu, xog chiều di hát mu síc bóc, về đến nhà ms bdau buồn =)), xog t mứi call cho mai anh mà lúc đó mai anh đang ăn cơm nên khong cóa nghe máy, t mứi dùng cái voice chat của messenger ở trong đoạn chat của t vs mai anh á, t cứ voice nhma nghe lại thấy khong hay lắm t lại xóa, xog t lại voice lại, mà cứ lặp  di lặp lại nthe tnhien t thấy chán hát qa nên t hết buồn luon =)), mai anh ăn cơm xog cũng hỏi han t, dyeuu lắm, t cũng kể hết luon, t thấy hphuc vô cùng khi có ng để t chia sẻ cxuc riêng của t á, t thích lắm, xog tối t hẹn mai anh vào ggmeet với call mess để tìm chỗ di ăn di chơi hôm 2/9 này nìe, chọn dc chỗ di chơi ròi =)), tìm dc cả điểm cuối cùng là ra công viên Tây Hồ vào hoàng hôn ời, mà t thấy cái chỗ đấy nó khong có ghế ngồi, t vẫn đag phân vân, chắc để mai tìm lại =)), còn chỗ ăn thì t vs mai anh quyết là đến đấy ròi tính =)), xog òi t vs mai anh ngôi nghịch cái ggmap, hết đi về nhà t ròi qua chỗ hthem của t, lượn lên nhà mai anh, qua chỗ hthem, lên chỗ chùa kim âu, lượn về trường mai anh =))), xog mai anh cũng chánn, nên mún xem t lập trình, nhma noooo, cnay là t lập trình để tặng mai anh mà, cho xem trước thì dở àaa, nên là ebe tồ khong dc xem hnay đâu ihihi =)) **<Đó đoạn này embe tò mò rùi nè =))>**
Mà t thấy càng ngày mình càng nchuyen với nhau nó tnhien hơn ấy, khong biết có fai do t ảo giác khong nhma .. anyways I love it, and you too
**P/s**: Tsao tui lại buồn embe zợ =))))), sao tui lại khong viết vào đây ta, chán thiệt giờ đọc lại khong hỉuu`
    },
    {
      day: '27',
      month: '08',
      content: `      Í sời hnay là thứ 5, sáng nay 8ruoi t mới ngủ dậy, mà check tnhan thấy mai anh "haiii" từ 7h15 =)), nay có mỗi skien chính là di về quê gặp mai anh, thế mà lại mưa, oi doi oiii, ahhhh .. sao nó lại mưa nhờ, t đợi từ sáng đến giờ chỉ để nhận 1 cái ôm từ mai anh thoi, cớ sao og trời lại cho mưa đúng lúc 5h chiều, lại còn mưa dài mưa dai mưa dẳng, haiz .. chả biết lói gi luon, mai anh cũng mong đợi nữa =)), t càng chánnn, nếu mà bt mưa nthe t cũng khong nói với mai anh đâu, tại khong mún mai anh bùn
      10h18 t mới về đến nhà, về nhà vẫn ê ẩm người, tại khong dc mai anh ôm, mai anh nợ t 1 cái ôm đấy, lúc di chơi gặp t fai trả 10 .. à khong 100, biết chưa tồ, hihihii =))`
    },
    ,
    {
      day: '28',
      month: '08',
      content: ` Chào tồ nhaa, nay tồ di khai giảng mà bị bà chủ nhiệm ghi là vắng khai giảng, rõ là mai anh di nhma vx bị ghi, ồ hóa ra là mai anh có đến thậttt, nhma đến mai anh khong nói cho bà í, bà í làm việc tắc trách nhì =)))), đáng nhẽ fai ra tiếp đón mai anh ròi mời vô ghế ngồi ròi điểm danh chứ, ebe tồ của mà bà í đối xử nthe, khong chấp nhận dc, nhỉ =)), haiz .. với cả nay cái lúc chơi liqi tâm trạng t khong có tốt, mà còn thua nữa, mắ chơi gem mà áp lực zữ, mấy lúc nthe t cần mai anh vực dậy tinh thần cho t cực, nhma mai anh bảo chơi gem to6 .. ợ, mai anh bảo là mai anh đùa nhma lời nói đầu môi nó toàn là sự tht thoi =)), xloii nha, nhma đây là nky tyeu nên t khong viết tiêu cực nữa đâuu, chiều t lại di học từ 4g30 dến tận 9g hơn og dạy hóa mới thả t, máaaa mệt vãi cức, mà trong giờ á hả, t cứ liếc dthoai thoii, mai anh nhắn qa trời, mà og í tia nhanh lắm, t sợ t nhấc lên t rep 1 cái là "phùng huy mang điện thoại lên đây" =(((, chả chịu, thoi thì đành ngậm ngùi nhìn ebe tồ độc thoại .. về đến nhà mệt lớm, dc trả quyền công dân là rep mai anh luonn, để mai anh đợi mai anh kêu gào thảm thít =))`
    },
    ,
    {
      day: '29',
      month: '08',
      content: `Yà húuuuu, lại là t đây =)), lâu lắm ròi mìn mới gặp lại nhau, cụ thể là 8 tiếng, nhma sáng nay t cứ toàn bận nhiều việc vặt qa, lu bu vl =)), khong có tgian dùng dthoai để call với mai anh, đến tầm gần trưa mới xog xuôi thì fai di nấu cơm luon, mí nay nhặt rau đen hết móng =)), hoii sau t sẽ nhặt hộ mai anh, để cho mai anh khong bị đen móng, cho mai anh phụ trách khoản trộn mì với rán trứng =))), mà hnhu hôm nay là thứ 7 ròi đấy =)), ngày mai là CN, ngày kia là T2 .. ròiii đếnnn T3 .. ihihihihiihii xog hsau là di chơi ròi =)), nghĩ tới thoi là đã thấy fai học thêm 1 ca Lý ngày mai và 1 ca Hóa ngày kia ròi đấy .. nhma khong sao nghĩ tới việc sắp dc di chơi với mai anh là t lại miễn cưỡng học ời =))`
    },
    {
      day: '30',
      month: '08',
      content: `Uề, nay khong nói dc gi nhìu cả, kiểu t với mai anh khong có nói dc nhiều với nhau, mà t để ý nha, khong hẳn là so sánh với mqh trc nhma mqh này t thấy quá hoàn hảo về mặt tcam =)), kiểu cho dù có nói ít hay nói nhìu hay nnao di chăng nữa thì tcam nó vẫn y nguyên, giống kiểu mai anh đã từ lâu trở thành 1 phần khong thể thiếu trong t ròi ấy, t thề =)), điêu sủa gâu gâu, nay thì khong cóa gi để nói nhìu nên t muốn nói là: mai anh oii, mai anh hay hỏi t có sợ mất mai anh khong ấy, t toàn cứng mồm thoii, t có trl là ngta mà bỏ mình hay yêu mình là do ngta qdinh, nhma t khong muốn mất mai anh đâu, mai anh cứ yêu t nnay nhe, tại mình còn nhiều điều chưa làm với nhau lắm luon, tuy khong fai mối tình đầu nhma tất cả mọi thứ đều là lần đầu. Love youu <3`
    },
    {
      day: '31',
      month: '08',
      content: `Hôm nay làaaa, 31-8, là 1 ngày vô cùng đặc biệt, cụ thể là cuối tháng 8, cbi bước sang tháng 9, càng gần hơn với ngày t và mai anh đi chơi, mứi ngày nào mai anh còn rủ vu vơ, giờ đã sắp di ròi =)), sáng nay có mấy th trẻ trâu qua nhà t chơi làm t khong call dc với mai anh, chiều thì t còn chs dc lq với mai anh 1 ít, chuỗi win, mà thế ếu nào tối cứ thua =)), chơi hẳn 2 tiếng mà t lỗ 1 sao, mai anh lỗ 3 sao .. bayg là 11g đêm và t vs mai anh vẫn dag tìm địa điểm chơi =)), lúc đầu là hẹn nhau ở Hồ Gươm cơ, mà có tuyến ra SVĐ Mỹ Đình ấy, nên là mình hẹn lại nhau ở Mỹ Đình thoai, nay t mới tìm dc mốc là Cầu Giấy là chỗ để chơi, nay t bngu qa, chắc ngủ luon đây, 11h18 ời, sức cùng lực kiệt =)), nhma vẫn yêu mai anh lắm, mà tầm 20' đổ lại mai anh rep chậm qaa, khong biết là mai anh làm gi, chắc là đang cố gắng tìm tuyến với nạp thêm kĩ năng sống cho bản thân dể khong bị lạc xe buýt=)), mà t hay ovtk lắm, mai anh biết t sẽ nghĩ gi màa, hoi bai bai t ngủ day.`
    },
    {
      day: '01',
      month: '09',
      content: `Íiiii suýt thì quên, nay là thứ 3 ròi, mai là thứ 4, mai dc gặp mai anh ời, thích vchuong =)), mai anh biết khong, nãy t chúc mai anh ngủ ngoan ròi t di ngủ ấy, t sực nhớ ra .. ui mình quên viết nky, thế là t phi vội từ tầng 2 lên tâng 3 (chắc mai anh dag thắc mắc tsao t lại phi từ tầng 2 lên tầng 3 mà khong phải là chạy ra giường ròi viết) thì t gợi lại ký ức cho mai anh nhó, là hôm đó mẹ t bảo xuống dưới bật dhoa ngủ cùng cho đỡ tốn điện nên là t xuống dưới ngủ, mà lúc cbi ngủ, mà chưa có vào giấc nên là sực nhớ ra chưa có viết, phi vội lên luon, sáng nay khong như mọi buổi sáng, mai anh dậy sau t =))), do là qua mai anh thức đêm chơi liqi, dc 1 hôm bme về quê chơi thâu luon =)), mà sáng ra sợ he, mama nhắn chục tin, lúc mai anh kể t là mai anh rón rén để dthoai lại xuống sofa t nghe bcuoi vcl =)), t nghĩ ngay là bị soi hết =))), cam có cảm biến hồng ngoại mà =)), thấy hết cảnh mai anh rón rén rón rén, t mà xiem lúc đag ăn chắc t phọt cơm =)), mai anh là ebe tồ, dyeu lắm, nay tâm trạng t chán, mai anh biết làm t vui cơ, nhma t sợ mai anh gượng làm, kiểu khong vui nhma vẫn làm, sợ thiệt đấy =)), nhma mai anh làm t vuii, nhma mai cũng fai vui, mà t thấy mai anh có vẻ vui, mai anh snghi với cxuc đơn giản hơn t tưởng nhiều =)), nhma mai anh biết nói dối nhaa, đồ ebe tồ .. dyeu, t ngủ day, mai dc gặp ebe ròi, ebe thấy t là fai ra ôm đấy biết chưaa, còn giờ thì t có thể an tâm ngủ ời`
    },
    {
      day: '02',
      month: '09',
      content: `Tr oii, hnay t bùng nổ cxuc ròi =)), di chơi với mai anh từ sáng đến chiều, đã vchuong, sáng nay mai anh dậy từ 5g kém để cbi, còn t thì 6g15 mới dậy =))nhma nay là mai anh vội vde tgian, còn t thì chỉ cần ra bến xe đợi mai anh thoii, nay t định quay từ lúc t ms ngủ dậy này, xog lựa qao cbi các thứ, xog quay cả đoạn phi ra đón mai anh, nchung là muốn quay hết nhma .. t quên =)))) lúc t ra bến xe mỹ đình thì cũng may là gặp luon mai anh, xog là nhờ mai anh đằng sau ggmap để t phi lên hồ gươm =)), lên đấy gửi xe xog di bộ ở quanh hồ, sáng nó cũng nắng nhma khong nóng, có gió thổi mát phết, lần đầu di với gái mà di riêng ló sướn qa mai anh oii, xog cóa vào cả đền ngọc sơn, tính thắp cái nhang xin vận học hành nhma quên, mà mai anh dyeu vlll, cả buổi toàn nắm tay t í, sợ lạc =))), xog òi nóng qa nên 2 đứa qdinh ghé vào tttm cho nó mát, đúng là mát tht, mát vc =))), t vs mai anh lượn 4 tầng luon, à khong 3 tầng, tầng 4 chưa kịp lượn thì ở tầng 3 có nhà sách, mai anh vào coi cọp với gthieu sách cho t thì đến giờ di ăn ời, mà đến chỗ ăn thì nó cứ nnao ấy, bất ổn qa, quán xiên bẩn t nghiên cứu kĩ ơi là kĩ mà hnay đến nó đóng cửa, tiếc vl, thoi thì ăn tạm bùn bò huế =)), xog vào chỗ co-play dể chơi, mình thuê phòng 2 tiếng nhma .. chơi game với xem phim có 30', 1 tiếng rưỡi nữa còn lại mình ôm nhau mai anh oii =)), lúc mà mai anh thơm t í, t tưởng mai anh chỉ thơm bthuong thoii, nhma khong ngờ mai anh hun, hun sâu, thế là t cũng hun luon =)), môi mai anh mềm vl, mà kiểu hôn lâu ấy, nước bọt nó cũng dính ở môi nó lại càng mềm =)), mà mình hun ltuc luon ấy, t mạnh dạn đoán trong tiếng rưỡi thì mình hun 1 tiếng ời =)))), ôm mai anh cũng thích, người gọn ôm thích lắm =)), như ôm gấu bông ấy, nhma đây là gấu 37 độ hihihi =)), mà công nhận từ lúc nthe tgian trôi nhanh tht, tí đã đến 2g fai checkout phòng tại có khách ở sau thuê từ 2g, nên là fai dừng tại đây thoii, ra ngoài thì cũng khong biết di đâu, mà mai anh muốn tham quan chỗ của t nên t dẫn mai anh ra trường t xog phi về nhà t =)), t nghĩ mai anh ngại nên t cũng khong dẫn mai anh vào, thoi thi để lần khác nhen =)), xog ròi phi từ nhà t ra đến bễn xe mỹ đình thì cũng là hết chuyến đi chơi ngày hnay ròi, buồn lắmm, còn nhiều cxuc vương vấn lại vl, nhma đành fai cho mai anh về thoii, về nhà t xem lại ảnh mà lụy buổi đi chơi ngày hnay vãi, nó bị dyeu ấy, t cũng chỉ có từ dyeu để diễn tả thoii .. và cả mai anh cũng thế nữa, mai anh nay xinh lắm, nhma t ngứa tay t sờ má mai anh nên chắc cũng trôi phấn =)), nhma khong thấy mai anh nói gi chắc mai anh tha cho t =)), buồn lắm nhma thoi fai chịu, hẹn mai anh 1 hôm gần nhất nháaaa, mình sẽ lại di chơi như hnay, lần này là lần đầu mà 2 đứa mình đi chơi nnay, fai gọi là suôn sẻ á, rất vui nữa, nhma t nghĩ lần sau di chơi còn vui hơn cơ, tại có knghiem từ lần này nên chăc chắn sẽ vui hơn =)), vạy nhaa, dài ùi, bai baii`
    },
    {
      day: '03',
      month: '09',
      content: `Hilo, giờ là 11h40 đêm, và mình vừa đưa công chúa của mình di ngủ xog ời, giờ cũng muộn ời, nên là mìn sẽ kể lại cxuc chính của cả ngày hnay thoi nhaa, sáng nay thì cũng bthuongg, cóa call với nhau xaml xaml thế là đến trưa =)), xog chiều mai anh di học oài, trong lúc mai anh di học thì t cóa di tduc, mà lúc về là mai anh off di ăn cơm, ăn xog là mìn lên mìn nchuyen, đến hnay vẫn còn cxuc vương vấn của ngày hqua .. thế mà đã trôi qua ngày di chơi ròi, vẫn nhớ như in cái vẫy tay của mai anh khi nhìn thấy t, chạy nhanh ra chỗ t luon =)), dthuong qaaa aaaaaa, toy vẫn lụy ngày di chơi hqua, chủ đề chính hnay thì .. hơi sét =))), nói còn hăng chứ, nói từ 9h đến 11h kém, mà chỉ cóa lquan đến lúc ở trong phòng riêng =)), chat sét với mai anh đúng là cực hình mà, nhma cũng nên bthuong hóa 1 chút, cho nó tự nhiên =)), nhma lố thì khê lớm =)), sét mức vừa fai thì ogee, sét xog thì .. bdau tâm sự, mỗi lần nói về cxuc lần đầu gặp nhau thì nó lại một khác, mỗi lần t nói lên snghi của mai anh cho mai anh nghe thì t càng thấy thương mai anh, t thra là người sống khá nhiều về cxuc, nhma do học khối tự nhiên nên tính cách nó cũng ăn theo 1 chút, nhìu cái mai anh kể mà t muốn rớt nước mắt, nhma bản thân t khong cho phép =)), và chắc mai anh cũng để ý là cách nói chuyện của bọn mình nó cũng tnhien hơn nhiều so với trc roài, t thương vợ tồ t lắm, vợ tồ cũng đừng sợ bị bỏ rơi nha, nếu có 1 ngày t rời xa vợ tồ thì t cũng chẳng nghĩ nổi lí do t rời di là gì đâu .. thế nhó, giờ t di ngủ đay`
    },
    {
      day: '04',
      month: '09',
      content: ` À nhong a sê ố, sáng nay t di khám skhoe trên trường mai anh oii, mă, mai anh còn nhớ cái ảnh tờ giấy khám skhoe t chụp cho mai anh khong, 168cm - 85kg, móa cái bà kia nghĩ sao ghi dc t 1m68 vạy trời, í là chỉ có dùng tai nghe với tay viết thoi hả, khong có động não xem sao lại m68 hả =)))), điên hết cả người, à xog đến cái lúc khám mắt, t quên đem kính, xog có bà khám mắt cho t bà ý chỉ cái chữ, t đéo thấy t cứ đọc thoi, xog bà ý mắng t khong biết thì fai nói là khong biết =((, tính bừa tí điểm mà khong cho cay thí, khám xog tính về ròi mà bno lại hẹn nhau ra quán ngồi nói chuyện, chả có cái chuyện gi mà cứ hẹn ra như phong trào =)), ngồi ở đấy lại liqi, chán ghe, 10ruoi mới về đến nhà, tắm xog 11g làm vội ván liqi với mai anh .. mà thua, nghĩ sao mai anh bảo t cay =)), thoii t giả vờ cay luon cho xem, chiều chơi tiếp mờ =)), mà mai anh 2ruoi fai dừng khong là bố dũn lại hỏi, xog cứ xaml xaml là cũng đến lúc t di học hóa, học 7ruoi tan, nay điều lệnh dc og thầy cho nghỉ đúng giờ hơi bị mạnh =)), t bảo là "thầy cho lớp nghỉ sớm con về call với mai anh", thế là thầy cho nghỉ luon, về là vào ghế làm luon full test reading với mai anh=)), mà mai anh dc 7.0 reading, giỏi vl, t khen tht đấy, lúc khen ở kia mai anh cứ bợ đít t, thoi t khen ở đây thì ai cản dc, mai anh giỏi, t khong fai khen mai anh chỉ vì lần này mai anh dc 7 mà là t thấy qtrinh cố gắng của mai anh, mới hnao mai anh bảo t là dc 3.5 ovr ấy =)), mà giờ thấy mai anh giỏi nnay t ghen tị nha, mà nay làm bài dc 5.0 là t biết sợ ròi =)), fai học lại gấp, thoii muộn roài. mai t với mai anh đều fai di khai giảng nên fai di ngủ sớm thoii`
    },
    {
      day: '05',
      month: '09',
      content: `Sáng nay khai giảng nè mai anh, đúng là năm nào cũng như năm nào, đều chán với cả toàn tản ra sớm, năm nay cũng chả có gi vui, nhma khai giảng xog bno rủ nhau di ăn manyo, ăn như dooki ấy nhma đa dạng món hơn, mie ăn ở đấy btao nghịch vãi thề =)), ở đấy có cái âu to để đựng đồ sống ấy, t khong dùng đúng công năng của nó, t dùng để đựng âu nước coca, xog rồi thêm 1 âu sprite =)), cuối cùng là 1 âu .. kem =))))), t bị quản lý nhắc ấy, lúc đầu là lấy kem vào bát ăn, bị nvien nhìn ròi =)), xog lsau là cầm nguyên âu to di lấy kem =)))), xog các chị nvien gọi qly ra =)), nhma trừ ngyeu với bme t ra thì khong ai cản dc t cả =)), qly ra nhắc t nói linh tinh xog chạy di luon, mang ra bàn xog mới có cái clip th hải đăng trợn ngược mắt lên =))), mắ t cười muốn tắc thở, đau hết bụng, xog chiều di chơi tiếp, 4g mới về để gọi cho mai anh, mà mai anh oii, dạo này t thấy cxuc t hay thất thường với mai anh quá, lúc thì t yêu mai anh vc, mà có lúc tâm trạng t chán t chả muốn nghĩ cgi ấy, chả biết tsao nữa, hay là như bayg nè, tnhien cái quan điểm yêu của t nó trỗi dậy í, hay ngắn gọn là tự ái, kiểu t khong muốn vào thế bị động của 1 ai cả, với mai anhh thì vẫn sẽ có nhiều lúc ngoại lệ, khong fai ít đâu nhma cũng sẽ có đôi lúc mà t dở chứng nên thành ra là tâm trạng t nó có hơi bất ổn, ban ngày thì khong sao đâu mà cứ đến đêm là nó dở chứng, mà t nghĩ phần lớn là do hôm di chơi đấy đấy=)), sau lần đấy là t unlock cái nghiện skinship ròi =)), oh noooo, đúng là cực hình mà, toàn fai tưởng tượng mà khong làm dc gi, t vs mai anh sẽ fai đỗ đúng nvong của dhoc để t thoát khỏi cảnh nnay thoii, quá đũ rồii .. ờmmm, nãy là tâm trạng t nó cũng đơ đơ ấy thế là t nhắn luon cho mai anh về quan điểm yêu ấy, thì t lại quên mất 1 điều qtrong là khong đặt mình vào vtri của mai anh, mai anh cũng muốn coi t là ebe của mai anh, nhma t lại quên mất, t quên mất mình là ebe của mai anh =)), nên là khi mai anh bảo t ngoan á, thì cxcuc của t lại phản ứng, hóa ra lí do là vì nthe =)), au mai gót, t yêu mai anh lắm, nha đầu ngốc ạ.`
    },
    {
      day: '06',
      month: '09',
      content: `Aaaaaa t nhớ mai anh qa, cả cái nky từ trc đến bayg thì đây hnhu là lần đầu tiên t nói nhớ mai anh =)), t khong biết nữa, nghe hơi vô tâm nhma bayg t thsu nhớ mai anh lắm, yêu xa nên ít trò để nghịch với nhau qaa, lại còn sắp vào năm nữa, càng ít tgian ntin với nhau hơn, sáng thì mai anh để dthoai ở nhà, trưa mới về dùngg, xog  chiều lại nthe =)), mnf vào năm mình vẫn iuu nhau chill chill nnay thoii, cũng nên đơn giản hóa việc skinship tại yêu xa nên nhu cầu cao vẫn khong đáp ứng nổi =)), t cũng sẽ lại fai tự hãm bản thân thoii, nào lên dhoc t mới đc buông lỏngg, chớ trc di chơi buông qa giờ vẫn còn ham =)), nay t vs mai anh làm lis, lis t cũng bị tụt band ròi, trc là 8.0 mà giờ còn cóa 7.0, aaaaaaa, mai anh bảo mai anh làm bừa nhma vẫn 7.0 giống t=)), à thực ra cái 7.0 của t sai fai 4-5 câu ngu ròi, lis t tạm chứ read t đau đầu lắm luon ròi, fai ôn gấp, aim 8.0 read =)), còn wri của t t nghĩ t tầm 7.0 là oge, speak khong ôn thả trôi cho 6.0 là dc, 6.5 giám khảo vui thì càng tốt =))), xog đến tầm đêm là bdau lôi nhau ra nói lại cái hôm di chơi =)), xog cũng hồi tưởng chút chút về lần đầu gặp nhau, xog các lần mà dc ở gần nhau cũng nói luon, mà giờ vẫn còn, cứ kể nnay t thích lắm, kiểu càm giác vẫn dag còn ở gần nhau ấy, nó buff năng lượng dữ dằn =))`
    },
    {
      /* ===== TRANG TỰ SỰ (tờ giấy nhớ khổ lớn dán bằng washi) =====
         Nằm ngay sau trang 06/09. Khi người đọc lật tới, chữ hiện dần như đang được viết.
         color : 'pink' (hồng) | 'yellow' (vàng) | 'mint' (xanh bạc hà) | 'lilac' (tím nhạt)
         title : dòng nhỏ ở đầu tờ giấy, để '' nếu không cần
         text  : lời nhắn của bạn. Xuống dòng bằng Enter. Khoảng 200–350 chữ là vừa tờ giấy
         sign  : chữ ký cuối thư, để '' nếu không cần */
      type: 'letter-note',
      color: 'pink',
      title: '',
      text: `Tồ ui, có thể là sau trang này sẽ khong có nhìu sticker, thậm chí là khong có lun í, mà cóa thì hơi bị công nghiệp =)), thông cảm nha tồ iu. Tại cnay tui code vào giữa tháng 11 á, tức là cũng sát ngày snhat của tồ rùi. Mà tồ cũng bít là gần vào gdoan nnay thì nó lại càng nhìu cái để học hơn í. Nên là tồ cứ đọc ndung thui nha, khong cóa sticker thì đừng bùn nhaa. Yeuu em tồ của tuii`,
      sign: ''
    },
    {
      day: '07',
      month: '09',
      content: ` Hôm nayyyyy là ngày đầu di học, qa chán luon, nghỉ hè 3 tháng nhma chỉ hào hứng học đúng gần 3 tiếng, xog lại như ngày cuối bế giảng, học dc đến 10h hơn là đầu bdau chập chập rồi, toàn nghĩ "sao giờ này mình fai học, đáng ra là dc ngồi call với mai anh roii", nghĩ tới mà chán, xog từ đó đến lúc về chỉ có xem giờ thoii, lúc tan học chộp vội cái máy ở hòm, ntin luonn, xog hnhu lúc đó là mai anh về nhà roài, đúng 11h47 trưa, mai nhắn phát là cùng lúc t mở máy luon, rep luon =)), eo ơi thề, cái cảm giác mà lúc trc dc nchuyen suốt ngày sáng tối, mà giờ chỉ dc nchuyen buổi chiều, đấy là do tuần này chưa học chiều, còn tsau còn học full chiều trừ t6, thì fai làm sao đâyyyyy, t sẽ ráng học nốt IELTS, xog học thêm SAT, tháng 1 thi nốt TSA là t sẽ có thể thở dc 1 chút để có thể kéo mai anh di nốt chặng đường còn lại =)), trc mắt là nthee, đêm nào mai anh với t cũng lôi chuyện cũ ra nói tiếp =)), tr oii t khong biết sau này thế nào nhma tyeu của mình đến bayg vẫn hoàn hảo lắm mai anh, t tự ngưỡng mộ tcam của mình ròi =)), hẹn mai anh ở dhocccc!`
    },
    {
      day: '08',
      month: '09',
      content: `  Helauu mai anhh, sao mà đã là ngày thứ 2 di học trên trường ròi, htrc với hnay nó giống nhau ở 1 chỗ là đều nhớ mai anh, kiểu ở lớp t khong nộp đthoai đâu, xog t để ngăn bàn ấy, thì nó cứ rung là t lại cầm lên theo bản năng là xem mai anh nhắn gi, nhma mới nhớ ra là mai anh khong mang dthoai, xog dc 1 lúc nhơ nhớ xog lại quên mất cái vụ mai anh để dthoai ở nhà, xog máy lại rung lại cầm lên xog lại nhớ là mai anh để dthoai ở nhà, nó cứ ăn sâu vào tiềm thức ròi ấy=)), quá yêu ròi nà, mà t thấy mai anh phi xe nhanh qa =)), khong có dc nthe đâu đấy, di nhanh nguy hiểm lắm, nhma hnao t cũng nhắc di cẩn thận roii, cứ về trưa là lại call =)), thíc qa trời, mà t cảm thấy, càng ngày t với mai anh càng hợp nhất ấy =)), t để ý là cách nchuyen của cả 2 toàn học nhau nhìu lắm, xog cách nchuyen nó bdau giống nhau ròi =)), càng ngày nchuyen càng hợp, nhiều lúc t ngồi đàn í, cả ở nhà lẫn ở trên lớp, t đều cảm tháy gặp dc người như mai anh t cảm thấy t may mắn vl=)), mai anh ngoan lắmmm, mai anh như ebe lên 3 í, thích là cười, chán là cọc =)), hay nhõng nhẹo nữa cte lắmm, cưng lắm tr oii, mai anh đừng có xa t đấy, mình còn nhìu cái chưa làm với nhau đâu đấy, tuy khong fai tình đầu nhma cgi cũng đều là lần đầu ..`
    },
    {
      day: '09',
      month: '09',
      content: ` Chào tồ nha, nay lại nhớ tồ ròi, trưa nay t còn khong về nhà để call cho tồ, nên là t qdinh call ở trường luon =)), t ngồi ở ngoài sân trường t call cho nó mát, chớ thra cũng nóng =)), nhma có gió thổi nên trung hòa hihihi, dc call với tồ là vui roài, nma lúc tắt call tồ chả nói iu t, hoặc nói mà nói bé t khong nghe rõ, quá bùnnn, nay đánh bóng rổ ẻ ra quần, tí ngất thiệt, tr oii, đánh cái trời nó nóng mà nó oi mà nó tùm lum tà la, t di khong vững cơ, nma mai anh cóa hỏi thăm t thì t đỡ nhìu roài, cũng chóng mặt ra phết đấy, nma lúc sau đỡ ròi may qa, ohjc xog tduc định học tin mà og thầy phi thẳng xuống lớp dạy, xog ròi t chán qa t call mai anh ấy, mai anh nhớ khong, t quay cả og thầy cho mai anh xiem cơ, xog mìn còn chơi cá ngựa =)), mai anh chơi giỏiii, thắng t luon ấyy, xog lúc học tin trời mưa luon, đú mắ nó mưa trắng trời, t tưởng mưa lâu nhma 1 tiết là nó hết ời, xog di về thoai, về nhà tắm xog là call luon cho mai anh, nhớ qa trời ròii, đúng là iu xa mà, nhìn couple iu gần mà thèm qa troii, nhma trc t lướt dc vid tiktok nói là khi bạn tìm dc tyeu của đời mình thì og trời sẽ thử thách bạn bằng kcach địa lý, t vx iu mai anh, mai anh vx hồn nhiên vô tư và iu t, t thích cái cảm giác bayg lắm, viên mãn là khi t vs mai anh đều đỗ vào dhoc vs ngành mình mong muốn, xog cả 2 sẽ có rất nhìu tgian di với nhau, nghĩ thoiii đã thấy sướn ròi`
    },
    {
      day: '10',
      month: '09',
      content: ` Đến giờ t vẫn run mai anh oi, hnay chắc là lần đầu thay đổi form viết nky, tại t run qa quên hết hnay nnao roii, lúc t dag ngồi làm bài tnhien có th nó gọi cho t, thì th này là cái th mà 2 tiếng trc t giao dịch với nó, t bán vật phẩm game lấy xiền ấy, mà bán có 12k thoi à, xog lúc sau nó gọi ấy, nó bảo với t là xin lại tiền, do nó chuyển nhầm, mà nó chuyển nhầm 190k, có vl khong, t bị xao động ròi, nhma lúc đầu t vẫn định trả, xog t hỏi nhóm t thì bno bảo nuốt, thế là t nhanh tay block luon, xog cũng khong nghĩ là nó sẽ fl xog ntin ở phần cmt video, t lại còn @ cả acc mai anh vào đấy, liên lụy qaa, lúc đấy t ms nhận ra sự việc nó nghiêm trọng roii, nên là t mới bảo mai anh, thì mai anh bảo trả, t trả luonn, may mà sviec nó khong di xa qa, sợ tht đấy, t lo cho mai anh lắm, t sợ việc của t mà lại liên quan đến mai anh, thật ra là nếu vẫn nthe nma t giao dịch bằng acc phụ của t thì mọi chuyện sẽ khác=)), thoii khong sao, vẫn nên trả cho ngta, tại tiền của ngta mà, khong fai tiền của mình, t nghĩ thấu roii, khong cóa dc lấy của ngta, với phần lớn là t sợ mai anh bị bno công kích, eooo t sợ cái đấy lắm ý, t dằn vặt vl, nma thoii, lúc sau mai anh ntin cute cuteo cho t roii, t khong nghĩ nữa đâu, thế nhé, 1 ngày hnay của t t chỉ nhớ nnay thoi hihihii`
    },
    {
      day: '11',
      month: '09',
      content: `  T yêu mai anhh, hôm nay 11ruoi t mới mở nky ra để viết á, nma t vẫn yêu mai anh quá .. t khong tìm dc cách nào để có thể giãi bày nỗi nhớ nữaa, t nhớ lắm, thsu nhớ ấy, t ghen tị với các cặp yêu gần, mấy th bạn t có ngyeu yêu gần xog di chơi nhiều thích lắmm, nma mai anh từ lâu đã là 1 phần trong csong của t ròi, dù có yêu xa hay yêu gần thì tyeu của t dành cho mai anh vẫn nthe thoii, hứ, đợi lên đại học đi, khong ai cản dc t gặp mai anh mỗi ngày nữa đâu, t gặp đấy, gặp nhiều lắm đấyyy, tyeu của mình chill quá mai anh, 2 đứa đều có chung 1 mục đích, cùng tiến với nhau, thế nên 1 năm sau fai thật hoàn hảo, nhất định là nvay!\n Nay t cũng đuối ời =)), khong còn sức nhớ cả ngày hnay nnao nữa, à hnay lớp t đổi chỗ, mà t dính ngay 1 đứa cgai khác, mà con này NPC quá (kiểu đơ đơ ấy) =)), ngồi cạnh nó thì t như tự kỷ, khong dc khong dc, thế nên là thứ 2 t sẽ ý kiến với cô CN để chỉnh lại, ihihihi, ebe tồ của t vào giấc dc 15' ròi, nếu mà ngủ cùng nhau thì t sẽ hun thật sâu vào môi mai anh đấy, t khong chịu dc đâu =)), thồi bai bai mai anh .. à khong vợ tồ anh di ngủ đayy`
    },
    {
      day: '12',
      month: '09',
      content: `  Nayyyy, là T7, hahahahaha từ hqua cóa tin vui là mai t sẽ vìa quê =)), ee nma nãy t chơi liqi với mai anh ấy, nên là mẹ t mới soi cam, xog mẹ t tức vì t chs gem mà lúc đấy là mẹ t muốn cùng t lên phòng bố xin tiền ăn tháng tại mẹ t muốn bố t cho xiền cơ =)), nchung là có nhìu vde lắm, thế mà lúc đó t lại chơi gem thế là mẹ t khong nhờ dc mẹ t mới tức, xog lúc sau xuống hỏi mẹ thì mẹ bảo là khong cần nữa, nma lúc đấy thế nào t lại khong giục mẹ để lên xin tiếp, xog mẹ nói t chơi nhiều xog t còn cãi lại thế là chịu luon ròi, khê luon =)), khong biết ngày mai sẽ nnao nữa, mong là sẽ bthuong trở lại tại mai t về quê thì mẹ t fai vui thì mọi chuyện mới suôn sẻ dcccc, nay mìn cũng có tí mâu thuẫn khi chơi gem mai anh à, chắc là tới lúc mai anh đọc dc đến đây thì mai anh vẫn nhớ, tại vì cnay mà t cũng buồnn, mong là lần sau chơi gem mai anh vẫn nhớ, mong là vạyy`
    },
    {
      day: '13',
      month: '09',
      content: `  Ú òaaa, đoán xiem hnay mai anh gặp ai nào, nay là CN đấy, ố ồ ô, gặp mai anh roii, thíc vchuong, ăn trưa xog ở nhà og bà là người t nó cứ bồn chồn, đợi đến giờ là di thoii, nma ê, og trời đái dắt, ợ .. khong mưa rào cơ, mà nó cứ lúc hơi hơi nhìu lúc ít, t sợ vl, t sợ lại lặp lại như lần trc, là vì quá mưa nên dù có về quê nma vẫn khong gặp dc mai anh, aim của t là lần nào về quê cũng fai dc gặp mai anh, khong gặp khong dc í chứ, thía là đúng lúc di thì trời nó ngớt mưa chứ, may qaa, xog mẹ t muốn chở t ra ngoài đầu đình, oke thoii, t cũng nghĩ tới chuyện mai anh sẽ gặp mẹ t roii, "cháu chào cô" =)))), ngại nhì ngại nhì, lần đầu gặp mẹ chồng runnn, về mẹ t feedback là nay mai anh chào mẹ mà mai anh run, nhìn ở ngoài mai anh trông nhỏ =)), thía là bai bai mama là đi chơi thoai, úi dời, hẹn trc ròi còn gi, phi thẳng đến music box thoi, úi dời, đúng là lần này .. nó bùng nổ hơn lần trc thiệt, cái tay t nó dc mở phong ấn =)), thíc vl, cái cảm giác mà tay t nó mân mê lưng của mai anh =)))), aaaaaaaaa cảm giác này nghiện vl, tay nó cứ sờ loạn hết cả lên, xog mai anh cũng có bảo là t sờ hơi bị lên trên ấy=)), có đoạn t còn luồn mie tay vào dây ngực của mai anh cơ .. nma lúc đó cái hormone oxytocine nó tăng cao qa, t khong kiềm chế dc=)), khong biết mai anh cóa kiềm chế dc khong hay sao mà khong thấy mai anh sờ ngược lại t ấy=)), khá thắc mắc nha, nma mai anhh .. đấm chim t, lần đầu đấm hụt, t dag mừng=)), thế quái nào lúc về vào thang máy ăn ngay 1 quả chính diện, mà mai anh đấm xog mặt tỉnh bơ, aisss, đợi lần sau di, lần sau mai anh biêt tay t`
    },
    {
      day: '14',
      month: '09',
      content: ` Halauu, nay ebe tồ có tội hơi bị toooo, biết là gi khong, hihi t cũng khong bít nma trưa nay tan học t cầm máy lên, điều đàu tiên là t nhìn tnhan xem mai anh cóa nhắn khong mà mai anh khong thấy nhắn gii, nma t đói qa t mứi di ăn trc, t di ăn vs th hdang để tí sang nhà qchu nghỉ trưa =)), mà hnay nó mưa, tr oi, t vs th hdang ngựa ngựa khong mặc áo mưa, thế là di đường ướt vl =)), đến nhà th qchu thì áo nhìn xuyên thấu mie luon, fai cởi ra để cho quạt thổi cho nó khô, xog ròi trong lúc đó làm ván lquan, mà btao đã hẹn với nhau là chs 1 ván thoii, xog ròi di học, thế đ nào hết 1 ván t nghỉ ròi mà bno vẫn chơi tiếp, xog t bị phụ thuộc vào bno, thế là t bị vạ lây, qa đau buồn di mà, xog đến tai cô giáo chủ nhiệm thế là cô bảo "những ai có tên trong danh sách này từ ngày mai thay phiên nhau trực nhật, nào cô cho dừng mới được dừng" =)))), thoii thì trực nhật cũng dc, cũng chill nma đ fai lỗi t, phắc, 2 th chó chs lq t vạ lây cay vl, thế là fai chịu à, hihihi mai anh oiii, t vẫn nhớ lúc mai anh ngồi lên người t ấy, xog cả lúc t kéo mai anh vào góc để hun ấy, ui dùi t nhớ hết đấy =))), ee t phấn khích lắm .. kiểu bầu khong khí nó nvay nên t phấn khích lắm, xog tay t còn sờ mó lung tung =)), sờ hết lưng mai anh roii, xog mai anh còn muốn cởi cả nút áo để t dễ sờ hơn =))))), ói dòi oii, thui lỡ tuột ra xong khong cài vào dc thì chít, tyeu mìn còn dài màaa, cứ từ từ thoii =))`
    },
    {
      day: '15',
      month: '09',
      content: ` Ối dồi ôi, sao nay mưa cả ngày vạy =)), mưa từ sáng đến đêm, og trời đang khót thay t vì nhớ mai anh qa đấy, chả trách dc, tại yêu đúng người mà, ngta hay bảo là: "nếu bạn gặp và yêu đc đúng người, thì og trời sẽ thử thách bạn bằng khoảng cách địa lý", nghe thoii là đã liên tưởng ngay đến t và mai anh roài, trưa nay t khong về nhà, t với bọn bạn đi ăn trưa xog t quay về trường, về trường phát là t phi vào canteen call với mai anh mà =)), mai anh cứ chụp cái ảnh nằm trên giường xog gọi t qa nằm í, t thíc đấy, nhma t khong qua dc thoi, đợi đén 1 ngày t qua dc di, t qua t chọt lét mai anh, ee mà mấy cái tiết chiều nay chán v, khong fai chán mà là do hnay t chán =)), tâm trạng t thi thoảng nó bị chập chập ấy, mà chập thì cxuc nó nhạy cảm v, nên là ít nhìu ảnh hưởng đén tồ nhà tui, lúc về mưa v, nma t ngựa lắm =)), t khong mặc áo mưa, thế là về nhà ướt nguyên cái áo, fai di tắm vội khong là ốm ra đấy, nay ebe còn có 2 câu đố sét siu hay =)), câu thứ nhất là "dang gì nhiều nước nhất" với câu 2 là "đạo gi mà mình điều khiển dc ngta", lúc đầu thì t chưa biết câu trl, nma lúc sau mai anh gợi ý với leak dần dần thì ra đáp án, t đọc thấy bcuoi v, nnay chắc chắn là mai anh suy từ câu trl thành câu hỏi, tại vì logic đặt câu hỏi của mai anh khong lẫn vào đâu dc =)), t yêu cách mai anh snghi và đặt ra vde, nó khong cầu kì, ngược lại còn đơn giản 1 cách ngây ngô ấy, nãy ntin dc 40' mà tâm sự lại chuyện cũ với nhau, cái hormone oxytocine nó tăng cao qa =)), khong biết tí có ngủ dc khong đây, thoii ngủ thoi để mai coằn di học, bai baii`
    },
    {
      day: '16',
      month: '09',
      content: `  Ê nay vẫn mưa, mưa lắm vchuong, lạnh ròi thì thoii lại còn mưa, ebe là ebe tồ, nay ebe lại đố mấy câu hại não ròi =)), nma ebe chưa dc t đố lại phát nào, thía là t đố ngược =)), tới lúc đó mới hỉu cảm giác của t đấyy, tính ra từ lúc di học trên trường thì mình ít có mấy cái hdong chung với nhau hơn, hạn hẹp tgian qa àa, có mỗi buổi tối để t bù đắp tcam cho mai anh thoii, xog hsau sáng chiều học hết, ráng thoii biết sao giờ, nay t khều chuyện mà =)), t mới nói chủ đề về sự trân trọng trong tyeu, thía là nói 1 hồi mà mai anh ovtk luon, t có bảo là t yêu cách nchuyen với snghi của mai anh, thía là mai anh mới bảo: "nhỡ sau này t trưởng thành, t khác di, thì mng có còn quý t khong, kể cả huy nữa" =)) úi dồi sao fai lo, khiếp tht, lâu lâu mới thấy ebe ovtk đấy, nhìn bayg thoii, bay giờ mai anh dyeu lắm, sau này khác qtrong gii, xog t mới cho mai anh xiem cái vid mà t bảo là giống t vs mai anh sau này, bà chị trong vid cũng nhõng nhẽo giống mai anh, thíc lắm, sau này t vs mai anh sẽ là nthe =)), nay thì chuyện tình nó cũng trôi qua êm đềm, tyeu mà =)), cũng fai có nốt thăng nốt trầm chứ nhờ, khong thì gọi gi là tyeu, đợi đến lúc snhat của mai anh mà mai anh nhận đc món quà này, khong biết baog mai anh mới đọc xog ta =)), ee dài lắm í, còn tận 2 tháng rưỡi nữa đó =)), cái quyển nky sẽ dài ngoẳng ngoằng luon, cho tha hồ mà đọc tâm tư của t`
    },
    {
      day: '17',
      month: '09',
      content: `  Nay vẫn mưa, ố dồ ô, mà sáng nay t thấy mưa qa, thế là t xin mama cho nghỉ, nma mama khong cho, mama bắt di học tại nay có 2 tiết Văn, nma đến lớp thì mưa to lắm, xog mama chở th bo di học, cũng ướt, thía là đến lớp t thấy mama nhắn cho t: "Mẹ xin lỗi [icon mặt khóc to], đáng ra mẹ nên cho các con nghỉ ở nhà" =)))), chịu ùi, nma đến lớp ròi thì thoi vạy, nma nay ở lớp cô giáo cũng có cô đi dạy cô khong di nên là sáng nay chơi suốt, toàn chơi liqi, mà nay vội qa t quên khong mua đồ ăn sáng nên khá là đói =))\nmai anh ời t nhớ mai anh lắm, nay t lại tiêu cực ờii, kiểu t cứ nghĩ ra mấy cái chủ đề tyeu xog t nói cho mai anh ấy, nma nó bị serious quớ =)), t khong thíc điều này 1 chút nàoo, nó giống như vấy bẩn lên 1 mai anh hồn nhiên ngây thơ trong sáng, khong thể nghe hay tiếp nhận mấy cái nnay dc, t thương mai anh lắm, yêu xa nên tâm lý t cũng có phần hơi bất ổn, NHƯNG MÀ chỉ là 1 CHÚT CHÚT CHÚT CHÚT thoi, tại nhớ mai anh qa mà, suy diễn đủ kiểuu ra luon ấy, t mnf hsau mai anh sẽ ntin nhìu hơn với t nha, tại t thích dc mai anh ntin, t thíc cgiac dc qtamm, đến giờ t vx bị bcuoi bởi 1 cái cxuc, snghi của mai anh =)), mai anh cứ bảo là mai anh lười gquyet cxuc, xog là quên luonn, how, sao có thể=)), nếu mà t vs mai anh ở gần nhau thì mai anh sẽ nhảy lên người t ôm ròi kể hết mọi thứ rùi, chỉ là qua tnhan nên mai anh lười kế hết, với cả cũng do nhìu yếu tô ngoại cảnh mà mai anh cũng khó thổ lộ, t hiểu ebe t lắm - 1 chiếc em bé nhí nhảnh mà t nghĩ cả đời khong thể tìm dc phiên bản thứ 2`
    },
    {
      day: '18',
      month: '09',
      content: `  Wo ai nii, ni ai woooo, nay t nhớ mai anh qa, thra hnao cũng nhớ nma hnay t nhớ mai anh nhiều hơn mọi hôm, t khong biết tsao nma đóa là cxuc của toy, t cứ nhớ lại lúc ở trong phòng music box với mai anh ấy, làm nhìu trò qa, thía là sáng nay có 4 tiết t nghĩ hết 3 tiết ròi, tiết cuối t nạp nluong dc nửa tiết bằng cách chìm vào giấc mơ tươi đẹp sau những snghi tạm thời khong thể với tới, t bị gvien Toán gọi dậy để chữa bài, may mà t làm full ròi, nma cô í bảo là sai câu nào chép phạt 5 lần câu đấy, thế là t bị chép phạt 10 lần ròi, qá đau buồn di màơ
  Nhma t vẫn nhớ mai anh í, cuộc đời đã cho t 1 ebe siêu dyeu roii thì fai rút ngắn kcach địa lý cho t di chứ, làm nnay thì khác gi tra tấn t đâuuu, chìu nay t còn học từ 1ruoi đến tận 8h tối mới hết học, qa mệc mõi, nay t thấy mai anh dyeu qa, t yêu mai anh phiên bản nhõng nhẽo, lúc đó thì t muốn dc bve mai anh lắm =)), haizz, chỉ mong sẽ có 1 ngày t có thể  `
    },
    {
      day: '19',
      month: '09',
      content: `  Hnay là thứ 7 =)), thíc qa dc nchuyen với mai anh cả ngày, 1 tuần dc 2 hôm healing, bonding với nhau là t7 và cn này t thấy như chiếc phao cứu sinh ấy=)), vì cả tuần học từ t2 đến t6 xog di lên trường ròi về nhà mệt vãii, nma trong tuần vẫn ntin =)), khong ntin thì có thể là t vs mai anh chét luon, hoặc là mỗi t, thíc qa, kiểu lúc còn hè í, hnao cũng call với mai anh hết nên là t thấy tgian dư dả quá, kiểu cũng khong nghĩ nhiều, xog lúc hè t chỉ nghĩ là vào năm thì tối nào cũng call thoii có gi đâu, nma t nhận ra là có quá nhìu việc fai làm, btap cũng nhìu, có call btrua, ở trường có gi vui thì cả 2 đều kể cho nhau thoii, tyeu khá là chill, hnay t hóng dc biến là cóa 1 cặp vạch rõ ranh giới với 1 cặp ctay á, cặp vạch rõ ranh giới là của th bạn t với 1 chị l12 á, chắc mai anh vẫn nhớ thoii, khong nhớ thì hỏi tui tui kể lại cho, với cặp kia là của th Kiên ấy, với con ngyeu nó, bcuoi qa th Kiên sv, gạ gái follow ig mình, nma để cho thấy là tyeu của mình đẹp qa mai anh, mấy cái kia chỉ là đòn bẩy dể t nói ndung chính thui, mqh của mình có thể gọi là gần như hoàn hảo khong tì vết =)), có 1 chút chút khong hoàn hảo là do nó cần thiết fai nthe, chớ hoàn hảo 100% thì khong bền dc đâuu, t trân trọng mai anh lắm, từng giây ntin với mai anh t đều quý hết, t chỉ mong 1 ngày nào đó, khong xa đâuu, t sẽ khong cần fai dùng dthoai để giao tiếp với mai anh nhiều nữa, thay vào đó t có thể dc ôm mai anh, dắt mai anh di ăn di chơi, dc chạm vào mai anh, nghĩ thoii t đã thấy thíc vl ròi, MNF CHO CẢ 2 ĐỀU ĐỖ ĐHOC NV1 ĐỂ CÓ TƯƠNG LAI TRÀN NGẬP HẠNH PHÚC =))`
    },
    {
      day: '20',
      month: '09',
      content: `  Khong liên quan lắm nma tròn 2 tháng kể từ ngày snhat t =)), sắp đến trung thu ròi =)), t dag có idea là mua bánh với candy tặng cho mai anh=)), thêm cái chun buộc tóc kèm 1 tấm thiệp =)), trong tuần sau t sẽ di mua bánh kẹo =)),  xog chủ nhật tsau sẽ mang di tặng tồ iu của t, t bị bí idea tặng quà quáa, ee mà t thấy, dạo này mình càng ngày càng sét hơn mai anh ơi =)), t nghĩ là t fai giữ cái đầu lạnh, chớ khong là hóng hếtt, mai anh biết là t muốn giữ cho mai anh sạch nhất có thể mà =)), chỉ là có thể thui, tại mai anh mún thì t chiều thoii nhờ, tối nay chát sét mạnh qa, nên là giờ viết nky mà đầu cứ toàn sét thoi ấy, thoi hnay xin phép viết ngắn =)), đại khái ndung chính là dag trong qtrinh cbi quà trung cho tồ, ròi giờ di nhắn tiếp với tồ bên mess đayy`
    },
    {
      day: '21',
      month: '09',
      content: ` Tr oii, viêt gi thì viết nma nói yêu tồ thì t fai viết đầu tiên: "Yêu tồ vcccc", t cảm thấy càng ngày t càng yêu mai anh hơn, t cảm nhận là thế, kiểuu, t muốn dc thể hiện tcam với mai anh, cái cảm giác thích một ai đó mà khiến t chủ động nhún nhường, ánh mắt nhìn mai anh cũng là ánh mắt mà chỉ trao cho người mình thương, mọi hdong t làm với mai anh đều chỉ muốn cho mai anh biết t yêu mai anh đến nhường nào, tất cả những thứ ở trên chắc fai lâu lắm roii t mới dc cảm nhận dc, t nghĩ là mai anh thành công rồi, mai anh thành công làm cho 1 cự giải gần như hoàn toàn mở lòng để yêu mai anh, t thấy điều đó quý giá hơn vô vàn những thứ khác áaa, tại t khong mở lòng thì thoii nma t đã mở lòng thì tyeu của t dành cho mai anh thsu là khong thể nào tưởng tượng nổi, sẽ khong còn tính tự ái như trc, cũng khong hơn thua với mai anh luonn, t cũng khong nghĩ là mình có thể mở lòng gần như hoàn toàn với mai anh nhanh nthe=)), thsu luon, t iu mai anh lắm, nma do nội tâm của t lớn lắm, nên giấu là bản năng roii, nma t lỡ yêu mai anh qá roi, fai làm sao bayg, mình vẫn còn dag lớp 12, à hnay lúc mai anh đang call cho t thì bố dũng vào, xog mai anh bị bố dũng nói khong học toàn call, xog giật điện thoại của mai anhh, huhu t thương mai anh lắm, t khong muốn mai anh bị ấm ức, càng khong muốn mai anh khóc đến mức người run lẩy bẩy, tsaoo lại nvayy, t khong cam lòng, mai anh nói khóc đến mức người run lẩy bẩy, t tức lắmm, chỉ cần thấy mai anh nthe thì t khong qtam đó là ai đã làm cho mai anh thành nvay đâu, mai anh giỏi lắm, mai anh dyeu lắm, mai anh biết làm việc nhà, mai anh còn biết rửa bát quét nhà lau nhà cơ, huhuhu mai anh giỏi màa, mng chẳng qua là đang ghen tị với mai anh mà thoii, ebe nghe bạn, ebe trong mắt bạn là 1 cô gái hoàn hảo vô cùng, ebe hội tụ đủ những thứ bạn cần roii, ebe trong mắt bạn xinh đẹp lắm, nào thấy bản thân có phần yếu kém thì gặp bạn nha, bạn sẽ cho ebe biết là ebe giỏi nthe nàoo`
    },
    {
      day: '22',
      month: '09',
      content: ` Mõi ngày t viết cnay là 1 ngày gần hơn với trung thu ròi =)), tuần này t fai về quê để gặp mai anh mới dc, mai anh sẽ dc nhận món quà của t =)), tuy khong có nhìu lắm (tại t bí idea á) nma t sẽ tặng mai anh nabati, tại t biết mai anh thíc ăn nabati, t cũng thíc =)), ăn khá ngon, t cũng biết mai anh thíc màu xanh dương, nên t có mua thêm cái chun buộc tóc hello kitty màu xanh dương với cái móc khóa cũng hello kitty màu xanh dương luon =)), hơi bị xinh đấy nhá, t có tự làm thêm cả cái hộp quà ở ngoài ấy =)), ee trừ cái hộp default ra còn lại t tự decorate hết đó nha, hôm tặng quà mai anh t sẽ đính kèm thêm 2 tiếng thầm kín nhó =))))), thíc chưa thíc chưa, t viết đến đây mà t thích lắm roài đấy nhá, gặp mai anh chỉ có muốn cuốn lấy mai anh thoii, t ghen tị các cặp yêu gần quá àa, nma t thấy bọn bạn t chtay nhiều qa, toàn chán nhau thoii à, chả hiểu sao lại chán nhau, đúng là mấy th khong biết hưởng thụ hết cái đẹp của tyeu =)), nay t healing cho mai anh bằng ... sét =)), sét càng ngày càng nặng đô mai anh oi, fai kiểm soát thế nào mà lúc nó chạm đỉnh nóc thì fai yêu gần thoii =)), khong là t khong chịu nổi đâuu, tuần này về quê là ebe tồ của t có quà trung thu roii, t sẽ nghĩ thêm xem còn gi thì tặng ebe tồ nhó`
    },
    {
      day: '23',
      month: '09',
      content: ` Ú ù, t thấy t cắt tóc đẹp trai qa troi, nma hnhu mai anh chưa khen t, t chả hiểu tsao, nma t chưa chụp ảnh tóc t cho mai anh xemm, nma mai anh khong khen, haizzz, ee mai anh cóa nhớ lần đầu mai anh hỏi t xem sét baog chưa ấy, ui t sốc vl =)), ý là t khong nghĩ một ngày mai anh sẽ hỏi nthe với t, lúc đó t dag chơi liqi mà t đọc đc nên t khá là sốc =)), t nhất thời khong biết rep nnao nên t để khung chat ở đấy, nma lúc sau mai anh thấy t rep lâu qa nên mai anh thu hồi, xog t giả vờ khong biết gi =)), t mới hỏi mai anh thu hồi gi thé, thì mai anh bảo là khong có gi, lại còn chối bảo là sticker gửi nhầm =)), xog t vẫn gặng hỏi tại t nghĩ mai anh sẽ khong dám hỏi lại, nma t khều hơi quá hay sao ấy =))), mai anh hỏi tiếp màa, t lại xịt keo =)), xog t lại giả vờ t chưa đọc tnhann xog mai anh thu hồi tiếp =)), xog sau lúc đó mai anh khong hỏi nữaa, úi dùi ui lúc đó t thở phào nhẹ nhõm, thoát pressing trong gang tấc =)), nma so với bayg xem, tr oii t chát sét mạnh hơn cả mai anh roii, đó t bảo mà, sẽ có ngày t thành tinh thoii, mà lúc đó mai anh sẽ fai sợ t, t chat thì mai anh sao có cửa ăn dcc, nma t vẫn thíc vibe tyeu trong sáng cơ, còn trong tối thì khi nào gặp nhau mình tính nhaa`
    },
    {
      day: '24',
      month: '09',
      content: ` Eee bcuoi vc, nay lúc th qchu ngủ trong giờ t vs th hdang lấy máy nó đăng note "a nhớ em lắm đấy" xog để nhạc buồn buồn=)) kiểu có 1 con cùng lớp là trc th qchu thích nma giờ th đấy nó vẫn thích hay sao ý, mà con kia cứ nhấp nhả th qchu, qchu kèo dưới ròi=)) với cả trc t học ĐTĐ cả cấp 1 với cấp 2, học thích vãi, csvc tốt vl, xog kiểu c2 nhiều lúc t lười học t khong học ấy, mẹ t toàn doạ t là "m học hết tháng này thôi tháng sau t cho m về trường công" lúc đấy t sợ vl mà kiểu cái mindset cũ của t là trường công sẽ toàn những tphan kiêu khong học hành gi, xog nếu mà về trường công thì thay đổi mtrg vs cả fai làm quen lại bạn mới ấy, lúc đấy t sợ lắm mà mẹ t cứ doạ=))) haizz t nhớ mai anh tồ của t lắm, trong tyeu t muốn skinship cực kì mà yêu xa nnay t khong chịu dcc, mai anh cũng thee nma fai chịu thoii biết sao giờ, thế nên mỗi lần gặp nhau fai thật "bùng nổ" =)), thì t vs mai anh mới chịu dcc `
    },
    {
      day: '25',
      month: '09',
      content: `  Ú là la nay là trung thu nè mai anhh, nếu mà theo dự kiến thì chủ nhật tuần này t sẽ dc về quê với mai anhh, nma khong dc như dự kiến ròi =((, quà t còn bông hoa t chưa làm, cái kẽm t mứi đặt htrc ở trên sốp pe =)), với cái túi đựng quà chưa về, hộp quà thi t cbi xog cho mai anh ròi =)), à còn bánh kẹo nữa, chắc mai t di mua nốt, chắc là đi bộ ra quán tạp hóa gần nhà, t sẽ mua cho mai anh nabati nha tại t biết mai anh thích ăn nabati, hmm để xem còn gi khong nào, kẹo chupachup nha =)), kẹo mút á, thêm cho 2 cái dây kẹo dẻo chua, í sời ngon nuônn, t đợi đến tuần sau để về quê t sẽ tăng mai anh quà trung thu muộn, t thương mai anh lắm, iu xa mai anh chịu nhiều thiệt thòi vl, khong thể thích lúc nào là gặp lúc đó dc, tại giờ mún gặp mai anh là fai phụ thuộc vòa bme t xiem chủ nhật tuần đó có về quê khongg, thì t mứi có cơ hội gặp mai anh, nếu tuần đó khong dc về thì fai đợi hẳn tuần sau mới dc về, chán lắmm, mai anh nhớ t mà t khong làm dc gii, t thương mai anh lắm, t chỉ muốn ôm mai anh vào lòng thoi ấy, embe tội nghịp của tuii, mỗi lần gặp tui hứa tui sẽ đền bù cho embe thật cẩn thận luon đóo`
    },
    {
      day: '26',
      month: '09',
      content: ` Hôm nay là th7 nie, ước gi mai t học xog t sẽ dc về quê nhờ, là t dc gặp mai anh ời, t sẽ dc ôm, dc hun, và dc ..., khong nói đâu hihihi, tự biết nhó, mình chat cnay với nhau nhìu qa riết t thấy quen tay với quen mồm ròii, mà khong chuyển dc lời nói thành hdong ngay bayg =((, lần tới gặp mai anh t fai tận dụng cơ hội 2 tuần 1 lần để có thể truyền tải lời nói thành hdong mai anh nháa=)), nay toàn chat sét =)), nên khong cóa nhìu cái để nói, hẹn mai anh ngày mai nha`
    },
        {
      day: '27',
      month: '09',
      content: ` Tối hqua bảo t: "Mai t sẽ trở thành 1 mai anh có vibe cute đáng yêu nhaaa", nma cơ địa chat sét thì vẫn vậy =)), t cũng toàn mồi chat nên là cứ bị vào guồng lúc nào khong biết cơ, ntin nnay riết quen roii, vibe cte khong biết còn khong đây, nói vạy thoi chớ vẫn còn, nma chừa chỗ cho chat sét nên bị lấp liếm ròii, mà t thấy gần đây level chat sét của bọn minh cứ thăng cấp ltuc ấy, chít mịa ròi cóa nhanh qa khong ta, t sợ kiểu hơi bị sớm á, chat nnay cái của t nó cứ bất ổn =)), khong chịu dc, nếu mà mai anh ở đây thì mai anh fai xử lý cho t gấp, nma tiêc là =(( mai anh khong ở đây nên fai để cho nó tự hết, qa buồn mà, fai đợi đến baog t mới dc thử cảm giác mà dc đặt tay vào trong đó nhờ =)), mai anh miêu tả mà t ham quá, tr ơi, chắc lần tới gặp mai anh, mới vào phòng chắc t đè mai anh ra m.. luon qa =), thsu luon đấyyyy, t chịu hết nổi roii, khong chat sét thì thoii mà chat sét thì fai làm thoii, khong là cứ như mỡ dâng miệng mèo ấy, t chịu khong dc =)), thoii fai di ngủ thoi, khong chét mất`
    },
        {
      day: '28',
      month: '09',
      content: `  Nếu mai anh đọc đến đây chắc mai anh cũng sẽ nhớ lại chuyện hnay thoi, t có kể cho mai anh là mình cần nghtuc lại về việc mà làm mấy cái nó di xa hơn ấy, t cảm giác là cả 2 đều khong thsu muốn làm nthe nma vì có cgi đấy nó thôi thúc ấy, cái bà mà đọc dc về tình trạng khong ổn của t bayg bà í đọc chuẩn thật, t cảm thấy khá là bất ngờ vì mẹ t nói lại câu nào là t suy đến chuyện của mình hếtt, thật ra có nhìu cách tiếp cận đến 1 tyeu đẹp đúng khongg, nma cũng dễ hiểu nếu 1 couple yêu xa mà cả 2 đều thích skinship thì tnhan tình iu bthuong nó khong còn đủ để thỏa mãn cả hai ấy, nma cái gi cũng đều có mặt lợi và mặt hại của nó thui, đến bayg t mới nhận ra dc mặt hại vô hình của nó, t sợ tương lai của t sẽ khong có gi, t khong sợ t khổ, t sợ những người liên quan đến t sẽ fai chịu khổ cùng t, t khong thể làm nthe dc, nên vì tyeu mà t fai để có tiền đồ của t đc sáng lạng, thì khi đó t có thể cùng người t yêu - tức là mai anh á, là mai anh tồ đó, sẽ dc cùng t làm nhìu điều đáng yêuu, chta sẽ cùng về 1 nhà, cùng làm nhìu hdong với nhau, t nghĩ lúc đó vẫn chưa muộn đâuu, mai anh biết khong, t có cảm giác là t khong dc về quê là có lí do cả, giống kiểu có cgi đó cản t về quê để làm chuyện đó á, thật lòng mà nói thì .. t muốn thử lắm =)), thsu luon, nma vì tương lai của t t khong cho phép bản thân dc làm nthe, hẹn mai anh lên dhoc nha, khi t cảm thấy mọi thứ thsu ổn định thì lúc đó mình sẽ hồi tưởng ký ức này lại nhaa
      **P/s:** Hmm =)), nma giờ t ngồi đọc lại t thấy mọi chuyện cũng khong quá nghiêm trọng đến thế=)))), ngược lại lại còn sướn nữa chứ hihihihihi, nhớ mai anh rùi đó nha (tui của ngày 21/11/26)`
    },
    {
      day: '29',
      month: '09',
      content: ` Helo tyeu nha, nay tyeu thấy saoo =)), tyeu có thấy tyeu của mình đẹp khongg, nó sẽ có thế hoàn hảo hơn =)), nma anyways I love every second talking to you, sáng dậy thì ntin vs mai anh đẻ gọi mai anh dậy nè, mà nay t dậy muộn hơn mai anh, dc 1 hôm dậy sớm hơn t hí hửng thí =)), xog cả 2 cũng di ăn sáng rùi cbi di học thoi, đến lớp mai anh khong có mang dthoai, chỉ có t thoi nên hnao t cũng nhắn xaml vào mess để trưa về mai anh đọc =)), t biết mai anh về mệt mà đọc dc mấy dòng tnhan của t thì chắc chắn sẽ vuii, nên hnao t cũng nhắn á, dyeu khong, trưa về thì t toàn qua nhà của th qchu tại cũng có thêm 2 th nữa cx qua, qua đấy thì lại khong call dc, chỉ có ntin dc thoai, nma vẫn vuii tại dc ntin với mai anh là t vui roài, xog chìu di học, trộm vía nay đhoa mát, chớ mọi hôm mất điện ltuc nóng chảy mỡ, nma cái vui nhất vẫn là học xog ròi vìa là cóa mai anh ntinn, mấy lúc trong giờ học mà t ngó máy khong thấy tbao mess thì t cũng thông cảm phần nào cho những hoàn cảnh cô đơn =)), họ fai chịu nthe gần như hết 1 ngày ó, tính ra là tui may mắn nha, cho embe ngoan xinh iu nhắn cho mỗi ngày thì khong ai sướn bằng, bọn bạn t chno còn cứ ntin xaml với mai anh kia kìa =)), mai anh kệ chno nha chno bị ẩm ic á, chno cứ chập chập xog cứ đòi nhắn cho mai anh .., t iu mai anh lắm, à hnay t đặt hoa màu xanh dương, quà của t toàn màu xanh dương á, là màu mà mai anh và t đều thíc luon, hoa chắc là ngày kia về =)), chủ nhật tuần này mà vìa quê thì mai anh sẽ dc nhận quà trung thu ... muộn, t iu mai anh lắm t khong mún cho mai anh thiệt đâu nên là .. ya I love you
      **P/s:** Ròi "helo tyeu" là cgii nữa zạ tròi, cnay mình tự viết á hả ..`
    },
    {
      day: '30',
      month: '09',
      content: ` Helu nha, mai anh đọc đến đây mai anh đã thấy chán chưa nè, nma t vẫn viết tiếp thui, món quà snhat này khi mà đến tay mai anh chắc hẳn sẽ ý nghĩa lắm đó nháa, tại ngày nào t cũng viết cnay mà, khong bỏ xót ngày nào đâu nè, nay t làm xog hoa cho mai anh rùi, hoa cũng là màu xanh dương luon á, huhu khong bít mai anh cóa thíc khong =)), trông cũng khong đến nỗi đâu nhờ, chắc là thía =)), xinh mà, mỗi tội khong bằng mai anh thui, à mà mai anh nè, để gợi 1 chút chuyện cũ cho mai anh nhá, tại nay t khong mún gieo nhìu nluong tiêu cực cho mai anh, nên t sẽ gói vào đây nha, mai anh cóa nhớ có lần mai anh kể là ngủ ngược ra bàn ở đằng sau khong, mà t thắc mắc là ctrai hay cgai á, xog mai anh bảo là đằng sau mai anh là bạn tên vân á, thì thra lúc đầu t chưa biết ở đằng sau mai anh làm nam hay nữ, nma t để ý 1 điều là mai anh khong có đề cập giới tính ở người bàn sau, nên t gặng hỏi, t cố tình chèn "con" vào câu hỏi á, để 1 phần muốn biết xem có thsu là nam hay nữ, thì mai anh trl khá ngập ngừng, giống như kiểu lấp liếm á, t cũng khong biết tsao mai anh lại nói nthee, t ghét bị lừa lắm, tại khong ai lừa dc t cả, t cũng ghét bản thân mình vì nhìn thấu dc lời nói của ngta, cday chỉ càng làm cho t buồn thêm thoii, giá mà t khong nthe thì có lẽ nhìu vde t đã khong snghi nhìu ròi, t có xem qua sơ đồ lớp thì thấy mai anh với vân ngồi khá xa nhauu, xog còn mấy chi tiết nữa, nma t quên ròi, mai anh có nhớ t bảo lúc đó cxuc t bị mâu thuẫn khong, umm nó mâu thuẫn giữa việc nói làm sao cho mai anh hiểu và cái tôi của bthan, nma t khong fai trẻ conn, t cũng biết snghi mà .. htai t vẫn chưa nghĩ ra dc lí do tsao mà mai anh lại lấp liếm nthe, t cũng khong muốn hỏi, t khong muốn dồn người mình yêu vào góc tường của tội lỗi, t biết mai anh khong cố tình, chỉ là mai anh hơi vô tư thoii, t cũng là ctrai mà, mai anh làm nthe mai anh nghĩ chno vẫn tập trung học hở, khong có đâu, chno nhìn mai anh đấy, cái đầu của chno nnao t hiểu rõ nhất mà, tại cùng là ctrai cả, mai anh đừng vô tư qa nhé khong t sẽ buồn lắm đấy =((`
    },
    {
      day: '01',
      month: '10',
      content: ` Nay cảm xúc của t bất ổn quá, t khong có tâm trạng để viết nky, hẹn mai anh ngày mai nhaa, yêu mai anh`
    },
    {
      day: '02',
      month: '10',
      content: ` Như đã hứa thì nay t qlai nha, tại nay t vuii á, nay lướt tíc tóc =)), t thấy vid ngày 02/10 là ngày qte tình yêu à, hay gi nhờ t quên ròi =)), khiếp cả cái năm mà nhìu ngày thía, thế mứi có lí do để tặng quà chứ nhờ, tnhien nay lại nhớ, t yêu cái cách mai anh tiếc tiền cho t, mai anh mdu có snghi đơn giản, kiểu mún gi thì sẽ là nthe á, còn khong dc nthe thì sẽ bùnn, t nghĩ t sẽ nhắc lại cái tính cách này của mai anh nhìu nhìu, tại t siu thích cnay, cả về cái phần mà mai anh dễ nổ CPU não bộ nữa=)), mai anh dễ bị quá tải ttin, chỉ cần 1 đoạn nhỏ nào đấy mà mai anh khong hiểu thì bộ não của mai anh sẽ tự xử lý bằng cách khong tiếp nhận thêm ttin =)), mai anh tồ qa àa, dyeu qa, sao t tìm dc một mai anh thứ 2 đây, mai anh bảo là mẫu cgai như mai anh đại trà nma t thấy hiếm v, kiểu mà vô tư nhưng cxuc mãnh liệt, kèm theo đó là knang logic vde hơi cóa 1 chút lag lag =)), dyeu vô cùng, chả bt có lí do gi để từ chối cả, ahhhhh người mà anh dắt di chơi sau này sẽ fai là em nhất định là em`
    },
    {
      day: '03',
      month: '10',
      content: ` Chào tồ iu nha=)), tồ iu ơi nay là thứ 7 vậy mai sẽ là .. droii =)), là chủ nhật, mà chủ nhật tuần này nnao ạ .. droii tui sẽ dc về quê gặp tồ iu =)), tồ iu vui khong zợ, chớ lúc nãy tui thấy tồ iu hớn hở lắm, lại còn "điên vì sướng" =)), chịu rùi, mà mai tồ iu sẽ nhận dc quà trung thu rùi, quà trung thu bị muộn mất hơn 2 tuần luon, nma tcam vẫn dc giữ nguyên trong hộp quà đó, khong cóa chạy di đâu đâu, mà t mong là mai mai anh gặp t mai anh sẽ chạy đến ôm t thậc chặt, chặt ơi là chặt, tại nthe t mứi thấy mai anh nhớ t đến nhường nào, chỉ ntin bảo nhớ t thui t chả tin đâuu, fai xem ôm t nnao t mứi tin cơ, t cũng chưa dc mai anh ôm tht chặt lần nào lun í, toàn t ôm thui à, mà ôm mai anh toàn ôm vội ròi di thui, khá là bùn nma khong sao tại t khong để tâm đâu, chỉ đợi có 1 ngày mai anh sẽ thấy t từ xa và chạy đến ôm t thuii, eo ơi thích vchuong, nhìn dyeu lắm luôn í, thế nhó mai là mai anh fai ôm t t đấy`
    },
        {
      day: '04',
      month: '10',
      content: ` Ú ù hnay có nhìu chuyện để nói nha, chiều nay là tui ship dc quà trung thu qua cho embe rùi á, embe phấn khởi lắm cơ =)), cái hoa tui làm embe thích nhất rùi, bảo tui là ngắm mãi chưa thấy chán=)), dc embe khen tui vui lắm chớ, quà của tui thì tcam là chính thui, embe vui là tui siêu thành công ời, đợt tới t sẽ bdau hoàn thiện quà snhat cho embe nha =)), kiểu mìn chia ra mỗi ngày làm 1 ít thì cũng khong tốn quá nhìu tgian cho 1 ngày đâu ihhi=)), với cả, nay embe .. bị t làm mất trinh rùi, NOTE lại nha, ngày 04-10 đó nha, embe fai yêu t nhìu nthe nào đây, thì mới dám cho t chạm vào chỗ trong trắng nhất của người phụ nữ vậyy, t biết để mà t dc chạm vào đấy thì embe fai snghi nhiều lắm, t luon tôn trọng mọi qdinh cảu embe, và dnhien là mấy lúc cần thiết thì đầu t vẫn fai lạnh =)), khong là hỏng óo, embe đừng sợ t sẽ bỏ embe nha, t biết hết về embe khong có nghĩa là t sẽ bỏ embe, mà ngược lại t càng trân trọng embe hơn, embe đã liều mình mà trao cho t thứ mà cả đời người phụ nữ chỉ có duy nhất 1 lần mà thoii, chình vì thế mà t càng yêu embe hơn baog hết, t đã chạm vào roii, đã lấy di của embe roii thì t fai làm gi đó để xứng đáng với những gi mà embe đã mất chớ, fai khong nào`
    },
    {
      day: '05',
      month: '10',
      content: ` Sáng nay trong giờ học t đang ngồi nghĩ xem t có thể về trường mai anh lúc ký yếu khong, t vẫn chưa biết dc nếu mà về chỗ mai anh thì di tuyến xe buýt nào, tại t định di xe buýt về chỗ mai anh á, cho nó tít kịm chi phí =)), t chưa bít nên mặc đồ gi nữa, t nghĩ là đến đó t sẽ mượn bộ vest của 1 thằng lớp mai anh chăng, ai đôn nâuu, t sẽ vuốt tóc đẹp trai nha =)), giày dép thì thoii, chắc t di dép thoi =)), giày di bí chân nắm, nếu mà biu ti fun thì sẽ gặp nhau buổi sáng =)), lúc đó t sẽ xin mẹ trước là sáng hôm chủ nhật cho t tự di xe buýt về chỗ trường mai anhh, thì t sẽ xin nghỉ 1 buổi lý, kỷ yếu mà, học 3 năm mới có 1 cái chắc là mẹ cho thuii, t cũng chưa biết nên đem thêm hoa khongg, nchung là tất cả chỉ đang là kế hoạch khởi đầu, nma t thấy khá là khả quan, maybe =))`
    },
    {
      day: '06',
      month: '10',
      content: ` Nayyyy, t hỏi mama về việc t có thể về trường mai anh khi mà lớp mai anh tổ chức kỷ yếu á, mama lưỡng lự, lúc đầu là bảo "khong" nma t fai nài nỉ chớ, t giãy lunn, nên là mama chuyển từ "khong" sang lưỡng lự rùi nè, tín hiệu siêu tốt, nma vẫn cần fai theo dõi thêm, tại còn 2 tuần, nay là t3 thì đến cn tuần nay xog đến cn tuần sau là mai anh sẽ kỷ íu, t dag snghi xem sẽ mặc outfit nnao, quần áo tùm lum t chưa cóa gi luon, t nghĩ là t sẽ mua 1 chiếc quần dài màu đen, kiểu quần âu or quần nào đó ai đôn nâu, với cái áo sơ-mi trắng hihi, vest thì t nghĩ là, t đến trường mai anh rùi mai anh sẽ xin cho t mượn 1 cái vest, t nhớ có th ở lớp mai anh cao m82 á, xin cái vest của nó mượn tạm 1 chút cũng dc=)), cnay thì nào mama t đồng ý thì t sẽ hỏi mai anh thêm về cnay nha, thra sự đồng ý này chỉ là vde tgian thui, chắc chắn t fai di, t fai di bằng dc, khong di là t khong phục, thsu luôn, t sẽ mua thêm 1 bó hoa nha, nma t khong biết t sẽ mua ở đây hay là đến đó mứi mua, hmmm t cũng snghi xiem nếu mà mìn đến tay khong thì cóa sao khongg, ee cnay t cũng sẽ hỏi mai anh sau nha =)), nhìu cái phân vân quá, nma giới hạn của t đag là sự đồng ý của mama =))`
    },
    {
      day: '07',
      month: '10',
      content: ` T nghĩ là =)), từ bayg đến hôm kỷ yếu của mai anh thì cái diary này sẽ chỉ toàn là plan để di gặp mai anh thoii, tại hnao cũng nghĩ đến á, nay tnhien mama lại bảo t là: "Nếu bayg con có 500k thì con sẽ mua gi", cái đầu tui nảy số hơi bị nhanhh, tui mới bảo là tui sẽ mua đồ kỷ yếu để dự cả 2 dịp =)), nói thía để thám thính xem mama nnao, thì mama bảo là thế mua nthe thì đã tìm dc chưa, thì tui bảo là tui tìm dc ời, xog mama bảo cho mama xem, thì tui bật lên =)), thía là mama ngó nghiêng 1 lúc thì chốt cho tui cái quần âu đen với cái áo sơ mi áa, cóa đủ đồ để mặc lúc di kỷ yếu mai anh roii, giờ t dag nghĩ xem sẽ tặng mai anh 20-10 cái gi nè, t định là hoa thui, chắc thía, mà chưa biết mua nnao cơ =)), ee nay mai anh bị bme mắng, nma cũng khong fai lần đầu, mai anh uất ức với buồn lắm, t nghe mai anh kể mà t cũng buồn theo, từ việc bme mai anh hay so sánh mai anh lung tung đến việc cái hxom mà làm gvien ấy, bà ấy tnhien như ruồi, t nghe t còn tức, thía là t mới soạn cái đoạn văn nlxh 2000 chữ t gửi cho mẹ mai đọc =)), eee t khong ngờ mẹ mai sẽ đọc 1 cách nghiêm túc và .. thả hẳn 2 tim =)), t thấy rất ít người lớn mà thả tnhan thả 2 tim lắm, cxuc nó sẽ fai nnao khiến cho mẹ mai thả 2 tim ta, lúc sau mai anh còn nói là cả bố và mẹ ngồi nchuyen với nhau nữa chớ, ee t vui lắm, bme mai anh thra cũng khong quá gò bó như t nghĩ =)), chỉ là chưa hiểu dc rõ ngọn ngành sự việc thoii, ee cái cảm giác mà giúp dc embe từ xa mà làm embe vui t thíc lắm luon ấy`
    },
    {
      day: '08',
      month: '10',
      content: ` Nay khong cóa gi đặc biệt cả, xin phép skip nhaa, mà có thể từ sau cóa mấy lần skip như này thì  mai anh cứ lướt trang mơi đọc típ nha love youuu`
    },
    {
      day: '09',
      month: '10',
      content: ` À nhong nhongg, nay là t tbao cho mai anh là t sẽ di chụp kỷ yếu ở trường mai anh roii =)), thra là t mún mai anh bất ngờ kiểu, siêu bất ngờ ấyy, nma t lộ nhìu hint qa nên mai anh cũm bất ngờ mức vừa thui, mai là mai anh di chơi ở Mai Châu ròi, di 2n1d luon, lúc đầu t tưởng là mai anh di trong ngày là sáng di tối về á, nma nghe tới là mai anh di 2n1d là t sựng luon, khong fai t khong muốn mai anh di mà là lúc đó t biết là mai anh đang bị hỏng dthoai nên là nếu mà di 2n1d mà khong có dthoai thì sẽ khong có ai ntin với t cả, nma may sao là papa dũn có di sửa máy cho mai anh, nay là sửa xog rùi, mà mai t lại bùn rùi, mai anh di Mai Châu ời thì chắc sẽ ít ntin với t hơnn, òm với cả nay cũng có nói 1 chút về hôm đi kỷ yếu á, t cũng khong hiểu cxuc của t nnao nữa =)), nma t biết hôm đó là ngày qtrong đối với mai anh nma t lại muốn mai anh dành tgian riêng cho t, ê tui bị hơi "ít kị" (ích kỷ) =)), t mún là sáng t sẽ chụp vứi mai anh, xog trưa cả 2 di ăng, xog chiều mai anh chụp tiếp, t có hỏi mai anh là mai anh cóa chụp full concept với lớp khong í, thì mai anh bảo cóa, òm tui tưởng là mai anh sẽ chụp đến 5g thoii, nma có thêm concept pháo hoa nữa, nếu mà như lịch ban đầu chỉ đến 5g là tản hết rùi í, thì chắc là chụp đến 3ruoi là xog ời, maybe and then t vs mai anh sẽ di chơiiii 1 chút, nma chắc là khong dc ời, bùn nha, đến nơi là thuần chụp ảnh luon á, khong biết lúc ở đấy t có bị khúc nào tự kỷ khong nhờ, tại mai anh lên lớp chụp ảnh ở trên lớp với gvien mờ, thoii kệ di khong nghĩ nữa đâu`
    },
    {
      day: '10',
      month: '10',
      content: ` Nay thứ 7 á, mà nay mai anh di chơi ở Mộc Châu với lớp nên là tui khong cóa gi để viết vô đây rùi, chỉ có ngồi ở nhà đợi mai anh về xả ảnh thoii =))`
    },
    {
      day: '11',
      month: '10',
      content: `  Yà húuu, mai anh di chơi vìa ròii, mai anh di chơi xinh qa àa, giá mà t đc đứng ở đó cùng mai anh, đứng lúc buổi tối hôm 2n1d á, dc đứng cùng mai anh lúc đó thì ôiiii tuyệt vời =)), tr oii t là người siêu nghiện skinship mà og trời lại thử thách t bằng việc yêu xa là sao tròi, ummm nay chta bàn về cái kỷ yếu của mai anh á =)), timeline theo tui thấy khá là rộng và có nhiều tgian trống, nma mai anh bị cô mainion dọa sợ mất ròi =)), mai anh xinh cô mainion cho ăn trưa ở ngoài, nma cô mainion từ chối thẳng thừng luonn, mai anh sợ rùi, nma mai anh khong mún t bị bơ vơ nên là đã hỏi tổ tư vân thì nhận dc kết quả là cứ trốn đi =)), thế là t lại khong bơ vơ à, thích thía, hôm đấy sẽ fai thật dtrai, hihi, áo sơ-mi trắng quàn đen vuốt layer rối, í sòi ee dtrai quá các bạn của mai anh ghen tị roii sao, ơ kệ chứ t là của mai anh mà =)), t là t tin tưởng cái đứa mà mai anh bảo là biết chụp máy đấy nhá, lúc đó mà khong bít chụp nha là thoii luon, là khong có gi để nói luon, tr ơi nghĩ thích quá tròi, ee mình sẽ có ảnh txvt saoo =)), quàooo\n Nhma mai anh oii, mai anh trong mắt t còn dyeu lắm, mình chỉ cần hết c3, vào dhoc là sẽ có tgian ở bên nhau ròii, mỗi ngày luon ấy, nhất định là nvayy\nP/s: Nếu mai anh mà để ý kĩ 1 chút thì phong cách viết nky từ lúc bdau đến bayg nó có sự thay đổi á, về mặt ndung lẫn cách truyền đạt cxuc =)), thử để ý mà xem, ở 1 trang nào đó đằng sau t sẽ nói chi tiết hơn cho =))`
    },
    {
      day: '12',
      month: '10',
      content: ` Ê t thấy là mấy ngày thường mình di học thì cóa ít chuyện để nói qá =)), mọi hôm thì t toàn viết cái này vào lúc 11h đêm trong tình trạng siu buồn ngủ =)), nma vẫn cxuc câu nào ra câu đấy nha, nên là nay t rút chút knghiem viết bdau từ 8ruoi luon =)), kiểu như là viết dc nhiu thì viết xog tí đỡ fai gấp gáp á, à t kể cho, t đang di hỏi chỗ để mua giày, biết tsao khong, thì tại t khong có giày hợp với kỷ yếu á, thì mua thoii, mà nãy t xin bố thì bố bảo là giày cũ vẫn oke, òmm ý là t thấy di giày đó với quần này thì nó cứ bcuoi ấy, mai t sẽ xin típ nha, ê hôm đó t vuốt tóc nha, hơi bị dtrai đấy nhá, sợ mai anh khong nhận ra ihihihi, tui thì tui đang phân vân tại papa CHƯA cho xiền mua giày nên tui khong biết tui có nên tự bỏ tiền túi ra khong nữa, xót qa àa 600k lận đó\nNay mai anh bảo mai anh mệt, t cũng hỉu mà, chắc hậu quả do hôm di chơi về, thoii ksao chúc embe mau chóng lấy lại dc nluong mà t từng thấy ở embe nha, t yêu cái đó của embe lắm á, embe mà mất di cday thì t khong chịu đâu, nchung là khong dc mất, iu embe t fai nhìn thấy dc cday t mới có thể an tâm làm nhiều điều khác, nó giống như kiểu là "tyeu của bạn đẹp đến nỗi bạn có thể tập trung để phát triển cho bản thân" á`
    },
    {
      day: '13',
      month: '10',
      content: `  Nay mai anh bảo t là mai anh nhận dc đồ kỷ yếu ở trường roii, có 1 bộ txuan với 1 bộ áo cử nhân mà mai anh bảo nhìn bộ thanh xuân như công nhân=)), t cũng đồng ý nha nma mai anh bảo là lớp khác có bộ nthe nma lên ảnh đẹp (do là bno có vest), bcuoi qa mai anh cứ vừa tiếc vừa nói là "lúc đó t đ qtam", tr oii cái kỷ yếu 3 năm mứi có 1 lần thoii mà =)), nma may cho mai anh nha, lớp vote bộ áo cử nhân truyền thống nma stu mang bộ cử nhân qte, úi dùi sướn nhá\n  Nãy mai anh có thử bộ txuan với bộ cử nhân roii, nma mai anh quên chụp cho t xiem, bùn đó nha, t biết là mai anh tcach hơi vô tư =)), nma xét về tổng thể thì mai anh vẫn hoàn hảo trong mắt t á, chỉ là t muốn dc xem luon mai anh trong bộ txuan vứi cử nhân nó nnao thoii =)), à còn cái giày nữa, cái giày tui vẫn hơi phân vân nha nên là hnay tui vẫn chưa đặt á, sốp ngta bảo là 1-3 ngày sẽ có hàng nên là cứ chill thoii, mai đặt vẫn kịpp, giày tui để cho mai anh lựa thì mai anh cho nhím lựa dc 1 đôi đẹp nha =)), tui sẽ cân nhắc cho đến ngày mai nha, đúng là có embe biết học vẽ thích hẳn, phối màu okela nhaa, siêu lắm áa`
    },
    {
      day: '14',
      month: '10',
      content: ` Heloo ngay bayg t đang ngồi làm dcuong giữa kỳ toán cùng mai anh, đề của trường mai anh á =)), mai anh cứ bảo t làm nhanh nma não t nó khong quen dc với nhịp độ chậm nthe =)), só ri tồ iu nha nma t vẫn đợi mai anh làm nè, bcuoi qa mai anh cứ bị lag í, đây này bayg dag kẹt 1 câu tận 15' ròi đây nè, t cũng nhận ra là nên cóa nhiều cái kiểu study date online nnay =)), để mà có thể bonding tốt hơn chớ khong có xtac gi mà chỉ đơn thuần là ntin qua mess thì nó bị tù túng cxuc lắm, chắc mai anh cũng cảm thấy nthe thoii, mà mai anh cứ có cái trò lè xog đá lưỡi =)), cay vchuong hỏi cgii cũng đá lưỡi 2 bên, quắt tờ heooo, nma dyeu qa nên toii khong cáu nổi, toii chỉ cười thôi =))\n Nay là lỗi tui nè, tui là tui khong có chịu để ý mai anh chi tiết ròii, mai anh bị nghẹt mũi nên giọng nói bị khác mà tui tưởng mai anh khó chịu tui, mà tui cũng bị dễ tự ái nên tui mới im lặng, xog lúc sau mai anh làm trò nma tui lại cố tình tui khong để ý tại tui nghĩ là mai anh thái độ với tui xog phát đã quay sang làm trò cho tui xem là tui khong có chịu, nma là do mai anh bị lạc giọng, quá nhiều hiểu lầm mà, xog sau khi gquyet xog thì tui mới voice cho 1 cái, đại khái là thống nhất lại cái sự hiểu lầm kia để sau này tránh mắc fai trường hợp tương tự áa, mỗi lần nthe thì áp lực bị đẩy lên cao, mà t thấy là quen nhau lâu là mấy cái tranh luận nó bắt đầu nặng nề hơn so với lúc đầu roii nên lại càng fai tránh, cnao cần lắm thì mới tranh luận thoii\n Hiện giờ là 11:25 đêm và tui mới đưa dc embe di ngủ xongg, tui yêu embe vô cùng, tui biết là embe vẫn có những khuyết điểm nma tui sẽ là người mà dạy embe từng chút để embe có thêm kthuc về tâm lý học tyeu =)), nói thẳng ra là có thể hiểu dc mong muốn của tui về embe trong tyeu, tui sẽ luon tự nhắc nhở bản thân là dù chuyện có nnao thì tui vẫn sẽ fai giữ dc sự nhẹ nhàng để nói cho embe nghe, embe cũng hãy tiếp thu và thay đổi nhaa`
    },
    {
      day: '15',
      month: '10',
      content: `Kể cho mai anh nghe nè =)), à mà t kể cho mai anh hnay ròi nma t thích kể lại ở đây để nào mai anh đọc lại mai anh còn nhớ =)), trưa nay tui xin nghỉ sớm tiết 5 để di cùng bố xem giày, mua 1 đôi để đi chụp kỷ yếu của mai anh á, nma đắt quá àa, hăn 4tr lận, ố ồ nma tui sẽ dùng di lâu =)), khong seo khong seo, à với cả nay tui cũng hẹn og a cắt tóc cho tui là sẽ vuốt cho tui quả tóc vào sáng hôm chủ nhật để đi kỷ yếu mai anh óo, ee tui mà vuốt là hơi bị dtrai đấy nha =)), lúc đó đừng có khong nhận ra tui nha\n Ói dòi oi đin ngừi, mai anh là rảnh rỗi sinh nông nỗi nè, cái phần dlai ở acc cũ t lười xóa qa nên là mai anh vào xog xem phần dlai của t xog dỗi =), ớ mai anh còn bảo t sao lại thích 3 người =((, bít là mai anh trêu nma bùn nha, tại mai anh cũng có ng thích ở trong qkhu màa =((, t iu mai anh tht nma tính t trẻ con lắm, t thích hơn thua cơ, tsaoo tui lại bị nói =(\n Vlvlvlvlvl, ghê vchuong, dm nãy t dùng điện thoại mà vừa dùng vừa cắm sạc, thế là tnhien t ngửi thấy mùi khét khét mà lúc đầu chưa biết phát ra từ đâu, thế là t mới nhìn xuống cái dây sạc dthoai thì "âu nâuuuu" nó đang cháy phần cáp sạc, vcl luon, t rút vội ra xog rút thêm cả cái dây sạc dthoai ra khỏi nguồn điện nữa, mé kinh vl eo ơi nếu mà lúc đó t dùng mà nổ 1 phát là nổ cả tay có khi cả mặt t luon ấy, dm kinh vc í =((`
    },
    {
      day: '16',
      month: '10',
      content: ` Áaaaa tui lo quá mai anh ơi, hnay cái giày của tui khong biết nó đến phương nào roii nữa, bằng mọi giá fai kịp cho tui vào thứ 7 để chủ nhật tui còn di để tui chụp kỷ yếu nữa, huhuhu khong chịu đâu fai kịp cơ, mai tui sẽ di mua hoa nha, để chủ nhật tui sẽ mang di để tặng mai anh hihihi =)), hôm đó tui di xe buýt á, lần đầu di xe buýt của tui =((, hơi sợ nhenn nma mình cứ thử thoii bởi vì embe của mình cũng đã vượt qua dc nỗi sợ để đến gặp mình trc đó rùi mà\n Yêu embe cực luon ấy, tuy là cả 2 nhìu lúc cóa hơi cóa vde về mặt cxuc trong tyeu 1 chút nma cũng fai nhìn lại embe chỉ là khong snghi dc ra xa quá nhiều á, lần nào tui cũng thấy là nthe, nma do tui cũng 1 phần là cái tôi cũng caoo nên là khong có chịu gquyet mọi chuyện êm xuôi ngay từ câu đầu tiên, tại tui cũng biết buồn mà, cnao mà mai anh mới bị mắc lần đầu thì tui dễ dàng tui bỏ qua hếttt nma tui thấy dc lần sau mai anh lại nthe nữa là tui buồn lắm, thsu luonnn nên là tui mới khong muốn nói ra, tại cái đó tui tháy là tui nói ời, tui khong muốn nói lại á, kiểu vạyy, nma sau mấy lần nthe tui nghĩ là tui cần fai sửa lại cái tôi 1 chút để có thể chỉnh lại embe sao cho vừa ý tui nhất có thể, embe cũng thee nhaa, nghĩ cho tui thêm 1 chút nữa thoii, mấy lần chuẩn bị di học thì nán lại thêm chút cho tui nhắn "mai anh di cẩn thận" hay là "yêu mai anhh", tui thấy mai anh nhắn xog phát chạy di luon tui cảm giác tui khong qtrong trong mắt mai anh lắm í, kiểu mai anh khong cần xem t sẽ nhắn gii cho mai anh mà mai anh di luonn, t biết snghi của t là ích kỷ ròi =)), tại mai anh cần fai di sớm có việc, vdu như đổ xăng chẳng hạn, nma tui chỉ xin thêm 1-2 phút là cùng thoii, nhắn nốt cái tin, tim 1 cái là xog ời, có gii khó khăn đâu nhờ =((`
    },
    {
      day: '17',
      month: '10',
      content: ` Ê nay t buồn lắm ý, thật sự luon, t xin phép dc viết nỗi buồn của t vào đây nhá, để tí t còn đủ cxuc để ntin tcam với mai anh, cả ngày hnay t biết là mai anh bận bịu thật, nma khi mà mai anh cbi làm gi thì cũng nên nói cho t 1 tiếng chứ, t có fai người dưng đâu mai anh .. t hoàn toàn có thể đoán dc là mai anh làm gi nma t cũng muốn dc mai anh chủ động nói ra là mai anh làm gi chứ, nthe thì t có cảm giác t dc trân trọng hơn nhiều, cũng nhiều lần nthe ròi, hnay t buồn lắm, t buồn tới nỗi t khong biết nói nnao với mai anh nữa, có gi t cũng nói hết ở mấy lần trc ròi, là mai anh di đâu làm gi thì cũng nhắn t 1 tin, mai anh bảo mai anh khong có mạng thì có thể lúc học xog lớp hthem mai anh nhắn cho t là "mai anh học xog roii giờ mai anh lên trường để vẽ bảng tiếp nha" thì t còn có cảm giác dc qtam, mai anh có thể nghĩ t ích kỷ nma những cái t nói trên là điều cơ bản trong tyeu mai anh à .. mai anh sửa nhaa, t hết biết nói gi cho mai anh ròi nên t chỉ viết vào đây thoi, gói gọn nỗi buồn của t vào trong 1 trang nhật ký này`
    },
    {
      day: '18',
      month: '10',
      content: 'Nay là nhìu cxuc qaa xin phép tồ tui voice cho nghe nhaa, hơi dài á, ráng nghe hết nha, yêuuu~',
      audio: {
        src: 'Voice/18-10-2026.mp3',
        duration: '19:51',
        label: 'Kỷ Yếu Vợ Tồ'
      }
    },
    {
      day: '19',
      month: '10',
      content: '',
      audio: {
        src: 'Voice/19-10-2026.mp3',
        duration: '07:06',
        label: 'nghe hết dii nhá'
      }
    },
    {
      day: '20',
      month: '10',
      content: ` Nay là ngày phụ nữ Việt Nam nên là sáng nay t cóa chúc mai anh ời, mai anh bảo mai anh còn khong biết nay là ngày 20-10, chịu =))\nUmm .. nay mình lại mâu thuẫn với nhau ròi, tâm trạng t khong dc tốt, mai t viết tiếp nha`
    },
    {
      day: '21',
      month: '10',
      content: ` Helau tồ, tồ iu nay mình lại mâu thuẫn nma gquyet dc luon ời, cũng tại t khong đọc kĩ cái mai anh xin á, nên t chỉ nghĩ là chụp cả nhóm chớ ai nghĩ là chụp riêng từng người đâu, t cũng bùnn nma thoi là do t khong đọc kĩ mà đã đồng ý nthe, t mong là mai anh sẽ hiểu dc cxuc của t ngay lúc đó và sẽ khong nthe thêm lần nào nữa, tại t khong dám chắc là lần sau t sẽ còn btinh nnay hay khong =(`
    },
    {
      day: '22',
      month: '10',
      content: ` Mai anh oii t hóng ảnh fim, cnay t chả nói trong mess đâu, t chỉ nói ở đây thoii, biết tsao khong, nay t tìm lại dc cái ptl mà ảnh t vs mai anh chụp mà t hun vào đầu mai anh á, mà giờ đag là hình nền chat tiktok ở acc @_yeubanratnhiuuu của mai anh á=)), t nhớ mang máng cái id tt là thía, khong biết sau có đổi cái khác khong nma hiện giờ là nvay, gợi lại để sau mai anh đọc mai anh còn nhớ, tr ơi cday chuyển thành video ctee dyeuu vl =)), thế là t mứi hóng ảnh fim xem nó dyeu tới mức nào nữa, tự chụp mà đã dyeu qa ròi nè =))\n Để t chia sẻ 1 chút, ban ngày thì khong sao cảa, nma tối tâm trạng t nhạy cảm lắm, cụ thể là t khong muốn mai anh rep t lâu á, mai anh có thể thấy thsu vô lý nma giới hạn của t chỉ là 1' thoi =(, t khong thể đợi quá lâu, khong fai vì tối t khong có gi làm hay t qa rảnh rỗi, mà là t có thể làm song song nhiều thứ và vẫn có thể ưu tiên việc trl tnhan mai anh thì t nghĩ mai anh có thể htoan làm dcc, nếu mà xí t mà bùn qa thì t sẽ nói cnay cho mai anh á, khong thì thoi t sẽ cất vào đây và mai anh sẽ dc đọc vào ngày gần nhất có thể`
    },
    {
      day: '23',
      month: '10',
      content: ` Bayg là cuộc thi chạy đua với cxuc =)), nhanh nào nhanh nào trc khi cxuc t trùng xuống, èo ời nãy t mới hát có tí mà mai anh bảo t đừng hát nữa ngoài có bme, có bme thì có sao đâu đâu tròi =((, call bthuong chả có gii xấu thì kệ di tròi, toii đâu có ngại, mai anh khong cho hát nữa ròi, tui dag buồn roii, tương lai gần là sẽ tụt mood nên fai viết vội cnay để tí lỡ có tụt mood thì vẫn đạt đủ kpi\n Nay mai anh có ảnh của máy chụp ảnh ròi =)), đẹp đôi qa tròii, trai tày gái sắc á hí hí, may thí nay đã có ảnh luon ời, tui có cái mẫu capcut tui cất tủ ở trong tiktok fai gần tuần nay dc lôi ra xài ời, ngonnnn thía, mẫu hợp vl, kiểu ảnh đó là tui dag nhìn mai anh á, thì lyric nó hnhu là "vẫn nhìn em mãi thôi ..." gì gì ấy, khong nhớ nma thấy hợp từ lúc mới lướt fai luon ời, nên là lưu vội vào tcn tíc tóc vì biết kiểu gi cũng dùng\n Úi dời ơi mai anh khong nói với t nữa ròi, tsaoo, tui tụt mood mà người làm tui tụt mood lại khong nchuyen với toi, whyyy`
    },
        {
      day: '24',
      month: '10',
      content: ` Đúng là yêu xa mà =)), thương ẻm lắm cơ, cơ hội gặp nhau khong ít cũng khong nhiều, nma đủ để cả 2 nhớ nhung đến chập mạch roii, t vs mai anh đều đang trong tình trạng yêu đối phương tới nỗi mà cxuc khong còn dc ổn định như lúc mới yêu bdau nữa, nhu cầu dc gặp nhauu nó tăng lên ròi, nhu cầu dc txuc cơ thể nữa, cũng chỉ vì quá yêu nhauu mà thoi, mà nthe thì nó lại nảy sinh ra vde là dễ dỗi nhau hơnn, do là cxuc nó khong ổn định mà, khsaoo dể hiểu thoi, t hiểu rõ điều đó nên t sẽ là người mà điều phối cxuc đó trong tyeu, mai anh do là sống thiên quá về mặt cxuc (hay đơn giản là cái tôi quá cao =)) ), thì dag bdau lộ rõ cnay rùi, 1 embe khong baog chịu xuống nước trc, sơ hở là dỗi =))
 Nhma mai anh oii, mai anh trong mắt t còn dyeu lắm, mình chỉ cần hết c3, vào dhoc là sẽ có tgian ở bên nhau ròii, mỗi ngày luon ấy, nhất định là nvayy
 
P/s: Nếu mai anh mà để ý kĩ 1 chút thì phong cách viết nky từ lúc bdau đến bayg nó có sự thay đổi á, về mặt ndung lẫn cách truyền đạt cxuc =)), thử để ý mà xem, ở 1 trang nào đó đằng sau t sẽ nói chi tiết hơn cho =))
`
    },
        {
      day: '25',
      month: '10',
      content: ` Í sời ơi nay về quê sướn qa trời, nay mình di msb, í sời ơi thíc qa =)), tui kể cho nghe nhá, nói nhỏ thui nè, trước khi di gặp mai anh tui tắm á nha, nên là người thơm tho lắm, cơm cũng thu nữa =)))), nay mai anh mút của t à nhaaaa, bít rùi nha, eo ui cảm giác dc mút nó đã vl=)), nó cứ nhột nhột mà nó cứ sương sướng, hay ho lắm, nay tui móc mai anh bằng tay thuận, ee nma tui thấy lần này tui nhét ngón tay vô nó dễ hơn lần đầu, nma nói thiệt, lúc tui mới cho tay vô á, cái chỗ đó của mai anh nó rỉ hết roii=))), cái tay tui nhét vô đó mà trơn tuồn tuột, thíc lắm khong chịu nổi, móc luonnn
 Mà lần này tui móc hơi mạnh rùi, mai anh về mai anh hơi bị rát chỗ đó, lúc đó tui nghe tui còn sợ tay tui khong đủ sạch làm cho mai anh bị "vi khuẩn" chỗ đó, sợ lắm á, sợ thiệt, mong là chỉ do tui làm hơi mạnh, cái đó thì sửa dccc
 Ngày hnay của tui tui thấy cái đó là hay ho nhất rùi =)), nay móc là tui thấy vướng tay qa tui đòi mai anh cởi quầnnn, thíc qa trời, mà nay tui còn liếm chỗ đó của mai anh ròi cơ, thich vch=)), chỗ đó của mai anh múp vaiii, vừa móc vừa liếm=)))`
    },
    {
      day: '26',
      month: '10',
      content: ` Sorii tồ iu, nay tui call với tồ iu để giảng bài cho tồ á, nên là chưa cóa tgian viết nkyy, mai nhen =))`
    },
    {
      day: '27',
      month: '10',
      content: ` Helau tồ, nay tui mới thi giữa kỳ môn văn vứi anh, văn làm như cức, khong hết dc tờ 1 nma với tui là ngoài mong đợi rùi=)), anh tui check tui dc cóa 9 thui`
    },
        {
      day: '28',
      month: '10',
      content: ` Úi dời, chả hỉu sao nay bắt t đứng dậy,hóa ra là đòi xem chim=)))), trước cũng bắt t đứng thẳng 1 lần nma t khong đứng, áp ủ đến tận hnay tr ơi=))
 Nay giảng bài cho mai anh t hơi tốn não =)), í là bdau fai dùng não để mà nghĩ cách truyền đạt kthuc sao cho mai anh dễ hỉu nhất á, nên là tui khá là mệt =)), nên là cxuc nó nhạy cảm le vờ mắc, cgi mà hơi khong vừa ý tui lúc đó là tâm trạng tui nó tụt liền, thra là nó tụt đôi chút rùi mà tui ráng giữ lại, embe cũng bị tụt, tui bít mà, với tui thì chỉ khi mà tui viết ra nnay thì tâm trạng tui sẽ đỡ hơn và sẵn sàng di ngủ, chớ khong viết là ngứa tay mà cxuc nó vẫn còn tắc ở đó chút ít nên là cũng hơi khoai nhen

**P/s:** Có thể là trở về sau thì nky nó sẽ xúc tích dần á =)), tui thích viết tình cảm hơnn nên cnao mà liên quan đến cả 2 thì tui mới viết á, còn chia sẻ câu chuyện thì tui chia sẻ với mai anh ngay hôm đó ời
`
    },
    {
      day: '29',
      month: '10',
      content: ` Nay giảng bài cho embe đến 11ruoi luonn, nay tui cũng bngu quá à, chắc là sủi típ thuii, mai nhaaa=))\nMai anh có biết .. Một buổi tối hoàn hảo đổi với t là gii khong? Đối với t thì đó là 1 buổi tối mà đoạn tnhan mess của mình tràn ngập tyeu =)), đầy những lời hứa hẹn kèm theo sự dịu dàng dyeuu, và khi đó t có thể bày tỏ hết tâm tư vào đoạn nky này, để đến lúc snhat mai anh thì mai anh sẽ có cái để đọc =)), yaa .. Mai anh ngồi đây nghỉ mệt xíu nha, rùi mình sẽ di đọc típ`
    },
    {
      /* ===== TRANG CHAT (khung tin nhắn, từng tin hiện ra có "đang nhập…") =====
         Đặt NGAY TRƯỚC BÌA SAU của cuốn nhật ký (position 'end'), dù mục này nằm ở đâu trong mảng.
         name        : tên hiện ở đầu khung chat
         status      : dòng nhỏ dưới tên ('' = không hiện)
         avatar      : 1 ký tự/emoji (vd '♡') hoặc đường dẫn ảnh (vd 'Stickers/avatar.jpg')
         time        : nhãn giờ ở giữa khung (vd 'Hôm nay · 29/10'), '' = không hiện
         messages    : MỖI chuỗi là MỘT tin nhắn (bong bóng). Viết nửa đến một trang là vừa
         seen        : chữ nhỏ hiện sau tin cuối (vd 'Đã xem'), '' = không hiện
         placeholder : chữ mờ trong ô nhập ở đáy khung ('' = không hiện ô nhập) */
      type: 'chat-note',
      position: 'end',
      name: 'anh yeuu',
      status: 'Active online',
      avatar: 'us.jpg',
      time: '11:11',
      messages: [
        `em bé oii`,
        `nếu mà em bé đọc đến đây rùi í`,
        `thì cũng là lúc kết thúc cuốn nki này rùii`,
        'tui khong biết em bé có mún đọc típ hay khong nma đến đây là hếc mất ời',
        'tui cũng mún viết thêm đến lúc snhat của em bé cơ, tại viết cnay cte lắmm',
        'nma tiếc qá, fai dừng thui, tại giờ cũng đến gdoan tập trung cho việc học ời, tui khong còn tgian để viết cnay nựaa',
        'thế nên là nki sẽ dừng tại đây nhaa, tui sẽ code nốt phần vẽ vời để cho mai anh vẽ tặng tui nha hihi',
        'Yêuu em bé của huyy ♡'
      ],
      seen: 'Delivered',
      placeholder: 'Aa'
    }
  ];

  let bookEl = document.getElementById('book');
  const bookWrapEl = document.getElementById('bookWrap');
  const bookPairEl = document.getElementById('bookPair');
  const counterEl = document.getElementById('pageCounter');
  const backgroundEl = document.getElementById('diaryBackground');

  if (!bookEl || !bookWrapEl || !bookPairEl) return;

  const PAGE_RATIO = 4.1 / 3;
  const FLIP_TIME = 700;
  const TITLE = {
    title: 'DIARY',
    name: 'Huy',
    date: '20/08/2026'
  };

  let pageFlip = null;
  let resizeTimer = null;
  let hoverGuardAttached = false;
  let sheetPages = [];
  let splitMeasurePage = null;

  function isNearBook(clientX, clientY) {
    const rect = bookWrapEl.getBoundingClientRect();
    const margin = 70;
    return (
      clientX >= rect.left - margin &&
      clientX <= rect.right + margin &&
      clientY >= rect.top - margin &&
      clientY <= rect.bottom + margin
    );
  }

  function blockHoverOnly(e) {
    if (e.buttons) return;
    if (isNearBook(e.clientX, e.clientY)) {
      e.stopImmediatePropagation();
      e.stopPropagation();
    }
  }

  function attachHoverGuard() {
    if (hoverGuardAttached) return;
    window.addEventListener('mousemove', blockHoverOnly, true);
    window.addEventListener('pointermove', blockHoverOnly, true);
    hoverGuardAttached = true;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = String(str ?? '');
    return div.innerHTML.replace(/\n/g, '<br>');
  }

  /* Định dạng chữ trong nội dung nhật ký (chỉ dùng cho .entry-content).
     Mỗi dòng là một luật: [mẫu cần tìm, HTML thay vào].
     Muốn thêm kiểu mới thì thêm 1 dòng vào đây + 1 class trong diary.css. */
  const ENTRY_FORMATS = [
    [/\*\*(.+?)\*\*/g, '<strong class="fmt-bold">$1</strong>']   // **chữ đậm**
  ];

  function formatEntryContent(str) {
    let html = escapeHtml(str);
    ENTRY_FORMATS.forEach(([pattern, replacement]) => {
      html = html.replace(pattern, replacement);
    });
    return html;
  }

  function computeSize() {
    const availableWidth = Math.max(320, window.innerWidth - 100);
    const availableHeight = Math.max(420, window.innerHeight - 145);
    const widthByScreen = availableWidth / 2;
    const widthByHeight = availableHeight / PAGE_RATIO;
    const width = Math.floor(Math.min(520, widthByScreen, widthByHeight));
    const safeWidth = Math.max(300, width);
    const height = Math.round(safeWidth * PAGE_RATIO);

    /* Cỡ chữ bám theo bề rộng TRANG GIẤY (không bám theo màn hình),
       nên mở từ index hay mở thẳng, zoom hay không thì chữ vẫn đồng nhất. */
    const fontSize = Math.max(14, Math.min(18, Math.round(safeWidth * 0.034 * 10) / 10));
    const lineHeight = Math.round(fontSize * 1.75);
    document.documentElement.style.setProperty('--entry-fs', `${fontSize}px`);
    document.documentElement.style.setProperty('--entry-lh', `${lineHeight}px`);

    return { width: safeWidth, height };
  }

  let splitMeasureAudioPage = null;

  /* withAudio: dựng thêm khối ghi âm để đo phần chữ còn lại trên mặt giấy ĐẦU
     của mục có ghi âm. keep=true: giữ trang đo thường, chỉ thêm trang đo có ghi âm. */
  function ensureMeasurePage(width, height, withAudio, keep) {
    if (!keep) {
      if (splitMeasurePage) splitMeasurePage.remove();
      if (splitMeasureAudioPage) splitMeasureAudioPage.remove();
      splitMeasureAudioPage = null;
    }

    const page = document.createElement('div');
    page.className = 'page page-entry page-measure';
    page.style.position = 'fixed';
    page.style.left = '-100000px';
    page.style.top = '0';
    page.style.width = `${width}px`;
    page.style.height = `${height}px`;
    page.style.visibility = 'hidden';
    page.style.pointerEvents = 'none';
    page.style.display = 'flex';
    page.style.zIndex = '-1';
    page.innerHTML = `
      <div class="entry-date">Date: <span class="date-num">00</span>/<span class="date-num">00</span>/2026</div>
      <div class="entry-divider"></div>
      ${withAudio ? buildVoiceBlock(withAudio) : ''}
      <div class="entry-content entry-content-measure"></div>
      <div class="entry-page-no">01</div>
    `;
    document.body.appendChild(page);
    if (keep) splitMeasureAudioPage = page;
    else splitMeasurePage = page;
    return page.querySelector('.entry-content-measure');
  }

  function splitTextToFit(text, width, height, audio) {
    const source = String(text ?? '');
    if (!source) return [''];

    const measurePlain = ensureMeasurePage(width, height);
    const measureAudio = audio ? ensureMeasurePage(width, height, audio, true) : null;
    let measure = measurePlain;
    const chunks = [];

    const fits = (candidate) => {
      /* Đo bằng ĐÚNG HTML sẽ hiển thị (đã bỏ dấu ** và có chữ đậm),
         nếu không máy đo sẽ đếm dư ký tự ** và ngắt trang sớm. */
      measure.innerHTML = formatEntryContent(candidate);
      return measure.scrollHeight <= measure.clientHeight;
    };

    let remaining = source;
    let guard = 0;

    while (remaining.length && guard++ < 1000) {
      /* mặt giấy đầu của mục có ghi âm: chừa chỗ cho máy cassette */
      measure = (measureAudio && chunks.length === 0) ? measureAudio : measurePlain;

      if (fits(remaining)) {
        chunks.push(remaining);
        break;
      }

      let low = 1;
      let high = remaining.length;
      let best = 1;

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const candidate = remaining.slice(0, mid);
        if (fits(candidate)) {
          best = mid;
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }

      let cut = best;
      const lookBack = Math.min(80, best - 1);
      for (let i = 0; i <= lookBack; i++) {
        const at = best - i;
        if (at <= 0) break;
        const ch = remaining[at - 1];
        if (/\s/.test(ch)) {
          cut = at;
          break;
        }
      }

      if (cut <= 0) cut = best;

      const chunk = remaining.slice(0, cut);
      chunks.push(chunk);
      remaining = remaining.slice(cut);

      if (!remaining.length) break;
      remaining = remaining.replace(/^\s+(?=\S)/, '');
    }

    measurePlain.textContent = '';
    if (measureAudio) measureAudio.textContent = '';
    return chunks.length ? chunks : [''];
  }

  function makeDiaryFace(face, faceNumber) {
    const number = String(faceNumber).padStart(2, '0');
    if (face.kind === 'sticky') {
      return {
        kind: 'sticky',
        html: buildStickyFace(face.notes, number)
      };
    }

    if (face.kind === 'letter') {
      return {
        kind: 'letter',
        html: buildLetterFace(face, number)
      };
    }

    if (face.kind === 'chat') {
      return {
        kind: 'chat',
        html: buildChatFace(face, number)
      };
    }

    return {
      kind: 'entry',
      html: buildEntryFace(face.day, face.month, face.content, number, face.stickers, face.audio)
    };
  }

  /* Sticker dán ở khoảng trống cuối trang nhật ký.
     Khoá là 'ngày/tháng'. Vị trí, kích cỡ, độ nghiêng chỉnh ở diary.css
     (.entry-sticker-bubble / -clock / -aya). Chỉ dán ở mặt giấy cuối của ngày đó. */
  const ENTRY_STICKERS = {
    '20/08': [
      { cls: 'entry-sticker-bubble', src: 'Stickers/bb_txt.jpg' },
      { cls: 'entry-sticker-aya', src: 'Stickers/aya.jpg' },
      { cls: 'entry-babi-cute', src: 'Stickers/bbi.jpg' }
    ],
    '21/08': {
      first: [
        { cls: 'entry-zombie', src: 'Stickers/zombie.jpg' }
      ],
      last: [
        { cls: 'entry-bbi-plant', src: 'Stickers/bbi_plant.jpg' },
        { cls: 'entry-note-bbiplant', text: 'mầm non đất nước =))' }
      ]
    },
    '22/08': {
      first: [
        
      ],
      last: [
        { cls: 'entry-bbi-cry', src: 'Stickers/bbi_cry.jpg' },
        { cls: 'entry-bbi-sad', src: 'Stickers/bbi_sad.jpg' }
      ]
    },
    '23/08': [
      { cls: 'entry-chicken-fr', src: 'Stickers/chicken_fr.jpg' },
      { cls: 'entry-virus', src: 'Stickers/virus.jpg' }
    ],
    '24/08': [
      { cls: 'entry-HG', src: 'Stickers/HG.jpg' },
      { cls: 'entry-paper', src: 'Stickers/paper.jpg' },
      { cls: 'entry-pen', src: 'Stickers/pen.jpg' }
    ],
    '26/08': {
      last: [
        { cls: 'entry-cup', src: 'Stickers/cup.jpg' },
        { cls: 'entry-voice-msg', src: 'Stickers/voice_msg.jpg' }
      ]
    },
    '27/08': [
      { cls: 'entry-kiss', src: 'Stickers/kiss.jpg' },
      { cls: 'entry-rain', src: 'Stickers/rain.jpg' },
      { cls: 'entry-bbi-sad', src: 'Stickers/bbi_sad.jpg' }
    ],
    '28/08': {
      last: [
        { cls: 'entry-lma-1', src: 'Stickers/lma_1.jpg' },
        { cls: 'entry-lma-2', src: 'Stickers/lma_2.jpg' },
         { cls: 'entry-lma-3', src: 'Stickers/lma_3.jpg' }
      ]
    },
    '29/08': [
      { cls: 'entry-egg-noodle', src: 'Stickers/egg_noodle.jpg' },
      { cls: 'entry-physic', src: 'Stickers/physic.jpg' },
      { cls: 'entry-chemistry', src: 'Stickers/chemistry.jpg' }
    ],
    '30/08': [
      { cls: 'entry-heart-draw', src: 'Stickers/heart_draw.jpg' },
      { cls: 'entry-hand-shoot-heart', src: 'Stickers/hand_shoot_heart.jpg' },
    ],
    //'31/08': {
    //  last: [
    //    { cls: 'entry-bus', src: 'Stickers/bus.jpg' },
    //    { cls: 'entry-rank', src: 'Stickers/rank.jpg' },
    //  ]
    //},
    '01/09': [
      { cls: 'entry-lma-4', src: 'Stickers/lma_4.jpg' },
      { cls: 'entry-chumoi', src: 'Stickers/chumoi.jpg' },
    ],
    '07/09': [
        { cls: 'entry-first-day-0709', src: 'Stickers/first_day.jpg' },
        { cls: 'entry-phone-wait-0709', src: 'Stickers/phone_wait.jpg' },
    ],
    '08/09': [
        { cls: 'entry-phone-buzz-0809', src: 'Stickers/phone_buzz.jpg' },
        { cls: 'entry-motorbike-0809', src: 'Stickers/motorbike.jpg' },
    ],
    '09/09': [
        { cls: 'entry-basketball-0909', src: 'Stickers/basketball.jpg' },
        { cls: 'entry-ludo-0909', src: 'Stickers/ludo.jpg' },
        { cls: 'entry-rain-0909', src: 'Stickers/rain.jpg' },
    ],
    '10/09': [
        { cls: 'entry-money-1009', src: 'Stickers/money.jpg' },
        { cls: 'entry-game-item-1009', src: 'Stickers/game_item.jpg' },
    ],
    '11/09': [
        { cls: 'entry-npc-1109', src: 'Stickers/npc.jpg' },
        { cls: 'entry-goodnight-1109', src: 'Stickers/goodnight.jpg' },
    ],
    '12/09': [
        { cls: 'entry-liqi-1209', src: 'Stickers/liqi.jpg' },
        { cls: 'entry-mom-cam-1209', src: 'Stickers/mom_cam.jpg' },
    ],
    '15/09': [
        { cls: 'entry-riddle-1509', src: 'Stickers/riddle.jpg' },
    ],
    '16/09': [
        { cls: 'entry-thinking-1609', src: 'Stickers/thinking.jpg' },
    ]
  };

  /* Ghi chú viết tay kèm mũi tên chỉ vào sticker: { cls, text } */
  function buildEntryNote(note) {
    return `
          <div class="entry-note ${note.cls}">
            <svg class="entry-note-arrow" viewBox="0 0 80 60" aria-hidden="true">
              <path d="M70 52 C 44 54, 20 42, 12 16" />
              <path d="M3 27 C 6 22, 9 18, 12 13 C 15 18, 18 22, 22 26" />
            </svg>
            <span class="entry-note-text">${escapeHtml(note.text)}</span>
          </div>`;
  }

  function buildEntryStickers(stickers) {
    if (!Array.isArray(stickers) || !stickers.length) return '';
    return `
        <div class="entry-stickers" aria-hidden="true">
          ${stickers.map((s) => (s.text !== undefined
            ? buildEntryNote(s)
            : `<img class="entry-sticker ${s.cls}" src="${s.src}" alt="" draggable="false" />`
          )).join('')}
        </div>`;
  }

  /* Highlight ngày: khai báo ngày/tháng nào muốn highlight.
     - true        -> màu cyan nhạt mặc định
     - '#ffd6e0'   -> màu tùy chọn (hex / rgba)
     Ngày nào không khai báo ở đây thì KHÔNG highlight.
     Áp dụng cho mọi mặt giấy của ngày đó. */
  const DATE_HIGHLIGHTS = {
    '02/09': true,
    // '20/08': '#ffd6e0',
  };

  function buildEntryFace(day, month, content, number, stickers, audio) {
    const hl = DATE_HIGHLIGHTS[`${day}/${month}`];
    const hlClass = hl ? ' is-highlight' : '';
    const hlStyle = typeof hl === 'string' ? ` style="--date-hl:${escapeHtml(hl)}"` : '';
    return `
      <div class="sheet-face sheet-front face-diary">
        <div class="entry-corner entry-corner-a" aria-hidden="true">♡</div>
        <div class="entry-corner entry-corner-b" aria-hidden="true">✦</div>
        <div class="entry-date${hlClass}"${hlStyle}>
          Date: <span class="date-num">${escapeHtml(day)}</span>/<span class="date-num">${escapeHtml(month)}</span>/2026
        </div>
        <div class="entry-divider"></div>
        ${audio ? buildVoiceBlock(audio) : ''}
        <div class="entry-content">${formatEntryContent(content)}</div>
        ${buildEntryStickers(stickers)}
        <div class="entry-page-no page-number-front">${number}</div>
      </div>
    `;
  }

  /* =========================================================
     GHI ÂM TRÊN TRANG NHẬT KÝ — máy cassette dán washi

     Khai báo trong diaryEntries:
       audio: { src: '18-10-2026.mp3', duration: '19:51', label: '18-10-2026' }

     Quy tắc với nhạc nền của web:
       - Nhạc nền ĐANG phát mà bấm phát ghi âm -> hiện bảng nhắc, KHÔNG phát,
         KHÔNG tự tạm dừng nhạc của người dùng. Nút OK chỉ đóng bảng.
       - Bấm phát lần nữa mà nhạc vẫn còn phát -> nhắc lại.
       - Nhạc đã tắt -> phát ghi âm bình thường.
  ========================================================= */
  function buildVoiceBlock(audio) {
    const src = escapeHtml(audio.src || '');
    const label = escapeHtml(audio.label || '');
    const duration = escapeHtml(audio.duration || '0:00');

    return `
      <div class="voice-block" data-src="${src}" data-duration="${duration}" data-state="idle">
        <div class="voice-cassette">
          <span class="voice-washi voice-washi-a" aria-hidden="true"></span>
          <span class="voice-washi voice-washi-b" aria-hidden="true"></span>
          <svg class="voice-svg" viewBox="0 0 320 200" aria-hidden="true">
            <rect x="5" y="5" width="310" height="190" rx="18" fill="#ffe3b8" stroke="#7a5a3c" stroke-width="4"/>
            <circle cx="20" cy="20" r="4.5" fill="#fffaf0" stroke="#7a5a3c" stroke-width="2"/>
            <circle cx="300" cy="20" r="4.5" fill="#fffaf0" stroke="#7a5a3c" stroke-width="2"/>
            <circle cx="20" cy="180" r="4.5" fill="#fffaf0" stroke="#7a5a3c" stroke-width="2"/>
            <circle cx="300" cy="180" r="4.5" fill="#fffaf0" stroke="#7a5a3c" stroke-width="2"/>
            <rect x="34" y="22" width="252" height="82" rx="10" fill="#fffaf0" stroke="#7a5a3c" stroke-width="3"/>
            <rect x="42" y="30" width="236" height="12" rx="6" fill="#f6b4c6"/>
            <rect x="42" y="45" width="236" height="4" rx="2" fill="#9fdfe6"/>
            <text x="160" y="80" text-anchor="middle" font-family="Caveat, cursive" font-size="32" font-weight="700" fill="#7a5a3c">${label}</text>
            <text x="160" y="98" text-anchor="middle" font-family="Caveat, cursive" font-size="17" fill="#a98763">· ${duration} ·</text>
            <rect x="88" y="112" width="144" height="52" rx="26" fill="#5a4636" stroke="#7a5a3c" stroke-width="3"/>
            <circle class="voice-roll voice-roll-l" cx="122" cy="138" r="23" fill="#2f241b"/>
            <circle class="voice-roll voice-roll-r" cx="198" cy="138" r="11" fill="#2f241b"/>
            <g class="voice-reel">
              <circle cx="122" cy="138" r="11" fill="#fffaf0" stroke="#7a5a3c" stroke-width="2"/>
              <path d="M122 129v18M114.2 133.5l15.6 9M114.2 142.5l15.6-9" stroke="#7a5a3c" stroke-width="2.4" stroke-linecap="round"/>
            </g>
            <g class="voice-reel">
              <circle cx="198" cy="138" r="11" fill="#fffaf0" stroke="#7a5a3c" stroke-width="2"/>
              <path d="M198 129v18M190.2 133.5l15.6 9M190.2 142.5l15.6-9" stroke="#7a5a3c" stroke-width="2.4" stroke-linecap="round"/>
            </g>
            <path d="M64 195L82 168H238L256 195Z" fill="#f2cf9c" stroke="#7a5a3c" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="112" cy="182" r="5.5" fill="#7a5a3c"/>
            <circle cx="208" cy="182" r="5.5" fill="#7a5a3c"/>
            <rect x="148" y="177" width="24" height="10" rx="3" fill="#7a5a3c"/>
          </svg>
        </div>
        <div class="voice-ctrls">
          <div class="voice-time">
            <span class="voice-time-main"><span class="voice-cur">0:00</span> / <span class="voice-dur">${duration}</span></span>
            <span class="voice-err">chưa tìm thấy file ghi âm</span>
          </div>
          <input type="range" class="voice-seek" min="0" max="1000" value="0" aria-label="Tua ghi âm" />
          <div class="voice-btns">
            <button type="button" class="voice-btn voice-skip" data-voice-act="back" aria-label="Lùi 15 giây">−15s</button>
            <button type="button" class="voice-btn voice-play" data-voice-act="toggle" aria-label="Phát ghi âm">
              <svg class="ic ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>
              <svg class="ic ic-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>
            </button>
            <button type="button" class="voice-btn voice-skip" data-voice-act="fwd" aria-label="Tới 15 giây">+15s</button>
            <button type="button" class="voice-btn voice-speed" data-voice-act="speed" aria-label="Đổi tốc độ">1×</button>
          </div>
        </div>
      </div>`;
  }

  function setupDiaryVoice() {
    /* đã khởi tạo ở lần chạy trước (trang chuyển kiểu SPA chạy lại script) -> chỉ đồng bộ lại */
    if (window.__diaryVoice && window.__diaryVoice.ready) {
      window.__diaryVoice.sync();
      return;
    }

    const SPEEDS = [1, 1.25, 1.5];
    const STORE = 'diary-voice-pos:';

    const audio = new Audio();
    audio.preload = 'metadata';

    const V = {
      ready: true,
      audio,
      src: '',
      speedI: 0,
      pending: 0,
      pendingSaved: false,
      error: false,
      gone: 0,
      lastSave: 0
    };

    window.__diaryVoice = V;

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const fmt = (sec) => {
      if (!isFinite(sec) || sec < 0) sec = 0;
      const m = Math.floor(sec / 60);
      const r = Math.floor(sec % 60);
      return `${m}:${String(r).padStart(2, '0')}`;
    };

    const parseDur = (str) => {
      const p = String(str || '0:00').split(':').map(Number);
      return p.length === 3
        ? p[0] * 3600 + p[1] * 60 + p[2]
        : (p[0] || 0) * 60 + (p[1] || 0);
    };

    const getSaved = (src) => {
      try { return parseFloat(localStorage.getItem(STORE + src)) || 0; } catch (e) { return 0; }
    };

    const setSaved = (src, t) => {
      try {
        if (t > 0) localStorage.setItem(STORE + src, String(t));
        else localStorage.removeItem(STORE + src);
      } catch (e) {}
    };

    const savePos = () => {
      if (V.src) setSaved(V.src, audio.currentTime || 0);
    };

    const blocks = () => Array.from(document.querySelectorAll('.voice-block'));

    /* nhạc nền của web (music.js) đang phát? */
    const musicPlaying = () => {
      const el = document.getElementById('mp');
      return !!el && el.dataset.playing === 'true';
    };

    const durationFor = (block) => (
      block.dataset.src === V.src && isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : parseDur(block.dataset.duration)
    );

    const currentFor = (src) => {
      if (src !== V.src) return getSaved(src);
      if (V.pending > 0 && audio.readyState === 0) return V.pending;
      return audio.currentTime || 0;
    };

    function sync() {
      const playing = !!V.src && !audio.paused && !audio.ended;

      blocks().forEach((b) => {
        const src = b.dataset.src;
        const active = src === V.src;
        const dur = durationFor(b);
        const cur = currentFor(src);
        const p = dur ? clamp(cur / dur, 0, 1) : 0;

        b.dataset.state = active && playing ? 'playing' : (cur > 0 ? 'paused' : 'idle');
        b.classList.toggle('is-error', active && V.error);

        if (!b.dataset.seeking) {
          b.querySelector('.voice-cur').textContent = fmt(cur);
          b.querySelector('.voice-dur').textContent = fmt(dur);
          b.querySelector('.voice-seek').value = String(Math.round(p * 1000));
        }

        /* cuộn băng: bên trái mỏng dần, bên phải dày dần theo thời gian đã nghe */
        const rl = b.querySelector('.voice-roll-l');
        const rr = b.querySelector('.voice-roll-r');
        if (rl) rl.setAttribute('r', (23 - 12 * p).toFixed(2));
        if (rr) rr.setAttribute('r', (11 + 12 * p).toFixed(2));

        b.querySelector('.voice-speed').textContent = `${SPEEDS[V.speedI]}×`;
        b.querySelector('.voice-play').setAttribute(
          'aria-label',
          active && playing ? 'Tạm dừng ghi âm' : 'Phát ghi âm'
        );
      });
    }

    V.sync = sync;

    function load(src) {
      if (V.src === src) return;

      if (V.src) {
        savePos();
        audio.pause();
      }

      V.src = src;
      V.error = false;
      audio.src = src;
      audio.playbackRate = SPEEDS[V.speedI];

      const saved = getSaved(src);
      V.pending = saved > 3 ? saved : 0;
      V.pendingSaved = true;
    }

    function setTime(src, t) {
      load(src);

      if (audio.readyState >= 1 && isFinite(audio.duration)) {
        audio.currentTime = clamp(t, 0, audio.duration);
        V.pending = 0;
      } else {
        V.pending = Math.max(0, t);
        V.pendingSaved = false;
      }

      setSaved(src, t);
      sync();
    }

    function play(src) {
      load(src);
      audio.playbackRate = SPEEDS[V.speedI];

      const p = audio.play();

      if (p && p.catch) {
        p.catch(() => {
          V.error = true;
          sync();
        });
      }
    }

    /* ----- Bảng nhắc tạm dừng nhạc ----- */
    function showMusicNotice() {
      if (document.getElementById('voiceNotice')) return;

      const wrap = document.createElement('div');
      wrap.id = 'voiceNotice';
      wrap.className = 'voice-notice';
      wrap.setAttribute('role', 'alertdialog');
      wrap.setAttribute('aria-modal', 'true');
      wrap.setAttribute('aria-labelledby', 'voiceNoticeText');

      wrap.innerHTML = `
        <div class="voice-notice-card">
          <span class="vn-washi" aria-hidden="true"></span>
          <span class="vn-doodle vn-d1" aria-hidden="true">♪</span>
          <span class="vn-doodle vn-d2" aria-hidden="true">♡</span>
          <span class="vn-doodle vn-d3" aria-hidden="true">✦</span>
          <div class="vn-icon" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="29" fill="#f9c6d4" stroke="#7a5a3c" stroke-width="3"/>
              <path d="M26 42V20L44 15V37" fill="none" stroke="#7a5a3c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
              <ellipse cx="22.5" cy="43" rx="5.2" ry="4" fill="#fffaf0" stroke="#7a5a3c" stroke-width="3"/>
              <ellipse cx="40.5" cy="38" rx="5.2" ry="4" fill="#fffaf0" stroke="#7a5a3c" stroke-width="3"/>
              <circle cx="49" cy="48" r="11" fill="#9fdfe6" stroke="#7a5a3c" stroke-width="3"/>
              <rect x="44.5" y="42.5" width="3.6" height="11" rx="1.4" fill="#7a5a3c"/>
              <rect x="50.4" y="42.5" width="3.6" height="11" rx="1.4" fill="#7a5a3c"/>
            </svg>
          </div>
          <p class="vn-text" id="voiceNoticeText">embe hãy tạm dừng nhạc trước dii nhá, xog rùi mới nghe cái audio của anh nhaa</p>
          <button type="button" class="vn-ok">OK</button>
          <svg class="vn-arrow" viewBox="0 0 60 60" aria-hidden="true">
            <path d="M50 8C44 30 28 40 12 47M12 47L23 42M12 47L19 56" fill="none" stroke="#7a5a3c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>`;

      document.body.appendChild(wrap);

      const ok = wrap.querySelector('.vn-ok');

      const close = () => {
        document.removeEventListener('keydown', onKey, true);
        wrap.classList.remove('is-on');
        setTimeout(() => wrap.remove(), 240);
      };

      /* chỉ đóng bảng — không tự tạm dừng nhạc, không tự phát ghi âm */
      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      };

      ok.addEventListener('click', close);
      document.addEventListener('keydown', onKey, true);

      requestAnimationFrame(() => {
        wrap.classList.add('is-on');
        ok.focus({ preventScroll: true });
      });
    }

    function act(block, name) {
      const src = block.dataset.src;

      if (name === 'toggle') {
        if (V.src === src && !audio.paused) {
          audio.pause();
          savePos();
          sync();
          return;
        }

        if (musicPlaying()) {
          showMusicNotice();
          return;
        }

        play(src);
      } else if (name === 'back' || name === 'fwd') {
        const cur = currentFor(src);
        setTime(src, clamp(cur + (name === 'fwd' ? 15 : -15), 0, durationFor(block)));
      } else if (name === 'speed') {
        V.speedI = (V.speedI + 1) % SPEEDS.length;
        audio.playbackRate = SPEEDS[V.speedI];
        sync();
      }
    }

    /* ----- Sự kiện audio ----- */
    audio.addEventListener('loadedmetadata', () => {
      if (V.pending > 0 && isFinite(audio.duration)) {
        const limit = V.pendingSaved ? audio.duration - 5 : audio.duration;
        if (V.pending < limit) audio.currentTime = V.pending;
      }

      V.pending = 0;
      sync();
    });

    audio.addEventListener('timeupdate', () => {
      sync();

      const now = Date.now();

      if (now - V.lastSave > 2000) {
        V.lastSave = now;
        savePos();
      }
    });

    ['play', 'playing', 'pause', 'seeked'].forEach((ev) => {
      audio.addEventListener(ev, sync);
    });

    audio.addEventListener('ended', () => {
      audio.currentTime = 0;
      setSaved(V.src, 0);
      sync();
    });

    audio.addEventListener('error', () => {
      V.error = true;
      sync();
    });

    /* ----- Sự kiện giao diện (ủy quyền ở document để sống sót khi sách dựng lại) ----- */

    /* không để PageFlip bắt thao tác kéo/chạm trên máy cassette và bảng nhắc
       (nếu không, kéo thanh tua sẽ bị hiểu là lật trang) */
    ['mousedown', 'touchstart', 'pointerdown'].forEach((type) => {
      document.addEventListener(type, (e) => {
        if (e.target.closest && e.target.closest('.voice-block, .voice-notice')) {
          e.stopPropagation();
        }
      }, { capture: true, passive: true });
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest && e.target.closest('[data-voice-act]');
      if (!btn) return;

      const block = btn.closest('.voice-block');
      if (!block) return;

      e.preventDefault();
      e.stopPropagation();

      act(block, btn.dataset.voiceAct);
    }, true);

    document.addEventListener('input', (e) => {
      const el = e.target;
      if (!el.classList || !el.classList.contains('voice-seek')) return;

      const b = el.closest('.voice-block');
      b.dataset.seeking = '1';
      b.querySelector('.voice-cur').textContent = fmt((el.value / 1000) * durationFor(b));
    }, true);

    document.addEventListener('change', (e) => {
      const el = e.target;
      if (!el.classList || !el.classList.contains('voice-seek')) return;

      const b = el.closest('.voice-block');
      delete b.dataset.seeking;
      setTime(b.dataset.src, (el.value / 1000) * durationFor(b));
    }, true);

    /* ----- Rời trang nhật ký -> dừng ghi âm, nhớ vị trí ----- */
    V.timer = setInterval(() => {
      if (document.getElementById('bookWrap')) {
        V.gone = 0;
        return;
      }

      if (++V.gone >= 2 && !audio.paused) {
        audio.pause();
        savePos();
      }
    }, 700);

    window.addEventListener('pagehide', () => {
      savePos();
      audio.pause();
    });

    sync();
  }

  /* =========================================================
     TRANG TỰ SỰ — tờ giấy nhớ khổ lớn dán bằng washi
     Chữ được tách thành từng ký tự (.ch), mỗi ký tự có độ trễ riêng (--d) nên
     khi người đọc lật tới trang, chữ hiện dần như đang được viết ra.
     Bấm vào tờ giấy để hiện hết ngay.
  ========================================================= */
  const LETTER_CHAR_MS = 36;      // tốc độ viết mỗi ký tự (ms) — số nhỏ = viết nhanh
  const LETTER_COLORS = ['pink', 'yellow', 'mint', 'lilac'];

  function makeLetterWriter(charMs = LETTER_CHAR_MS, pauseScale = 1) {
    let t = 450;                  // chờ một chút sau khi lật tới trang rồi mới bắt đầu viết

    const pauseAfter = (ch) => {
      if ('.!?…'.includes(ch)) return 330 * pauseScale;
      if (',;:'.includes(ch)) return 150 * pauseScale;
      return 0;
    };

    return {
      total: () => t,
      at: () => t,                      // thời điểm hiện tại trên dòng thời gian (ms)
      wait(ms) { t += ms; },            // nghỉ thêm ms
      write(raw) {
        const text = String(raw ?? '').normalize('NFC').replace(/\r/g, '');

        return text.split('\n').map((line) => {
          const words = line.split(/ +/).filter(Boolean);

          const html = words.map((word) => {
            const chars = Array.from(word).map((ch) => {
              const span = `<span class="ch" style="--d:${t}ms">${escapeHtml(ch)}</span>`;
              t += charMs + pauseAfter(ch);
              return span;
            }).join('');

            t += 22;
            return `<span class="wd">${chars}</span>`;
          }).join(' ');

          t += 360 * pauseScale;  // xuống dòng: nghỉ một nhịp
          return html;
        }).join('<br>');
      }
    };
  }

  function buildLetterFace(face, number) {
    const color = LETTER_COLORS.includes(face.color) ? face.color : 'pink';
    const title = String(face.title || '').trim();
    const sign = String(face.sign || '').trim();
    const writer = makeLetterWriter();

    /* viết dài hơn ~330 chữ thì tự thu nhỏ chữ cho vẫn vừa tờ giấy */
    const len = Array.from(String(face.text || '')).length + (title ? 40 : 0) + (sign ? 30 : 0);
    const scale = Math.max(0.55, Math.min(1, Math.sqrt(330 / Math.max(len, 1)))).toFixed(3);

    const titleHtml = title ? `<div class="letter-title">${writer.write(title)}</div>` : '';
    const textHtml = `<div class="letter-text">${writer.write(face.text)}</div>`;
    const signHtml = sign ? `<div class="letter-sign">${writer.write(sign)}</div>` : '';

    return `
      <div class="sheet-face sheet-front face-letter">
        <div class="letter-note letter-${color}" data-state="idle" data-total="${writer.total()}" style="--ln-scale:${scale}">
          <div class="letter-tape letter-tape-a" aria-hidden="true"></div>
          <div class="letter-tape letter-tape-b" aria-hidden="true"></div>
          ${titleHtml}
          ${textHtml}
          ${signHtml}
          <span class="letter-heart" aria-hidden="true">♡</span>
        </div>
        <span class="letter-deco letter-deco-star" aria-hidden="true">✦</span>
        <span class="letter-deco letter-deco-dot" aria-hidden="true"></span>
        <div class="entry-page-no page-number-front">${number}</div>
      </div>
    `;
  }

  const letterReduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function startLetter(note) {
    if (note.dataset.state === 'playing' || note.dataset.state === 'done') return;

    if (letterReduceMotion) {
      finishLetter(note);
      return;
    }

    note.dataset.state = 'playing';
    note.classList.remove('is-done');
    note.classList.add('is-writing');

    clearTimeout(note._letterTimer);
    note._letterTimer = setTimeout(() => {
      note.dataset.state = 'done';
    }, Number(note.dataset.total || 0) + 700);
  }

  function finishLetter(note) {
    clearTimeout(note._letterTimer);
    note.classList.remove('is-writing');
    note.classList.add('is-done');
    note.dataset.state = 'done';
  }

  function resetLetter(note) {
    clearTimeout(note._letterTimer);
    note.classList.remove('is-writing', 'is-done');
    note.dataset.state = 'idle';
  }

  /* trang nào đang hiện ra trước mắt người đọc (giống cách tính ở sự kiện 'flip') */
  function getVisibleSheetPages() {
    if (!pageFlip) return [];

    let current = 0;
    try { current = pageFlip.getCurrentPageIndex(); } catch (_) {}

    const visible = [];

    if (current === 0) {
      visible.push(sheetPages[0]);
    } else {
      visible.push(sheetPages[current]);
      if (sheetPages[current + 1]) visible.push(sheetPages[current + 1]);
    }

    return visible;
  }

  /* lật tới trang tự sự -> bắt đầu viết; lật đi chỗ khác -> đặt lại để lần sau viết lại */
  function updateLetterReveal(visible) {
    document.querySelectorAll('.letter-note, .chat-note').forEach((note) => {
      const page = note.closest('.page');

      if (page && visible.includes(page)) startLetter(note);
      else resetLetter(note);
    });
  }

  /* bấm vào tờ giấy: hiện hết chữ ngay */
  if (!window.__diaryLetterBound) {
    window.__diaryLetterBound = true;

    document.addEventListener('click', (e) => {
      const note = e.target.closest && e.target.closest('.letter-note, .chat-note');

      if (note && note.dataset.state === 'playing') finishLetter(note);
    });
  }

  /* =========================================================
     TRANG CHAT — khung tin nhắn, từng tin hiện ra có "đang nhập…"
     Mỗi tin: dấu ba chấm nhảy (đang nhập) → bong bóng bật ra → chữ hiện dần.
     Dùng chung bộ điều khiển hiệu ứng với trang giấy nhớ (startLetter / updateLetterReveal).
  ========================================================= */
  const CHAT_CHAR_MS = 16;         // tốc độ gõ mỗi ký tự trong khung chat (ms) — số nhỏ = gõ nhanh
  const CHAT_FIT = 720;            // sức chứa chuẩn (số ký tự quy đổi); dài hơn thì tự thu nhỏ chữ

  function buildChatFace(face, number) {
    const name = String(face.name ?? 'anh').trim();
    const status = String(face.status ?? '').trim();
    const avatar = String(face.avatar ?? '♡').trim() || '♡';
    const timeLabel = String(face.time ?? '').trim();
    const seen = String(face.seen ?? '').trim();
    const placeholder = String(face.placeholder ?? 'Aa').trim();
    const msgs = (Array.isArray(face.messages) ? face.messages : [])
      .map((m) => String(m ?? '').trim())
      .filter(Boolean);

    const writer = makeLetterWriter(CHAT_CHAR_MS, 0.6);

    /* viết dài hơn sức chứa thì tự thu nhỏ chữ để vẫn vừa khung */
    const chars = msgs.reduce((n, m) => n + Array.from(m).length, 0);
    const eff = chars + msgs.length * 45;
    const scale = Math.max(0.55, Math.min(1, Math.sqrt(CHAT_FIT / Math.max(eff, 1)))).toFixed(3);

    const rows = msgs.map((m) => {
      const ts = writer.at();                                    // dấu "đang nhập" hiện ra
      const typingMs = Math.round(Math.max(700, Math.min(1300, 500 + Array.from(m).length * 6)));

      writer.wait(typingMs);

      const tb = writer.at();                                    // bong bóng bật ra, chữ bắt đầu hiện
      const body = writer.write(m);

      writer.wait(300);                                          // nghỉ trước tin kế tiếp

      return `
        <div class="chat-row" style="--ts:${ts}ms;--tt:${typingMs}ms;--tb:${tb}ms">
          <div class="chat-typing" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="chat-bubble">${body}</div>
        </div>`;
    }).join('');

    const seenHtml = seen
      ? `<div class="chat-seen" style="--ts:${writer.at()}ms">${escapeHtml(seen)}</div>`
      : '';

    const avatarHtml = /\.(png|jpe?g|webp|gif|svg)$/i.test(avatar)
      ? `<img src="${escapeHtml(avatar)}" alt="" draggable="false">`
      : `<span>${escapeHtml(avatar)}</span>`;

    return `
      <div class="sheet-face sheet-front face-chat">
        <div class="chat-note" data-state="idle" data-total="${writer.at() + 400}" style="--cn-scale:${scale}">
          <span class="chat-tape chat-tape-a" aria-hidden="true"></span>
          <span class="chat-tape chat-tape-b" aria-hidden="true"></span>

          <div class="chat-frame">
          <div class="chat-head">
            <div class="chat-avatar" aria-hidden="true">${avatarHtml}</div>
            <div class="chat-who">
              <b>${escapeHtml(name)}</b>
              ${status ? `<small><i class="chat-dot"></i>${escapeHtml(status)}</small>` : ''}
            </div>
          </div>

          <div class="chat-body">
            ${timeLabel ? `<div class="chat-time">${escapeHtml(timeLabel)}</div>` : ''}
            ${rows}
            ${seenHtml}
          </div>

          ${placeholder ? `<div class="chat-input" aria-hidden="true"><span>${escapeHtml(placeholder)}</span><em>♡</em></div>` : ''}
          </div>
        </div>
        <div class="entry-page-no page-number-front">${number}</div>
      </div>
    `;
  }

  function buildStickyFace(notes, number) {
    const safeNotes = Array.isArray(notes) ? notes.slice(0, 3) : [];
    return `
      <div class="sheet-face sheet-front face-sticky">
        <div class="sticky-note-cluster">
          ${safeNotes.map((note, noteIndex) => {
            const rotations = [20, 8, -22];
            const rotation = rotations[noteIndex] ?? 0;
            return `
              <div class="sticky-paper sticky-paper-${noteIndex + 1}" style="--sticky-rotation:${rotation}deg">
                <div class="sticky-tape" aria-hidden="true"></div>
                <div class="sticky-lines" aria-hidden="true"></div>
                <div class="sticky-text">${escapeHtml(note.content || '')}</div>
                ${buildStickySticker(noteIndex)}
              </div>
            `;
          }).join('')}

          <div class="sticky-photo sticky-photo-1"><img src="Stickers/cp_img1.jpg" alt="" draggable="false" /></div>
          <div class="sticky-photo sticky-photo-2"><img src="Stickers/cp_img2.jpg" alt="" draggable="false" /></div>
          <div class="sticky-photo arrow"><img src="Stickers/arrow.jpg" alt="" draggable="false" /></div>
          <div class="sticky-free-text">Và giờ thì .. embe đọc típ nhóo</div>
        </div>
        <div class="entry-page-no page-number-front">${number}</div>
      </div>
    `;
  }

  function buildStickySticker(noteIndex) {
    if (noteIndex === 0) {
      return `
        <svg class="sticky-sticker sticky-sticker-cat" viewBox="0 0 80 80" aria-hidden="true">
          <path class="sticker-outline" d="M17 29 L23 13 L36 23 C39 22 42 22 45 23 L58 13 L63 30 C69 37 68 50 61 58 C54 68 24 68 17 58 C10 50 10 37 17 29Z"/>
          <path class="sticker-fill" d="M17 29 L23 13 L36 23 C39 22 42 22 45 23 L58 13 L63 30 C69 37 68 50 61 58 C54 68 24 68 17 58 C10 50 10 37 17 29Z"/>
          <circle cx="29" cy="42" r="3" class="sticker-eye"/><circle cx="50" cy="42" r="3" class="sticker-eye"/>
          <path d="M36 50 Q40 54 44 50" class="sticker-face"/>
          <circle cx="22" cy="49" r="2.5" class="sticker-blush"/><circle cx="57" cy="49" r="2.5" class="sticker-blush"/>
        </svg>
        <svg class="sticky-sticker sticky-sticker-star" viewBox="0 0 80 80" aria-hidden="true">
          <path class="star-outline" d="M40 10 L47 31 L69 31 L51 44 L58 66 L40 53 L22 66 L29 44 L11 31 L33 31 Z"/>
          <path class="star-fill" d="M40 15 L46 34 L65 34 L49 45 L55 61 L40 50 L25 61 L31 45 L15 34 L34 34 Z"/>
        </svg>`;
    }
    if (noteIndex === 1) {
      return `
        <svg class="sticky-sticker sticky-sticker-cloud" viewBox="0 0 90 70" aria-hidden="true">
          <path class="cloud-outline" d="M18 51 C11 51 7 46 7 40 C7 33 12 28 19 28 C22 18 30 13 40 13 C52 13 61 21 62 32 C63 31 66 30 69 30 C77 30 83 35 83 43 C83 48 79 51 73 51Z"/>
          <path class="cloud-fill" d="M18 48 C12 48 10 44 10 40 C10 35 14 31 20 31 C23 21 31 17 40 17 C51 17 58 24 59 35 C62 33 65 33 69 33 C75 33 80 37 80 43 C80 46 77 48 72 48Z"/>
        </svg>
        <svg class="sticky-sticker sticky-sticker-flower" viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="10" class="flower-center"/><circle cx="40" cy="19" r="12" class="flower-petal"/><circle cx="61" cy="40" r="12" class="flower-petal"/><circle cx="40" cy="61" r="12" class="flower-petal"/><circle cx="19" cy="40" r="12" class="flower-petal"/>
        </svg>`;
    }
    return `
      <svg class="sticky-sticker sticky-sticker-bear" viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="24" cy="21" r="12" class="bear-fill"/><circle cx="56" cy="21" r="12" class="bear-fill"/><circle cx="40" cy="43" r="25" class="bear-fill"/>
        <circle cx="31" cy="40" r="3" class="sticker-eye"/><circle cx="49" cy="40" r="3" class="sticker-eye"/><circle cx="40" cy="49" r="4" class="bear-muzzle"/>
      </svg>
      <svg class="sticky-sticker sticky-sticker-heart" viewBox="0 0 80 80" aria-hidden="true">
        <path class="sticker-outline" d="M40 64 C34 57 16 46 16 29 C16 20 22 15 30 15 C35 15 39 18 40 23 C42 18 46 15 51 15 C59 15 65 20 65 29 C65 46 46 57 40 64Z"/>
        <path class="sticker-fill" d="M40 62 C34 55 18 45 18 30 C18 23 23 18 30 18 C35 18 39 21 40 27 C41 21 45 18 50 18 C57 18 62 23 62 30 C62 45 46 55 40 62Z"/>
      </svg>`;
  }


  function makeSingleFacePage({
    classes = '',
    side = 'front',
    density = 'soft',
    html = ''
  } = {}) {
    const page = document.createElement('div');
    page.className = `page page-sheet ${classes}`.trim();
    page.dataset.face = side;
    if (density === 'hard') {
      page.setAttribute('data-density', 'hard');
    }

    page.classList.add(side === 'back' ? 'page-side-back' : 'page-side-front');

    // In landscape mode after the hard cover:
    // odd page indexes sit on the LEFT, even indexes on the RIGHT.
    const nextIndex = page._pageIndexHint;
    if (Number.isInteger(nextIndex) && nextIndex > 0) {
      page.classList.add(nextIndex % 2 === 1 ? 'page-left' : 'page-right');
    }

    page.innerHTML = html;
    return page;
  }

  function buildBlankFace(number = '', side = 'front') {
    const faceClass = side === 'back' ? 'sheet-back' : 'sheet-front';
    const numberClass = side === 'back'
      ? 'page-number-back'
      : 'page-number-front';

    return `
      <div class="sheet-face ${faceClass} face-blank">
        ${number ? `<div class="entry-page-no ${numberClass}">${number}</div>` : ''}
      </div>
    `;
  }

  function buildCoverPage(side = 'front') {
    if (side === 'back') {
      const page = document.createElement('div');
      page.className = 'page page-sheet page-cover-back-sheet page-side-back';
      page.dataset.face = 'back';
      page.setAttribute('data-density', 'soft');
      page.innerHTML = buildBlankFace('', 'back');
      return page;
    }

    const page = document.createElement('div');
    page.className = 'page page-sheet page-cover-sheet page-side-front';
    page.dataset.face = 'front';
    page.setAttribute('data-density', 'hard');
    page.innerHTML = `
      <div class="sheet-face sheet-front face-cover">
        <div class="cover-stars" aria-hidden="true">✦　⋆　✧</div>
        <div class="cover-ribbon cover-ribbon-top" aria-hidden="true"></div>
        <div class="cover-card">
          <div class="cover-card-small">MY LITTLE</div>
          <div class="cover-title">Diary</div>
          <div class="cover-heart">♡</div>
          <div class="cover-card-small">memories &amp; little things</div>
        </div>
        <div class="cover-flower flower-a" aria-hidden="true">✿</div>
        <div class="cover-flower flower-b" aria-hidden="true">✿</div>
        <div class="cover-sparkle sparkle-a" aria-hidden="true">✧</div>
        <div class="cover-sparkle sparkle-b" aria-hidden="true">✦</div>
      </div>
    `;
    return page;
  }

  function buildTitlePage(side = 'front') {
    if (side === 'back') {
      const page = document.createElement('div');
      page.className = 'page page-sheet page-title-back-sheet page-side-back';
      page.dataset.face = 'back';
      page.innerHTML = buildBlankFace('', 'back');
      return page;
    }

    const page = document.createElement('div');
    page.className = 'page page-sheet page-title-sheet page-side-front';
    page.dataset.face = 'front';
    page.innerHTML = `
      <div class="sheet-face sheet-front face-title">
        <span class="title-doodle title-doodle-cloud">☁</span>
        <span class="title-doodle title-doodle-star-a">✦</span>
        <span class="title-doodle title-doodle-star-b">✧</span>
        <span class="title-doodle title-doodle-flower-a">✿</span>
        <span class="title-doodle title-doodle-flower-b">✽</span>
        <span class="title-doodle title-doodle-heart">♡</span>
        <span class="title-doodle title-doodle-moon">☾</span>
        <span class="title-doodle title-doodle-squiggle">〰</span>

        <div class="title-word">${TITLE.title}</div>
        <div class="title-name">${TITLE.name}</div>
        <div class="title-date">${TITLE.date}</div>

        <div class="title-mini-sticker title-mini-sticker-a">૮ ˶ᵔ ᵕ ᵔ˶ ა</div>
        <div class="title-mini-sticker title-mini-sticker-b">✦♡✦</div>
      </div>
    `;
    return page;
  }

  function buildDiaryPage(face, number, side = 'front', pageIndex = 0) {
    const numberText = String(number).padStart(2, '0');

    let html;
    if (face.kind === 'sticky') {
      html = buildStickyFace(face.notes, numberText);
    } else if (face.kind === 'letter') {
      html = buildLetterFace(face, numberText);
    } else if (face.kind === 'chat') {
      html = buildChatFace(face, numberText);
    } else {
      html = buildEntryFace(
        face.day,
        face.month,
        face.content,
        numberText,
        face.stickers,
        face.audio
      );
    }

    if (side === 'back') {
      html = html
        .replace('sheet-front', 'sheet-back')
        .replace('page-number-front', 'page-number-back');
    }

    const page = document.createElement('div');
    page.className =
      `page page-sheet page-diary-sheet ${side === 'back' ? 'page-side-back' : 'page-side-front'} ${pageIndex % 2 === 1 ? 'page-left' : 'page-right'}`;
    page.dataset.face = side;
    page.dataset.diaryNumber = numberText;
    page.innerHTML = html;
    return page;
  }

  function buildBackCoverPage() {
    const page = document.createElement('div');
    page.className = 'page page-sheet page-back-cover-sheet page-side-front';
    page.dataset.face = 'front';
    page.setAttribute('data-density', 'hard');
    page.innerHTML = `
      <div class="sheet-face sheet-front face-back-cover">
        <div class="back-cover-deco back-cover-deco-a">✿</div>
        <div class="back-cover-deco back-cover-deco-b">✦</div>
        <div class="back-cover-note">little<br>memories</div>
        <div class="back-cover-heart">♡</div>
      </div>
    `;
    return page;
  }

  function buildPhysicalPages(width, height) {
    const pages = [];

    // 0 = bìa trước (hard cover).
    pages.push(buildCoverPage('front'));

    // 1 = mặt sau bìa, bỏ trống nhưng là 1 trang thật.
    pages.push(buildCoverPage('back'));

    // 2 = trang lót DIARY.
    pages.push(buildTitlePage('front'));

    // 3 = mặt sau trang lót, bỏ trống nhưng là 1 trang thật.
    pages.push(buildTitlePage('back'));

    /* Trang đo (ensureMeasurePage) là một TRANG đầy đủ, đã có sẵn padding,
       ngày tháng và đường kẻ bên trong. Vì vậy phải truyền KÍCH THƯỚC CẢ TRANG
       vào đây. Trước đây truyền kích thước vùng chữ (đã trừ lề) nên trang đo
       bị nhỏ hơn trang thật hai lần -> chữ bị ngắt sang mặt sau quá sớm,
       để trống nhiều chỗ ở cuối trang. */

    const faces = [];
    const endFaces = [];            // trang đặt ngay trước bìa sau (trang chat)
    const usedStickerKeys = new Set();
    let faceNumber = 1;

    diaryEntries.forEach((entry) => {
      if (entry && entry.type === 'chat-note') {
        endFaces.push({
          kind: 'chat',
          name: entry.name,
          status: entry.status,
          avatar: entry.avatar,
          time: entry.time,
          messages: entry.messages,
          seen: entry.seen,
          placeholder: entry.placeholder
        });
        return;
      }

      if (entry && entry.type === 'letter-note') {
        faces.push({
          kind: 'letter',
          color: entry.color,
          title: entry.title,
          text: entry.text,
          sign: entry.sign,
          number: faceNumber++
        });
        return;
      }

      if (entry && entry.type === 'sticky-note-page') {
        faces.push({
          kind: 'sticky',
          notes: Array.isArray(entry.notes)
            ? entry.notes.slice(0, 3)
            : [],
          number: faceNumber++
        });
        return;
      }

      const chunks = splitTextToFit(
        entry.content,
        width,
        height,
        entry.audio
      );

      /* ENTRY_STICKERS[ngày/tháng] có 2 dạng:
         - mảng [...]                    -> dán ở mặt giấy CUỐI của ngày đó
         - { first: [...], last: [...] } -> first: mặt giấy ĐẦU (trang trái),
                                            last: mặt giấy CUỐI (trang phải)
         Mỗi ngày/tháng chỉ áp cho mục nhật ký ĐẦU TIÊN có ngày đó. */
      const stickerKey = `${entry.day}/${entry.month}`;
      const stickerCfg = usedStickerKeys.has(stickerKey)
        ? null
        : ENTRY_STICKERS[stickerKey];
      if (stickerCfg) usedStickerKeys.add(stickerKey);

      const stickersForChunk = (i) => {
        if (!stickerCfg) return [];
        if (Array.isArray(stickerCfg)) {
          return i === chunks.length - 1 ? stickerCfg : [];
        }
        const out = [];
        if (i === 0 && Array.isArray(stickerCfg.first)) out.push(...stickerCfg.first);
        if (i === chunks.length - 1 && Array.isArray(stickerCfg.last)) out.push(...stickerCfg.last);
        return out;
      };

      chunks.forEach((chunk, chunkIndex) => {
        faces.push({
          kind: 'entry',
          day: entry.day,
          month: entry.month,
          content: chunk,
          stickers: stickersForChunk(chunkIndex),
          audio: chunkIndex === 0 ? entry.audio : null,
          number: faceNumber++
        });
      });
    });

    endFaces.forEach((f) => { f.number = faceNumber++; });

    /*
      Mỗi MẶT giấy là một PageFlip page riêng.

      Thứ tự:
      01 cover
      02 cover-back
      03 title
      04 title-back
      05 diary-01
      06 diary-02
      07 diary-03
      ...

      Vì showCover=true, từ page 1 trở đi StPageFlip ghép từng
      cặp 2 trang. Như vậy:
        [cover-back][title]
        [title-back][diary-01]
        [diary-02][diary-03]
        [diary-04][diary-05]
        ...
    */
    faces.forEach((face, i) => {
      const pageIndex = 4 + i;
      const side = pageIndex % 2 === 1 ? 'back' : 'front';

      pages.push(
        buildDiaryPage(
          face,
          face.number,
          side,
          pageIndex
        )
      );
    });

    /* Trang chat đứng NGAY TRƯỚC bìa sau, ở mặt phải của cặp trang cuối
       (chỉ số chẵn). Nếu đang ở mặt trái thì chèn 1 mặt trống đứng trước nó. */
    endFaces.forEach((face, k) => {
      if (k === 0 && pages.length % 2 === 1) {
        const gap = document.createElement('div');
        gap.className = 'page page-sheet page-end-spacer page-side-back';
        gap.dataset.face = 'back';
        gap.innerHTML = buildBlankFace('', 'back');
        pages.push(gap);
      }

      const pageIndex = pages.length;
      const side = pageIndex % 2 === 1 ? 'back' : 'front';

      pages.push(buildDiaryPage(face, face.number, side, pageIndex));
    });

    /*
      Bìa sau phải là page cuối và được showCover đánh dấu hard.
      Nếu số mặt diary khiến bìa sau rơi vào bên phải của một spread,
      thêm một mặt trống trước nó để bìa sau đứng một mình.
    */
    if (pages.length % 2 === 0) {
      const spacer = document.createElement('div');
      spacer.className = 'page page-sheet page-end-spacer page-side-back';
      spacer.dataset.face = 'back';
      spacer.innerHTML = buildBlankFace('', 'back');
      pages.push(spacer);
    }

    pages.push(buildBackCoverPage());

    // Gắn lại left/right class theo index thật sau khi chèn spacer.
    pages.forEach((page, index) => {
      page.dataset.pageIndex = String(index);
      if (index === 0) {
        page.classList.remove('page-left', 'page-right');
        return;
      }
      page.classList.remove('page-left', 'page-right');
      page.classList.add(index % 2 === 1 ? 'page-left' : 'page-right');
    });

    sheetPages = pages;
    return pages;
  }

  function updateOpenState() {
    if (!pageFlip) return;
    const current = pageFlip.getCurrentPageIndex();
    const isOpen = current > 0;
    bookPairEl.classList.toggle('is-open', isOpen);
    if (backgroundEl) backgroundEl.classList.toggle('is-open', isOpen);
  }

  function updateCounter() {
    if (counterEl) counterEl.textContent = '';
  }


  function initDiary() {
    if (!window.St || !St.PageFlip) {
      console.error('St.PageFlip chưa được nạp.');
      return;
    }

    /* Lá đang dính trong trang sẽ bị xoá cùng trang: trả chúng về lớp lá. */
    if (leafHooks.detachAll) leafHooks.detachAll();

    let savedPage = 0;
    if (pageFlip) {
      try { savedPage = pageFlip.getCurrentPageIndex(); } catch (_) {}
      try { pageFlip.destroy(); } catch (_) {}
      pageFlip = null;
    }

    /* PageFlip.destroy() xoá luôn phần tử #book khỏi DOM, nên nếu dựng lại
       sách (resize / font về muộn) mà không tạo lại #book thì cuốn diary
       sẽ biến mất. Tạo lại phần tử này khi cần. */
    if (!bookEl.isConnected) {
      const fresh = document.createElement('div');
      fresh.className = 'book';
      fresh.id = 'book';
      bookWrapEl.insertBefore(fresh, bookWrapEl.firstChild);
      bookEl = fresh;
    }

    bookEl.innerHTML = '';
    bookPairEl.classList.remove('is-open');

    const { width, height } = computeSize();

    bookPairEl.style.setProperty('--page-w', `${width}px`);
    bookWrapEl.style.width = `${width * 2}px`;
    bookWrapEl.style.height = `${height}px`;

    const pages = buildPhysicalPages(width, height);

    pages.forEach((page) => bookEl.appendChild(page));

    pageFlip = new St.PageFlip(bookEl, {
      width,
      height,
      size: 'fixed',
      showCover: true,
      usePortrait: false,
      drawShadow: true,
      maxShadowOpacity: 0.34,
      flippingTime: FLIP_TIME,
      swipeDistance: 45,
      disableFlipByClick: true,
      mobileScrollSupport: true,
      startZIndex: 20,
      minWidth: 300,
      maxWidth: 520,
      minHeight: 410,
      maxHeight: 710,
      autoSize: false
    });

    /*
      Không tự đổi dataset mặt trước/mặt sau trong lúc lật nữa.
      Mỗi mặt là một PageFlip page độc lập, nên thư viện tự giữ
      đúng nội dung của từng mặt và tránh mất trang/nhấp nháy.
    */
    pageFlip.on('changeState', (e) => {
      if (window.LEAF_DEBUG) console.log('[leaf] changeState:', e && e.data);
      if (e && e.data === 'flipping' && leafHooks.onFlipStart) {
        leafHooks.onFlipStart();
      }
    });

    pageFlip.on('flip', () => {
      updateOpenState();
      updateCounter();

      const current = pageFlip.getCurrentPageIndex();
      const visible = [];

      if (current === 0) {
        visible.push(sheetPages[0]);
      } else {
        visible.push(sheetPages[current]);
        if (sheetPages[current + 1]) {
          visible.push(sheetPages[current + 1]);
        }
      }

      updateLetterReveal(visible);

      visible.forEach((el) => {
        el?.classList.remove('page-settle');
        if (el) {
          void el.offsetWidth;
          el.classList.add('page-settle');
          setTimeout(
            () => el.classList.remove('page-settle'),
            230
          );
        }
      });
    });

    pageFlip.loadFromHTML(pages);

    if (savedPage > 0) {
      try { pageFlip.turnToPage(savedPage); } catch (_) {}
    }

    setTimeout(() => {
      if (leafHooks.reattachOnBook) leafHooks.reattachOnBook();
    }, 80);

    updateOpenState();
    updateCounter();

    if (window.__diaryVoice) window.__diaryVoice.sync();

    setTimeout(() => updateLetterReveal(getVisibleSheetPages()), 150);
  }

  function scheduleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initDiary, 150);
  }

  attachHoverGuard();

  if (backgroundEl) {
    window.addEventListener('pointermove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      backgroundEl.style.setProperty('--mx', `${x * 8}px`);
      backgroundEl.style.setProperty('--my', `${y * 6}px`);
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      backgroundEl.style.setProperty('--mx', '0px');
      backgroundEl.style.setProperty('--my', '0px');
    });
  }

  /* document.fonts.ready KHÔNG chờ font chưa được dùng trên trang, nên phải
     chủ động yêu cầu tải đúng các font cần thiết rồi mới dựng sách.
     Nếu không, khi mở thẳng trang diary thì việc đo/ngắt trang sẽ dùng
     font dự phòng thay vì Noto Serif. */
  function getAllDiaryText() {
    const parts = [];
    diaryEntries.forEach((entry) => {
      if (entry.content) parts.push(entry.content);
      if (entry.notes) entry.notes.forEach((n) => parts.push(n.content));
      if (entry.text) parts.push(entry.text);
      if (entry.title) parts.push(entry.title);
      if (entry.sign) parts.push(entry.sign);
      if (Array.isArray(entry.messages)) parts.push(entry.messages.join(' '));
      [entry.name, entry.status, entry.time, entry.seen, entry.placeholder].forEach((x) => { if (x) parts.push(x); });
    });
    return parts.join(' ') + ' Date: 0123456789/ ♡';
  }

  /* Đảm bảo stylesheet Google Fonts có Noto Serif luôn tồn tại trên trang.
     Khi đi từ index sang diary, script.js thay body bằng JS chứ không tải lại
     cả trang, nên link font trong <head> của diary.html có thể không được nạp. */
  function ensureFontStylesheet() {
    const hasNoto = Array.from(
      document.querySelectorAll('link[rel="stylesheet"]')
    ).some((l) => (l.href || '').includes('Noto+Serif'));

    if (hasNoto) return Promise.resolve();

    return new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;600;700' +
        '&family=Quicksand:wght@600;700&family=Caveat:wght@500;600;700' +
        '&family=Noto+Serif:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap';
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
      setTimeout(resolve, 3000);
    });
  }

  function loadDiaryFonts() {
    if (!document.fonts || !document.fonts.load) return ensureFontStylesheet();

    return ensureFontStylesheet().then(ensureLetterFont).then(loadDiaryFontFaces);
  }

  /* Playpen Sans: chữ viết tay có đủ dấu tiếng Việt, dùng cho trang tự sự */
  function ensureLetterFont() {
    const has = Array.from(
      document.querySelectorAll('link[rel="stylesheet"]')
    ).some((l) => (l.href || '').includes('Playpen+Sans'));

    if (has) return Promise.resolve();

    return new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500;600&display=swap';
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
      setTimeout(resolve, 3000);
    });
  }

  function loadDiaryFontFaces() {

    /* Google Fonts chia font thành nhiều subset (latin, vietnamese...) theo
       unicode-range. Nếu chỉ load với text mặc định thì chỉ subset latin được
       tải, còn các ký tự có dấu tiếng Việt vẫn dùng font dự phòng.
       Vì vậy phải truyền CHÍNH nội dung nhật ký vào để tải đủ subset. */
    const text = getAllDiaryText();
    const timeout = new Promise((resolve) => setTimeout(resolve, 4000));
    const loads = Promise.all([
      document.fonts.load('italic 400 18px "Noto Serif"', text),
      document.fonts.load('400 18px "Fredoka"', text),
      document.fonts.load('600 18px "Quicksand"', text),
      document.fonts.load('500 18px "Caveat"', text),
      document.fonts.load('500 18px "Playpen Sans"', text),
      document.fonts.load('600 18px "Playpen Sans"', text)
    ]).then(() => document.fonts.ready);

    return Promise.race([loads, timeout]);
  }

  function startDiary() {
    loadDiaryFonts().then(initDiary, initDiary);

    /* Lưới an toàn: nếu font nào đó về muộn hơn (mạng chậm), dựng lại sách
       một lần để ngắt trang theo đúng font. initDiary giữ nguyên trang đang xem. */
    if (document.fonts && document.fonts.addEventListener) {
      let refreshTimer = null;
      const startedAt = performance.now();
      document.fonts.addEventListener('loadingdone', () => {
        /* Chỉ dựng lại khi sách còn đóng, đứng yên và mới vừa tải trang.
           Nếu không, việc dựng lại giữa lúc đang mở/lật sách sẽ gây khựng. */
        if (performance.now() - startedAt > 4000) return;
        if (!pageFlip) return;
        try {
          if (pageFlip.getCurrentPageIndex() > 0) return;
          if (pageFlip.getState && pageFlip.getState() !== 'read') return;
        } catch (_) { return; }

        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => {
          try {
            if (pageFlip.getCurrentPageIndex() > 0) return;
            if (pageFlip.getState && pageFlip.getState() !== 'read') return;
          } catch (_) { return; }
          initDiary();
        }, 120);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startDiary);
  } else {
    startDiary();
  }

  window.addEventListener('resize', scheduleResize);

  /* =========================================================
     LÁ KHÔ RƠI — physics nhẹ, tự nhiên, ít DOM

     Mục tiêu:
     - Lá LUÔN bắt đầu ở ngoài màn hình phía trên, không spawn trực tiếp
       trên trang giấy.
     - Quỹ đạo chỉ dùng vận tốc + gravity + gió đổi chậm + flutter.
     - KHÔNG có lực hút về target ở cuối đường rơi => không còn hiện tượng
       lá bị "dịch" / snap sang vị trí khác.
     - Xác suất đậu lên diary vẫn cao bằng cách chọn điểm rơi từ lúc spawn
       và tính vận tốc ngang ban đầu phù hợp. Sau đó để physics tự chạy.
     - Lá đậu xuống sẽ nằm yên một lúc rồi mới xuất hiện lại từ phía trên.
     - Giữ chuột + kéo + quăng vẫn hoạt động.
  ========================================================= */

  /* Cầu nối: initDiary() (tạo PageFlip) gọi vào hệ thống lá rơi qua đây,
     vì PageFlip có thể bị huỷ và tạo lại, còn lá thì tồn tại suốt. */
  const leafHooks = {};

  /* Cách lá phản ứng khi lật trang:
     'cover' = lá ở YÊN trên trang nó nằm, trang khác lật tới sẽ đè lên che đi,
               lật lại thì lá lại hiện ra (như cây bút kẹp trong sách).
     'slide' = lá bị hất và trượt về gáy sách. */
  const LEAF_FLIP_MODE = 'cover';

  function initFallingLeaves() {
    const layer = document.getElementById('fallingLeaves');
    if (!layer || layer.dataset.ready === '1') return;
    layer.dataset.ready = '1';

    const LEAF_COUNT = 5;
    const leaves = [];
    let lastFrame = performance.now();
    let rafId = 0;
    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;
    let cachedDiaryRect = null;

    const palette = [
      ['#b95c1f', '#873e19'],
      ['#d28a1e', '#9a5e14'],
      ['#e0b52f', '#a67b16'],
      ['#c87527', '#8f4d1c'],
      ['#a76532', '#754321'],
      ['#b17d35', '#7b5522'],
      ['#8f653f', '#68482d']
    ];

    const shapes = ['oval', 'pointed', 'maple', 'ginkgo'];

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function clamp(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function refreshDiaryRect() {
      const rect = bookWrapEl.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        cachedDiaryRect = null;
        return;
      }
      cachedDiaryRect = {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height
      };
    }

    function chooseLanding(size) {
      if (!cachedDiaryRect) return null;

      const targetDiary = Math.random() < 0.72;
      const current = pageFlip?.getCurrentPageIndex?.() ?? 0;

      if (!targetDiary) {
        return {
          type: 'background',
          x: rand(-size, viewportW + size),
          y: rand(viewportH * 0.62, viewportH - size)
        };
      }

      let left = cachedDiaryRect.left + size * 0.65;
      const right = cachedDiaryRect.right - size * 0.65;
      const top = cachedDiaryRect.top + size * 0.7;
      const bottom = cachedDiaryRect.bottom - size * 0.7;

      if (current === 0) {
        left = cachedDiaryRect.left + cachedDiaryRect.width * 0.50 + size * 0.65;
      }

      if (right <= left || bottom <= top) return null;

      return {
        type: 'diary',
        x: rand(left, right),
        y: rand(top, bottom)
      };
    }

    function applySize(leaf) {
      leaf.el.style.width = `${leaf.size}px`;
      leaf.el.style.height = `${leaf.size * 0.72}px`;
    }

    function renderLeaf(leaf) {
      const px = leaf.attachedTo ? leaf.x - leaf.ox : leaf.x;
      const py = leaf.attachedTo ? leaf.y - leaf.oy : leaf.y;
      leaf.el.style.transform =
        `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${leaf.rotation.toFixed(2)}deg)`;
    }

    /* Lá đang nằm trên một trang mà sắp bị trang khác lật đè lên: cho lá
       "dính" vào chính trang đó (chuyển phần tử lá vào bên trong trang).
       Nhờ vậy thứ tự chồng lớp do PageFlip quyết định: trang đang lật sẽ
       đè lên lá, và lá biến mất cùng trang khi trang bị che. */
    /* Tìm phần tử trang (của PageFlip) đang nằm dưới một điểm trên màn hình. */
    function findPageElementAt(x, y) {
      const stack = document.elementsFromPoint(x, y);
      for (const el of stack) {
        if (
          el.classList &&
          (el.classList.contains('stf__item') || el.classList.contains('page')) &&
          !el.classList.contains('falling-leaf')
        ) {
          return el;
        }
      }
      return null;
    }

    function attachLeafToPage(leaf, forcedPageEl) {
      if (leaf.attachedTo) return false;

      const cx = leaf.x + leaf.size / 2;
      const cy = leaf.y + leaf.size * 0.36;

      const pageEl = forcedPageEl || findPageElementAt(cx, cy);
      if (!pageEl) return false;

      const r = pageEl.getBoundingClientRect();
      leaf.attachedTo = pageEl;
      leaf.ox = r.left;
      leaf.oy = r.top;

      pageEl.appendChild(leaf.el);
      /* .sheet-face của trang có z-index: 1 nên lá phải có z-index cao hơn,
         nếu không lá nằm DƯỚI mặt trang và biến mất ngay khi vừa đậu. */
      leaf.el.style.zIndex = '10';
      /* Chế độ 'cover': lá vẫn kéo thả được (pointerdown sẽ gỡ lá khỏi trang).
         Chế độ 'slide': lá dính trong trang không bắt sự kiện để khỏi kéo nhầm trang. */
      leaf.el.style.pointerEvents = LEAF_FLIP_MODE === 'cover' ? 'auto' : 'none';
      renderLeaf(leaf);
      return true;
    }

    /* Lá vừa đậu xuống: nếu nằm trên một trang của sách thì dính vào trang đó. */
    function attachIfOnBook(leaf) {
      const rect = bookWrapEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;

      const cx = leaf.x + leaf.size / 2;
      const cy = leaf.y + leaf.size * 0.36;
      if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) {
        return false;
      }

      const pageEl = findPageElementAt(cx, cy);
      if (!pageEl || !bookWrapEl.contains(pageEl)) return false;

      return attachLeafToPage(leaf, pageEl);
    }

    /* Trả lá về lớp lá rơi (khi hồi sinh lá, hoặc khi sách bị dựng lại). */
    function detachLeaf(leaf) {
      if (!leaf.attachedTo) return;

      leaf.attachedTo = null;
      leaf.ox = 0;
      leaf.oy = 0;
      layer.appendChild(leaf.el);
      leaf.el.style.zIndex = '';
      leaf.el.style.pointerEvents = leaf.spawnTimer > 0 ? 'none' : 'auto';

      /* Vẽ lại ngay bằng toạ độ màn hình. Nếu không, lá vẫn mang toạ độ
         cục bộ của trang (nhỏ hơn nhiều) nên nhảy ra ngoài cuốn sổ cho tới
         khi con trỏ di chuyển. */
      renderLeaf(leaf);
    }

    function planFlight(leaf, target, duration, thrown = false) {
      const g = thrown ? 44 : 34;

      leaf.startX = leaf.x;
      leaf.startY = leaf.y;
      leaf.targetX = target.x;
      leaf.targetY = target.y;
      leaf.targetType = target.type;
      leaf.gravity = g;
      leaf.flightElapsed = 0;

      const dy = target.y - leaf.startY;

      if (!thrown) {
        /*
          Với lá tự rơi, chọn vận tốc rơi ban đầu rồi tính thời gian bay
          từ phương trình gravity. Nhờ vậy lá đi tới đúng điểm đậu mà
          KHÔNG cần clamp/snapping ở cuối quỹ đạo.
        */
        const desiredVy = rand(20, 58);
        const safeDy = Math.max(40, dy);

        const T =
          (-desiredVy +
            Math.sqrt(
              desiredVy * desiredVy +
              2 * g * safeDy
            )) / g;

        leaf.flightTime = clamp(T, 2.6, 7.5);
        leaf.initialVY = desiredVy;
        leaf.initialVX = clamp(
          (target.x - leaf.startX) / leaf.flightTime,
          -110,
          110
        );
      } else {
        /*
          Lá bị quăng: giữ hướng/quán tính cú quăng và cho gravity xử lý.
          Target vẫn được chọn từ trước để nó có một điểm dừng hợp lý.
        */
        leaf.flightTime = duration;

        leaf.initialVX = clamp(
          leaf.vx * 0.72 +
            ((target.x - leaf.startX) / duration) * 0.28,
          -300,
          300
        );

        leaf.initialVY = clamp(
          (dy - 0.5 * g * duration * duration) / duration,
          -420,
          420
        );
      }

      leaf.swayAmp = rand(18, 42);
      leaf.swayFreq = rand(0.72, 1.18);
      leaf.liftAmp = rand(2, 7);
      leaf.phase = rand(0, Math.PI * 2);
      leaf.phase2 = rand(0, Math.PI * 2);
      leaf.vr = rand(-0.8, 0.8);
    }

    function createLeaf(index) {
      const el = document.createElement('div');
      el.className = 'falling-leaf';
      el.dataset.index = String(index);
      el.innerHTML = `
        <span class="leaf-body"></span>
        <span class="leaf-vein"></span>
      `;

      const colors = palette[index % palette.length];
      const shape = shapes[index % shapes.length];
      el.classList.add(`leaf-shape-${shape}`);
      el.style.setProperty('--leaf-main', colors[0]);
      el.style.setProperty('--leaf-dark', colors[1]);
      layer.appendChild(el);

      const leaf = {
        el,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        rotation: 0,
        vr: 0,
        size: rand(58, 74),
        phase: rand(0, Math.PI * 2),
        phase2: rand(0, Math.PI * 2),
        swayAmp: 30,
        swayFreq: 0.9,
        liftAmp: 4,
        flightTime: 0,
        flightElapsed: 0,
        startX: 0,
        startY: 0,
        targetX: 0,
        targetY: 0,
        targetType: 'background',
        initialVX: 0,
        initialVY: 0,
        gravity: 34,
        drag: false,
        landed: false,
        fading: false,
        restTimer: 0,
        fadeTimer: 0,
        spawnTimer: 0,
        slipping: false,   // đang trượt/rơi về gáy sách khi lật trang
        slipDelay: 0,
        slipBounces: 0,
        slipTilt: 0,       // độ lệch so với phương NGANG khi trượt về gáy (độ)
        attachedTo: null,  // trang (phần tử DOM) mà lá đang dính vào
        slideSide: 0,      // -1: lá sẽ nằm bên TRÁI gáy, +1: bên PHẢI, 0: chưa rõ
        slidePageEl: null, // trang đứng yên mà lá sẽ dính vào khi tới gáy
        ox: 0,             // toạ độ góc trang trên màn hình lúc lá dính vào
        oy: 0,
        atSpine: false,    // đã nằm ở gáy sách
        pointerId: null,
        lastPointerX: 0,
        lastPointerY: 0,
        lastPointerTime: 0
      };

      applySize(leaf);

      /* Lá dính trong trang: không cho sự kiện chuột/chạm lọt xuống PageFlip
         (nếu không, cú kéo lá bị hiểu thành kéo trang). */
      el.addEventListener('mousedown', (e) => e.stopPropagation());
      el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });

      el.addEventListener('pointerdown', (e) => {
        detachLeaf(leaf);      // đang nằm trong trang thì trả về lớp lá trước khi kéo
        leaf.drag = true;
        leaf.landed = false;
        leaf.fading = false;
        leaf.slipping = false;
        leaf.atSpine = false;
        leaf.spawnTimer = 0;
        leaf.fadeTimer = 0;
        leaf.vx = 0;
        leaf.vy = 0;
        leaf.el.style.opacity = '1';
        leaf.el.style.pointerEvents = 'auto';
        leaf.pointerId = e.pointerId;
        leaf.lastPointerX = e.clientX;
        leaf.lastPointerY = e.clientY;
        leaf.lastPointerTime = performance.now();
        el.setPointerCapture?.(e.pointerId);
        el.classList.add('is-dragged');
        e.preventDefault();
        e.stopPropagation();
      });

      el.addEventListener('pointermove', (e) => {
        if (!leaf.drag || leaf.pointerId !== e.pointerId) return;

        const now = performance.now();
        const elapsed = Math.max(8, now - leaf.lastPointerTime);
        const dx = e.clientX - leaf.lastPointerX;
        const dy = e.clientY - leaf.lastPointerY;

        leaf.x = e.clientX - leaf.size * 0.5;
        leaf.y = e.clientY - leaf.size * 0.36;
        leaf.vx = clamp((dx / elapsed) * 1000, -850, 850);
        leaf.vy = clamp((dy / elapsed) * 1000, -850, 850);
        leaf.vr = clamp((dx - dy) * 0.10, -25, 25);

        leaf.lastPointerX = e.clientX;
        leaf.lastPointerY = e.clientY;
        leaf.lastPointerTime = now;
        renderLeaf(leaf);

        e.preventDefault();
        e.stopPropagation();
      });

      const release = (e) => {
        if (!leaf.drag || leaf.pointerId !== e.pointerId) return;
        leaf.drag = false;
        leaf.pointerId = null;
        leaf.vx *= 0.88;
        leaf.vy *= 0.88;
        leaf.vr *= 0.72;
        const target = chooseLanding(leaf.size) || {
          type: 'background',
          x: clamp(leaf.x + leaf.vx * 2.3, -leaf.size, viewportW + leaf.size),
          y: clamp(leaf.y + 220, leaf.y + 160, viewportH - leaf.size)
        };
        planFlight(leaf, target, rand(2.8, 4.6), true);
        el.classList.remove('is-dragged');
        try { el.releasePointerCapture?.(e.pointerId); } catch (_) {}
        e.preventDefault();
        e.stopPropagation();
      };

      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);

      return leaf;
    }

    function spawnLeaf(leaf, delay = 0) {
      detachLeaf(leaf);
      leaf.drag = false;
      leaf.landed = false;
      leaf.fading = false;
      leaf.slipping = false;
      leaf.atSpine = false;
      leaf.restTimer = 0;
      leaf.fadeTimer = 0;
      leaf.spawnTimer = delay;

      leaf.size = rand(58, 74);
      applySize(leaf);

      /* Spawn LUÔN ở ngoài màn hình, phía trên. */
      leaf.x = rand(-leaf.size, viewportW + leaf.size);
      leaf.y = -leaf.size - rand(90, 190);

      const target = chooseLanding(leaf.size) || {
        type: 'background',
        x: rand(0, viewportW),
        y: rand(viewportH * 0.68, viewportH - leaf.size)
      };

      planFlight(leaf, target, rand(5.0, 8.0), false);

      /*
        Lá chờ ở ngoài màn hình trong lúc spawnTimer đếm ngược.
        Sau đó mới hiện lên và bắt đầu rơi.
      */
      leaf.el.style.opacity = '0';
      leaf.el.style.pointerEvents = 'none';
      renderLeaf(leaf);
    }

    function updateLeaf(leaf, dt, now) {
      if (leaf.spawnTimer > 0) {
        leaf.spawnTimer -= dt;
        if (leaf.spawnTimer <= 0) {
          leaf.el.style.opacity = '1';
          leaf.el.style.pointerEvents = 'auto';
          leaf.flightElapsed = 0;
        }
        return;
      }

      if (leaf.drag) return;

      /* LÁ BỊ TRANG LẬT HẤT: trọng lực kéo xuống, mặt giấy nghiêng kéo lá
         trượt về phía gáy sách, rồi rơi nằm ở đáy gáy. */
      if (leaf.slipping) {
        if (leaf.slipDelay > 0) {
          leaf.slipDelay -= dt;
          renderLeaf(leaf);
          return;
        }

        const rect = bookWrapEl.getBoundingClientRect();
        const spineX = rect.left + rect.width / 2;
        /* Lá nằm hơi lấn sang phía trang đứng yên để trang lật đè lên được. */
        const targetX = spineX + (leaf.slideSide || 0) * leaf.size * 0.16;
        const cx = leaf.x + leaf.size / 2;
        const dist = targetX - cx;

        /* Lá TRƯỢT NGANG, vuông góc với gáy sách: mặt trang nhấc lên nên lá
           trượt về phía gáy, tăng tốc rồi hãm dần để nằm gọn vào khe giữa
           hai trang. Chỉ lệch lên/xuống khoảng 1–3° (slipTilt) so với
           phương nằm ngang. */
        const SLIDE_ACC = 1300;    // px/s², độ nhanh lúc bắt đầu trượt
        const SLIDE_BRAKE = 1400;  // px/s², độ hãm khi tới gần gáy
        const SLIDE_MAX = 720;     // px/s, tốc độ tối đa

        const desired =
          Math.sign(dist) *
          Math.min(SLIDE_MAX, Math.sqrt(2 * SLIDE_BRAKE * Math.abs(dist)));
        const dv = clamp(desired - leaf.vx, -SLIDE_ACC * dt, SLIDE_ACC * dt);
        leaf.vx += dv;

        leaf.x += leaf.vx * dt;
        leaf.y += Math.abs(leaf.vx) * Math.tan((leaf.slipTilt * Math.PI) / 180) * dt;
        leaf.rotation += leaf.vr * dt * 60;
        leaf.vr *= 1 - 1.2 * dt;

        const newDist = targetX - (leaf.x + leaf.size / 2);
        if (Math.abs(newDist) < 1.5 && Math.abs(leaf.vx) < 12) {
          leaf.vx = 0;
          leaf.vy = 0;
          leaf.vr = 0;
          leaf.slipping = false;
          leaf.atSpine = true;   // đã nằm ở gáy, không bị hất lần nữa
          leaf.landed = true;
          leaf.restTimer = rand(6, 11);

          /* Dính vào trang đứng yên: trang lật tới sẽ đè lên lá. */
          if (leaf.slidePageEl && leaf.slidePageEl.isConnected) {
            attachLeafToPage(leaf, leaf.slidePageEl);
          }
          leaf.slidePageEl = null;
        }

        renderLeaf(leaf);
        return;
      }

      if (leaf.landed && !leaf.fading) {
        leaf.restTimer -= dt;
        if (leaf.restTimer <= 0) {
          leaf.fading = true;
          leaf.fadeTimer = 2;
          leaf.el.style.pointerEvents = 'none';
        }
        return;
      }

      if (leaf.fading) {
        leaf.fadeTimer -= dt;
        leaf.el.style.opacity = String(clamp(leaf.fadeTimer / 2, 0, 1));
        if (leaf.fadeTimer <= 0) {
          leaf.el.style.opacity = '0';
          spawnLeaf(leaf, rand(1.5, 4.0));
        }
        return;
      }

      leaf.flightElapsed += dt;
      const p = clamp(
        leaf.flightElapsed / Math.max(0.001, leaf.flightTime),
        0,
        1
      );

      const t = leaf.flightElapsed;
      const g = leaf.gravity;
      const envelope = Math.sin(Math.PI * p);

      /* Ballistic core. */
      const baseX =
        leaf.startX + leaf.initialVX * t;

      const baseY =
        leaf.startY +
        leaf.initialVY * t +
        0.5 * g * t * t;

      /* Flutter cong: bằng 0 đúng tại đầu và cuối quỹ đạo. */
      const sway =
        Math.sin(
          now * 0.001 * leaf.swayFreq + leaf.phase
        ) * leaf.swayAmp * envelope;

      const lift =
        Math.sin(
          now * 0.00125 + leaf.phase2
        ) * leaf.liftAmp * envelope;

      leaf.x = baseX + sway;
      leaf.y = baseY + lift;

      const visualVX =
        leaf.initialVX +
        Math.cos(now * 0.001 * leaf.swayFreq + leaf.phase) *
        leaf.swayAmp * 0.12;

      leaf.rotation +=
        (leaf.vr + visualVX * 0.018) * dt * 60;

      if (p >= 1) {
        /*
          QUAN TRỌNG: không set leaf.x / leaf.y về target ở đây.
          Quỹ đạo đã được tính để tự đi tới gần điểm đậu bằng physics.
          Việc gán lại tọa độ tại frame cuối chính là nguyên nhân gây
          cảm giác lá bị teleport.
        */
        leaf.vx = 0;
        leaf.vy = 0;
        leaf.landed = true;
        leaf.restTimer = rand(8, 15);
        renderLeaf(leaf);
        if (LEAF_FLIP_MODE === 'cover') attachIfOnBook(leaf);
        return;
      }

      /*
        Không cho lá vừa spawn đã bị xét out-of-bounds rồi despawn.
        Chỉ kiểm tra biên sau khi nó đã có đủ thời gian rơi thật sự.
      */
      if (
        leaf.flightElapsed > 1.25 &&
        (leaf.y > viewportH + leaf.size * 3 ||
         leaf.x < -leaf.size * 4 ||
         leaf.x > viewportW + leaf.size * 4)
      ) {
        /*
          Nếu do quỹ đạo lệch quá xa mà lá thực sự bay khỏi màn hình,
          cho nó rơi tiếp một đoạn thay vì teleport ngay. Chỉ recycle
          khi nó đã nằm ngoài màn hình đủ lâu.
        */
        if (leaf.flightElapsed > leaf.flightTime * 1.15) {
          leaf.el.style.opacity = '0';
          spawnLeaf(leaf, rand(1.5, 3.5));
          return;
        }
      }

      renderLeaf(leaf);
    }

    refreshDiaryRect();

    for (let i = 0; i < LEAF_COUNT; i++) {
      const leaf = createLeaf(i);
      leaves.push(leaf);
      spawnLeaf(leaf, i * rand(1.5, 2.6));
    }

    /* Theo dõi trạng thái PageFlip mỗi khung hình thay vì chỉ trông chờ vào
       sự kiện (sự kiện có thể không tới nơi nếu PageFlip bị tạo lại).
       Sách này tắt lật-bằng-click (disableFlipByClick) nên trang chủ yếu
       được lật bằng kéo: 'user_fold' = đang kéo, 'flipping' = đang tự lật. */
    let flipSeen = false;
    let foldStart = 0;
    let lastPolledState = '';

    function pollFlipState(now) {
      let st = 'read';
      try {
        st = pageFlip && pageFlip.getState ? pageFlip.getState() : 'read';
      } catch (_) {}

      if (window.LEAF_DEBUG && st !== lastPolledState) {
        console.log('[leaf] state:', st);
      }
      lastPolledState = st;

      if (st === 'read' || st === 'fold_corner') {
        flipSeen = false;
        foldStart = 0;
        return;
      }
      if (flipSeen) return;

      if (st === 'flipping') {
        flipSeen = true;
        leafHooks.onFlipStart && leafHooks.onFlipStart();
      } else if (st === 'user_fold') {
        if (!foldStart) {
          foldStart = now;
        } else if (now - foldStart > 120) {
          flipSeen = true;
          leafHooks.onFlipStart && leafHooks.onFlipStart();
        }
      }
    }

    function frame(now) {
      const dt = Math.min(
        0.024,
        Math.max(0.001, (now - lastFrame) / 1000)
      );
      lastFrame = now;

      pollFlipState(now);

      for (const leaf of leaves) {
        updateLeaf(leaf, dt, now);
      }

      rafId = requestAnimationFrame(frame);
    }

    function resizeLeaves() {
      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      refreshDiaryRect();
      for (const leaf of leaves) renderLeaf(leaf);
    }

    window.addEventListener('resize', resizeLeaves);

    if (pageFlip) {
      pageFlip.on('flip', () => {
        requestAnimationFrame(refreshDiaryRect);
      });
    }

    /* Gọi khi trang bắt đầu lật: những lá đang đậu trên TRANG ĐƯỢC LẬT
       sẽ bị hất và rơi về gáy sách. */
    /* Dự phòng khi không đọc được hướng lật từ thư viện: kéo từ nửa phải của
       sách là lật tới, từ nửa trái là lật lùi. */
    let lastPointerX = null;
    const trackPointer = (e) => {
      if (e.type === 'pointermove' && !e.buttons) return;
      lastPointerX = e.clientX;
    };
    window.addEventListener('pointerdown', trackPointer, true);
    window.addEventListener('pointermove', trackPointer, true);

    /* Sau khi sách được dựng lại: cho các lá đang nằm trên sách dính lại vào trang. */
    leafHooks.reattachOnBook = () => {
      if (LEAF_FLIP_MODE !== 'cover') return;
      for (const leaf of leaves) {
        if (!leaf.landed || leaf.fading || leaf.drag || leaf.slipping) continue;
        if (leaf.spawnTimer > 0 || leaf.attachedTo) continue;
        attachIfOnBook(leaf);
      }
    };

    leafHooks.detachAll = () => {
      leaves.forEach(detachLeaf);
    };

    leafHooks.onFlipStart = () => {
      if (LEAF_FLIP_MODE !== 'slide') return;
      const rect = bookWrapEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const spineX = rect.left + rect.width / 2;

      /* 0 = lật tới (trang phải được lật), 1 = lật lùi (trang trái được lật).
         Không đọc được hướng thì coi như ảnh hưởng cả hai trang. */
      let dir = null;
      let dirSource = 'lib';
      try {
        dir = pageFlip.getFlipController().getCalculation().getDirection();
      } catch (_) {}

      if (dir !== 0 && dir !== 1) {
        dir = null;
        if (lastPointerX !== null) {
          dir = lastPointerX > spineX ? 0 : 1;
          dirSource = 'pointer';
        } else {
          dirSource = 'unknown';
        }
      }

      let affectedCount = 0;
      let attachedCount = 0;
      for (const leaf of leaves) {
        if (!leaf.landed || leaf.fading || leaf.drag || leaf.atSpine) continue;
        if (leaf.slipping || leaf.spawnTimer > 0 || leaf.attachedTo) continue;

        const cx = leaf.x + leaf.size / 2;
        const cy = leaf.y + leaf.size * 0.36;
        const onBook =
          cx > rect.left && cx < rect.right &&
          cy > rect.top && cy < rect.bottom;
        if (!onBook) continue;

        if ((dir === 0 && cx < spineX) || (dir === 1 && cx > spineX)) {
          /* Lá nằm trên trang đứng yên: trang đang lật sẽ đè lên nó. */
          if (attachLeafToPage(leaf)) attachedCount += 1;
          continue;
        }

        /* Mép ngoài của trang nhấc lên trước nên lá ở xa gáy trượt sớm hơn. */
        const halfW = rect.width / 2;
        const farness = clamp(Math.abs(cx - spineX) / halfW, 0, 1);

        /* Lá trượt về gáy rồi sẽ nằm bên phía trang đứng yên. */
        leaf.slideSide = dir === 0 ? -1 : dir === 1 ? 1 : 0;
        leaf.slidePageEl = null;
        if (leaf.slideSide !== 0) {
          leaf.slidePageEl = findPageElementAt(
            spineX + leaf.slideSide * leaf.size * 0.6,
            cy
          );
        }

        leaf.slipping = true;
        leaf.landed = false;
        leaf.slipBounces = 0;
        leaf.slipGround = 0;
        leaf.slipDelay = (1 - farness) * 0.32 + rand(0, 0.08);
        leaf.vx = 0;
        leaf.vy = 0;
        leaf.vr = rand(-0.8, 0.8);                          // xoay nhẹ
        leaf.slipTilt = (Math.random() < 0.5 ? -1 : 1) * rand(1, 3);   // lệch 1–3° so với phương ngang
        leaf.el.style.pointerEvents = 'auto';
        affectedCount += 1;
      }

      if (window.LEAF_DEBUG) {
        console.log('[leaf] flip start', {
          direction: dir,
          directionFrom: dirSource,
          landedLeaves: leaves.filter((l) => l.landed).length,
          slipping: affectedCount,
          attachedToPage: attachedCount
        });
      }
    };

    /* CÔNG CỤ THỬ: mở Console (F12), gõ  __leafTest()  rồi lật trang.
       Nó đặt sẵn 5 lá nằm trên sách (3 lá trang phải, 2 lá trang trái)
       để bạn thấy ngay hiệu ứng mà không phải chờ lá tự đậu. */
    window.__leafTest = () => {
      window.LEAF_DEBUG = true;
      const r = bookWrapEl.getBoundingClientRect();
      const spots = [
        [0.62, 0.22], [0.78, 0.40], [0.68, 0.58],
        [0.38, 0.30], [0.26, 0.52]
      ];
      leaves.forEach((leaf, i) => {
        const [fx, fy] = spots[i % spots.length];
        detachLeaf(leaf);
        leaf.spawnTimer = 0;
        leaf.drag = false;
        leaf.fading = false;
        leaf.slipping = false;
        leaf.atSpine = false;
        leaf.landed = true;
        leaf.restTimer = 60;
        leaf.el.style.opacity = '1';
        leaf.el.style.pointerEvents = 'auto';
        leaf.x = r.left + r.width * fx - leaf.size / 2;
        leaf.y = r.top + r.height * fy;
        renderLeaf(leaf);
        if (LEAF_FLIP_MODE === 'cover') attachIfOnBook(leaf);
      });
    };

    rafId = requestAnimationFrame(frame);

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionHandler = () => {
      if (media.matches) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        lastFrame = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    };

    media.addEventListener?.('change', motionHandler);
  }
    initFallingLeaves();

  /* =========================================================
     HIỆU ỨNG QUAY VỀ TRANG CHÍNH
     - Chỉ hoạt động trong diary.js
     - Lá nâu sữa
     - Rơi nhanh, nhiều
     - Các lớp phủ kín màn hình từ dưới lên trên
     - Không dùng hiệu ứng cũ của script.js
  ========================================================= */

  let diaryReturnTransitionRunning = false;

  /* Kiểu chuyển cảnh khi quay về index:
     'snowwind'  = gió mang tuyết quét từ trái sang phải (script.js)
     'clouds'    = mây và bong bóng trôi qua (script.js)
     'leaves'    = lá khô rơi như cũ */
  const DIARY_RETURN_STYLE = 'snowwind';

  function playDiaryReturnTransition(targetUrl, useHistoryBack = false) {
    if (diaryReturnTransitionRunning) return;

    diaryReturnTransitionRunning = true;

    if (
      DIARY_RETURN_STYLE === 'snowwind' &&
      typeof playSnowWindCover === 'function'
    ) {
      playSnowWindCover(() => {
        try {
          sessionStorage.setItem('diaryReturnSnowWind', '1');
        } catch (_) {}

        if (useHistoryBack) {
          history.back();
        } else if (targetUrl) {
          window.location.href = targetUrl;
        } else {
          history.back();
        }
      });
      return;
    }

    if (
      DIARY_RETURN_STYLE === 'clouds' &&
      typeof playCloudBubbleCover === 'function'
    ) {
      playCloudBubbleCover(() => {
        try {
          sessionStorage.setItem('diaryReturnCloudReveal', '1');
        } catch (_) {}

        if (useHistoryBack) {
          history.back();
        } else if (targetUrl) {
          window.location.href = targetUrl;
        } else {
          history.back();
        }
      });
      return;
    }

    const oldStyle = document.getElementById(
      'diary-return-leaf-transition-style'
    );

    if (!oldStyle) {
      const style = document.createElement('style');

      style.id = 'diary-return-leaf-transition-style';

      style.textContent = `
        .diary-return-leaf-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999999;
          overflow: hidden;
          pointer-events: none;
        }

        .diary-return-leaf-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .diary-return-leaf {
          position: absolute;
          left: 0;
          top: 0;

          width: var(--leaf-width);
          height: var(--leaf-height);

          background: var(--leaf-color);

          border-radius:
            100% 0 100% 0;

          box-shadow:
            0 2px 5px rgba(92, 70, 48, 0.13);

          opacity: 0;

          transform:
            translate3d(
              var(--start-x),
              var(--start-y),
              0
            )
            rotate(var(--start-rotate))
            scale(var(--leaf-scale));

          transform-origin: center;

          will-change:
            transform,
            opacity;
        }

        .diary-return-leaf::before {
          content: "";

          position: absolute;

          left: 50%;
          top: 7%;

          width: 2px;
          height: 86%;

          border-radius: 999px;

          background: rgba(103, 77, 51, 0.18);

          transform:
            translateX(-50%)
            rotate(-30deg);
        }

        .diary-return-leaf::after {
          content: "";

          position: absolute;

          left: 51%;
          top: 45%;

          width: 38%;
          height: 2px;

          border-radius: 999px;

          background: rgba(103, 77, 51, 0.11);

          transform: rotate(-20deg);
          transform-origin: left center;
        }

        .diary-return-leaf.is-falling {
          animation:
            diaryReturnLeafFall
            var(--fall-duration)
            cubic-bezier(0.2, 0.72, 0.25, 1)
            var(--fall-delay)
            forwards;
        }

        @keyframes diaryReturnLeafFall {

          0% {
            opacity: 0;

            transform:
              translate3d(
                var(--start-x),
                var(--start-y),
                0
              )
              rotate(var(--start-rotate))
              scale(var(--leaf-scale));
          }

          10% {
            opacity: 1;
          }

          65% {
            opacity: 1;
          }

          100% {
            opacity: 1;

            transform:
              translate3d(
                var(--end-x),
                var(--end-y),
                0
              )
              rotate(var(--end-rotate))
              scale(var(--leaf-scale));
          }
        }

        .diary-return-leaf-overlay.is-revealing {
          animation:
            diaryReturnLeafReveal
            0.25s
            ease-out
            forwards;
        }

        @keyframes diaryReturnLeafReveal {
          from {
            opacity: 1;
          }

          to {
            opacity: 0;
          }
        }
      `;

      document.head.appendChild(style);
    }

    const overlay = document.createElement('div');
    overlay.className = 'diary-return-leaf-overlay';

    const layer = document.createElement('div');
    layer.className = 'diary-return-leaf-layer';

    overlay.appendChild(layer);
    document.body.appendChild(overlay);

    const width = window.innerWidth;
    const height = window.innerHeight;

    /*
     * Nhiều lớp.
     * Lớp 0 = sát đáy.
     * Lớp cuối = sát phía trên.
     */
    const rowHeight = 52;
    const rows = Math.ceil(height / rowHeight) + 2;

    /*
     * Lá dày để không còn khoảng trống
     * khi màn hình được phủ.
     */
    const leavesPerRow =
      Math.ceil(width / 78) + 3;

    const colors = [
      '#cdb99d',
      '#d2bea3',
      '#c8b398',
      '#d7c4a9',
      '#cbb69b',
      '#d4c0a5'
    ];

    let totalLeaves = 0;

    for (let row = 0; row < rows; row++) {

      /*
       * Row 0 nằm dưới cùng.
       * Các row tiếp theo phủ dần lên trên.
       */
      const targetY =
        height -
        row * rowHeight -
        rowHeight;

      for (let col = 0; col < leavesPerRow; col++) {

        const leaf =
          document.createElement('div');

        leaf.className =
          'diary-return-leaf';

        /*
         * Kích thước hơi ngẫu nhiên để
         * không tạo cảm giác lưới cứng.
         */
        const leafWidth =
          52 + Math.random() * 32;

        const leafHeight =
          27 + Math.random() * 18;

        /*
         * Vị trí đích trải đều theo chiều ngang.
         */
        const spacing =
          width / leavesPerRow;

        const endX =
          col * spacing -
          leafWidth * 0.35 +
          (Math.random() - 0.5) * 42;

        const endY =
          targetY +
          (Math.random() - 0.5) * rowHeight * 0.75;

        /*
         * Lá luôn bắt đầu phía trên màn hình.
         */
        const startX =
          Math.random() * (width + 180) - 90;

        const startY =
          -80 -
          Math.random() * 240;

        /*
         * Row phía dưới rơi trước.
         * Các row phía trên nối tiếp rất nhanh.
         */
        const delay =
          row * 0.045 +
          Math.random() * 0.07;

        /*
         * Rơi nhanh.
         */
        const duration =
          0.42 +
          Math.random() * 0.16;

        leaf.style.setProperty(
          '--leaf-width',
          `${leafWidth}px`
        );

        leaf.style.setProperty(
          '--leaf-height',
          `${leafHeight}px`
        );

        leaf.style.setProperty(
          '--leaf-color',
          colors[
            Math.floor(
              Math.random() * colors.length
            )
          ]
        );

        leaf.style.setProperty(
          '--start-x',
          `${startX}px`
        );

        leaf.style.setProperty(
          '--start-y',
          `${startY}px`
        );

        leaf.style.setProperty(
          '--end-x',
          `${endX}px`
        );

        leaf.style.setProperty(
          '--end-y',
          `${endY}px`
        );

        leaf.style.setProperty(
          '--start-rotate',
          `${Math.random() * 360 - 180}deg`
        );

        leaf.style.setProperty(
          '--end-rotate',
          `${Math.random() * 180 - 90}deg`
        );

        leaf.style.setProperty(
          '--leaf-scale',
          `${0.78 + Math.random() * 0.38}`
        );

        leaf.style.setProperty(
          '--fall-delay',
          `${delay}s`
        );

        leaf.style.setProperty(
          '--fall-duration',
          `${duration}s`
        );

        layer.appendChild(leaf);

        totalLeaves++;
      }
    }

    /*
     * Một lớp lá phụ để lấp những khoảng trống.
     */
    const extraLeaves =
      Math.floor(leavesPerRow * 2.5);

    for (let i = 0; i < extraLeaves; i++) {

      const leaf =
        document.createElement('div');

      leaf.className =
        'diary-return-leaf';

      const leafWidth =
        40 + Math.random() * 35;

      const leafHeight =
        22 + Math.random() * 17;

      /*
       * Phủ ngẫu nhiên toàn màn hình.
       */
      const endX =
        Math.random() * width -
        leafWidth * 0.5;

      const endY =
        Math.random() * height;

      const startX =
        Math.random() * width;

      const startY =
        -80 -
        Math.random() * 300;

      leaf.style.setProperty(
        '--leaf-width',
        `${leafWidth}px`
      );

      leaf.style.setProperty(
        '--leaf-height',
        `${leafHeight}px`
      );

      leaf.style.setProperty(
        '--leaf-color',
        colors[
          Math.floor(
            Math.random() * colors.length
          )
        ]
      );

      leaf.style.setProperty(
        '--start-x',
        `${startX}px`
      );

      leaf.style.setProperty(
        '--start-y',
        `${startY}px`
      );

      leaf.style.setProperty(
        '--end-x',
        `${endX}px`
      );

      leaf.style.setProperty(
        '--end-y',
        `${endY}px`
      );

      leaf.style.setProperty(
        '--start-rotate',
        `${Math.random() * 360 - 180}deg`
      );

      leaf.style.setProperty(
        '--end-rotate',
        `${Math.random() * 180 - 90}deg`
      );

      leaf.style.setProperty(
        '--leaf-scale',
        `${0.7 + Math.random() * 0.45}`
      );

      leaf.style.setProperty(
        '--fall-delay',
        `${Math.random() * 0.55}s`
      );

      leaf.style.setProperty(
        '--fall-duration',
        `${0.45 + Math.random() * 0.18}s`
      );

      layer.appendChild(leaf);
    }

    /*
     * Bắt đầu toàn bộ lá cùng lúc.
     * Delay riêng của từng hàng tạo cảm giác
     * phủ từ dưới lên.
     */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {

        overlay
          .querySelectorAll('.diary-return-leaf')
          .forEach(leaf => {
            leaf.classList.add('is-falling');
          });

      });
    });

    /*
     * Chờ lớp lá phủ kín.
     *
     * Không để hiệu ứng quá lâu.
     */
    const coverTime = 1250;

    setTimeout(() => {

      /*
       * Điều hướng khi màn hình đã bị lá che kín.
       * Người dùng sẽ không nhìn thấy quá trình chuyển trang.
       */
      if (useHistoryBack) {
        history.back();
        return;
      }

      if (targetUrl) {
        window.location.href = targetUrl;
        return;
      }

      history.back();

    }, coverTime);
  }


  /*
   * Bắt nút quay lại ngay ở CAPTURE phase.
   *
   * Vì script.js có một click handler toàn cục,
   * việc bắt sự kiện ở đây giúp diary.js dùng
   * hiệu ứng riêng mà không gọi hiệu ứng cũ.
   */
  document.addEventListener(
    'click',
    (e) => {

      const backButton =
        e.target.closest(
          '.btn-back, .btn-back-link'
        );

      if (!backButton) return;

      /*
       * Chỉ xử lý nút quay lại.
       */
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      /*
       * Nếu nút có href thì dùng href.
       * Nếu không có href thì dùng data-href.
       */
      let targetUrl =
        backButton.getAttribute('href') ||
        backButton.dataset.href ||
        backButton.dataset.target ||
        '';

      /*
       * Nếu href là dạng tuyệt đối,
       * chuyển về pathname tương ứng vẫn giữ nguyên.
       */
      if (targetUrl) {
        try {
          targetUrl =
            new URL(
              targetUrl,
              window.location.href
            ).href;
        } catch (_) {}
      }

      /*
       * Nếu nút không có URL,
       * fallback về history.back().
       */
      playDiaryReturnTransition(
        targetUrl || null,
        !targetUrl
      );

    },
    true
  );

  /* =========================================================
     NÚT "?" — bảng lời nhắn "Điểm dừng chân" (giống trang album)
     Lần đầu vào trang: khóa trang, chỉ dấu "?" sáng. Bấm "?" mới dùng được.
     Sửa lời nhắn ở HELP_LINES bên trong hàm.
  ========================================================= */
  function initDiaryHelp() {
    /* ======= SỬA LỜI NHẮN Ở ĐÂY =======
       - Mỗi chuỗi trong HELP_LINES là một đoạn.
       - Chuỗi bắt đầu bằng "# " sẽ thành dòng tiêu đề nhỏ có gạch hồng.
       - Viết dài bao nhiêu cũng được: bảng tự có thanh cuộn. */
    const HELP_TITLE = 'Send to youuu';
    const HELP_LINES = [
      '# ĐIỂM DỪNG CHÂN 2',
      'Chin chào em yeuu, đã tới đây ruii àa',
      'Yeuu đọc 1 chút hướng dẫn sử dụng trước khi dùng của tuii nha:',
      '- Đây là sách ảo (hay còn gọi là virtual book nhen), nó sẽ có các chức năng như sách thật',
      '  + Có thể lật bằng cách giữ chuột trái rồi kéo như lật sách bthuongg',
      'Ngoài ra, nếu yeuu để ý thì sẽ có cả lá rơi nữa đó=)), lá này yeuu tương tác dc đóo. Yeuu lấy chuột trái nắm vô rùi quăng ra nha, nếu mà lỡ lá có che mất chữ ó',
      'Quyển này tui viết từ hồi 20-8, nên là cũng khá là dài đó=))), fai nói là nthe. Nên là khong cần đọc qá gấp đâuu, tui viết cnay tui sợ yeuu lười đọc á, thế thì tui bùn lắmmm',
      'Vàaaa .. chỉ có thế thoii, chúc yeuu đọc vui vẻ, bai baii'
    ];
    const HELP_OK = 'OK';
    const HELP_ALIGN = 'left';                    // 'center' hoặc 'left' (viết dài thì nên để 'left')
    const HELP_HINT = 'Click meee~';     // lời nhắc cạnh dấu "?" lần đầu ('' = tắt)
    const FIRST_VISIT_GATE = true;                  // true: lần đầu vào thì khóa trang tới khi bấm "?"
    const HELP_VERSION = 'v1';                      // đổi thành 'v2', 'v3'... để TẤT CẢ mọi người thấy lại hướng dẫn
    /* =================================== */

    /* Khóa lưu trữ riêng. Trên GitHub Pages mọi repo của cùng một tài khoản dùng chung
       một "origin" nên localStorage bị dùng chung -> phải đặt tên khóa thật riêng. */
    const KEY = `guiem-diary-help-seen-${HELP_VERSION}`;

    const esc = (str) => String(str).replace(/[&<>"]/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
    ));

    /* mở diary.html?resethelp để xóa dấu "đã xem" trên máy bạn (dùng khi thử) */
    if (/[?&]resethelp\b/.test(window.location.search)) {
      try { localStorage.removeItem(KEY); } catch (e) {}
      try { sessionStorage.removeItem(KEY); } catch (e) {}
      window.__diaryHelpSeen = false;
    }

    function readSeen() {
      try { if (localStorage.getItem(KEY) === '1') return true; } catch (e) {}
      try { if (sessionStorage.getItem(KEY) === '1') return true; } catch (e) {}
      return window.__diaryHelpSeen === true;
    }

    function writeSeen() {
      window.__diaryHelpSeen = true;
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    }

    ['diaryHelpBtn', 'diaryHelp', 'diaryHelpGate'].forEach((id) => {
      const old = document.getElementById(id);
      if (old) old.remove();
    });

    const container = document.querySelector('.book-scene');
    const backLink = document.querySelector('.back-pill');
    const lockEls = [container, backLink].filter(Boolean);

    lockEls.forEach((el) => el.removeAttribute('inert'));

    const seen = readSeen();
    const useGate = FIRST_VISIT_GATE && !seen;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'diaryHelpBtn';
    btn.className = 'help-btn' + (!seen && !useGate ? ' is-new' : '');
    btn.textContent = '?';
    btn.setAttribute('aria-label', 'Mở lời nhắn');
    document.body.appendChild(btn);

    /* ----- Chế độ lần đầu: khóa trang, chỉ "?" sáng ----- */
    let gate = null;
    let ring = null;
    let hint = null;
    let nudgeTimer = null;

    function placeGate() {
      if (!gate) return;

      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      ring.style.left = `${cx}px`;
      ring.style.top = `${cy}px`;

      if (hint) {
        hint.style.top = `${cy}px`;
        hint.style.right = `${Math.max(12, window.innerWidth - cx + 60)}px`;
      }
    }

    function nudge() {
      btn.classList.remove('is-nudge');
      void btn.offsetWidth;
      btn.classList.add('is-nudge');

      if (hint) {
        hint.classList.remove('is-nudge');
        void hint.offsetWidth;
        hint.classList.add('is-nudge');
      }

      clearTimeout(nudgeTimer);
      nudgeTimer = setTimeout(() => {
        btn.classList.remove('is-nudge');
        if (hint) hint.classList.remove('is-nudge');
      }, 600);
    }

    function startGate() {
      gate = document.createElement('div');
      gate.id = 'diaryHelpGate';
      gate.className = 'help-gate';

      gate.innerHTML = `
        <div class="help-gate-ring"></div>
        ${HELP_HINT ? `<div class="help-gate-hint">${esc(HELP_HINT)}</div>` : ''}`;

      ring = gate.querySelector('.help-gate-ring');
      hint = gate.querySelector('.help-gate-hint');

      /* bấm vào bất cứ chỗ nào khác -> không làm gì, chỉ nhắc nhẹ */
      gate.addEventListener('click', (e) => {
        e.stopPropagation();
        nudge();
      });

      document.body.appendChild(gate);

      lockEls.forEach((el) => el.setAttribute('inert', ''));
      btn.classList.add('is-spot');

      placeGate();
      window.addEventListener('resize', placeGate);

      requestAnimationFrame(() => {
        if (gate) gate.classList.add('is-on');
      });
    }

    function endGate() {
      if (!gate) return;

      const el = gate;
      gate = null;

      window.removeEventListener('resize', placeGate);
      lockEls.forEach((x) => x.removeAttribute('inert'));
      btn.classList.remove('is-spot', 'is-nudge');

      el.classList.remove('is-on');
      setTimeout(() => el.remove(), 480);
    }

    if (useGate) startGate();

    /* ----- Bảng lời nhắn ----- */
    let board = null;
    let onKey = null;

    function close() {
      if (!board) return;

      const el = board;
      board = null;

      if (onKey) document.removeEventListener('keydown', onKey, true);
      onKey = null;

      el.classList.remove('is-on');
      setTimeout(() => el.remove(), 260);
      btn.focus({ preventScroll: true });
    }

    function renderLines() {
      return HELP_LINES.map((line) => {
        const text = String(line);

        return /^#\s+/.test(text)
          ? `<h3 class="help-heading">${esc(text.replace(/^#\s+/, ''))}</h3>`
          : `<p>${esc(text)}</p>`;
      }).join('');
    }

    function open() {
      if (board) return;

      writeSeen();
      btn.classList.remove('is-new');
      endGate();

      board = document.createElement('div');
      board.id = 'diaryHelp';
      board.className = 'help-board';
      board.setAttribute('role', 'dialog');
      board.setAttribute('aria-modal', 'true');
      board.setAttribute('aria-labelledby', 'diaryHelpTitle');

      board.innerHTML = `
        <div class="help-card${HELP_ALIGN === 'left' ? ' align-left' : ''}">
          <span class="help-washi" aria-hidden="true"></span>
          <span class="help-doodle help-d1" aria-hidden="true">♪</span>
          <span class="help-doodle help-d2" aria-hidden="true">♡</span>
          <span class="help-doodle help-d3" aria-hidden="true">✦</span>
          <div class="help-icon" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="29" fill="#ffd1dc" stroke="#4a3e3d" stroke-width="3"/>
              <rect x="14" y="21" width="36" height="25" rx="4" fill="#fff" stroke="#4a3e3d" stroke-width="3" stroke-linejoin="round"/>
              <path d="M15 23L32 36L49 23" fill="none" stroke="#4a3e3d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M32 44C26 40 26 35.5 29 34.5C30.7 34 31.7 35 32 36C32.3 35 33.3 34 35 34.5C38 35.5 38 40 32 44Z" fill="#ff5277" stroke="#4a3e3d" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
          </div>
          <h2 class="help-title" id="diaryHelpTitle">${esc(HELP_TITLE)}</h2>
          <div class="help-text" tabindex="0">${renderLines()}</div>
          <button type="button" class="help-ok">${esc(HELP_OK)}</button>
        </div>`;

      document.body.appendChild(board);

      const ok = board.querySelector('.help-ok');

      ok.addEventListener('click', close);

      board.addEventListener('click', (e) => {
        if (e.target === board) close();
      });

      onKey = (e) => {
        if (!board || !board.isConnected) {
          document.removeEventListener('keydown', onKey, true);
          return;
        }

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      };

      document.addEventListener('keydown', onKey, true);

      requestAnimationFrame(() => {
        board.classList.add('is-on');
        ok.focus({ preventScroll: true });
      });
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      open();
    });
  }

  initDiaryHelp();

  setupDiaryVoice();

  window.initDiaryApp = initDiary;
})();
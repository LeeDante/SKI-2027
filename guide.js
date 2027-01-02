const HOTEL='Daiwa Roynet Hotel 仙台西口 PREMIER';
const hotelMap='ダイワロイネットホテル仙台西口 PREMIER 宮城県仙台市青葉区中央3-7-25';
const HOTEL_URL='https://www.daiwaroynet.jp/ct/sendai-nishiguchi/';
const airport='仙台空港駅';
const station='JR仙台駅 西口';
const hotelPic='https://www.daiwaroynet.jp/datas/cache/images/2024/11/28/1760x790_ea1e9d427fb5664c32c517a73e421e58_d36ea895375d184e71e844838e307dab78ed1ae1.jpg';
const airportUrl='https://www.sendai-airport.co.jp/access/index.html';
const rikyu='牛たん炭焼 利久 名掛丁店';
const kaku='牛たん料理 閣 ブランドーム本店';
const market='塩釜水産物仲卸市場';
const shrine='鹽竈神社';
const pier='マリンゲート塩釜';
const serisouan='せり草庵 仙台';
const official=(label,url)=>({label,url});
const pic=(src,caption,url,license='',credit='')=>({src,caption,url,license,credit});
const step=(time,title,status,place,address,actions,route,fee,tip,backup,map,origin,mode,links=[],photos=[])=>({time,title,status,place,address,actions,route,fee,tip,backup,map,origin,mode,links,photos});
const days=[
{date:'1/21（四）',title:'Day 1｜抵達仙台',short:'桃園 → 仙台',goal:'今天只有移動、入住與晚餐。慢一點也沒關係，不排景點。',steps:[
step('06:15｜台灣','出門・肯驛送機','confirmed','潭子 → 桃園國際機場第一航廈','出發地址／預約編號請在私人確認信查看。',['前一晚把護照、手機、充電線、保暖衣物和行李放在容易拿的位置。','06:15 約定接送，三位旅客；出門前核對車輛與司機通知。','到桃園第一航廈，依現場星宇 JX862 報到櫃檯指示托運與安檢。'],['出門・確認行李','肯驛接送','桃園第一航廈'],'NT$1,640｜三人已預約','今日移動跨兩個時區，起飛為台灣時間。按航空公司公告保留報到時間。','路況延誤：先核對航班與航空公司報到期限；不要為趕行程冒險。','桃園國際機場 第一航廈',null,null,[official('桃園機場航班及航廈','https://www.taoyuan-airport.com/'),official('星宇航空官網','https://www.starlux-airlines.com/zh-TW')]),
step('11:50 → 16:00','登機・JX862 飛往仙台','confirmed','星宇 JX862｜TPE → SDJ','桃園 T1 11:50（台灣）→ 仙台 16:00（日本）',['確認登機證上的登機門與登機時間；不要只看起飛時間。','午餐暫按機上餐安排，實際內容依航空公司提供。','日本比台灣快一小時，抵達後手機時間確認為日本時間。'],['TPE 桃園 T1','JX862 航程／午餐','SDJ 仙台國際機場'],'已確認航班；里程與稅費未核實','16:00 是抵達時間，不是走出機場的時間。','遇航班延誤，晚餐改機場／飯店附近簡單用餐。','仙台国際空港',null,null,[official('星宇航班查詢','https://www.starlux-airlines.com/zh-TW')]),
step('16:00 後｜日本','入境、領行李、找到機場車站','planned','仙台國際機場 1F 國際線到達大廳','宮城県名取市下増田南原',['依「入国審査」走、領取全部托運行李、辦海關。','走出國際線抵達大廳後朝銀行方向，穿過有噴水的中央廣場。','從左前方電扶梯／電梯往2F，沿「仙台空港駅」連絡橋走至車站改札口（官方約2分鐘）。'],['1F 国際線到着','中央廣場・銀行方向','2F 連絡橋','仙台空港駅 改札口'],'入境及取行李時間不固定','不要誤走往國際線停車場的連絡橋；拖大型行李優先電梯。','看不到指示就問「仙台空港駅はどこですか？」；不要急著先買指定班次。',airport,'仙台国際空港 国際線到着ロビー','walking',[official('機場官方圖文走法',airportUrl),official('官方樓層平面圖','https://www.sendai-airport.co.jp/assets/floormap_v2.pdf')],[pic('https://www.sendai-airport.co.jp/assets/access/train/img_route_international01.jpg','官方實景｜國際線抵達後的走法（第一段）',airportUrl),pic('https://www.sendai-airport.co.jp/assets/access/train/img_route_common04.jpg','官方實景｜前往車站的共同路段',airportUrl)]),
step('約17:00～18:00｜視通關','搭仙台空港アクセス線 → 仙台站','planned','仙台空港駅 → JR仙台駅','不需轉乘；一般車約25分鐘，依當日班次。',['仙台空港站不販售一般Suica。成人有各自有效交通IC卡可直接刷卡；小朋友先到售票機選「こども／小人」，依運價表按340日圓（目的地仙台）。投入日圓現金或使用有足夠餘額的ICOCA等交通IC卡支付，取紙票和找零；不接受信用卡。¥5,000鈔是否支援看機台，若不收可用IC卡買票或在便利商店找零。紙票進站後取回，出站由機器收回。','往仙台方向上車，核對車門／月台看板；普通／快速均可依實際停靠。','到JR仙台站由2F在來線中央改札出站後優先往西口到飯店入住；入住後時間充裕或飯後再回站，搭電梯到3F「みどりの窓口」（綠色窗口，旅客服務中心旁，05:30–22:00）。出示11歲小朋友護照，填兒童記名Suica申請資料（姓名、出生日期、性別等）；建議日圓現金¥2,000含¥500押金，實際依窗口可選金額。可由一位成人顧行李、另一位帶孩子護照代辦；確認兒童卡可用；若先辦會影響19:00晚餐則先去用餐。口頭/出示日文：子ども用のSuicaを1枚作りたいです。11歳です。パスポートはこちらです。'],['仙台空港駅','仙台空港アクセス線','JR仙台駅西口'],'紙票：成人¥680、兒童¥340；三人¥1,700。IC：成人¥672、兒童¥335（官網現行費率）','搭乘班次依通關實際時間，不先鎖定。一般兒童Suica自動扣兒童運價，不同於Welcome Suica；回程可在適用JR東日本窗口退卡，餘額扣最高¥220手續費，¥500押金退回。','已訂19:00晚餐，先入住放行李；只有時間很充裕才在飯前辦卡，否則直接用餐。晚餐後若時間、體力允許，可回JR仙台站3F窗口辦卡（22:00關門）。若仍不順或太晚，改1/23購物日補辦。遇列車停駛查機場官方交通。',station,airport,'transit',[official('車站運賃表','https://www.senat.co.jp/fare/sendaiair/'),official('機場站時刻表','https://www.senat.co.jp/en/sendaiair/'),official('機場交通資訊',airportUrl),official('仙台空港售票機官方操作圖','https://www.senat.co.jp/question/qa02'),official('空港站Suica販售及IC卡FAQ','https://www.senat.co.jp/question/'),official('仙台站3F構內圖','https://www.jreast.co.jp/estation/stations/913.html'),official('仙台站窗口營業時間','https://www.jreast.co.jp/estation/station/info.aspx?StationCd=913'),official('兒童Suica辦理規則','https://jreastfaq.jreast.co.jp/faq/show/1148?site_domain=default'),official('Suica中文使用與退卡','https://www.jreast.co.jp/zh-CHT/multi/pass/suica.html')]),
step('約18:00～18:30','抵達飯店・放下行李','confirmed',HOTEL,'宮城県仙台市青葉区中央3丁目7番25号',['從JR仙台站2F往西口出站外通路，先步行到飯店入住放行李（官網約4–5分鐘；拖行李多留時間）。先不辦兒童Suica，19:00餐廳已訂。','確認是仙台西口 PREMIER，不是仙台東口分館。','準備住宿確認信與護照，辦理三人入住；房間已訂五晚，純住宿。'],['JR仙台駅 西口','步行／確認雪地路面','仙台西口 PREMIER'],'住宿已預約｜早餐另計','行李重、雪地結冰時不要硬走階梯，優先電梯或無障礙路線。','最遲18:50離開飯店往餐廳；六點半前入住完成且時間充裕才去辦卡，否則飯後辦或1/23再辦。',hotelMap,station,'walking',[official('飯店中文官網',HOTEL_URL),official('飯店位置與官方照片','https://www.daiwaroynet.jp/en/sendai-nishiguchi/assets/hotel_brochure.pdf')],[pic(hotelPic,'官方飯店照片｜辨認正確住宿',HOTEL_URL)]),
step('19:00 已預約','晚餐・利久名掛丁店','confirmed',rikyu,'宮城県仙台市青葉区中央1-8-29 BPRスクエア仙台名掛丁 1F',['飯店放好行李，預留10分鐘步行，最遲18:50出發；往ハピナ名掛丁商店街，找1樓牛たん炭焼 利久招牌（非唐吉訶德地下店）。','Tabelog已訂1/21 19:00三位含1名兒童，只訂座位。系統費¥880已付款；餐費店內另付，可刷Visa、Mastercard、JCB等。出示訂位確認信即可；日文：予約しています。19時に3名です。（有訂位，7點3位。）','若入住後時間不充裕，兒童Suica留到飯後或1/23購物日辦。','吃完回飯店一樓24小時7-ELEVEN DR仙台ロイネット店（館內直通、不用走出飯店），買每人飯糰／三明治、飲料、水及午餐前點心，21:30左右休息。24:00–06:00回飯店須帶房卡；5F及11F有公共微波爐。'],['飯店','ハピナ名掛丁商店街','BPRスクエア仙台名掛丁 1F 利久'],'訂位系統費¥880已付，餐費現場結帳','19:00為日本時間，避免遲到；官網晚間營業至22:30，實際點餐截止以店家為準。','若延誤，先依訂單取消／變更規定聯絡餐廳；其他利久Don Quijote店及善治郎南町通店僅未訂備案。',rikyu,hotelMap,'walking',[official('利久名掛丁官方店舖','https://corp.rikyu-gyutan.co.jp/shop/rikyu/114/'),official('Tabelog中文店舖／菜單','https://tabelog.com/tw/miyagi/A0401/A040101/4011370/'),official('備案｜利久Don Quijote','https://rikyuu-donkihote.owst.jp/'),official('備案｜善治郎南町通','https://www.tanya-zenjirou.jp/restaurant/minamimachi'),official('飯店1F便利商店與微波爐','https://www.daiwaroynet.jp/sendai-nishiguchi/facilities/')],[pic('https://tblg.k-img.com/restaurant/images/Rvw/306831/7824b62e678521539259897e50ed1a1b.jpg','Tabelog照片｜利久名掛丁店實際入口（非唐吉訶德）','https://tabelog.com/miyagi/A0401/A040101/4011370/dtlphotolst/smp2/'),pic('https://rimage.hitosara.com/gg/image/0004026118/0004026118I1_740x555y.jpg?t=1766652668','店外實拍｜名掛丁商店街門面','https://hitosara.com/0004026118/')])
]},
{date:'1/22（五）',title:'Day 2｜仙台市區購物',short:'一番町 → S-PAL → PARCO',goal:'原購物日保留。若選1/22狐狸村＋松島團（待訂），購物挪1/23；早餐先自理、午餐約13:00。',steps:[
step('08:00～09:00','飯店13F MUSUBI 早餐','pending','仙台バル MUSUBI（飯店13F）','仙台西口 PREMIER 頂樓',['起床後先整理當天小包、保暖衣。','搭電梯至13F早餐餐廳；住宿為純住宿，先確認三人早餐加購／現場付款。','吃飽後回房準備再出門，不需帶大行李。'],['客房','電梯・13F','MUSUBI 早餐'],'成人¥2,200、小學生¥900；三人¥5,300（官網現行）','官網早餐06:30～10:00、最後入場/點餐09:30；原規劃未加購。','若改跟團（待下訂）：07:00房內早餐，帶小麵包／餅乾；08:20仙台站東口集合，午餐約13:00松島自理。勿在禁止飲食處進食。',hotelMap,null,null,[official('MUSUBI 早餐及價格','https://www.daiwaroynet.jp/sendai-nishiguchi/breakfast/')],[pic('https://www.daiwaroynet.jp/datas/cache/images/2023/12/29/790x658_ea1e9d427fb5664c32c517a73e421e58_598646c0d441c63b29b2cad66c2f448bd479540b.jpg','飯店官網早餐區圖片｜實際供應依當日',HOTEL_URL)]),
step('10:00～11:30','一番町商店街・自由購物','planned','ぶらんど～む一番町／サンモール一番町','仙台市青葉区一番町一帶',['由飯店出門往青葉通、一番町方向，打開步行地圖；屋頂有遮蔽的商店街適合冬天逛街。','先以品牌商店、藤崎附近為方向；有興趣再往文化橫丁，不必全部逛完。','11:30 開始找午餐，買太多可先回飯店放東西。'],['仙台西口 PREMIER','青葉通一番町方向','ぶらんど～む／サンモール'],'購物依實際支出','每店開門時間不一，冬季也需留意地面濕滑。','下雪或步行不舒服，先走有遮蔽的路段或直接改仙台站商場。','ぶらんどーむ一番町商店街',hotelMap,'walking',[official('商店街官方地圖','https://vlandome.com/%E3%81%B6%E3%82%89%E3%82%93%E3%81%A9%EF%BD%9E%E3%82%80%E4%B8%80%E7%95%AA%E7%94%BA%E5%95%86%E5%BA%97%E8%A1%97map/'),official('商店街介紹','https://vlandome.com/')],[pic('https://vlandome.com/wp-content/uploads/2024/09/7.webp','商店街官方圖片｜參考實景','https://vlandome.com/')]),
step('11:30～12:30','午餐・不固定餐廳','flexible','一番町商店街或仙台站附近','依上午購物位置決定',['11:30 就看附近餐廳，避免12:00後用餐尖峰。','挑日式定食、拉麵、丼飯等三人可坐、無須久候的店。','訂位優先留給晚餐；飯後往仙台站的 S-PAL。'],['上午商店街','附近午餐','仙台駅 S-PAL'],'依當天選擇；無固定預算','不要為了找特定店走回頭路；先看店門營業及排隊狀況。','若商店街客滿，直接搭／走到仙台站商場，於餐廳樓層用餐。','S-PAL 仙台 本館', 'ぶらんどーむ一番町商店街','walking',[official('S-PAL 食肆及樓層','https://www.s-pal.jp/sendai/floormap/')]),
step('12:30～15:00','S-PAL 仙台・站內購物','planned','エスパル仙台（本館／東館可自由選）','宮城県仙台市青葉区中央1-1-1',['從仙台站進入與車站連通的 S-PAL。','看樓層導覽選想逛的品牌與伴手禮，先走本館或東館，不為打卡走遍全部。','約15:00視體力移往PARCO／PARCO2。'],['仙台站','S-PAL 本館／東館','下一站 PARCO'],'購物依實際支出','樓層／營業時間可能變動；以官方當日樓層資訊為準。','太累或買很多：回飯店放物品，再決定是否去 PARCO。','S-PAL 仙台',null,null,[official('S-PAL 官方樓層圖','https://www.s-pal.jp/sendai/floormap/')]),
step('15:00～17:30','PARCO／PARCO2・彈性購物','planned','仙台PARCO・PARCO2','本館：中央1-2-3；PARCO2：中央3-7-5',['由仙台站西側連通區查看PARCO1號館、PARCO2方向；兩館不是同一棟。','選有興趣的店鋪；留時間回飯店放戰利品，或直接前往晚餐。','17:15 左右停下購物，若晚餐18:00已訂位，優先確認抵達時間。'],['S-PAL／仙台站','PARCO 或 PARCO2','牛舌閣（另在一番町）'],'購物依實際支出','不要把PARCO1與PARCO2混淆；實際步行距離和時間點地圖核對。','只逛其中一館也可以；晚餐時間比買完所有商品重要。','仙台PARCO2','S-PAL 仙台','walking',[official('PARCO 中文交通與設施','https://tw.sendai.parco.jp/info/'),official('仙台PARCO 官網','https://sendai.parco.jp/')]),
step('18:00 候選','晚餐・牛たん料理 閣','pending',kaku,'宮城県仙台市青葉区一番町3丁目8-14 スズキアバンティビル B1F',['從飯店／PARCO往一番町品牌商店街，找正確本店的地下1樓入口。','週五平日晚餐可預約2～5人，官網現行晚餐17:00～22:30；先查三位18:00的座位。','如未預訂，現場整理券16:00起發；吃完返回飯店。'],['仙台駅周邊','ぶらんど～む一番町','スズキアバンティビル B1F'],'餐費依菜單；尚未預約','本店與其他閣分店不同。最後入店22:00，客滿可能提前停止收客。','無位／久候可選其中其他閣分店，或仙台站附近牛舌店；先看最新營業、座位。',kaku,'仙台PARCO2','walking',[official('牛舌閣官方店舖、整理券及預約','https://gyutankaku.in/shop')],[pic('https://gyutankaku.in/wp-content/uploads/2025/11/img_shop01.jpg','牛舌閣官方本店圖片（參考）','https://gyutankaku.in/shop')]),
step('晚餐後','回仙台西口 PREMIER・休息','planned',HOTEL,'仙台西口 PREMIER',['回飯店放好購物袋、充電。','明天早起方案可前一晚準備便利商店早餐、飲水、現金與IC卡。','選明天的 A 早起／B 輕鬆方案，不必提早決定。'],['閣／商店街','飯店','收好行李、準備隔天'],'不另排晚間行程','隔天目標12:00遊船，請留鬧鐘及交通備案。','若逛累了，直接選明天 B 輕鬆版。',hotelMap,kaku,'walking',[official('飯店官網',HOTEL_URL)])
]},
{date:'1/23（六）',title:'Day 3｜鹽竈・松島',short:'市場／神社 → 遊船 → 松島',goal:'兩種早晨走法共用12:00遊船；不必為了市場犧牲船班與安全。',branch:true,steps:[]}
];
const marketStep=step('07:30 出發／08:15～09:30','A 早起・東鹽釜市場海鮮丼','planned',market,'宮城県塩竈市新浜町1-20-74',['飯店便利商店早餐備用，07:30 仙台站出發，搭JR仙石線到「東塩釜」，不是JR東北本線塩釜。','東塩釜下車後步行約15分鐘（市場官方時間，實際路線距離再看地圖）；08:15～09:30市場DIY海鮮丼在原規劃中。','09:30離開市場，回東塩釜站搭仙石線至本塩釜，再赴神社；若趕不上，省略參拜部分或直接去碼頭。'],['JR仙台駅','仙石線 東塩釜駅','步行約15分','塩釜水産物仲卸市場'],'JR車費＋海鮮配料及白飯另計','早起方案時間較緊；市場營業、海鮮丼供應、列車班次與雪地步行時間尚待出發前核對。','若起床較晚，直接切換 B 方案。不為了吃市場餐錯過12:00遊船。',market,'東塩釜駅','walking',[official('市場官方交通','https://www.nakaoroshi.or.jp/access'),official('市場首頁・營業公告','https://www.nakaoroshi.or.jp/')],[pic('https://www.nakaoroshi.or.jp/wp/wp-content/themes/shiogama_nakaoroshi/img/page/access_ichiba.jpg','市場官方外觀照片','https://www.nakaoroshi.or.jp/access')]);
const shrineStep=(a)=>step(a?'10:00～11:15（目標）':'08:30 出發／09:00～10:15（目標）',a?'A・由市場前往鹽竈神社':'B 輕鬆・直接到鹽竈神社','planned',shrine,'宮城県塩竈市一森山1-1',[a?'市場離開後前往東塩釜站，再搭一站回本塩釜。若時間不夠，可評估直接搭計程車到神社（未預約）。':'飯店先簡單吃早餐，08:30從JR仙台站搭仙石線往本塩釜站，約30分鐘車程。','本塩釜站至神社，官方步行約15分鐘。走東参道等較合適的路徑前，先看現場雪況；表参道石階陡，勿冒險。','參拜、拍照後，最遲依步行狀況提早離開，向 Marine Gate 塩釜出發。'],[a?'東塩釜市場／東塩釜站':'JR仙台駅', '本塩釜駅','鹽竈神社','前往碼頭'],'參拜自由；JR實際票價及其他付費項目待查','冬季神社1–2月一般05:00～17:00；時間是目標不是保證。若石階結冰，只在安全區域參觀。','疲累或時間緊：縮短參拜或跳過神社，直接去馬林蓋特碼頭。',shrine,'本塩釜駅','walking',[official('神社官方交通與冬季時間','https://shiogamajinja.jp/access/'),official('官方境內圖','https://shiogamajinja.jp/wp/wp-content/uploads/2026/06/precinct-map4.pdf')],[pic('https://shiogamajinja.jp/wp/wp-content/uploads/2026/03/map3-edited.png','神社官方位置及境內導覽圖','https://shiogamajinja.jp/access/')]);
const boat=step('11:30～11:40 抵碼頭／12:00 船班','Marine Gate 塩釜・芭蕉航線','pending',pier,'宮城県塩竈市港町1丁目4-1｜1F 丸文松島汽船',['把導航設為「マリンゲート塩釜」，不是鹽釜魚市場或松島碼頭。本塩釜駅到碼頭官方步行約10分鐘。','目標11:30～11:40抵1F，核對當日運航、三位座位與票價；12:00為原規劃候選。','搭船往「松島」單程約50分鐘，預計12:50抵達松島觀光桟橋；以業者當日公告為準。'],['鹽竈神社／本塩釜駅','Marine Gate 1F','芭蕉航線 約50分','松島観光桟橋'],'前次參考三人¥3,750，最新票價、座位及預約待確認','冬季可能因風浪停航或改路線；出發前再問運航，留報到緩衝。','停航：走回本塩釜站，搭JR仙石線至松島海岸站；不要改搭陌生港口。',pier,shrine,'walking',[official('Marine Gate 官方交通','https://shiogama.co.jp/access/'),official('丸文松島汽船 芭蕉航線','https://www.marubun-kisen.com/yuran/basho.php'),official('官方預約','https://www.marubun-kisen.com/yoyaku/')]);
const lunch=(a)=>step('約13:00','松島午餐・小吃','flexible','松島觀光桟橋附近商店街','松島町松島字町内 一帶',[a?'A方案市場已吃早午餐，抵達松島補小吃，視飽足不必再吃完整套餐。':'B方案在松島吃牛舌定食／牡蠣料理，或分次吃小吃，先找可坐三人的店。','牡蠣咖哩麵包、手烤魚板為候選；照實際營業與隊伍選擇。','吃完往五大堂附近，保留回車站時間。'],['松島觀光桟橋','海岸商店街・午餐','五大堂方向'],'餐費／小吃依實際選擇','不要預設特定商家已開店；看時間和天候。','船班延誤就選離下船處近的食物，避免多走回頭路。','松島海岸 松島観光桟橋',null,null,[official('松島觀光協會美食資訊','https://www.matsushima-kanko.com/')]);
const godaido=step('14:00～15:30','五大堂・海岸散步・松華堂','planned','五大堂、松華堂菓子店','宮城県宮城郡松島町松島字町内111／109',['依海岸動線看五大堂，官方拝観免費，但傍晚閉門。','五大堂透空橋為木橋；結冰、強風或不舒服時只在岸邊看，孩子不要奔跑。','松華堂在五大堂前町内109，甜點／蜂蜜蛋糕候選，2樓咖啡廳依營業和空位。'],['松島桟橋','五大堂／海岸','松華堂（候選）','往松島海岸站'],'五大堂免費；甜點另計','冬天日照短、不在沒有照明的冰面停留。松華堂營業時間季節可能變動。','大風／大雪：縮短戶外景點，改咖啡廳或提前搭JR回仙台。','五大堂 松島', '松島観光桟橋','walking',[official('五大堂官方觀光資訊','https://www.matsushima-kanko.com/taiken/detail.php?id=141'),official('松華堂官方觀光資料','https://www.matsushima-kanko.com/taberu/detail.php?id=202')],[pic('https://www.matsushima-kanko.com/uploads/map/20201021021909_1760736949_thumb_detail.jpg','松島觀光協會官方五大堂照片','https://www.matsushima-kanko.com/taiken/detail.php?id=141')]);
const returnStep=step('16:00 左右｜目標','JR 松島海岸 → 仙台','planned','JR松島海岸駅（仙石線）','五大堂→松島海岸駅：觀光協會約步行7分鐘，距離／路線以地圖確認。',['向「松島海岸駅」走，不要混到東北本線的松島駅。','搭仙石線前往仙台。實際班次看當日看板，晚餐前留候車及步行緩衝。','回仙台站西口；若晚餐有預約先看是否需要通知餐廳。'],['五大堂／商店街','松島海岸駅','仙石線 仙台駅','仙台西口 飯店'],'JR票價及班次待核對','16:00為預排離開松島時間，非已購票班次。','若降雪或列車延誤，放棄其他小景點並先返仙台；晚餐改更晚或飯店附近。', '松島海岸駅','五大堂 松島','walking',[official('五大堂與松島海岸站交通','https://www.matsushima-kanko.com/taiken/detail.php?id=141'),official('JR東日本時刻表','https://www.jreast-timetable.jp/')]);
const dinner3=step("18:00 已訂位","晚餐・田なか屋本店 仙台芹菜鍋","confirmed","田なか屋本店仙台駅前（5F）","仙台市青葉区中央3-6-10 フージャス仙台駅前ビル5F",["田なか屋本店仙台駅前（1/23 18:00，3位訂位確認：禁菸半包廂沙發、僅訂座）是宮城鄉土料理居酒屋，飯店附近フージャス仙台駅前ビル5F，2–4人包廂、全席禁菸、兒童可入內。原せり草庵1/23三人只剩15:00，不適合晚餐。","飯店附近步行約1–3分鐘（冬天留5分鐘），搭電梯至5F。","三人先點：せり鍋 2人前 ¥3,960、三陸産大粒カキフライ（炸牡蠣3顆）¥880、笹かま磯辺揚げ（炸魚板）¥680、鶏の唐揚げ（炸雞）¥580、雑炊セット（鍋底煮粥）¥480，餐點合計¥6,580。官方列お通し¥460/人（兒童是否收費待問），飲料另計。特色加點：仙台あおば餃子（仙台雪菜餃子5個）¥580、宮城県産銀鮭といくらのはらこレアカツ（銀鮭半熟炸排＋魚卵）¥1,680～1,848，官網不同欄價格不一致；仙台味噌焼きおにぎり ¥330／魚卵版¥500；ずんだジェラート（毛豆冰淇淋）¥480、ホヤの塩辛（鹽漬海鞘，特殊風味）¥580。","已訂三人禁菸半包廂沙發，只訂座位；到店指圖說「せり鍋、二人前お願いします」（芹菜鍋兩人份）。根先、莖葉後放依店員示範，肉煮熟，再加飯做雜炊。配菜可換成雪菜餃子、烤味噌飯糰或毛豆冰淇淋。另可選牛たんつくね（牛舌肉丸串）¥480/串，黃身醬油或蔥鹽山葵二選一；想試生蛋黃版選黃身醬油。午餐簡單吃，晚餐依食量挑選，不需要所有推薦都點。刷卡可用；日文菜單附照片。","Hot Pepper 確認信已收到；費用到店依點餐結帳，未預付。網路變更／取消操作期限為1/23日本時間00:00（台灣1/22 23:00），前一天變更人數或取消須直接致電餐廳022-399-9210，3人取消費未明列；如要改期請提早處理，不要回覆系統信。 【必做】1/23晚餐後回飯店，先在飯店1F 7-ELEVEN買好1/24自備早餐、點心、水；隔天07:50早班團，早晨不再另找早餐店。"],["飯店","フージャス仙台駅前ビル5F","田なか屋本店","回飯店"],"餐點約¥6,580＋小菜／飲料；餐費到店支付","17:00–23:00，食物L.O.22:00；電話022-399-9210；お通し¥460，兒童費用待問。","原せり草庵只剩15:00；4F せりいち為電話預約備案。","田なか屋本店仙台駅前 仙台市青葉区中央3-6-10",hotelMap,'walking',[official('田なか屋官方菜單與訂位',"https://tanakayasendai.owst.jp/"),official('Hot Pepper 訂位','https://www.hotpepper.jp/strJ003532893/')],[pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/80922882/14x2_w450h450.jpg","仙台せり鍋 ¥1,980/人","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934616/xcjf_w450h450.jpg","仙台あおば餃子（雪菜餃子）¥580","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934631/5l4d_w450h450.jpg","三陸炸牡蠣 3顆 ¥880","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934629/40s2_w450h450.jpg","海苔炸笹魚板 ¥680","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934632/vvv2_w450h450.jpg","炸雞 ¥580","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934644/3sfc_w450h450.jpg","毛豆冰淇淋 ¥480","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934628/3k19_w450h450.jpg","銀鮭魚卵半熟炸排（價格依店頭）","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934641/3myb_w450h450.jpg","仙台味噌烤飯糰 ¥330","https://tanakayasendai.owst.jp/"),pic("https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/1tcw0svn/79934637/pk3c_w450h450.jpg","牛舌肉丸串 ¥480（蛋黃醬油／蔥鹽山葵）","https://tanakayasendai.owst.jp/")]);
days[2].A=[marketStep,shrineStep(true),boat,lunch(true),godaido,returnStep,dinner3];
days[2].B=[shrineStep(false),boat,lunch(false),godaido,returnStep,dinner3];
// Exact-location reference imagery. Photos from official pages remain linked;
// Wikimedia photos are attributed to the original file author and license.
const wc=(file,path,size,caption,author,license)=>pic('https://thumb.wikimedia.org/wikipedia/commons/thumb/'+path+'/'+encodeURIComponent(file)+'/'+size+'px-'+encodeURIComponent(file),caption,'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file),license,author);
const ccsa4='https://creativecommons.org/licenses/by-sa/4.0/',ccsa2='https://creativecommons.org/licenses/by-sa/2.0/',ccby4='https://creativecommons.org/licenses/by/4.0/',cc0='https://creativecommons.org/publicdomain/zero/1.0/';
const tpeHall=wc('Taoyuan_Airport_T1_Departures_Hall_20221224.jpg','f/f7',960,'桃園機場第一航廈出境大廳（2022；實際櫃檯依看板）','Wei-Te Wong',ccsa2);
const sendaiStation=wc('Sendai_Station_20230806.jpg','e/ee',960,'JR仙台站西口實景（2023）','掬茶',ccsa4);
const spalPic=wc('S-PAL_Sendai_Main_Building_20261228.jpg','d/d5',960,'S-PAL 仙台本館外觀（2026/12/28）','Rarisan',cc0);
const parco2=wc('SENDAI_PARCO_2.jpg','f/f7',500,'仙台 PARCO2 外觀（2016）','広瀬川',ccsa4);
const parco1=wc('Sendai_Mark_One_(Sendai_PARCO).jpg','f/fb',960,'仙台 PARCO 本館所在 Mark One 大樓（2022）','掬茶',ccsa4);
const shrinePic=wc('Shiogama_Shrine.jpg','c/cf',960,'鹽竈神社左右宮拜殿實景（2026）','Akonnchiroll',ccsa4);
const matsushimaStation=wc('JR_Matsushima-Kaigan_Station.jpg','f/fc',960,'JR松島海岸站站舍（2026）','Kzaral',ccby4);
const sendaiAirportPic=pic('https://www.senat.co.jp/wp-content/themes/mythemes/img/timetable/sendaiair_02.jpg','仙台空港外觀・鐵道官方參考照片','https://www.senat.co.jp/timetable/sendaiair/');
const sendaiGatePic=pic('https://www.sendai-airport.co.jp/assets/access/train/img_route_common05.jpg','仙台空港官方實景｜連絡橋通往鐵道站','https://www.sendai-airport.co.jp/access/index.html');
const portPic=pic('https://shiogama.co.jp/wordpress/wp-content/themes/marinegate/assets/images/intro.webp','Marine Gate 塩釜 海港側官方實景','https://shiogama.co.jp/');
const portFloor=pic('https://shiogama.co.jp/wordpress/wp-content/themes/marinegate/assets/images/facilities/map-1.webp','Marine Gate 1F 官方樓層圖｜辨認售票處','https://shiogama.co.jp/information/');
const oysterPic=pic('https://www.matsushima-kanko.com/uploads/shun/20131101114302_597953801.jpg','松島觀光協會牡蠣丼示例（餐廳仍未指定）','https://www.matsushima-kanko.com/');
const bayPic=pic('https://www.matsushima-kanko.com/images/miryoku_03.jpg','松島灣觀光協會景觀照片（區域參考）','https://www.matsushima-kanko.com/');
days[0].steps[0].photos=[tpeHall];
days[0].steps[1].photos=[sendaiAirportPic];
days[0].steps[3].photos=[pic('https://rimage.gnst.jp/livejapan.com/public/article/detail/a/30/00/a3000273/img/en/a3000273_parts_64d22dad44a0a.jpg?20230808205451=&q=80','① 仙台空港站售票機實景｜辨認きっぷうりば','https://livejapan.com/en/in-tohoku/in-pref-miyagi/in-sendai_matsushima/article-a3000273/','','LIVE JAPAN'),pic('https://www.senat.co.jp/wp-content/uploads/2015/03/6825e256f46ce44b85a27d4118c25a911.png','① 官方售票機操作介面（示意，票價以現場為準）','https://www.senat.co.jp/question/qa02','','仙台空港鉄道'),pic('https://www.senat.co.jp/wp-content/uploads/2015/03/1d6130980f6d6b4f1c1053fefd8e1c5c1.png','① 官方售票機付款操作參考','https://www.senat.co.jp/question/qa02','','仙台空港鉄道'),pic('https://www.subvertise.org/wp-content/uploads/2022/12/PA120093.jpg','③ 仙台站2F往3F｜みどりの窓口、新幹線方向牌（實拍）','https://www.subvertise.org/midorimadoguti/','','駅と観光と言葉の情報'),pic('https://www.jreast.co.jp/estation/stations/img/floormap/0913_3f-4f.png','③ JR官方仙台站3F–4F樓層圖｜尋找みどりの窓口及電梯','https://www.jreast.co.jp/estation/stations/913.html','','JR東日本'),pic('https://www.subvertise.org/wp-content/uploads/2022/12/PA120081.jpg','③ 仙台站3F綠色窗口實景｜認入口 ENTRANCE','https://www.subvertise.org/midorimadoguti/','','駅と観光と言葉の情報'),sendaiGatePic,sendaiStation];
days[0].steps[4].photos.push(sendaiStation);
days[1].steps[2].photos=[spalPic]; // destination/area reference, not a selected restaurant
days[1].steps[3].photos=[spalPic];
days[1].steps[4].photos=[parco2,parco1];
days[1].steps[6].photos=[pic(hotelPic,'仙台西口 PREMIER 官方飯店照片',HOTEL_URL)];
days[2].A[1].photos.unshift(shrinePic);
days[2].B[0].photos.unshift(shrinePic);
boat.photos=[portPic,portFloor];
days[2].A[3].photos=[oysterPic,bayPic];
days[2].B[2].photos=[oysterPic,bayPic];
returnStep.photos=[matsushimaStation];

// Append the reviewed regional itineraries. The original three-day sample is unchanged.
days[0].amCount=2;days[1].amCount=3;
const originalShopping=days[1];
days[2]={...originalShopping,date:'1/23（六）',title:'Day 3｜仙台市區購物',short:'一番町 → S-PAL → PARCO',goal:'自然醒購物一整天；有時間再選仙台朝市、ずんだ茶寮或定禪寺通。原松島自助案暫停，勿重買船票。',steps:[...originalShopping.steps.slice(0,5),dinner3,{...originalShopping.steps[6],actions:['回飯店放物品，準備明早便利商店早餐及水。','明天07:50團體集合，訂單仍待確認。'],tip:'早睡保留體力。',backup:'大雪留飯店。',origin:serisouan}]};
days[2].steps[0]={"time":"自然醒／約09:00","title":"早餐・DaTe Cafe O'rder（暫定）","status":"planned","place":"DaTe Cafe O'rder（ダテカフェ オーダー）","address":"宮城県仙台市青葉区中央1-1-1 JR仙台駅2F おみやげ処2号店旁","actions":["DaTe Cafe O'rder（ダテカフェ オーダー）是用宮城米、當地食材的日式咖啡餐廳。JR仙台站2F，中央改札外、みやげ処2号店旁。週六7:15開門；建議自然醒後約09:00到店，早餐不用預約。","先在櫃檯排隊、選餐付款，再由店員安排座位（食記2026轉載2023造訪）。用手機官方圖片菜單，指著照片說「これを一つお願いします」；內用三位：「店内で、3人です。」","はらこめし茶漬け（鮭魚＋鮭魚卵）¥1,400；漁師風漬けマグロのだし茶漬け（醃漬鮪魚）¥1,200；紀州梅ととろろ昆布のだし茶漬け（梅子昆布）¥1,100；牛タン入り仙台ラー油のだし茶漬け（牛舌辣油）¥1,100；宮城風芋煮セット（1–2飯糰配芋煮湯），官網圖文價格有出入，料理頁標示¥880起，以店頭為準。","若想辨認現場菜名，照片下印有日文及參考價。可刷Visa、Mastercard、JCB及IC卡；實際價格、座位、供應時間以當天為準。"],"route":["飯店","JR仙台站西口2F","中央改札外紀念品店旁","DaTe Cafe O'rder"],"fee":"茶泡飯¥1,100～1,400，芋煮套餐按現場","tip":"早餐7:15開門；基於2023早餐實際食記，茶泡飯曾可早上點；週六及小店18席可能候位，不固定起床時間。","backup":"若客滿：HONOKA COFFEE（JR仙台駅1F，7:00開門），或飯店13F MUSUBI（09:30最後入場；2大1小¥5,300）。","map":"DaTe Cafe O'rder JR仙台駅2F","origin":"ダイワロイネットホテル仙台西口 PREMIER","mode":"walking","links":[{"label":"官方圖片菜單","url":"https://order-sendai.owst.jp/foods"},{"label":"官方店舖及位置","url":"https://order-sendai.owst.jp/"},{"label":"早餐食記（2026轉載，原2023）","url":"https://vocus.cc/article/69cc722ffd89780001504577"},{"label":"茶泡飯與早餐食記（MATCHA）","url":"https://matcha-jp.com/tw/9464"},{"label":"備案｜HONOKA COFFEE","url":"https://ec.honokacoffee.com/pages/store-sendai-station"},{"label":"備案｜飯店早餐","url":"https://www.daiwaroynet.jp/sendai-nishiguchi/breakfast/"}],"photos":[{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/2850934/d5j2_h600.jpg","caption":"DaTe Cafe 官方店面","url":"https://order-sendai.owst.jp/","license":"","credit":"DaTe Cafe 官網"},{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/2850936/fk3f_h600.jpg","caption":"櫃檯飯糰與點餐區","url":"https://order-sendai.owst.jp/","license":"","credit":"DaTe Cafe 官網"},{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/49140634/1t9h_w780h780.jpg","caption":"鮭魚卵茶泡飯｜はらこめし茶漬け ¥1,400","url":"https://order-sendai.owst.jp/foods","license":"","credit":"DaTe Cafe 官網"},{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/49140636/sit2_w780h780.jpg","caption":"醃漬鮪魚茶泡飯｜漁師風漬けマグロのだし茶漬け ¥1,200","url":"https://order-sendai.owst.jp/foods","license":"","credit":"DaTe Cafe 官網"},{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/49140640/nmu4_w780h780.jpg","caption":"梅子昆布茶泡飯｜紀州梅ととろろ昆布のだし茶漬け ¥1,100","url":"https://order-sendai.owst.jp/foods","license":"","credit":"DaTe Cafe 官網"},{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/49140638/7mqy_w780h780.jpg","caption":"辣油牛舌茶泡飯｜牛タン入り仙台ラー油のだし茶漬け ¥1,100","url":"https://order-sendai.owst.jp/foods","license":"","credit":"DaTe Cafe 官網"},{"src":"https://cdn.r-corona.jp/prd.rb.r-corona.jp/assets/site_files/2dxsr187/9341562/smdj_w780h780.jpg","caption":"宮城風芋煮套餐（飯糰配熱湯）｜價格依店頭","url":"https://order-sendai.owst.jp/foods","license":"","credit":"DaTe Cafe 官網"}]};
days[2].steps[4]={...days[2].steps[4],route:['S-PAL／仙台站','PARCO 或 PARCO2','芹菜鍋候選'],backup:'有餘裕才考慮仙台朝市、ずんだ茶寮或定禪寺通；不必全走。'};
days[2].goal='自然醒、DaTe Cafe日式早餐；若兒童Suica尚未辦則在仙台站3F補辦，紙票天童優先；再自由購物。有餘裕才選小景點。';
days[2].steps.splice(1,0,step('早餐後／約09:30（彈性）','JR仙台站・熟悉動線（取票備案）','planned','JR EAST Travel Service Center 仙台','JR仙台駅3F・みどりの窓口旁',['1/1最新決定：若1/3買到2/3紙本新幹線票，優先保留未取票，到1/31天童站等接駁時才領（2/1–2備案），保留網路免費取消彈性。','必要時可提前在仙台站3F領；售票機可用取票QR Code、取票碼或付款實體卡，人工櫃檯用取票碼或付款卡（08:30–19:00）。依訂單可取票地點為準。','若1/21尚未辦兒童Suica，帶小朋友護照及現金到3F綠色窗口補辦。自由熟悉JR改札、電梯，不影響原購物節奏。2/3真正上車站為天童。'],['飯店','仙台站西口','3F旅客服務中心（備用）','一番町商店街'],'若已在線上付款才領，不重複購票','這天取票已非必做；不必為參觀車站進付費區。','如果天童售票機不適用、或訂單有指定取票點，才先在仙台處理。','JR EAST Travel Service Center 仙台',hotelMap,'walking',[official('JR仙台站旅客服務中心','https://www.jreast.co.jp/en/multi/customer_support/service_center_sendai.html'),official('JR東日本取票方法','https://www.eki-net.com/top/tr/guide/receive/'),official('仙台站樓層圖','https://www.jreast.co.jp/en/e/stations/e913.html')]));
days[2].amCount=4;
days[1]={"date":"1/22（五）","title":"Day 2｜狐狸村・松島遊船","short":"狐狸村 → 松島","goal":"Klook 已付 NT$10,313（A），12/31訂單已確認；實際出團資訊以憑證為準。","amCount":3,"steps":[{"time":"07:00–08:30","title":"早餐・08:20 東口集合","status":"confirmed","place":"仙台駅東口 観光送迎バス乗降場","address":"JR仙台站東口觀光巴士乘降區","actions":["前晚買飯糰／三明治，07:00房內早餐，帶水及點心。","08:20前到仙台站東口觀光巴士乘車處；08:30出發。"],"route":["飯店","仙台站2F東西自由通路","東口觀光巴士區"],"fee":"團費NT$10,313三人已付（A）","tip":"訂單已確認，出發前核對正式電子憑證。","backup":"天候／業者取消則改市區購物，勿重複買船票。","map":"仙台駅東口 観光送迎バス乗降場","origin":"ダイワロイネットホテル仙台西口 PREMIER 宮城県仙台市青葉区中央3-7-25","mode":"walking","links":[{"label":"Klook 已下訂行程","url":"https://www.klook.com/zh-TW/activity/242740-sendai-zao-fox-village-matsushima-full-day-experience-with-cruise/"},{"label":"仙台市巴士乘降圖","url":"https://www.city.sendai.jp/jigyochose/kurashi/machi/kotsu/chushajo/kankousougeibasu.html"}],"photos":[{"src":"https://www.city.sendai.jp/jigyochose/kurashi/machi/kotsu/chushajo/images/ichizu.jpg","caption":"仙台市官方位置圖｜觀光巴士乘降區","url":"https://www.city.sendai.jp/jigyochose/kurashi/machi/kotsu/chushajo/kankousougeibasu.html","license":"","credit":""},{"src":"https://www.daiwaroynet.jp/datas/cache/images/2024/11/28/1760x790_ea1e9d427fb5664c32c517a73e421e58_d36ea895375d184e71e844838e307dab78ed1ae1.jpg","caption":"官方飯店實景｜仙台西口 PREMIER","url":"https://www.daiwaroynet.jp/ct/sendai-nishiguchi/","license":"","credit":""}]},{"time":"上午（依團）","title":"狐狸村・約90分鐘","status":"confirmed","place":"宮城蔵王キツネ村","address":"宮城県白石市福岡八宮字川原子11-3","actions":["團車抵達狐狸村後依導遊指示入園；停留約90分鐘。","小朋友至少一位大人陪同，不觸摸狐狸，注意結冰路面。","冬天不供應一般輕食；點心、水先自備，只在園方允許飲食處食用。","進放養區不摸、不追狐狸，不蹲下貼近拍照、不在入口停留拍照；收好圍巾及背包吊繩，勿拿食物／塑膠袋。僅指定區域用園方飼料餵食，離園洗手。"],"route":["仙台站","團車","狐狸村","團車前往松島"],"fee":"已付團費內，額外體驗依現場","tip":"實際入園及回程時間依確認書；勿離隊。","backup":"若大雪或園方限制，依業者調整。","map":"宮城蔵王キツネ村","origin":null,"mode":"transit","links":[{"label":"狐狸村入園規則","url":"https://zao-fox-village.com/information"},{"label":"官方放養區入園注意事項","url":"https://zao-fox-village.com/descriptions/cautions-when-entering"}],"photos":[{"src":"https://zao-fox-village.com/wp-content/uploads/2026/12/image1-3-e1797556342566.jpeg","caption":"狐狸村官方冬季飼育日誌照片","url":"https://zao-fox-village.com/","license":"","credit":""},{"src":"https://takeyakotsu.jp/wp-content/uploads/2026/02/shiroishizaoline.png","caption":"巴士官網時刻及路線圖","url":"https://takeyakotsu.jp/zao-access/","license":"","credit":""}]},{"time":"約13:00（依團）","title":"松島・自由午餐","status":"confirmed","place":"松島海岸","address":"宮城県宮城郡松島町松島一帶","actions":["抵達先確認導遊告知的遊船及集合時間；自由午餐優先烤牡蠣、炸牡蠣定食或海鮮丼。前三者為松島特色，餐廳當天自由選，不先固定。","團含烤牡蠣及魚板各一，午餐其餘自費。","可參考松島觀光物產館浪漫亭：海鮮丼¥1,850、牡蠣御膳¥2,800；若排隊久，改碼頭旁便餐。"],"route":["狐狸村","團車","松島海岸","午餐"],"fee":"午餐自費；不重複買船票","tip":"Klook 松島區停留約3小時20分（含遊船及自由午餐、集合）；遊船一般約50分，扣午餐及集合後估仍有約1小時逛街，視現場。","backup":"未指定餐廳，客滿換同區其他店。","map":"松島海岸 松島観光桟橋","origin":null,"mode":null,"links":[{"label":"松島觀光協會","url":"https://www.matsushima-kanko.com/"},{"label":"浪漫亭官方菜單","url":"https://matsushima-bussankan.co.jp/restaurant.html"},{"label":"南部屋季節牡蠣料理","url":"https://www.nanbuya.co.jp/sp/menu_kisetsu.html"}],"photos":[{"src":"https://imgfp.hotp.jp/IMGH/88/29/P045188829/P045188829_480.jpg","caption":"松島ヨシタケ食堂菜單照片｜烤牡蠣","url":"https://www.hotpepper.jp/strJ001169785/food/","license":"","credit":""},{"src":"https://www.nanbuya.co.jp/sp/img/ph4.jpg.JPG","caption":"南部屋官方照片｜牡蠣丼與炸牡蠣（季節示例）","url":"https://www.nanbuya.co.jp/sp/menu_kisetsu.html","license":"","credit":""},{"src":"https://matsushima-bussankan.movabletype.io/.assets/thumbnail/%E6%B5%B7%E9%AE%AE%E4%B8%BC-640wri.jpg","caption":"浪漫亭官網｜海鮮丼","url":"https://matsushima-bussankan.co.jp/restaurant.html","license":"","credit":""},{"src":"https://matsushima-bussankan.movabletype.io/.assets/thumbnail/%E6%AE%BB%E4%BB%98%E3%81%8D%E8%92%B8%E3%81%97%E7%89%A1%E8%A0%A3-640wri.jpg","caption":"浪漫亭官網｜帶殼蒸牡蠣","url":"https://matsushima-bussankan.co.jp/restaurant.html","license":"","credit":""}]},{"time":"午後～17:10（依團）","title":"松島遊船與自由活動","status":"confirmed","place":"松島海岸 觀光桟橋","address":"宮城県宮城郡松島町松島","actions":["依導遊指定時間及碼頭集合搭船；一般周遊船約50分鐘。","有餘裕可逛五大堂周邊，買松島蒲鉾本舗總本店（町內120，笹魚板、豆腐炸魚板）或松華堂菓子店（町內109 2F，卡斯特拉、黃豆粉夾心；1F有煎餅／宮城土產）。不特地走遠，離集合時間近就先返集合點。","回到指定集合點，17:10預計返回仙台。","松華堂菓子店蜂蜜蛋糕、きなこサンド可當旅途點心，禮盒常溫約5–6天；這趟17天，買來在日本吃，需帶回台灣送禮則不要第一天買短效商品。魚板也依現場包裝確認冷藏與期限。"],"route":["松島海岸","指定船班","自由活動","團車返仙台"],"fee":"遊船含在團費","tip":"風雪可能停航或延誤。","backup":"停航按業者安排，不另購車票。","map":"松島海岸 松島観光桟橋","origin":null,"mode":null,"links":[{"label":"Klook 已下訂行程","url":"https://www.klook.com/zh-TW/activity/242740-sendai-zao-fox-village-matsushima-full-day-experience-with-cruise/"},{"label":"松島蒲鉾本舗總本店","url":"https://www.matsukama.jp/ct_shop/souhonten.html"},{"label":"松華堂菓子店（觀光協會）","url":"https://www.matsushima-kanko.com/shopping/detail.php?id=202"},{"label":"松島遊船一般航線時刻","url":"https://www.matsushima.or.jp/tw/timesheet/"},{"label":"松華堂商品圖片與參考價格（S-PAL）","url":"https://spal-gourmet.com/shop/shokado/"},{"label":"松島蒲鉾商品種類","url":"https://www.matsukama.jp/products.html"}],"photos":[{"src":"https://www.matsushima-kanko.com/images/miryoku_03.jpg","caption":"松島觀光協會灣景","url":"https://www.matsushima-kanko.com/","license":"","credit":""},{"src":"https://tabiiro.jp/lpimg/otoriyose/315925/main/img10.jpg","caption":"松島蒲鉾本舗總本店｜實際店面","url":"https://tabiiro.jp/otoriyose/s/315925-miyagi-matsushima-kamaboko/","license":"","credit":""},{"src":"https://www.matsukama.jp/wp/wp-content/uploads/2025/08/20250814_img.png","caption":"松島蒲鉾本舗官方｜笹魚板手烤體驗","url":"https://www.matsukama.jp/ct_shop/souhonten.html","license":"","credit":""},{"src":"https://spal-gourmet.com/wp/wp-content/uploads/2024/06/shokado-teiban01.jpg","caption":"松華堂｜蜂蜜蛋糕商品實拍","url":"https://spal-gourmet.com/shop/shokado/","license":"","credit":""},{"src":"https://spal-gourmet.com/wp/wp-content/uploads/2024/06/shokado-ninki01.jpg","caption":"松華堂｜黃豆粉夾心餅商品實拍","url":"https://spal-gourmet.com/shop/shokado/","license":"","credit":""},{"src":"https://kokosen.com/wp-content/uploads/2023/04/shokado-1.webp","caption":"松華堂｜商品包裝與陳列參考（價格以當天為準）","url":"https://kokosen.com/shokado/","license":"","credit":""}]},{"time":"18:00 已預約","title":"晚餐・牛舌閣 名掛丁店","status":"confirmed","place":"牛たん料理 閣 名掛丁店","address":"宮城県仙台市青葉区中央1丁目7-2 アールアイ名掛丁2号館2F","actions":["17:10預計抵達仙台站東口，直接走2F東西自由通道到西口，再往名掛丁商店街（預留10–15分），不要先回飯店。","上アールアイ名掛丁2号館2F，確認牛たん料理 閣招牌，非第一天的利久名掛丁店。","TableCheck已訂1/22 18:00三位，只訂座位；出示確認信。日文：予約しています。18時に3名です。","定食四枚¥2,970、五枚¥3,520、六枚¥4,070（官網），可直接現場點餐。"],"route":["仙台站東口","2F東西自由通道","仙台站西口","名掛丁商店街 2F 閣"],"fee":"只訂座位，餐費當日付；無預付餐費","tip":"入席90分；遲到15分鐘可能取消。若行程變更，必須在1/21日本18:00／台灣17:00之前取消；24小時內取消費¥4,000/人，三人¥12,000。","backup":"若團車延誤，盡快打電話022-796-9129告知（+81 22-796-9129），不要無聯絡遲到。","map":"牛たん料理 閣 名掛丁店 宮城県仙台市青葉区中央1丁目7-2","origin":"JR仙台駅東口 観光送迎バス乗降場","mode":"walking","links":[{"label":"牛舌閣名掛丁官方訂位","url":"https://www.tablecheck.com/ja/shops/nakakecho/reserve"},{"label":"牛舌閣官方菜單","url":"https://gyutankaku.in/menu"},{"label":"牛舌閣店舖與地圖","url":"https://gyutankaku.in/shop"}],"photos":[{"src":"https://gyutankaku.in/wp-content/uploads/2025/11/img_shop04.jpg","caption":"牛舌閣官網｜名掛丁店","url":"https://gyutankaku.in/shop","license":"","credit":""},{"src":"https://tblg.k-img.com/restaurant/images/Rvw/337160/640x640_rect_4e5f5570886b3e00e5750585f7b8f0ad.jpg","caption":"Tabelog實拍｜名掛丁店2樓綠色磁磚招牌","url":"https://tabelog.com/miyagi/A0401/A040101/4028648/","license":"","credit":""},{"src":"https://gyutankaku.in/wp-content/themes/official-theme/assets/img/menu/img_menu04_02.jpg","caption":"牛舌閣官網｜牛舌定食示例","url":"https://gyutankaku.in/menu","license":"","credit":""}]},{"time":"晚餐後","title":"返回仙台飯店・休息","status":"confirmed","place":"Daiwa Roynet Hotel 仙台西口 PREMIER","address":"宮城県仙台市青葉区中央3丁目7-25","actions":["回飯店整理、充電。","明天自然醒購物，不再早起前往鹽竈。"],"route":["仙台站西口","仙台西口 PREMIER"],"fee":"住宿已訂","tip":"翌日仍可能遠程，今天不另排夜景。","backup":"大雪直接休息。","map":"ダイワロイネットホテル仙台西口 PREMIER 宮城県仙台市青葉区中央3-7-25","origin":"JR仙台駅 西口","mode":"walking","links":[{"label":"飯店官網","url":"https://www.daiwaroynet.jp/ct/sendai-nishiguchi/"}],"photos":[{"src":"https://www.daiwaroynet.jp/datas/cache/images/2024/11/28/1760x790_ea1e9d427fb5664c32c517a73e421e58_d36ea895375d184e71e844838e307dab78ed1ae1.jpg","caption":"官方飯店實景｜仙台西口 PREMIER","url":"https://www.daiwaroynet.jp/ct/sendai-nishiguchi/","license":"","credit":""}]}]};

days.push(...GUIDE_EXTRA.days);
const regions=[
 {id:'sendai',label:'仙台',range:'1/21–1/25',start:0,end:5},
 {id:'zao',label:'藏王',range:'1/26–1/30',start:5,end:10},
 {id:'tendo',label:'天童',range:'1/31–2/2',start:10,end:13},
 {id:'tokyo',label:'東京',range:'2/3–2/6',start:13,end:17}
];
const regionFor=i=>regions.find(r=>i>=r.start&&i<r.end)||regions[0];
const enc=encodeURIComponent;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const creditText=p=>{const credit=p.credit?(' · 攝影／來源：'+esc(p.credit)):'';if(!p.license)return credit;const lic=String(p.license),m=lic.match(/creativecommons\.org\/licenses\/([\w-]+)\/([0-9.]+)/);const label=m?'CC '+m[1].toUpperCase()+' '+m[2]:lic.includes('/publicdomain/zero/')?'CC0':lic.includes('/publicdomain/mark/')?'公有領域':/^https?:/.test(lic)?'授權說明':lic;return credit+'／'+(/^https?:/.test(lic)?'<a href="'+esc(lic)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':esc(label))};

const state={day:0,index:0,branch:'A'};
try{const q=new URLSearchParams(location.search);const saved=JSON.parse(localStorage.getItem('ski-guide-preview')||'{}');state.day=q.has('day')?Number(q.get('day'))-1:Number(saved.day)||0;state.branch=q.get('branch')==='B'||(!q.has('branch')&&saved.branch==='B')?'B':'A';state.index=q.has('step')?Number(q.get('step'))-1:Number(saved.index)||0}catch{}
state.day=Math.max(0,Math.min(days.length-1,Number.isFinite(state.day)?Math.floor(state.day):0));
function currentSteps(){const d=days[state.day];return d.branch?d[state.branch]:d.steps}
const statuses={confirmed:'✓ 已確認',planned:'● 已規劃',pending:'！待確認',flexible:'↪ 彈性備案'};
function save(){try{localStorage.setItem('ski-guide-preview',JSON.stringify(state));const q=new URLSearchParams({day:state.day+1,step:state.index+1});if(days[state.day].branch)q.set('branch',state.branch);history.replaceState(null,'','?'+q)}catch{}}
function go(day,index=0){state.day=day;state.index=index;render();document.querySelector('.daytabs').scrollIntoView({block:'start',behavior:'smooth'})}
function chooseStep(index){state.index=index;render();if(matchMedia('(max-width:640px)').matches)$('#detail').scrollIntoView({block:'start',behavior:'smooth'})}
function render(){const d=days[state.day],st=currentSteps();state.index=Math.max(0,Math.min(st.length-1,Number.isFinite(state.index)?Math.floor(state.index):0));const x=st[state.index];save();
const activeRegion=regionFor(state.day);
$('#regionTabs').innerHTML=regions.map(r=>`<button class="regiontab" aria-pressed="${r.id===activeRegion.id}" data-region="${r.start}"><strong>${esc(r.label)}</strong><small>${esc(r.range)}</small></button>`).join('');
document.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>go(Number(b.dataset.region)));
$('#dayTabs').innerHTML=days.slice(activeRegion.start,activeRegion.end).map((v,j)=>{const i=j+activeRegion.start;return `<button class="daytab" aria-selected="${i===state.day}" data-day="${i}"><strong>${esc(v.date)}</strong><small>${esc(v.short)}</small></button>`}).join('');
document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>go(Number(b.dataset.day)));
$('#dayHead').innerHTML=`<div><h2>${esc(d.title)}</h2><p>${esc(d.goal)}</p></div>${d.branch?`<div class="branch" aria-label="早晨路線"><button data-branch="A" aria-pressed="${state.branch==='A'}">A｜07:30 早起市場</button><button data-branch="B" aria-pressed="${state.branch==='B'}">B｜08:30 輕鬆神社</button></div>`:''}`;
document.querySelectorAll('[data-branch]').forEach(b=>b.onclick=()=>{state.branch=b.dataset.branch;state.index=0;render()});
$('#progress').textContent=`${state.index+1}/${st.length}`;
$('#steps').innerHTML=st.map((v,i)=>`<button class="steplink ${i===state.index?'active':''}" data-step="${i}" ${i===state.index?'aria-current="step"':''}><div><small>${esc(v.time)}</small><strong>${esc(v.title)}</strong></div></button>`).join('');
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>chooseStep(Number(b.dataset.step)));
const mapUrl=x.map?'https://www.google.com/maps/search/?api=1&query='+enc(x.map):'';
const dirUrl=x.map&&x.origin?'https://www.google.com/maps/dir/?api=1&origin='+enc(x.origin)+'&destination='+enc(x.map)+'&travelmode='+enc(x.mode||'walking'):'';
$('#detail').innerHTML=`<div class="detail-top"><span class="time">${esc(x.time)}</span><span class="badge ${x.status}">${statuses[x.status]}</span></div><h2>${esc(x.title)}</h2><div class="detail-grid"><div class="left"><div class="section"><div class="kicker">目前要到哪裡</div><h3>${esc(x.place)}</h3><p class="address">${esc(x.address)}</p></div><div class="section"><h3>照著做</h3><ol>${x.actions.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></div><div class="fee"><b>費用</b><span>${esc(x.fee)}</span></div><div class="section tip"><h3>⚠ 注意事項</h3><p>${esc(x.tip)}</p></div><div class="section backup"><h3>↪ 如果不順利</h3><p>${esc(x.backup)}</p></div></div><div class="right"><section class="visual-panel location-panel"><div class="visual-title">📍 實際地圖</div><div class="maplinks">${mapUrl?`<a href="${mapUrl}" target="_blank" rel="noopener noreferrer">開啟地圖 ↗</a><button id="mapToggle">收起地圖</button>`: ''}${dirUrl?`<a href="${dirUrl}" target="_blank" rel="noopener noreferrer">查前往路線／距離 ↗</a>`: ''}</div><div id="mapSlot"></div><p class="visual-note">地圖載入不成功時，請點開啟地圖。核對地名、地址及入口，當日道路狀況以現場為準。</p></section><div class="visual-title">📷 現場照片／辨識參考</div><div class="photo-group">${x.photos.map(p=>`<figure class="photo"><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(p.src)}" alt="${esc(p.caption)}"></a><div class="photo-fallback">照片暫時無法載入，請從下方來源查看。</div><figcaption>${esc(p.caption)}${creditText(p)} · <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">圖片來源↗</a></figcaption></figure>`).join('')}</div><div class="route"><div class="route-heading">動線示意 · 非比例尺地圖</div>${x.route.map((t,i)=>`${i?'<div class="route-arrow"></div>':''}<div class="route-node"><b>${i+1}</b><span>${esc(t)}</span></div>`).join('')}</div><div class="source-title">官方來源／現場查核</div><div class="official-links">${x.links.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}</div></div></div>`;
 document.querySelectorAll('.photo img').forEach(im=>{const fail=()=>im.closest('.photo').classList.add('failed');im.onerror=fail;if(im.complete&&!im.naturalWidth)fail()});
 const toggle=$('#mapToggle');if(toggle)toggle.onclick=()=>{if($('#mapSlot').children.length){$('#mapSlot').innerHTML='';toggle.textContent='在此顯示地圖'}else{$('#mapSlot').innerHTML=`<iframe title="${esc(x.place)} 地圖" class="mapframe" loading="lazy" referrerpolicy="no-referrer" src="https://maps.google.com/maps?q=${enc(x.map)}&z=16&output=embed"></iframe>`;toggle.textContent='收起地圖'}};if(toggle)toggle.onclick();
 $('#counter').textContent=`DAY ${state.day+1} / ${days.length} · 第 ${state.index+1} / ${st.length} 站`;
 $('#prev').disabled=state.day===0&&state.index===0;$('#next').disabled=state.day===days.length-1&&state.index===st.length-1;
 $('#next').textContent=state.index<st.length-1?'下一站 →':state.day<days.length-1?'下一天 →':'預演完成 ✓';
}
$('#prev').onclick=()=>{if(state.index>0)chooseStep(state.index-1);else if(state.day>0){state.day--;go(state.day,currentSteps().length-1)}};
$('#next').onclick=()=>{if(state.index<currentSteps().length-1)chooseStep(state.index+1);else if(state.day<days.length-1)go(state.day+1)};

// Paper backup: display all steps, not just the active one. Day 3 keeps both
// morning routes and common afternoon steps without printing them twice.
// Paper maps use actual geographic tiles (not an iframe or a route sketch).
// Address reference points: GSI AddressSearch; stations: railway location references.
// A pin indicates the property/address area, not a verified door or platform.
const geoPoints={
 [hotelMap]:[38.259369,140.878967,'仙台西口 PREMIER'],
 [rikyu]:[38.261763,140.880035,'利久 名掛丁店'],
 [kaku]:[38.261379,140.871796,'牛舌 閣（本店地址）'],
 [station]:[38.26028,140.88194,'JR仙台駅'],
 [airport]:[38.137250,140.929806,'仙台空港駅'],
 '仙台国際空港':[38.137250,140.929806,'仙台空港航廈／車站一帶'],
 '仙台国際空港 国際線到着ロビー':[38.137250,140.929806,'仙台空港航廈一帶'],
 '桃園國際機場 第一航廈':[25.08138,121.23741,'桃園機場 T1'],
 'ぶらんどーむ一番町商店街':[38.261112,140.872772,'一番町商店街一帶'],
 'S-PAL 仙台 本館':[38.260338,140.881699,'S-PAL 本館／仙台站'],
 'S-PAL 仙台':[38.260338,140.881699,'S-PAL／仙台站'],
 '仙台PARCO2':[38.259109,140.880142,'PARCO2'],
 [market]:[38.326683,141.043839,'塩釜水産物仲卸市場'],
 '東塩釜駅':[38.325453,141.031881,'東塩釜駅'],
 [shrine]:[38.319618,141.013718,'鹽竈神社境內一帶'],
 '本塩釜駅':[38.317750,141.022583,'本塩釜駅'],
 [pier]:[38.319099,141.028152,'Marine Gate 塩釜'],
 '松島海岸 松島観光桟橋':[38.370522,141.064346,'松島海岸觀光區（範圍參考）'],
 '松島観光桟橋':[38.370522,141.064346,'松島海岸觀光區（範圍參考）'],
 '五大堂 松島':[38.370522,141.064346,'五大堂一帶'],
 '松島海岸駅':[38.36837,141.05884,'松島海岸駅'],
 [serisouan]:[38.259602,140.879044,'せり草庵']
};
Object.assign(geoPoints,GUIDE_EXTRA.geoPoints);
function tileXY(lat,lon,z){const n=256*2**z;return [(lon+180)/360*n,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n]}
function paperGeoMap(x){
 const dest=geoPoints[x.map];if(!dest)return '';
 let orig=geoPoints[x.origin];
 if(orig&&Math.hypot(dest[0]-orig[0],dest[1]-orig[1])<0.0005)orig=null;
 const pts=orig?[orig,dest]:[dest], W=448,H=300;
 // Pick a zoom from the separation, leaving room around both location markers.
 let z=17,pp;
 for(;z>=4;z--){pp=pts.map(p=>tileXY(p[0],p[1],z));if(Math.abs(pp[0][0]-pp.at(-1)[0])<=W*.73&&Math.abs(pp[0][1]-pp.at(-1)[1])<=H*.68)break}
 const cx=(pp[0][0]+pp.at(-1)[0])/2,cy=(pp[0][1]+pp.at(-1)[1])/2,left=cx-W/2,top=cy-H/2,tiles=[];
 const isTaiwan=dest[0]<27;
 const base=isTaiwan?'https://tile.openstreetmap.org':'https://cyberjapandata.gsi.go.jp/xyz/std';
 for(let tx=Math.floor(left/256);tx<=Math.floor((left+W-1)/256);tx++){
   for(let ty=Math.floor(top/256);ty<=Math.floor((top+H-1)/256);ty++){
    tiles.push(`<img class="paper-tile" alt="" src="${base}/${z}/${tx}/${ty}.png" style="left:${(tx*256-left)/W*100}%;top:${(ty*256-top)/H*100}%;width:${256/W*100}%;height:${256/H*100}%">`)
   }
 }
 const metersPerPixel=156543.03392*Math.cos(dest[0]*Math.PI/180)/2**z;
 const unit=metersPerPixel*W/4, scale=[5,10,20,50,100,200,500,1000,2000,5000,10000].filter(n=>n<=unit).at(-1)||5;
 const marks=pp.map((p,i)=>`<span class="paper-pin ${i===pp.length-1?'destination':'origin'}" style="left:${(p[0]-left)/W*100}%;top:${(p[1]-top)/H*100}%">${i===pp.length-1?'D':'S'}</span>`).join('');
 const credit=isTaiwan?'<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>':'出典：<a href="https://maps.gsi.go.jp/development/ichiran.html">國土地理院 地理院タイル（標準地圖）</a>';
 return `<figure class="paper-geographic"><div class="paper-map-image" role="img" aria-label="${esc(dest[2])} 周邊實際地圖">${tiles.join('')}${marks}<span class="paper-north">↑ N</span><span class="paper-scale" style="width:${scale/metersPerPixel/W*100}%">${scale>=1000?scale/1000+' km':scale+' m'}</span></div><figcaption><b>實際地圖｜</b>${orig?'S：'+esc(orig[2])+'　':''}D：${esc(dest[2])}<br>${credit}。標記為地址／區域參考，非已核實入口或導航路線。</figcaption></figure>`;
}

let printMode=false;
function paperSections(d){
 if(!d.branch)return [{heading:'',steps:d.steps}];
 const commonLunch={...d.A[3],actions:['A 早起版：市場已吃早午餐，松島補小吃或依飽足決定。','B 輕鬆版：在松島吃牛舌定食、牡蠣料理或小吃。',...d.A[3].actions.slice(1)]};
 return [{heading:'A｜07:30 早起市場（與 B 二選一）',steps:d.A.slice(0,2)},{heading:'B｜08:30 輕鬆神社（與 A 二選一）',steps:d.B.slice(0,1)},{heading:'共同路線｜12:00 遊船 → 松島 → 仙台',steps:[d.A[2],commonLunch,...d.A.slice(4)]}];
}
// Each half-day owns exactly two physical pages: even-numbered left for
// instructions and odd-numbered right for the matching geographic visuals.
// A one-page cover is retained for every print range to preserve duplex parity.
function paperHalves(d){
 const groups=paperSections(d);
 if(!d.branch){
  const split=d.amCount;
  return [[{heading:'',steps:d.steps.slice(0,split)}],[{heading:'',steps:d.steps.slice(split)}]];
 }
 return [[groups[0],groups[1],{heading:'A、B 共同路線｜遊船及午餐',steps:groups[2].steps.slice(0,2)}],[{heading:'共同路線｜五大堂 → 仙台',steps:groups[2].steps.slice(2)}]];
}
function spreadText(x,n){
 return `<article class="spread-text-step">
 <header><span class="stop-number">${String(n).padStart(2,'0')}</span><h3><span class="paper-time">${esc(x.time)}</span> ${esc(x.title)}</h3><span class="paper-status">${statuses[x.status]}</span></header>
 <p class="spread-place"><b>${esc(x.place)}</b>　${esc(x.address)}</p>
 <ol>${x.actions.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>
 <p class="spread-route"><b>動線｜</b>${x.route.map(esc).join(' → ')}</p>
 <p class="spread-note"><b>費用｜</b>${esc(x.fee)}</p><p class="spread-note"><b>注意｜</b>${esc(x.tip)}</p><p class="spread-note"><b>備案｜</b>${esc(x.backup)}</p>
 </article>`;
}
function spreadPhoto(p,kind=''){
 return `<figure class="spread-photo ${kind}"><img src="${esc(p.src)}" referrerpolicy="no-referrer" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)}${creditText(p)} · <a href="${esc(p.url)}">來源</a></figcaption></figure>`;
}
function spreadVisual(x,ns,photos){
 const officialMap=x.photos.find(y=>/官方.*(?:樓層圖|境內導覽圖)/.test(y.caption));
 const extra=x.map===station&&x.origin===airport?{src:'https://www.sendai-airport.co.jp/assets/figure-route.png',caption:'仙台空港官方近郊鐵道路線圖',url:airportUrl}:null;
 const p=photos?x.photos.find(y=>!/官方.*(?:樓層圖|境內導覽圖)/.test(y.caption)):null;
 return `<article class="spread-visual-step">
 <header><span class="stop-number">${ns.map(n=>String(n).padStart(2,'0')).join(' / ')}</span><h3>${esc(x.place)}</h3></header>
 <div class="spread-evidence">${paperGeoMap(x)}<div class="spread-photo-list">${p?spreadPhoto(p):''}${officialMap?spreadPhoto(officialMap,'spread-official-map'):''}${extra?spreadPhoto(extra,'spread-official-map'):''}${!p&&!officialMap&&!extra?'<p>目的地照片已選擇不列印；地圖與地名仍保留。</p>':''}</div></div>
 </article>`;
}
function spreadPage(d,half,side,page,body,count){
 const heading=half===0?'上午＋午餐':'下午＋晚餐＋飯店';
 return `<section class="spread-page ${side==='left'?'spread-left':'spread-right'} ${count>=5?'spread-dense':''} visuals-${count}" data-page="${page}" data-half="${esc(d.date)} ${heading}" data-side="${side}">
 <header class="spread-header"><div><span class="paper-label">SKI 2027　｜　${esc(d.date)}　｜　${half===0?'上午篇':'下午篇'}</span><h2>${esc(heading)}</h2></div><span class="spread-side">${side==='left'?'左頁・照著走':'右頁・地圖與實景'}</span></header>
 <div class="spread-body">${body}</div>
 <footer class="spread-footer"><span>${esc(d.title)}　｜　${half===0?'上午開頁':'下午開頁'}・${side==='left'?'文字':'圖像'}　${side==='right'?'｜ S 出發點 · D 目的地（地址參考）':''}</span><b>${page}</b></footer>
 </section>`;
}
function makeSpread(d,half,groups,page,photos){
 let n=0,visuals=new Map();
 const text=groups.map(g=>`${g.heading?`<h3 class="spread-branch">${esc(g.heading)}</h3>`:''}${g.steps.map(x=>{
  n++;const key=x.map||x.place;const v=visuals.get(key);if(v)v.ns.push(n);else visuals.set(key,{x,ns:[n]});return spreadText(x,n)
 }).join('')}`).join('');
 const images=[...visuals.values()].map(v=>spreadVisual(v.x,v.ns,photos)).join('');
 return `<div class="paper-spread" data-spread="${esc(d.date)} ${half===0?'上午':'下午'}">${spreadPage(d,half,'left',page,text,n)}${spreadPage(d,half,'right',page+1,images,visuals.size)}</div>`;
}
function spreadCover(chosen,title){
 return `<section class="spread-page spread-cover ${chosen.length>7?'cover-full':''}" data-page="1" data-side="cover"><div class="cover-content"><span class="paper-label">SKI-2027　｜　紙本導遊手冊</span><h1>${esc(title)}</h1><p class="cover-lead">每半天一組完整開頁。<br>左頁走行程，右頁看地圖。</p><div class="cover-sample"><div><b>左頁</b><span>時間、步驟、費用、注意及備案</span></div><div><b>右頁</b><span>地圖、現場照片、交通及平面圖</span></div></div><h2>開頁目錄</h2><table class="cover-index"><thead><tr><th>日期</th><th>上午＋午餐</th><th>下午＋晚餐＋飯店</th></tr></thead><tbody>${chosen.map((d,i)=>`<tr><td>${esc(d.date)}　${esc(d.title)}</td><td>${2+i*4}–${3+i*4} 頁</td><td>${4+i*4}–${5+i*4} 頁</td></tr>`).join('')}</tbody></table><h2>列印設定</h2><p><b>A4 直式・雙面列印・長邊翻轉・100%（實際大小）</b>，保留本封面，從第 1 頁開始，關閉瀏覽器頁首／頁尾，不使用每張紙多頁。</p><p>整冊依左側裝訂；翻開第 2–3 頁就是第一天上午，第 4–5 頁是下午。不要漏印封面，以免左右頁顛倒。</p><p>地圖與現場照載入後即可列印成紙本或儲存 PDF。時間為當地時間；1/21 出發為台灣時間、抵達為日本時間；2/6 日本起飛、台灣抵達。✓ 已確認　● 已規劃　！待確認　↪ 彈性備案。</p><p>資料查核：2026/12/29。行前再核對班次、營業、預約與天候；紙本不含私人地址或預約編號。</p></div><footer class="spread-footer"><span>SKI-2027　・　行前預演版　｜　https://leedante.github.io/SKI-2027/guide.html</span><b>1</b></footer></section>`;
}
function drawPrint(range=$('#printRange').value,photos=$('#printPhotos').checked){
 const selectedRegion=regions.find(r=>r.id===range);
 const chosen=range==='day'?[days[state.day]]:selectedRegion?days.slice(selectedRegion.start,selectedRegion.end):days;
 const title=range==='day'?chosen[0].date+' '+chosen[0].title:selectedRegion?selectedRegion.range+' '+selectedRegion.label+'篇':'1/21–2/6 完整 17 天';
 $('#printDocument').classList.toggle('paper-no-photo',!photos);
 $('#printDocument').innerHTML=spreadCover(chosen,title)+chosen.map((d,i)=>paperHalves(d).map((g,h)=>makeSpread(d,h,g,2+i*4+h*2,photos)).join('')).join('');
 const imgs=[...$('#printDocument').querySelectorAll('img')];
 imgs.forEach(im=>{const fail=()=>{if(im.classList.contains('paper-tile')){im.closest('.paper-geographic').classList.add('map-failed')}else{im.style.display='none';im.parentElement.querySelector('figcaption')?.append('（圖片未載入）')}};if(im.complete&&!im.naturalWidth)fail();else im.addEventListener('error',fail,{once:true})});
 $('#printStatus').textContent='封面 1 頁＋'+chosen.length+' 天 × 4 頁＝'+(1+chosen.length*4)+' 頁。上午及下午各一組左右對頁；地圖即使取消照片仍保留。';
}
// Measure the actual A4 content rectangle, even on a phone viewport.
// Tighten only the pages that need it; never silently clip or spill a spread.
function fitPrintPages(){
 const body=document.body,pages=[...$('#printDocument').querySelectorAll('.spread-page')]; 
 if(!pages.length)return [];
 body.classList.add('measure-spread');
 const over=p=>p.querySelector('.spread-footer').getBoundingClientRect().bottom>p.getBoundingClientRect().bottom+1;
 for(const p of pages){p.classList.remove('fit-tight','fit-extra');if(over(p))p.classList.add('fit-tight');if(over(p))p.classList.add('fit-extra')}
 const overflow=pages.filter(over).map(p=>p.dataset.page);
 body.classList.remove('measure-spread');return overflow;
}

function openPrint(){
 printMode=true;document.body.classList.add('print-mode');$('#printPreview').hidden=false;$('#openPrint').setAttribute('aria-expanded','true');
 $('#printRange').value=regionFor(state.day).id;drawPrint();window.scrollTo(0,0);
}
function closePrint(){
 printMode=false;document.body.classList.remove('print-mode');$('#printPreview').hidden=true;$('#openPrint').setAttribute('aria-expanded','false');window.scrollTo(0,0);
}
$('#openPrint').onclick=openPrint;$('#closePrint').onclick=closePrint;
$('#printRange').onchange=()=>drawPrint();$('#printPhotos').onchange=()=>drawPrint();
async function checkPrint(shouldPrint=false){
 const btn=$('#printNow'),check=$('#checkPrint');btn.disabled=true;check.disabled=true;$('#printRange').disabled=true;$('#printPhotos').disabled=true;
 $('#printStatus').textContent='正在確認所有地圖、照片與 A4 版面⋯';
 const images=[...$('#printDocument').querySelectorAll('img')];
 await Promise.all(images.map(im=>im.complete?Promise.resolve():new Promise(resolve=>{im.addEventListener('load',resolve,{once:true});im.addEventListener('error',resolve,{once:true});setTimeout(resolve,25000)})));
 if(document.fonts?.ready)await document.fonts.ready;
 const missing=images.filter(im=>!im.complete||!im.naturalWidth);
 const overflow=fitPrintPages();
 const count=$('#printDocument').querySelectorAll('.spread-page').length;
 btn.disabled=false;check.disabled=false;$('#printRange').disabled=false;$('#printPhotos').disabled=false;
 if(overflow.length){$('#printStatus').textContent='第 '+overflow.join('、')+' 頁超出版面；暫不開啟列印，以免打亂左右頁。';return;}
 if(missing.length){
  $('#printStatus').textContent='A4 版面 '+count+' 頁通過；有 '+missing.length+' 張地圖圖塊或照片尚未載入。請確認網路並重新開啟列印模式再試，避免紙本缺圖。';
  if(!shouldPrint||!window.confirm('部分圖像尚未載入，紙本可能缺少地圖或照片。仍要列印嗎？'))return;
 }else{$('#printStatus').textContent='A4 版面 '+count+' 頁全數通過，地圖與圖片已載入；可離線閱讀列印成品。'}
 if(shouldPrint)window.print();
}
$('#checkPrint').onclick=()=>checkPrint(false);
$('#printNow').onclick=()=>checkPrint(true);
window.addEventListener('beforeprint',()=>{if(!printMode)drawPrint('day',true);fitPrintPages()});
render();

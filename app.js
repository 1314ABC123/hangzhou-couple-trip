(() => {
  const STORAGE_KEY = "couple_travel_planner_v4";
  const SYNC_CFG_KEY = "couple_sync_cfg_v1";
  const SUPABASE_URL = "https://obbozwebigymcewmifgh.supabase.co";
  const SUPABASE_KEY = "sb_publishable_V9EKRDKRdg9srno8lfcjig_EP1mixL8";

  const DEFAULT_TIPS = [
    "每天留出 30% 空白时间，累了就钻进附近咖啡馆或茶室暖暖手，所有计划都能在地图里随时增删改。",
    "元旦西湖及灵隐周边单双号限行且极易堵车，住环城西路92号旁边就是地铁武林门站（2/3号线），优先地铁+步行最省心。",
    "灵隐飞来峰免门票但必须提前1~7天（每日8:00放号）在“杭州灵隐飞来峰”小程序实名预约，务必带好实体身份证原件！",
    "12月31日晚湖滨和武林广场人流极大，逛完旁边的武林夜市步行几分钟就能回酒店跨年，不挤地铁也不冻脚。",
    "遇到下雨、排队太久或太冷时，直接在地图站点卡上点“⚡ 启用Plan B”切换室内备选方案，不带情绪赶路。"
  ];

  const DEFAULT_EXPENSE_CATEGORIES = ["大交通", "住宿", "餐饮美食", "市内交通/打车", "门票与体验", "伴手礼与购物"];
  const DEFAULT_PACKING_CATEGORIES = ["证件与重要文件", "电子与拍照装备", "常备药品与保暖神器", "护肤保湿与洗漱", "冬日洋葱穿搭与鞋履"];
  const TRANSPORT_STATUSES = ["待预订", "已确认", "已出票", "已完成"];
  const STAY_STATUSES = ["待预订", "已预订", "已确认", "已入住"];
  const RES_STATUSES = ["待预约", "待抢号", "已预约", "无需预约"];
  const STOP_CATEGORIES = ["自然风景", "人文古迹", "餐饮美食", "逛街打卡", "交通/入住", "休闲体验", "演出夜游"];
  const TRANSPORT_MODES = ["步行 CityWalk", "地铁 / 公交", "打车 / 网约车", "水上巴士 / 游船", "骑行 / 单车", "租车自驾", "大交通接驳"];

  // 杭州常用景点 GCJ-02 坐标库（方便选点与自动补全）
  const HANGZHOU_LANDMARKS = [
    { name: "酒店据点 · 环城西路92号（武林门）", lat: 30.2718, lng: 120.1588 },
    { name: "武林夜市（龙游路）", lat: 30.2692, lng: 120.1669 },
    { name: "灵隐飞来峰景区", lat: 30.2407, lng: 120.1011 },
    { name: "黄龙洞 / 西湖北线商圈", lat: 30.2625, lng: 120.1422 },
    { name: "断桥残雪 · 白堤 · 孤山", lat: 30.2581, lng: 120.1512 },
    { name: "湖滨步行街 · 音乐喷泉（龙翔桥）", lat: 30.2546, lng: 120.1636 },
    { name: "武林门码头（水上巴士1号线）", lat: 30.2742, lng: 120.1646 },
    { name: "小河直街历史文化街区", lat: 30.3023, lng: 120.1425 },
    { name: "拱宸桥 · 桥西博物馆群", lat: 30.3158, lng: 120.1438 },
    { name: "钱江新城城市阳台（灯光秀）", lat: 30.2435, lng: 120.2084 },
    { name: "宝石山保俶塔", lat: 30.2591, lng: 120.1483 },
    { name: "南宋御街 · 河坊街", lat: 30.2412, lng: 120.1682 },
    { name: "雷峰塔 · 花港观鱼", lat: 30.2314, lng: 120.1485 },
    { name: "西溪湿地（北门/周家村）", lat: 30.2722, lng: 120.0686 },
    { name: "杭州东站", lat: 30.2908, lng: 120.2128 }
  ];

  // 手绘插画模式下的真实地理轮廓（GCJ-02）
  const SKETCH_GEO = {
    westLake: [
      [30.2582, 120.1514], [30.2572, 120.1415], [30.2542, 120.1342], [30.2475, 120.1305],
      [30.2382, 120.1322], [30.2328, 120.1398], [30.2315, 120.1492], [30.2368, 120.1588],
      [30.2465, 120.1612], [30.2548, 120.1592]
    ],
    gushanIsland: [
      [30.2534, 120.1418], [30.2528, 120.1476], [30.2496, 120.1482], [30.2492, 120.1412]
    ],
    baiCauseway: [[30.2581, 120.1512], [30.2545, 120.1485], [30.2525, 120.1455]],
    suCauseway: [[30.2540, 120.1378], [30.2460, 120.1382], [30.2368, 120.1392]],
    grandCanal: [
      [30.3260, 120.1420], [30.3158, 120.1438], [30.3023, 120.1435],
      [30.2925, 120.1480], [30.2788, 120.1575], [30.2742, 120.1646], [30.2768, 120.1810]
    ],
    qiantangRiver: [
      [30.2120, 120.1360], [30.2240, 120.1720], [30.2410, 120.2110], [30.2640, 120.2440]
    ],
    metro3: [[30.2720, 120.0680], [30.2630, 120.1410], [30.2718, 120.1588], [30.2788, 120.1695]],
    metro1: [[30.2435, 120.1670], [30.2546, 120.1636], [30.2675, 120.1638], [30.2788, 120.1695], [30.2908, 120.2128]],
    labels: [
      { text: "西 湖", lat: 30.2442, lng: 120.1462, kind: "water" },
      { text: "京杭大运河", lat: 30.2955, lng: 120.1535, kind: "water" },
      { text: "钱 塘 江", lat: 30.2330, lng: 120.2050, kind: "water" },
      { text: "武林商圈", lat: 30.2712, lng: 120.1642, kind: "area" },
      { text: "灵隐群山", lat: 30.2420, lng: 120.1045, kind: "area" }
    ]
  };

  const uid = () => "id_" + Math.random().toString(36).slice(2, 10);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function matchPresetCoords(text) {
    const t = String(text || "");
    const rules = [
      ["环城西路", 30.2718, 120.1588], ["武林门站", 30.2718, 120.1588], ["武林夜市", 30.2692, 120.1669],
      ["灵隐", 30.2407, 120.1011], ["永福寺", 30.2412, 120.0975],
      ["黄龙", 30.2625, 120.1422], ["断桥", 30.2581, 120.1512], ["白堤", 30.2555, 120.1475],
      ["湖滨", 30.2546, 120.1636], ["龙翔桥", 30.2546, 120.1636], ["音乐喷泉", 30.2542, 120.1598],
      ["武林门码头", 30.2742, 120.1646], ["小河直街", 30.3023, 120.1425], ["拱宸桥", 30.3158, 120.1438],
      ["钱江新城", 30.2435, 120.2084], ["城市阳台", 30.2435, 120.2084],
      ["宝石山", 30.2591, 120.1483], ["保俶塔", 30.2591, 120.1483], ["知味观", 30.2558, 120.1648],
      ["南宋御街", 30.2412, 120.1682], ["河坊街", 30.2392, 120.1712],
      ["雷峰塔", 30.2314, 120.1485], ["西溪", 30.2722, 120.0686], ["杭州东站", 30.2908, 120.2128]
    ];
    for (const [kw, lat, lng] of rules) {
      if (t.includes(kw)) return { lat, lng };
    }
    return null;
  }

  function createSampleTrip() {
    return {
      id: uid(),
      title: "杭州元旦 · 跨年4天3晚甜蜜漫游",
      destination: "浙江 · 杭州",
      style: "跨年仪式感",
      startDate: "2026-12-31",
      endDate: "2027-01-03",
      partnerA: "天豪",
      partnerB: "紫薇",
      hotelBase: "杭州市拱墅区环城西路92号",
      hotelCoords: { lat: 30.2718, lng: 120.1588 },
      weather: "12月底~1月初 0~11°C 江南湿冷，湖边/江边风大，务必保暖内衣+毛衣+防风羽绒服+围巾手套+防滑鞋",
      preferences: "31日晚抵杭、3日中午离杭；以环城西路92号为据点不走回头路；优先地铁+步行避堵；走累了随时进咖啡馆喝热饮休息",
      budgetLimit: 4500,
      emergency: "酒店地址：杭州市拱墅区环城西路92号（入住后补填前台电话）；杭州热线：12345；灵隐预约：微信“杭州灵隐飞来峰”；走散汇合点：地铁武林门站或酒店大堂",
      tips: [...DEFAULT_TIPS],
      days: [
        {
          id: uid(),
          date: "2026-12-31",
          label: "Day 0 · 12/31 晚抵达 & 武林夜市跨年",
          note: "🏨 入住环城西路92号｜避开湖滨跨年极限限流，步行几分钟逛武林夜市吃热乎夜宵倒数",
          stops: [
            {
              id: uid(), time: "19:30 - 21:00",
              name: "抵达入住 · 环城西路92号酒店",
              lat: 30.2718, lng: 120.1588,
              category: "交通/入住", transportMode: "地铁 / 公交", estCost: 30,
              roadType: "地下轨道直达（避开12/31地面跨年高峰），武林门站出站步行约1~2分钟即到",
              distanceKm: 11.5, durationMin: 35,
              transitNote: "杭州东站乘地铁1号线转3号线直达【武林门站】；行李较多可直接出站打网约车到门口",
              bookingNeed: "入住时顺便问前台能否3号中午略微延迟退房",
              planB: "车次较晚则出站直接打网约车到环城西路92号门口省力",
              coupleTip: "先放行李、戴好围巾手套再出门，轻装去吃跨年夜宵",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "21:15 - 23:30",
              name: "武林夜市（龙游路）跨年逛吃",
              lat: 30.2692, lng: 120.1669,
              category: "逛街打卡", transportMode: "步行 CityWalk", estCost: 160,
              roadType: "夜间步行街与平坦人行道，距离酒店步行仅5~8分钟",
              distanceKm: 0.7, durationMin: 10,
              transitNote: "环城西路向东拐入龙游路即达（营业至23点后）；逛完随时步行回酒店跨年不挤车",
              bookingNeed: "免费街区无需预约",
              planB: "外面太冷或太挤就去武林D11食尚城室内餐饮，或回酒店点热乎片儿川/烧烤外卖倒数",
              coupleTip: "湖滨/武林广场跨年夜深夜易限流，在这边买杯热奶茶和手作礼物散步回酒店超温馨",
              planBActive: false, done: false
            }
          ]
        },
        {
          id: uid(),
          date: "2027-01-01",
          label: "Day 1 · 1/1 灵隐祈福 & 断桥白堤日落",
          note: "🎫 务必提前1~7天早8:00预约【杭州灵隐飞来峰】上午场 + 带实体身份证！严禁自驾进景区",
          stops: [
            {
              id: uid(), time: "07:30 - 11:30",
              name: "灵隐飞来峰（灵隐寺 + 永福寺）",
              lat: 30.2407, lng: 120.1011,
              category: "人文古迹", transportMode: "地铁 / 公交", estCost: 80,
              roadType: "景区公交接驳道 + 寺庙石板山阶（元旦人流大且台阶微滑，穿防滑运动鞋）",
              distanceKm: 9.0, durationMin: 35,
              transitNote: "武林门站乘地铁3号线仅2站到【黄龙洞站】，出站换灵隐接驳公交专线直达门口",
              bookingNeed: "提前1~7天早8:00在“杭州灵隐飞来峰”小程序实名预约上午场，刷实体身份证入园！",
              planB: "若灵隐主殿人太多，直接往山上走去清幽的【永福寺】，在山顶“慈杯”喝热咖啡看茶园",
              coupleTip: "7:30开园最清静，可一起请十八籽手串作新年第一份礼物",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "12:00 - 14:00",
              name: "黄龙 / 西湖北线 杭帮菜午餐休整",
              lat: 30.2625, lng: 120.1422,
              category: "餐饮美食", transportMode: "地铁 / 公交", estCost: 220,
              roadType: "北山街/黄龙市政道路（午间餐厅易排队，提前在手机取号）",
              distanceKm: 5.5, durationMin: 25,
              transitNote: "灵隐乘接驳公交至黄龙洞/岳庙一带下车吃热汤暖身",
              bookingNeed: "出景区前先用点评/美味不用等线上取号",
              planB: "景区周边等位太长就乘3号线2站回武林门，去【武林坊】或【杭州酒家环城北路店】",
              coupleTip: "点一锅热汤（宋嫂鱼羹/片儿川）配东坡肉，吃完坐一会儿歇脚",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "14:30 - 17:15",
              name: "断桥残雪 → 白堤 → 平湖秋月 → 孤山",
              lat: 30.2581, lng: 120.1512,
              category: "自然风景", transportMode: "步行 CityWalk", estCost: 0,
              roadType: "平坦湖滨柏油与石板步道（全程无机动车，湖风较大注意戴围巾帽子）",
              distanceKm: 3.4, durationMin: 50,
              transitNote: "沿西湖北岸由东向西牵手慢走，16:40~17:10在平湖秋月或断桥看西湖日落",
              bookingNeed: "西湖景区免费开放，无需预约",
              planB: "风大太冷或下雨就躲进孤山上的【浙江省博物馆（孤山馆区）】或北山街老洋房咖啡馆",
              coupleTip: "冬日枯荷和金色晚霞超好出片，带小三脚架拍背影剪影合照",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "17:45 - 20:30",
              name: "湖滨步行街晚餐 & 西湖音乐喷泉",
              lat: 30.2546, lng: 120.1636,
              category: "演出夜游", transportMode: "步行 CityWalk", estCost: 240,
              roadType: "湖滨商圈平坦步行街（19:30喷泉前后人流密集，回酒店极近）",
              distanceKm: 2.0, durationMin: 25,
              transitNote: "从断桥走到湖滨in77吃饭；回酒店乘1号线龙翔桥转2/3号线到武林门，或打车起步价回",
              bookingNeed: "餐厅提前线上取号；音乐喷泉场次以当日官方公告为准",
              planB: "湖滨太挤直接往北散步去凤起路，或回武林夜市/忠儿面馆吃地道小馆",
              coupleTip: "距离环城西路92号很近，逛完不赶末班车也能从容回去",
              planBActive: false, done: false
            }
          ]
        },
        {
          id: uid(),
          date: "2027-01-02",
          label: "Day 2 · 1/2 运河水上巴士 · 小河直街 · 灯光秀",
          note: "🚢 武林门码头就在酒店旁！坐3元水上巴士1号线去小河直街；晚上钱江新城风大穿厚",
          stops: [
            {
              id: uid(), time: "09:30 - 12:30",
              name: "武林门码头 → 3元水上巴士1号线",
              lat: 30.2742, lng: 120.1646,
              category: "休闲体验", transportMode: "水上巴士 / 游船", estCost: 10,
              roadType: "京杭大运河水上公交航线（航行平稳约35分钟，看运河古桥风光）",
              distanceKm: 6.5, durationMin: 40,
              transitNote: "酒店步行至【武林门码头】，支付宝刷“杭州公交码”3元/人；提前25分钟排队，行前在微信“水上巴士”查实时班次",
              bookingNeed: "现场刷公交码登船，到信义坊或拱宸桥/运河天地站下船",
              planB: "排队太长或停航就直接从武林门站坐地铁3号线转5号线（或打车15分钟）去小河直街",
              coupleTip: "抢靠窗或船尾露天位，拍照吹风超有老杭州味道",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "12:30 - 15:00",
              name: "小河直街午餐 & 临河独立咖啡馆",
              lat: 30.3023, lng: 120.1425,
              category: "餐饮美食", transportMode: "步行 CityWalk", estCost: 180,
              roadType: "小河直街青石板古街（全程步行禁车，咖啡馆与手作小店密集）",
              distanceKm: 1.5, durationMin: 20,
              transitNote: "先吃【老桥头面馆】炸大排面，再挑【河下咖啡 / 大橘家 / 寒煙咖啡】喝手冲晒太阳",
              bookingNeed: "无需预约，避开14点高峰更容易坐到临河窗边位",
              planB: "客流大就顺路走到旁边清静的【大兜路历史街区】或【小河公园】",
              coupleTip: "整趟行程最松弛出片的地方，留足时间给彼此拍美照",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "15:15 - 17:30",
              name: "拱宸桥 & 桥西历史街区博物馆群",
              lat: 30.3158, lng: 120.1438,
              category: "人文古迹", transportMode: "步行 CityWalk", estCost: 60,
              roadType: "古石桥 + 室内展馆平坦路面（冬天进馆暖和又好逛）",
              distanceKm: 1.8, durationMin: 25,
              transitNote: "逛完后可从附近地铁5号线【大运河站】或【拱宸桥东站】出发",
              bookingNeed: "大运河/伞/扇博物馆多免费开放，刷实体身份证进入",
              planB: "想看自然湿地的话，可改成从武林门坐地铁3号线去【西溪湿地】摇橹船",
              coupleTip: "可以在桥西文创馆或运河邮局一起盖章、寄一张新年明信片",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "18:30 - 21:00",
              name: "钱江新城城市阳台看灯光秀 & 晚餐",
              lat: 30.2435, lng: 120.2084,
              category: "演出夜游", transportMode: "地铁 / 公交", estCost: 220,
              roadType: "地铁换乘 + 江畔开阔景观平台（钱塘江边风极大，务必戴帽戴手套）",
              distanceKm: 13.0, durationMin: 35,
              transitNote: "地铁至【市民中心站】或【江锦路站】出站即达；看完乘4号线换2号线直回【武林门站】",
              bookingNeed: "免费观看；冬令时周六常规 18:30 / 19:30（元旦加场当日查“杭州发布”）",
              planB: "觉得江边太冷就直接转去【南宋御街 & 河坊街】喝热藕粉，或回武林门吃热乎火锅",
              coupleTip: "看完19:30场顺便在来福士/万象城吃暖心晚餐再回酒店",
              planBActive: false, done: false
            }
          ]
        },
        {
          id: uid(),
          date: "2027-01-03",
          label: "Day 3 · 1/3 晨间轻游 & 伴手礼 -> 中午离开",
          note: "🧳 中午离杭！上午仅围绕环城西路92号附近吃早饭、轻松看景买伴手礼，预留充足赶车时间",
          stops: [
            {
              id: uid(), time: "08:45 - 11:00",
              name: "宝石山保俶塔轻登高 / 知味观买伴手礼",
              lat: 30.2591, lng: 120.1483,
              category: "采购手信", transportMode: "步行 CityWalk", estCost: 220,
              roadType: "市区步道 + 宝石山轻缓石阶（15~20分钟登顶俯瞰西湖全景）",
              distanceKm: 2.2, durationMin: 25,
              transitNote: "酒店周边吃【忠儿面馆/新丰小吃】当早餐，再登宝石山或去【知味观】买伴手礼顺丰寄回家",
              bookingNeed: "知味观糕点礼盒太重可直接门店快递寄走",
              planB: "想睡到自然醒就跳过爬山，10点前收拾好行李在楼下喝杯早咖直接去买伴手礼",
              coupleTip: "上午阳光照在西湖上拍一张收官合照超有纪念意义",
              planBActive: false, done: false
            },
            {
              id: uid(), time: "11:15 - 12:30",
              name: "酒店退房 → 杭州东站 / 萧山机场返程",
              lat: 30.2908, lng: 120.2128,
              category: "交通/入住", transportMode: "地铁 / 公交", estCost: 40,
              roadType: "地铁直达交通枢纽（元旦返程日地面易堵，地铁最稳妥准点）",
              distanceKm: 12.0, durationMin: 35,
              transitNote: "确认房间无遗漏物品后，步行1分钟到【武林门站】乘地铁转1号线去杭州东站（或19号线去机场），留足45~60分钟安检",
              bookingNeed: "一般12:00前退房，如需延迟请提前一天和前台确认",
              planB: "行李多且时间充裕可提前预约网约车直达车站/机场",
              coupleTip: "返程路上一起在手机相册里选出这次最爱的跨年合照",
              planBActive: false, done: false
            }
          ]
        }
      ],
      transports: [
        { id: uid(), type: "去程高铁/航班", code: "示例：待填车次/航班 → 杭州东站", time: "12月31日 晚上抵达杭州", seat: "靠窗连座（出票后点编辑填写）", orderNo: "待填写", status: "待预订" },
        { id: uid(), type: "市内主力通勤", code: "地铁 2/3号线（武林门站）+ 3元水上巴士1号线 + 灵隐专线", time: "12月31日 - 1月3日 全程", seat: "支付宝/微信领“杭州地铁乘车码 & 公交码”", orderNo: "无需订单", status: "已确认" },
        { id: uid(), type: "返程高铁/航班", code: "示例：杭州东站 → 返程城市", time: "1月3日 中午离开杭州", seat: "靠窗连座（出票后点编辑填写）", orderNo: "待填写", status: "待预订" }
      ],
      stays: [
        {
          id: uid(), name: "环城西路92号酒店（近武林门地铁站）",
          address: "杭州市拱墅区环城西路92号", dates: "12月31日入住 - 1月3日退房（共3晚）",
          roomType: "大床房（可点编辑补充房型与订单号）", price: 1350,
          cancelRule: "核对免费取消截止时间 & 3日中午退房时间", orderNo: "点编辑补充单号", status: "已确认"
        }
      ],
      reservations: [
        { id: uid(), name: "灵隐飞来峰景区（灵隐寺 + 永福寺）", timing: "提前1~7天（每日 08:00 放号）", channel: "微信/支付宝“杭州灵隐飞来峰”小程序", requirement: "实名约1月1日上午场，刷实体身份证原件入园", status: "待抢号" },
        { id: uid(), name: "运河水上巴士 1 号线（武林门码头）", timing: "1月2日 出发前 1 小时查当日班次", channel: "微信“水上巴士”小程序 /“运河水上巴士”", requirement: "3元/人刷杭州公交码，提前25分钟排队", status: "待预约" },
        { id: uid(), name: "钱江新城灯光秀场次确认", timing: "1月2日 白天核对加场", channel: "公众号“杭州发布”", requirement: "免费观看，冬令时周六常规 18:30 / 19:30", status: "无需预约" },
        { id: uid(), name: "湖滨 / 武林热门杭帮菜线上取号", timing: "用餐前 40~60 分钟", channel: "美团 / 大众点评 / 美味不用等", requirement: "元旦排队人多，先取号少挨冻", status: "待预约" }
      ],
      foods: [
        { id: uid(), name: "武林夜市（龙游路）", area: "武林门/环城西路", dishes: "葱包桧、泰式奶茶、烤串、手工小吃", avgPrice: 50, tip: "距酒店步行5-8分钟，适合31日晚跨年", done: false },
        { id: uid(), name: "杭州酒家（环城北路店） / 武林坊", area: "武林门/环城西路", dishes: "东坡肉、龙井虾仁、熟醉沼虾、黄鱼年糕", avgPrice: 110, tip: "都在酒店步行/起步价范围内", done: false },
        { id: uid(), name: "忠儿面馆 / 新丰小吃", area: "武林门/环城西路", dishes: "片儿川、猪肝拌川、虾肉小笼、牛肉粉丝汤", avgPrice: 28, tip: "早餐或不想排队时的暖胃之选", done: false },
        { id: uid(), name: "老桥头面馆", area: "小河直街/拱宸桥", dishes: "炸大排面、老底子拌面", avgPrice: 30, tip: "小河直街1-6号，烟火气足", done: false },
        { id: uid(), name: "河下咖啡 / 大橘家 / 寒煙咖啡", area: "小河直街/拱宸桥", dishes: "手冲咖啡、特调、小蛋糕（部分店有猫）", avgPrice: 45, tip: "小河直街临河必坐，下午拍照歇脚绝佳", done: false }
      ],
      souvenirs: [
        { id: uid(), name: "知味观糕点礼盒（条头糕/绿豆糕/定胜糕）", recipient: "长辈 / 朋友", estPrice: 120, channel: "门店买完可顺丰直接寄回家", done: false },
        { id: uid(), name: "灵隐寺十八籽手串 / 新年祈福周边", recipient: "天豪＆紫薇互赠纪念", estPrice: 92, channel: "灵隐寺/永福寺内流通处", done: false },
        { id: uid(), name: "小河直街文创 / 运河纪念冰箱贴", recipient: "双人留念", estPrice: 60, channel: "小河直街 / 桥西博物馆文创店", done: false }
      ],
      expenses: [
        { id: uid(), date: "2026-12-31", title: "环城西路92号酒店（3晚住宿）", category: "住宿", amount: 1350, payer: "shared", note: "12.31-1.3 共3晚" },
        { id: uid(), date: "2026-12-31", title: "双人往返高铁/车票预估", category: "大交通", amount: 640, payer: "shared", note: "出票后可改实际金额" }
      ],
      packing: [
        { id: uid(), category: "证件与重要文件", name: "实体身份证原件（灵隐飞来峰刷证 + 入住必带！）", owner: "both", checked: false },
        { id: uid(), category: "证件与重要文件", name: "学生证/优待证及手机交通码提前开通", owner: "both", checked: false },
        { id: uid(), category: "电子与拍照装备", name: "2万毫安快充充电宝 + 双口数据线", owner: "A", checked: false },
        { id: uid(), category: "电子与拍照装备", name: "轻量三脚架 / 蓝牙自拍遥控器 / 相机备用电池", owner: "A", checked: false },
        { id: uid(), category: "常备药品与保暖神器", name: "暖宝宝贴 + 暖足贴（西湖和江边跨年超级实用）", owner: "B", checked: false },
        { id: uid(), category: "常备药品与保暖神器", name: "感冒灵、肠胃药、创可贴（防磨脚）、晕车药", owner: "B", checked: false },
        { id: uid(), category: "护肤保湿与洗漱", name: "护手霜、润唇膏、保湿面霜、小瓶卸妆护肤品", owner: "B", checked: false },
        { id: uid(), category: "护肤保湿与洗漱", name: "晴雨折叠伞 + 便携纸巾湿巾", owner: "A", checked: false },
        { id: uid(), category: "冬日洋葱穿搭与鞋履", name: "防风羽绒服/大衣 + 保暖内衣 + 围巾手套帽子", owner: "both", checked: false },
        { id: uid(), category: "冬日洋葱穿搭与鞋履", name: "穿一双已经磨合好的舒适防滑运动鞋", owner: "both", checked: false }
      ],
      todos: [
        { id: uid(), stage: "出发前7天", text: "每天早8:00蹲守【杭州灵隐飞来峰】小程序，抢1月1日上午场实名预约", done: false },
        { id: uid(), stage: "出发前3天", text: "确认12月31日晚抵达与1月3日中午返程车次/航班，补录进预订墙", done: false },
        { id: uid(), stage: "出发前1天", text: "看杭州12.31-1.3最新天气预报，增减雨具与暖宝宝", done: false },
        { id: uid(), stage: "当天出门前", text: "双方互相核对实体身份证原件都在随身包里，关好门窗水电", done: false }
      ],
      wishes: [
        { id: uid(), text: "[天豪心愿] 12/31 晚牵手逛完武林夜市，舒舒服服步行回酒店一起倒数跨年", done: false },
        { id: uid(), text: "[紫薇心愿] 元旦清晨去灵隐寺 & 永福寺喝热咖啡祈福，在西湖边看一次夕阳", done: false },
        { id: uid(), text: "[双人约定] 互相给对方拍到满意为止，走累了或遇冷风就立刻切到 Plan B 进店取暖", done: false }
      ]
    };
  }

  function createBlankTrip(title, destination, startDate, endDate) {
    const start = startDate || new Date().toISOString().slice(0, 10);
    const end = endDate || start;
    return {
      id: uid(),
      title: title || "天豪＆紫薇 · 新旅行计划",
      destination: destination || "待定目的地",
      style: "慢游度假",
      startDate: start,
      endDate: end,
      partnerA: "天豪",
      partnerB: "紫薇",
      hotelBase: "",
      hotelCoords: { lat: 30.2718, lng: 120.1588 },
      weather: "",
      preferences: "",
      budgetLimit: 5000,
      emergency: "",
      tips: [...DEFAULT_TIPS],
      days: [{ id: uid(), date: start, label: "Day 1 · 出发与初探", note: "", stops: [] }],
      transports: [], stays: [], reservations: [], foods: [], souvenirs: [], expenses: [],
      packing: [
        { id: uid(), category: "证件与重要文件", name: "身份证 / 护照", owner: "both", checked: false },
        { id: uid(), category: "电子与拍照装备", name: "充电宝 + 充电线", owner: "A", checked: false },
        { id: uid(), category: "常备药品与保暖神器", name: "创可贴、肠胃药、晕车药", owner: "B", checked: false }
      ],
      todos: [
        { id: uid(), stage: "出发前3天", text: "确认往返交通与酒店预订", done: false },
        { id: uid(), stage: "出发前1天", text: "查看目的地天气并准备衣物", done: false }
      ],
      wishes: [{ id: uid(), text: "[双人约定] 开心不赶路，遇事不埋怨", done: false }]
    };
  }

  function normalizeTrip(trip) {
    if (!trip || typeof trip !== "object") return createSampleTrip();
    trip.id = trip.id || uid();
    trip.title = trip.title || "未命名行程";
    trip.destination = trip.destination || "";
    trip.style = trip.style || "慢游度假";
    trip.startDate = trip.startDate || "";
    trip.endDate = trip.endDate || "";
    trip.partnerA = trip.partnerA && trip.partnerA !== "我" ? trip.partnerA : "天豪";
    trip.partnerB = trip.partnerB && trip.partnerB !== "对象" ? trip.partnerB : "紫薇";
    trip.hotelBase = trip.hotelBase || "";
    if (!trip.hotelCoords || typeof trip.hotelCoords.lat !== "number" || typeof trip.hotelCoords.lng !== "number") {
      trip.hotelCoords = matchPresetCoords(trip.hotelBase) || { lat: 30.2718, lng: 120.1588 };
    }
    trip.weather = trip.weather || "";
    trip.preferences = trip.preferences || "";
    trip.budgetLimit = Number(trip.budgetLimit ?? 0);
    trip.emergency = trip.emergency || "";
    trip.tips = Array.isArray(trip.tips) && trip.tips.length > 0 ? trip.tips : [...DEFAULT_TIPS];

    trip.days = Array.isArray(trip.days) ? trip.days.map((d) => ({
      id: d.id || uid(),
      date: d.date || "",
      label: d.label || "新日程",
      note: d.note || "",
      stops: Array.isArray(d.stops) ? d.stops.map((s, si) => {
        const hasCoords = typeof s.lat === "number" && typeof s.lng === "number" && !Number.isNaN(s.lat) && !Number.isNaN(s.lng);
        const matched = hasCoords ? { lat: s.lat, lng: s.lng } : (matchPresetCoords(s.name) || {
          lat: trip.hotelCoords.lat - 0.008 * (si + 1),
          lng: trip.hotelCoords.lng + 0.006 * (si % 2 === 0 ? 1 : -1)
        });
        return {
          id: s.id || uid(),
          time: s.time || "",
          name: s.name || "",
          lat: matched.lat,
          lng: matched.lng,
          category: s.category || "自然风景",
          transportMode: s.transportMode || "步行 CityWalk",
          estCost: Number(s.estCost ?? 0),
          roadType: s.roadType || "",
          distanceKm: Number(s.distanceKm ?? 0),
          durationMin: Number(s.durationMin ?? 0),
          transitNote: s.transitNote || "",
          bookingNeed: s.bookingNeed || "",
          planB: s.planB || "",
          coupleTip: s.coupleTip || "",
          planBActive: Boolean(s.planBActive),
          done: Boolean(s.done)
        };
      }) : []
    })) : [];

    trip.transports = Array.isArray(trip.transports) ? trip.transports : [];
    trip.stays = Array.isArray(trip.stays) ? trip.stays : [];
    trip.reservations = Array.isArray(trip.reservations) ? trip.reservations : [];
    trip.foods = Array.isArray(trip.foods) ? trip.foods : [];
    trip.souvenirs = Array.isArray(trip.souvenirs) ? trip.souvenirs : [];
    trip.expenses = Array.isArray(trip.expenses) ? trip.expenses : [];
    trip.packing = Array.isArray(trip.packing) ? trip.packing : [];
    trip.todos = Array.isArray(trip.todos) ? trip.todos : [];
    trip.wishes = Array.isArray(trip.wishes) ? trip.wishes : [];
    return trip;
  }

  // 状态管理
  let state = loadState();
  let activeTab = "overview";
  let activeDayIndex = 0;
  let routeViewMode = "map"; // "map" | "list"
  let bookingViewMode = "flow"; // "flow" | "list"
  let tipIndex = 0;
  let lastUndo = null;

  // 交通·住宿·预约 流程图视图状态
  const bookingFlowState = {
    scale: 0.9,
    tx: 12,
    ty: 12,
    stageW: 1140,
    stageH: 660,
    onlyPending: false,
    selectedRef: null
  };

  // 地图引擎状态
  const mapState = {
    centerLat: 30.264,
    centerLng: 120.153,
    zoom: 13.4,
    style: "real", // "real" | "sketch"
    selectedStopIdx: 0,
    fullscreen: false,
    pickingCallback: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.trips) && parsed.trips.length > 0) {
          parsed.trips = parsed.trips.map(normalizeTrip);
          return parsed;
        }
      }
      const sample = createSampleTrip();
      const extraTrips = [];
      ["couple_travel_planner_v3", "couple_travel_planner_v2", "couple_travel_planner_v1"].forEach((key) => {
        const oldRaw = localStorage.getItem(key);
        if (!oldRaw) return;
        const oldParsed = JSON.parse(oldRaw);
        if (oldParsed && Array.isArray(oldParsed.trips)) {
          oldParsed.trips.forEach((t) => {
            if (
              !String(t.title || "").startsWith("杭州元旦 · 跨年4天3晚双人计划") &&
              t.title !== "杭州 · 3天2晚 西湖漫游与灵隐祈福" &&
              t.title !== "大理 · 4天3晚洱海浪漫慢游"
            ) {
              extraTrips.push(normalizeTrip(t));
            }
          });
        }
      });
      return { activeTripId: sample.id, trips: [sample, ...extraTrips] };
    } catch (e) {
      console.warn("读取本地存储失败，使用默认行程", e);
    }
    const sample = createSampleTrip();
    return { activeTripId: sample.id, trips: [sample] };
  }

  function saveLocalOnly(msg = "已同步") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const badge = document.getElementById("saveIndicator");
    if (badge) {
      badge.textContent = msg;
      clearTimeout(saveLocalOnly._badgeTimer);
      saveLocalOnly._badgeTimer = setTimeout(() => {
        badge.textContent = "已自动保存";
      }, 1500);
    }
  }

  function saveState(msg = "已自动保存") {
    saveLocalOnly(msg);
    if (syncCfg && syncCfg.roomId && syncCfg.pin) {
      syncCfg.dirty = true;
      saveSyncCfg();
      scheduleCloudPush();
    }
  }

  // ==================== Supabase 双人云端实时同步引擎 ====================
  function loadSyncCfg() {
    try {
      const raw = localStorage.getItem(SYNC_CFG_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.roomId && parsed.pin) return parsed;
    } catch {}
    return null;
  }

  function saveSyncCfg() {
    try {
      if (!syncCfg) localStorage.removeItem(SYNC_CFG_KEY);
      else localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(syncCfg));
    } catch {}
  }

  let syncCfg = loadSyncCfg();
  const syncRuntime = {
    status: syncCfg ? "syncing" : "idle", // idle | syncing | live | conflict | offline
    ws: null,
    wsConnected: false,
    hbTimer: null,
    pollTimer: null,
    pushTimer: null,
    inFlightPush: false,
    inFlightPull: false,
    conflictRemote: null,
    queuedRemote: null
  };

  function encodeSyncToken(obj) {
    const json = JSON.stringify(obj);
    let b64;
    if (typeof TextEncoder !== "undefined") {
      const bytes = new TextEncoder().encode(json);
      let bin = "";
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      b64 = btoa(bin);
    } else {
      b64 = btoa(encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))));
    }
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeSyncToken(raw) {
    const pad = raw.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((raw.length + 3) % 4);
    const bin = atob(pad);
    if (typeof TextDecoder !== "undefined") {
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    }
    const pct = Array.from(bin, (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("");
    return JSON.parse(decodeURIComponent(pct));
  }

  function hashSyncTopic(roomId, pin) {
    const str = `${String(roomId || "").toLowerCase()}:${String(pin || "")}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b1;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ c, 0x85ebca6b) >>> 0;
    }
    return `trip_sync_${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
  }

  function getActorName() {
    const trip = currentTrip();
    const pA = (trip && trip.partnerA) || "天豪";
    const pB = (trip && trip.partnerB) || "紫薇";
    if (!syncCfg || !syncCfg.identity) return pA;
    return syncCfg.identity === "B" ? pB : pA;
  }

  function formatSyncTime(iso) {
    if (!iso) return "刚刚";
    const ts = Date.parse(iso);
    if (Number.isNaN(ts)) return String(iso);
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 15) return "刚刚";
    if (diffSec < 60) return `${diffSec}秒前`;
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}分钟前`;
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}`;
  }

  function updateSyncPill() {
    const btn = document.getElementById("btnCloudSync");
    if (!btn) return;
    btn.className = "sync-pill";
    if (!syncCfg || !syncCfg.roomId || !syncCfg.pin) {
      btn.classList.add("is-idle");
      btn.textContent = "☁️ 未配对 · 点此开同步";
      return;
    }
    if (syncRuntime.status === "conflict") {
      btn.classList.add("is-conflict");
      btn.textContent = `⚠️ 对方刚修改 (v${syncRuntime.conflictRemote?.version || "?"}) · 点此处理`;
      return;
    }
    if (syncRuntime.status === "offline") {
      btn.classList.add("is-offline");
      btn.textContent = syncCfg.dirty ? "📴 待联网后补传" : "📴 暂时离线 · 点击重试";
      return;
    }
    if (syncRuntime.status === "syncing" || syncRuntime.inFlightPush) {
      btn.classList.add("is-syncing");
      btn.textContent = "🔄 同步中...";
      return;
    }
    btn.classList.add("is-live");
    btn.textContent = `☁️ 双人已连 · ${getActorName()} (v${syncCfg.version || 1})`;
  }

  async function callSupabaseRpc(fnName, params) {
    if (typeof fetch !== "function") throw new Error("fetch unavailable");
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(params)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  function sendWsSyncPing(version, actor) {
    try {
      if (!syncRuntime.ws || !syncRuntime.wsConnected || !syncCfg) return;
      if (syncRuntime.ws.readyState !== 1) return;
      const topic = `realtime:${hashSyncTopic(syncCfg.roomId, syncCfg.pin)}`;
      syncRuntime.ws.send(JSON.stringify({
        topic,
        event: "broadcast",
        payload: { type: "broadcast", event: "trip_bump", payload: { v: version, by: actor } },
        ref: String(Date.now())
      }));
    } catch {}
  }

  function disconnectSyncWebSocket() {
    clearInterval(syncRuntime.hbTimer);
    clearInterval(syncRuntime.pollTimer);
    clearTimeout(syncRuntime.pushTimer);
    syncRuntime.hbTimer = null;
    syncRuntime.pollTimer = null;
    syncRuntime.wsConnected = false;
    if (syncRuntime.ws) {
      try { syncRuntime.ws.close(); } catch {}
      syncRuntime.ws = null;
    }
  }

  function connectSyncChannels() {
    disconnectSyncWebSocket();
    if (!syncCfg || !syncCfg.roomId || !syncCfg.pin) return;

    if (typeof setInterval === "function") {
      syncRuntime.pollTimer = setInterval(() => {
        if (typeof document !== "undefined" && document.hidden) return;
        if (!syncCfg) return;
        if (syncCfg.dirty && syncRuntime.status !== "conflict") pushToCloud();
        else pullFromCloud({ silent: true });
      }, 3500);
    }

    if (typeof WebSocket !== "function") return;
    try {
      const wsUrl = `${SUPABASE_URL.replace(/^http/, "ws")}/realtime/v1/websocket?apikey=${encodeURIComponent(SUPABASE_KEY)}&vsn=1.0.0`;
      const ws = new WebSocket(wsUrl);
      const topic = `realtime:${hashSyncTopic(syncCfg.roomId, syncCfg.pin)}`;
      syncRuntime.ws = ws;

      ws.onopen = () => {
        ws.send(JSON.stringify({
          topic,
          event: "phx_join",
          payload: { config: { broadcast: { self: false } } },
          ref: "1"
        }));
        if (typeof setInterval === "function") {
          syncRuntime.hbTimer = setInterval(() => {
            if (ws.readyState === 1) {
              ws.send(JSON.stringify({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(Date.now()) }));
            }
          }, 25000);
        }
      };

      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          if (msg.event === "phx_reply" && msg.topic === topic && msg.payload?.status === "ok") {
            syncRuntime.wsConnected = true;
            return;
          }
          if (msg.event === "broadcast" && msg.payload?.event === "trip_bump") {
            const remoteV = Number(msg.payload?.payload?.v || 0);
            if (!syncCfg || remoteV > (syncCfg.version || 0)) {
              pullFromCloud({ silent: false });
            }
          }
        } catch {}
      };

      ws.onclose = () => { syncRuntime.wsConnected = false; };
      ws.onerror = () => { syncRuntime.wsConnected = false; };
    } catch {}
  }

  function applyRemoteState(remote, { silent = false } = {}) {
    if (!remote || !remote.payload || !Array.isArray(remote.payload.trips) || remote.payload.trips.length === 0) return;
    const prevTripId = state.activeTripId;
    const normalizedTrips = remote.payload.trips.map(normalizeTrip);
    const keepActive = normalizedTrips.some((t) => t.id === prevTripId)
      ? prevTripId
      : (normalizedTrips.some((t) => t.id === remote.payload.activeTripId) ? remote.payload.activeTripId : normalizedTrips[0].id);

    state = { activeTripId: keepActive, trips: normalizedTrips };
    saveLocalOnly(`已拉取 ${remote.updated_by || "对方"} 修改`);
    if (syncCfg) {
      syncCfg.version = remote.version;
      syncCfg.updatedBy = remote.updated_by || syncCfg.updatedBy;
      syncCfg.updatedAt = remote.updated_at || syncCfg.updatedAt;
      syncCfg.dirty = false;
      saveSyncCfg();
    }
    syncRuntime.status = "live";
    syncRuntime.conflictRemote = null;
    syncRuntime.queuedRemote = null;
    renderAll();
    updateSyncPill();
    if (!silent) showToast(`☁️ 已实时同步【${remote.updated_by || "对方"}】的最新改动`);
  }

  function scheduleCloudPush() {
    updateSyncPill();
    clearTimeout(syncRuntime.pushTimer);
    syncRuntime.pushTimer = setTimeout(() => {
      pushToCloud();
    }, 450);
  }

  async function pushToCloud({ force = false } = {}) {
    if (!syncCfg || !syncCfg.roomId || !syncCfg.pin) return;
    if (syncRuntime.inFlightPush) return;
    if (!force && syncRuntime.status === "conflict") return;

    syncRuntime.inFlightPush = true;
    syncRuntime.status = "syncing";
    updateSyncPill();

    try {
      const res = await callSupabaseRpc("push_room_state", {
        p_room_id: syncCfg.roomId,
        p_pin: syncCfg.pin,
        p_payload: state,
        p_expected_version: syncCfg.version || 0,
        p_actor: getActorName(),
        p_force: Boolean(force)
      });

      if (res && res.ok) {
        syncCfg.version = res.version;
        syncCfg.updatedBy = res.updated_by;
        syncCfg.updatedAt = res.updated_at;
        syncCfg.dirty = false;
        saveSyncCfg();
        syncRuntime.status = "live";
        syncRuntime.conflictRemote = null;
        sendWsSyncPing(res.version, res.updated_by);
        saveLocalOnly("已云端同步");
        if (force) showToast("☁️ 已将你当前这一版强制同步到云端");
      } else if (res && res.error === "VERSION_CONFLICT") {
        syncRuntime.status = "conflict";
        syncRuntime.conflictRemote = {
          version: res.version,
          updated_by: res.updated_by,
          updated_at: res.updated_at,
          payload: res.payload
        };
        showToast(`⚠️ ${res.updated_by || "对方"} 刚更新了云端数据，点顶部红色提醒处理冲突！`);
      } else if (res && (res.error === "PIN_INCORRECT" || res.error === "ROOM_NOT_FOUND")) {
        syncRuntime.status = "offline";
        showToast("云同步暗号失效或房间不存在，请点顶部同步按钮重新配对");
      }
    } catch {
      syncRuntime.status = "offline";
    } finally {
      syncRuntime.inFlightPush = false;
      updateSyncPill();
    }
  }

  async function pullFromCloud({ force = false, silent = false } = {}) {
    if (!syncCfg || !syncCfg.roomId || !syncCfg.pin) return;
    if (syncRuntime.inFlightPull) return;
    if (!force && syncCfg.dirty) {
      pushToCloud();
      return;
    }

    syncRuntime.inFlightPull = true;
    try {
      const res = await callSupabaseRpc("pull_room_state", {
        p_room_id: syncCfg.roomId,
        p_pin: syncCfg.pin,
        p_client_version: force ? 0 : (syncCfg.version || 0)
      });
      if (res && res.ok) {
        if (syncRuntime.status === "offline" || syncRuntime.status === "syncing") {
          syncRuntime.status = "live";
        }
        syncCfg.updatedBy = res.updated_by || syncCfg.updatedBy;
        syncCfg.updatedAt = res.updated_at || syncCfg.updatedAt;
        if (res.changed && res.payload) {
          const modalOpen = modalOverlay && !modalOverlay.classList.contains("hidden");
          if (modalOpen && !force) {
            syncRuntime.queuedRemote = res;
            showToast(`☁️ ${res.updated_by || "对方"} 刚更新了行程，关闭当前弹窗后自动刷新`);
          } else {
            applyRemoteState(res, { silent });
          }
        } else {
          syncRuntime.status = "live";
          saveSyncCfg();
          updateSyncPill();
          if (!silent && force) showToast("☁️ 当前已经是最新版本了");
        }
      } else if (res && res.error === "PIN_INCORRECT") {
        syncRuntime.status = "offline";
        updateSyncPill();
        if (!silent) showToast("同步暗号不正确，请点击顶部云同步按钮重新核对");
      }
    } catch {
      syncRuntime.status = "offline";
      updateSyncPill();
    } finally {
      syncRuntime.inFlightPull = false;
    }
  }

  function handleMagicSyncHash() {
    try {
      if (typeof location === "undefined" || !location.hash || !location.hash.startsWith("#sync=")) return false;
      const raw = location.hash.slice("#sync=".length).trim();
      if (!raw) return false;
      const parsed = decodeSyncToken(raw);
      if (parsed && parsed.r && parsed.p) {
        syncCfg = {
          roomId: String(parsed.r).trim().toLowerCase(),
          pin: String(parsed.p).trim(),
          identity: parsed.u === "A" ? "A" : "B",
          version: 0,
          updatedBy: "",
          updatedAt: "",
          dirty: false
        };
        saveSyncCfg();
        syncRuntime.status = "syncing";
        if (typeof history !== "undefined" && typeof history.replaceState === "function") {
          history.replaceState(null, "", location.pathname + location.search);
        }
        return true;
      }
    } catch (e) {
      console.warn("解析同步直达链接失败", e);
    }
    return false;
  }

  function openCloudSyncModal() {
    const trip = currentTrip();
    const pA = (trip && trip.partnerA) || "天豪";
    const pB = (trip && trip.partnerB) || "紫薇";

    if (syncCfg && syncCfg.roomId && syncCfg.pin) {
      const role = syncCfg.identity === "B" ? "B" : "A";
      const partnerRole = role === "A" ? "B" : "A";
      const partnerName = partnerRole === "A" ? pA : pB;
      const shareBase = typeof location !== "undefined" && /^https?:/.test(location.protocol)
        ? `${location.origin}${location.pathname}`
        : "https://1314abc123.github.io/hangzhou-couple-trip/";
      const magicLink = `${shareBase}#sync=${encodeSyncToken({ r: syncCfg.roomId, p: syncCfg.pin, u: partnerRole })}`;

      const conflict = syncRuntime.conflictRemote;
      openModal("☁️ 双人云端实时同步控制台", `
        <div class="form-grid">
          <div class="sync-status-card span-2 ${conflict ? "is-conflict" : ""}">
            ${conflict ? `
              <strong>⚠️ 检测到【${escapeHtml(conflict.updated_by || "对方")}】刚刚提交了云端版本 v${conflict.version}</strong>
              <span class="muted-text">你这边也有未推送的本地修改（本地基于 v${syncCfg.version}）。请选择以哪一版为准：</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <button id="btnSyncPullResolve" class="btn btn-primary btn-sm" type="button">⬇️ 拉取 ${escapeHtml(conflict.updated_by || "对方")} 的最新版</button>
                <button id="btnSyncPushForce" class="btn btn-dark btn-sm" type="button">⬆️ 以我当前这版覆盖云端</button>
              </div>
            ` : `
              <strong>✅ 已连接云端双人房间：${escapeHtml(syncCfg.roomId)}</strong>
              <span class="muted-text">当前云端版本 v${syncCfg.version || 1} · 最近修改：${escapeHtml(syncCfg.updatedBy || "暂无")}（${formatSyncTime(syncCfg.updatedAt)}） · 网络：${syncRuntime.wsConnected ? "⚡ WebSocket 秒级推送已就绪" : "🔄 自动定时同步中"}</span>
            `}
          </div>

          <div class="form-field span-2">
            <label>这台设备目前是谁在使用？（修改后对方能看到谁改的）</label>
            <div class="sync-role-group">
              <button class="sync-role-btn ${role === "A" ? "active" : ""}" data-set-sync-role="A" type="button">🧑 我是 ${escapeHtml(pA)}</button>
              <button class="sync-role-btn ${role === "B" ? "active" : ""}" data-set-sync-role="B" type="button">👧 我是 ${escapeHtml(pB)}</button>
            </div>
          </div>

          <div class="sync-share-box span-2">
            <strong style="font-size:13.5px;">📲 发给 ${escapeHtml(partnerName)} 的一键免密同步链接</strong>
            <span class="muted-text">把下面链接发微信给 ${escapeHtml(partnerName)}，TA点开就能直接连上同一个房间实时互看互改，不用再输暗号！</span>
            <input id="syncMagicUrlPreview" type="text" readonly value="${escapeHtml(magicLink)}" />
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button id="btnCopySyncLink" class="btn btn-dark btn-sm" type="button">📋 一键复制链接发微信</button>
            </div>
          </div>

          <div class="modal-footer span-2" style="justify-content:space-between;">
            <button id="btnSyncDisconnect" class="btn btn-ghost btn-sm text-danger" type="button">🔌 退出此房间同步</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button id="btnSyncManualPull" class="btn btn-outline btn-sm" type="button">🔄 立即拉取最新</button>
              <button id="btnSyncManualPush" class="btn btn-dark btn-sm" type="button">⬆️ 立即上传我这版</button>
              <button id="btnSyncClose" class="btn btn-outline btn-sm" type="button">完成</button>
            </div>
          </div>
        </div>
      `, (body) => {
        body.querySelector("#btnSyncClose").onclick = closeModal;

        const pullResolve = body.querySelector("#btnSyncPullResolve");
        if (pullResolve) {
          pullResolve.onclick = () => {
            const c = syncRuntime.conflictRemote;
            if (c) applyRemoteState(c);
            closeModal();
          };
        }
        const pushForce = body.querySelector("#btnSyncPushForce");
        if (pushForce) {
          pushForce.onclick = async () => {
            await pushToCloud({ force: true });
            closeModal();
          };
        }

        body.querySelectorAll("[data-set-sync-role]").forEach((btn) => {
          btn.onclick = () => {
            syncCfg.identity = btn.dataset.setSyncRole;
            saveSyncCfg();
            updateSyncPill();
            openCloudSyncModal();
            showToast(`当前设备已切换为：${getActorName()}`);
          };
        });

        body.querySelector("#btnCopySyncLink").onclick = () => {
          const inp = body.querySelector("#syncMagicUrlPreview");
          const url = inp.value;
          if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(() => showToast(`已复制！发微信给${partnerName}点开即可秒连`)).catch(() => {
              inp.select();
              document.execCommand("copy");
              showToast(`已复制！发微信给${partnerName}点开即可秒连`);
            });
          } else {
            inp.select();
            document.execCommand("copy");
            showToast(`已复制！发微信给${partnerName}点开即可秒连`);
          }
        };

        body.querySelector("#btnSyncManualPull").onclick = async () => {
          await pullFromCloud({ force: true, silent: false });
          openCloudSyncModal();
        };
        body.querySelector("#btnSyncManualPush").onclick = async () => {
          await pushToCloud({ force: true });
          openCloudSyncModal();
        };
        body.querySelector("#btnSyncDisconnect").onclick = () => {
          disconnectSyncWebSocket();
          syncCfg = null;
          syncRuntime.status = "idle";
          syncRuntime.conflictRemote = null;
          saveSyncCfg();
          updateSyncPill();
          closeModal();
          showToast("已断开云同步（本地数据已完整保留）");
        };
      });
      return;
    }

    let pickedRole = "A";
    openModal("☁️ 开启双人云端实时同步", `
      <form id="cloudSyncSetupForm" class="form-grid">
        <div class="sync-status-card span-2">
          <strong>🌟 一次配对，天豪 &amp; 紫薇手机电脑实时互通</strong>
          <span class="muted-text">使用你的专属加密云库：任何一方改动路线、预约或账本，几秒内自动推到对方屏幕上。只有填对房间号与暗号才能读写数据。</span>
        </div>

        <div class="form-field span-2">
          <label>1. 请选择这台设备是谁在用？</label>
          <div class="sync-role-group">
            <button class="sync-role-btn active" data-pick-role="A" type="button">🧑 我是 ${escapeHtml(pA)}</button>
            <button class="sync-role-btn" data-pick-role="B" type="button">👧 我是 ${escapeHtml(pB)}</button>
          </div>
        </div>

        <div class="form-field">
          <label>2. 双人房间号（英文/数字，3位以上）*</label>
          <input name="roomId" type="text" value="tianhao-ziwei" minlength="3" maxlength="64" required placeholder="例如：tianhao-ziwei" />
        </div>

        <div class="form-field">
          <label>3. 访问暗号（4~20位密码）*</label>
          <div class="sync-input-row">
            <input id="syncPinInput" name="pin" type="password" minlength="4" maxlength="64" required placeholder="比如你们约定的纪念日" />
            <button id="btnToggleSyncPin" class="btn btn-outline btn-xs" type="button">显隐</button>
          </div>
        </div>

        <div id="syncSetupResult" class="span-2"></div>

        <div class="modal-footer span-2">
          <button id="btnCancelSyncSetup" class="btn btn-outline" type="button">取消</button>
          <button id="btnSubmitSyncSetup" class="btn btn-primary" type="submit">🚀 创建 / 加入双人房间</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelSyncSetup").onclick = closeModal;
      body.querySelectorAll("[data-pick-role]").forEach((btn) => {
        btn.onclick = () => {
          pickedRole = btn.dataset.pickRole;
          body.querySelectorAll("[data-pick-role]").forEach((b) => b.classList.toggle("active", b === btn));
        };
      });
      body.querySelector("#btnToggleSyncPin").onclick = () => {
        const inp = body.querySelector("#syncPinInput");
        inp.type = inp.type === "password" ? "text" : "password";
      };

      body.querySelector("#cloudSyncSetupForm").onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const roomId = String(fd.get("roomId") || "").trim().toLowerCase();
        const pin = String(fd.get("pin") || "").trim();
        const submitBtn = body.querySelector("#btnSubmitSyncSetup");
        const resultEl = body.querySelector("#syncSetupResult");

        submitBtn.disabled = true;
        submitBtn.textContent = "⏳ 正在连接东京云库...";
        resultEl.innerHTML = "";

        try {
          const actor = pickedRole === "B" ? pB : pA;
          const res = await callSupabaseRpc("join_or_create_room", {
            p_room_id: roomId,
            p_pin: pin,
            p_initial_payload: state,
            p_actor: actor
          });

          if (!res || !res.ok) {
            const errMsg = res?.error === "PIN_INCORRECT"
              ? "暗号不对！如果对方已经先建了这个房间，请核对同样的暗号；或者换一个新房间号。"
              : `连接失败（${res?.error || "参数无效"}），房间号需≥3位，暗号需≥4位。`;
            resultEl.innerHTML = `<div class="sync-status-card is-conflict"><strong>❌ ${escapeHtml(errMsg)}</strong></div>`;
            submitBtn.disabled = false;
            submitBtn.textContent = "🚀 创建 / 加入双人房间";
            return;
          }

          if (res.created) {
            syncCfg = {
              roomId,
              pin,
              identity: pickedRole,
              version: res.version,
              updatedBy: res.updated_by,
              updatedAt: res.updated_at,
              dirty: false
            };
            saveSyncCfg();
            syncRuntime.status = "live";
            connectSyncChannels();
            updateSyncPill();
            openCloudSyncModal();
            showToast("🎉 已建好双人同步房间！快点下方按钮复制链接发微信给对方");
            return;
          }

          // 房间已存在：让用户确认用云端覆盖本地还是本地覆盖云端
          submitBtn.disabled = false;
          submitBtn.textContent = "🚀 创建 / 加入双人房间";
          resultEl.innerHTML = `
            <div class="sync-status-card">
              <strong>☁️ 发现云端已有【${escapeHtml(res.updated_by || "对方")}】的行程（版本 v${res.version}，${formatSyncTime(res.updated_at)}）</strong>
              <span class="muted-text">为了避免误覆盖，请选一下初始同步方向：</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <button id="btnJoinPullCloud" class="btn btn-primary btn-sm" type="button">⬇️ 拉取云端最新版覆盖我本地（推荐加入方）</button>
                <button id="btnJoinPushLocal" class="btn btn-dark btn-sm" type="button">⬆️ 用我当前页面覆盖云端</button>
              </div>
            </div>
          `;

          resultEl.querySelector("#btnJoinPullCloud").onclick = () => {
            syncCfg = { roomId, pin, identity: pickedRole, version: res.version, updatedBy: res.updated_by, updatedAt: res.updated_at, dirty: false };
            saveSyncCfg();
            applyRemoteState(res, { silent: true });
            connectSyncChannels();
            openCloudSyncModal();
            showToast("☁️ 已拉取云端最新行程，实时双人同步已开启！");
          };

          resultEl.querySelector("#btnJoinPushLocal").onclick = async () => {
            syncCfg = { roomId, pin, identity: pickedRole, version: res.version, updatedBy: res.updated_by, updatedAt: res.updated_at, dirty: true };
            saveSyncCfg();
            await pushToCloud({ force: true });
            connectSyncChannels();
            openCloudSyncModal();
          };
        } catch {
          resultEl.innerHTML = `<div class="sync-status-card is-conflict"><strong>⚠️ 暂时连不上云端服务器，请检查当前网络后重试。</strong></div>`;
          submitBtn.disabled = false;
          submitBtn.textContent = "🚀 创建 / 加入双人房间";
        }
      };
    });
  }

  function currentTrip() {
    return state.trips.find((t) => t.id === state.activeTripId) || state.trips[0];
  }

  function showToast(msg, undoFn = null) {
    const toast = document.getElementById("toast");
    const msgEl = document.getElementById("toastMsg");
    const undoBtn = document.getElementById("toastUndo");

    msgEl.textContent = msg;
    lastUndo = typeof undoFn === "function" ? undoFn : null;
    undoBtn.classList.toggle("hidden", !lastUndo);
    toast.classList.remove("hidden");

    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add("hidden");
      lastUndo = null;
    }, lastUndo ? 5000 : 2500);
  }

  document.getElementById("toastUndo").addEventListener("click", () => {
    if (!lastUndo) return;
    const fn = lastUndo;
    lastUndo = null;
    document.getElementById("toast").classList.add("hidden");
    fn();
    saveState("已撤销删除");
    renderAll();
    showToast("已恢复刚才删除的内容");
  });

  function cycleItem(arr, current) {
    const idx = arr.indexOf(current);
    return arr[(idx + 1) % arr.length];
  }

  function calcTripDaysCount(trip) {
    if (!trip.startDate || !trip.endDate) return trip.days.length || 1;
    const s = new Date(trip.startDate);
    const e = new Date(trip.endDate);
    const diff = Math.round((e - s) / 86400000) + 1;
    return diff > 0 ? diff : (trip.days.length || 1);
  }

  function calcCountdownInfo(trip) {
    if (!trip.startDate) return { big: "待定", sub: "点击右上角设日期" };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(trip.startDate);
    start.setHours(0, 0, 0, 0);
    const diff = Math.round((start - today) / 86400000);
    if (diff > 0) return { big: `${diff} 天`, sub: `距离 ${trip.startDate} 出发` };
    if (diff === 0) return { big: "TODAY", sub: "今天出发！祝旅途甜蜜 🎉" };
    return { big: "已启程", sub: `${trip.startDate} ~ ${trip.endDate || ""}` };
  }

  function formatShortDate(dateStr, fallback) {
    if (!dateStr) return fallback || "-";
    const parts = dateStr.split("-");
    return parts.length === 3 ? `${parts[1]}/${parts[2]}` : dateStr;
  }

  function formatAmapUrl(query) {
    return `https://ditu.amap.com/search?query=${encodeURIComponent(query)}`;
  }

  // ==================== 弹窗工具 ====================
  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  function openModal(title, html, onMount) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalOverlay.classList.remove("hidden");
    if (onMount) onMount(modalBody);
  }

  function closeModal() {
    modalOverlay.classList.add("hidden");
    modalBody.innerHTML = "";
    if (syncRuntime.queuedRemote) {
      const pending = syncRuntime.queuedRemote;
      syncRuntime.queuedRemote = null;
      if (!syncCfg || !syncCfg.dirty) {
        applyRemoteState(pending, { silent: false });
      }
    }
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalOverlay.classList.contains("hidden")) closeModal();
  });

  // ==================== Web Mercator 地图投影与引擎 ====================
  function lngToWorldX(lng, zoom) {
    return ((lng + 180) / 360) * 256 * Math.pow(2, zoom);
  }

  function latToWorldY(lat, zoom) {
    const clamped = Math.max(-85, Math.min(85, lat));
    const sin = Math.sin((clamped * Math.PI) / 180);
    const y = 0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI);
    return y * 256 * Math.pow(2, zoom);
  }

  function worldXYToLatLng(wx, wy, zoom) {
    const worldSize = 256 * Math.pow(2, zoom);
    const lng = (wx / worldSize) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * wy) / worldSize;
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    return { lat, lng };
  }

  function getViewportSize() {
    const vp = document.getElementById("routeMapViewport");
    const w = vp && vp.clientWidth > 100 ? vp.clientWidth : 900;
    const h = vp && vp.clientHeight > 100 ? vp.clientHeight : 560;
    return { w, h };
  }

  function latLngToScreen(lat, lng) {
    const { w, h } = getViewportSize();
    const cx = lngToWorldX(mapState.centerLng, mapState.zoom);
    const cy = latToWorldY(mapState.centerLat, mapState.zoom);
    return {
      x: w / 2 + (lngToWorldX(lng, mapState.zoom) - cx),
      y: h / 2 + (latToWorldY(lat, mapState.zoom) - cy)
    };
  }

  function screenToLatLng(sx, sy) {
    const { w, h } = getViewportSize();
    const wx = lngToWorldX(mapState.centerLng, mapState.zoom) + (sx - w / 2);
    const wy = latToWorldY(mapState.centerLat, mapState.zoom) + (sy - h / 2);
    return worldXYToLatLng(wx, wy, mapState.zoom);
  }

  function fitMapToDay(trip, day) {
    const points = [];
    if (trip.hotelCoords) points.push(trip.hotelCoords);
    if (day && Array.isArray(day.stops)) {
      day.stops.forEach((s) => {
        if (typeof s.lat === "number" && typeof s.lng === "number") points.push({ lat: s.lat, lng: s.lng });
      });
    }
    if (points.length === 0) {
      mapState.centerLat = 30.265;
      mapState.centerLng = 120.155;
      mapState.zoom = 13.4;
      return;
    }
    const lats = points.map((p) => p.lat);
    const lngs = points.map((p) => p.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    mapState.centerLat = (minLat + maxLat) / 2 - 0.0025; // 给底部悬浮卡留一点视野
    mapState.centerLng = (minLng + maxLng) / 2;

    if (points.length === 1 || (maxLat - minLat < 0.002 && maxLng - minLng < 0.002)) {
      mapState.zoom = 14.8;
      return;
    }
    const { w, h } = getViewportSize();
    const padW = Math.max(240, w - 180);
    const padH = Math.max(180, h - 180);

    for (let z = 15.75; z >= 10.5; z -= 0.25) {
      const dx = Math.abs(lngToWorldX(maxLng, z) - lngToWorldX(minLng, z));
      const dy = Math.abs(latToWorldY(minLat, z) - latToWorldY(maxLat, z));
      if (dx <= padW && dy <= padH) {
        mapState.zoom = Number(z.toFixed(2));
        return;
      }
    }
    mapState.zoom = 11.5;
  }

  function renderMapTiles() {
    const layer = document.getElementById("mapTileLayer");
    if (!layer) return;
    if (mapState.style === "sketch") {
      layer.innerHTML = "";
      layer.style.display = "none";
      return;
    }
    layer.style.display = "block";

    const { w, h } = getViewportSize();
    // 优先选取不低于当前缩放级别的高清整数层级，杜绝低清瓦片被过度拉伸发虚
    const tileZ = Math.max(10, Math.min(18, Math.ceil(mapState.zoom - 0.25)));
    const scale = Math.pow(2, mapState.zoom - tileZ);
    const tilePx = 256 * scale;

    const cxWorld = lngToWorldX(mapState.centerLng, mapState.zoom);
    const cyWorld = latToWorldY(mapState.centerLat, mapState.zoom);
    const originX = cxWorld - w / 2;
    const originY = cyWorld - h / 2;

    const maxTile = Math.pow(2, tileZ) - 1;
    const txMin = Math.max(0, Math.floor(originX / tilePx) - 1);
    const txMax = Math.min(maxTile, Math.ceil((originX + w) / tilePx));
    const tyMin = Math.max(0, Math.floor(originY / tilePx) - 1);
    const tyMax = Math.min(maxTile, Math.ceil((originY + h) / tilePx));

    const styleTag = mapState.style === "sat" ? "sat" : "real";
    const needed = new Map();
    for (let tx = txMin; tx <= txMax; tx++) {
      for (let ty = tyMin; ty <= tyMax; ty++) {
        const srv = ((tx + ty) % 4) + 1;
        const baseSrc = styleTag === "sat"
          ? `https://wprd0${srv}.is.autonavi.com/appmaptile?lang=zh_cn&style=6&x=${tx}&y=${ty}&z=${tileZ}`
          : `https://wprd0${srv}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scl=2&style=7&x=${tx}&y=${ty}&z=${tileZ}`;
        const lblSrc = styleTag === "sat"
          ? `https://wprd0${srv}.is.autonavi.com/appmaptile?lang=zh_cn&style=8&x=${tx}&y=${ty}&z=${tileZ}`
          : `https://wprd0${srv}.is.autonavi.com/appmaptile?lang=zh_cn&style=8&ltype=4&x=${tx}&y=${ty}&z=${tileZ}`;
        needed.set(`${styleTag}_b_${tileZ}_${tx}_${ty}`, { tx, ty, src: baseSrc, zIndex: 1 });
        needed.set(`${styleTag}_l_${tileZ}_${tx}_${ty}`, { tx, ty, src: lblSrc, zIndex: 2 });
      }
    }

    // 复用已有瓦片节点减少闪烁
    const existing = new Map();
    [...layer.children].forEach((img) => {
      if (needed.has(img.dataset.key)) existing.set(img.dataset.key, img);
      else img.remove();
    });

    needed.forEach(({ tx, ty, src, zIndex }, key) => {
      const left = Math.round(tx * tilePx - originX);
      const top = Math.round(ty * tilePx - originY);
      const right = Math.round((tx + 1) * tilePx - originX);
      const bottom = Math.round((ty + 1) * tilePx - originY);
      let img = existing.get(key);
      if (!img) {
        img = document.createElement("img");
        img.className = "map-tile-img";
        img.dataset.key = key;
        img.alt = "";
        img.referrerPolicy = "no-referrer";
        img.src = src;
        img.onerror = () => { img.style.display = "none"; };
        layer.appendChild(img);
      }
      img.style.zIndex = String(zIndex);
      img.style.left = `${left}px`;
      img.style.top = `${top}px`;
      img.style.width = `${Math.max(1, right - left)}px`;
      img.style.height = `${Math.max(1, bottom - top)}px`;
    });
  }

  function renderSketchBaseSvg() {
    const svg = document.getElementById("mapSketchSvg");
    if (!svg) return;
    if (mapState.style !== "sketch") {
      svg.innerHTML = "";
      svg.style.display = "none";
      return;
    }
    svg.style.display = "block";
    const { w, h } = getViewportSize();
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

    const ptsToAttr = (arr) => arr.map(([la, ln]) => {
      const p = latLngToScreen(la, ln);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(" ");

    const lakeOpacity = 1;
    svg.innerHTML = `
      <g opacity="${lakeOpacity}">
        <rect width="${w}" height="${h}" fill="#FAF6EE" opacity="${mapState.style === "sketch" ? 1 : 0}" />
        <polygon points="${ptsToAttr(SKETCH_GEO.westLake)}" fill="#CFE9F5" stroke="#89C4DF" stroke-width="2" />
        <polygon points="${ptsToAttr(SKETCH_GEO.gushanIsland)}" fill="#E7F0DC" stroke="#A7C99B" stroke-width="1.5" />
        <polyline points="${ptsToAttr(SKETCH_GEO.baiCauseway)}" fill="none" stroke="#9AC296" stroke-width="4" stroke-linecap="round" />
        <polyline points="${ptsToAttr(SKETCH_GEO.suCauseway)}" fill="none" stroke="#9AC296" stroke-width="4" stroke-linecap="round" />
        <polyline points="${ptsToAttr(SKETCH_GEO.grandCanal)}" fill="none" stroke="#BCE0F0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <polyline points="${ptsToAttr(SKETCH_GEO.qiantangRiver)}" fill="none" stroke="#BEE3F3" stroke-width="18" stroke-linecap="round" />
        <polyline points="${ptsToAttr(SKETCH_GEO.metro3)}" fill="none" stroke="#F4B400" stroke-width="2" stroke-dasharray="4 4" opacity="0.7" />
        <polyline points="${ptsToAttr(SKETCH_GEO.metro1)}" fill="none" stroke="#E53935" stroke-width="2" stroke-dasharray="4 4" opacity="0.7" />
        ${mapState.style === "sketch" ? SKETCH_GEO.labels.map((lb) => {
          const p = latLngToScreen(lb.lat, lb.lng);
          return `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" font-size="${lb.kind === "water" ? 13 : 11}" font-weight="700" fill="${lb.kind === "water" ? "#4F8AA6" : "#8C8275"}">${escapeHtml(lb.text)}</text>`;
        }).join("") : ""}
      </g>
    `;
  }

  function modeShortTag(mode) {
    if (!mode) return "前往";
    if (mode.includes("步行")) return "🚶 步行";
    if (mode.includes("水上") || mode.includes("游船")) return "🚢 水巴";
    if (mode.includes("地铁")) return "🚇 地铁";
    if (mode.includes("打车")) return "🚕 打车";
    if (mode.includes("骑行")) return "🚲 骑行";
    return "🚗 交通";
  }

  function renderRouteSvgAndMarkers(trip, day) {
    const svg = document.getElementById("mapRouteSvg");
    const markerLayer = document.getElementById("mapMarkerLayer");
    if (!svg || !markerLayer) return;

    const { w, h } = getViewportSize();
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

    const hotel = trip.hotelCoords || { lat: 30.2718, lng: 120.1588 };
    const stops = day ? day.stops : [];

    // 拼接连线节点：酒店锚点 -> 站点1 -> 站点2 ...
    const chain = [{ isHotel: true, lat: hotel.lat, lng: hotel.lng }, ...stops];
    let pathsHtml = "";
    let segBadgesHtml = "";

    for (let i = 0; i < chain.length - 1; i++) {
      const a = chain[i];
      const b = chain[i + 1];
      const p1 = latLngToScreen(a.lat, a.lng);
      const p2 = latLngToScreen(b.lat, b.lng);

      // 计算轻微弯曲的控制点，避免来回折返路段重叠
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const curveOffset = Math.min(34, len * 0.16) * (i % 2 === 0 ? 1 : -1);
      const cx = (p1.x + p2.x) / 2 - (dy / len) * curveOffset;
      const cy = (p1.y + p2.y) / 2 + (dx / len) * curveOffset;

      const mode = b.transportMode || "";
      let stroke = "#1E7A74";
      let dash = "";
      if (mode.includes("步行")) {
        stroke = "#FF6B57";
        dash = 'stroke-dasharray="7 6"';
      } else if (mode.includes("水上") || mode.includes("游船")) {
        stroke = "#0284C7";
        dash = 'stroke-dasharray="10 4"';
      } else if (a.isHotel) {
        stroke = "#6B7280";
        dash = 'stroke-dasharray="5 5"';
      }

      pathsHtml += `
        <path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
          fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round" opacity="0.85" />
        <path d="M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
          fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" ${dash} marker-end="url(#arrowHead)" />
      `;

      if (len > 95) {
        const mx = 0.25 * p1.x + 0.5 * cx + 0.25 * p2.x;
        const my = 0.25 * p1.y + 0.5 * cy + 0.25 * p2.y;
        const segText = `${modeShortTag(mode)}${b.durationMin ? ` ${b.durationMin}m` : ""}`;
        segBadgesHtml += `<div class="map-seg-badge" style="left:${mx.toFixed(1)}px;top:${my.toFixed(1)}px;">${escapeHtml(segText)}</div>`;
      }
    }

    svg.innerHTML = `
      <defs>
        <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 1 L 7 4 L 0 7 z" fill="#1E7A74" opacity="0.9" />
        </marker>
      </defs>
      ${pathsHtml}
    `;

    const hotelPos = latLngToScreen(hotel.lat, hotel.lng);
    const hasNearbyStop = stops.some((st) => {
      const sp = latLngToScreen(st.lat, st.lng);
      return Math.hypot(hotelPos.x - sp.x, hotelPos.y - sp.y) < 110;
    });
    const hotelPinHtml = `
      <div class="map-pin map-pin-hotel ${hasNearbyStop ? "is-staggered" : ""}" data-pin-hotel="1" style="left:${hotelPos.x.toFixed(1)}px;top:${hotelPos.y.toFixed(1)}px;" title="点击聚焦酒店据点">
        <div class="map-pin-bubble">🏨 住</div>
        <div class="map-pin-stem"></div>
        <span class="map-pin-label">环城西路92号</span>
      </div>
    `;

    const stopPinsHtml = stops.map((st, idx) => {
      const pos = latLngToScreen(st.lat, st.lng);
      const isSelected = idx === mapState.selectedStopIdx;
      const shortName = st.name.split("→")[0].split("（")[0].trim();
      return `
        <div class="map-pin ${st.done ? "is-done" : ""} ${isSelected ? "is-selected" : ""}"
          data-pin-stop="${idx}" style="left:${pos.x.toFixed(1)}px;top:${pos.y.toFixed(1)}px;">
          <div class="map-pin-bubble">${st.done ? "✓" : idx + 1}${st.planBActive ? " ⚡" : ""}</div>
          <div class="map-pin-stem"></div>
          <span class="map-pin-label">${escapeHtml(shortName)}</span>
        </div>
      `;
    }).join("");

    markerLayer.innerHTML = segBadgesHtml + hotelPinHtml + stopPinsHtml;
    document.getElementById("mapZoomBadge").textContent = `${mapState.zoom.toFixed(1)}x`;
  }

  function renderMapInspector(trip, day) {
    const card = document.getElementById("mapInspectorCard");
    if (!card) return;
    if (!day || day.stops.length === 0 || mapState.selectedStopIdx === null || mapState.selectedStopIdx < 0 || mapState.selectedStopIdx >= day.stops.length) {
      card.classList.add("hidden");
      card.innerHTML = "";
      return;
    }
    const idx = mapState.selectedStopIdx;
    const st = day.stops[idx];
    const mapQuery = `${trip.destination || ""} ${st.name}`;

    card.classList.remove("hidden");
    card.innerHTML = `
      <div class="inspector-top">
        <div>
          <span class="badge badge-amber">第 ${idx + 1} / ${day.stops.length} 站 · ${escapeHtml(st.time || "时间待定")}</span>
          <h3 class="inspector-title">${escapeHtml(st.name)}</h3>
        </div>
        <div class="row-actions">
          <button class="btn-icon" data-insp-nav="${idx - 1}" type="button" ${idx === 0 ? "disabled" : ""} title="上一站">◀</button>
          <button class="btn-icon" data-insp-nav="${idx + 1}" type="button" ${idx === day.stops.length - 1 ? "disabled" : ""} title="下一站">▶</button>
          <button class="btn-icon" id="btnCloseInspector" type="button" title="收起卡片">✕</button>
        </div>
      </div>

      <div class="inspector-badges">
        <span class="badge badge-teal">${escapeHtml(st.category)}</span>
        <span class="badge badge-soft">${escapeHtml(st.transportMode)} · ${Number(st.distanceKm || 0)}km · 约${Number(st.durationMin || 0)}分钟</span>
        ${Number(st.estCost) > 0 ? `<span class="badge badge-soft">预估 ¥${Number(st.estCost)}</span>` : ""}
        ${st.planBActive ? `<span class="badge badge-danger">⚡ Plan B 执行中</span>` : ""}
      </div>

      <div class="inspector-meta">
        ${st.transitNote ? `<div class="inspector-pill-line"><strong>🅿️ 接驳路线：</strong>${escapeHtml(st.transitNote)}</div>` : ""}
        ${st.roadType ? `<div class="inspector-pill-line"><strong>🛣️ 路型路况：</strong>${escapeHtml(st.roadType)}</div>` : ""}
        ${st.bookingNeed && st.bookingNeed !== "无需预约" ? `<div class="inspector-pill-line"><strong>🎫 预约要求：</strong>${escapeHtml(st.bookingNeed)}</div>` : ""}
        ${st.planB ? `<div class="inspector-pill-line ${st.planBActive ? "is-planb" : ""}"><strong>🌧️ ${st.planBActive ? "当前启用 Plan B：" : "Plan B 备选："}</strong>${escapeHtml(st.planB)}</div>` : ""}
        ${st.coupleTip ? `<div class="inspector-pill-line"><strong>💕 双人贴士：</strong>${escapeHtml(st.coupleTip)}</div>` : ""}
      </div>

      <div class="inspector-actions">
        <button class="btn ${st.done ? "btn-teal-soft" : "btn-primary"} btn-sm" data-act="toggle-stop" data-idx="${idx}" type="button">${st.done ? "✓ 已打卡" : "✓ 打卡"}</button>
        <button class="btn btn-dark btn-sm" data-act="edit-stop" data-idx="${idx}" type="button">✏️ 编辑</button>
        ${st.planB ? `<button class="btn ${st.planBActive ? "btn-teal-soft" : "btn-outline"} btn-sm" data-act="toggle-planb" data-idx="${idx}" type="button">${st.planBActive ? "切回主方案" : "⚡ Plan B"}</button>` : ""}
        ${trip.days.length > 1 ? `<button class="btn btn-outline btn-sm" data-act="move-stop" data-idx="${idx}" type="button">↪ 换天</button>` : ""}
        <a class="btn btn-dark btn-sm" href="${formatAmapUrl(mapQuery)}" target="_blank" rel="noopener">高德导航 ↗</a>
        <button class="btn btn-ghost btn-sm text-danger" data-act="del-stop" data-idx="${idx}" type="button">删</button>
      </div>
    `;
  }

  function renderMetroStrip(trip, day) {
    const strip = document.getElementById("mapMetroStrip");
    if (!strip) return;
    const hotelHtml = `
      <button class="metro-node" data-strip-hotel="1" type="button">
        <span class="metro-node-num">🏨</span>
        <span>${escapeHtml((trip.hotelBase || "酒店").replace("杭州市拱墅区", ""))}</span>
      </button>
    `;
    if (!day || day.stops.length === 0) {
      strip.innerHTML = hotelHtml + `<span class="muted-text">这一天还没有站点，点击右上角“+ 加一站”添加吧！</span>`;
      return;
    }
    const nodes = day.stops.map((st, idx) => {
      const shortName = st.name.split("→")[0].split("（")[0].trim();
      const isSelected = idx === mapState.selectedStopIdx;
      return `
        <span class="metro-arrow">──</span>
        <button class="metro-node ${isSelected ? "active" : ""} ${st.done ? "is-done" : ""}" data-strip-stop="${idx}" type="button">
          <span class="metro-node-num">${st.done ? "✓" : idx + 1}</span>
          <span>${escapeHtml(shortName)}</span>
        </button>
      `;
    }).join("");
    strip.innerHTML = hotelHtml + nodes;
  }

  function renderMapOnly() {
    const trip = currentTrip();
    const day = trip?.days[activeDayIndex];
    if (!trip) return;
    renderMapTiles();
    renderSketchBaseSvg();
    renderRouteSvgAndMarkers(trip, day);
    renderMapInspector(trip, day);
    renderMetroStrip(trip, day);
  }

  function focusStopOnMap(idx) {
    const trip = currentTrip();
    const day = trip?.days[activeDayIndex];
    if (!day || !day.stops[idx]) return;
    mapState.selectedStopIdx = idx;
    mapState.centerLat = day.stops[idx].lat - 0.0012;
    mapState.centerLng = day.stops[idx].lng;
    if (mapState.zoom < 13.8) mapState.zoom = 14.4;
    renderMapOnly();
  }

  // ==================== 渲染总入口 ====================
  function renderAll() {
    const trip = currentTrip();
    if (!trip) return;
    if (activeDayIndex >= trip.days.length) activeDayIndex = Math.max(0, trip.days.length - 1);

    renderHeader(trip);
    renderSidebarTips(trip);
    renderOverview(trip);
    renderRoutes(trip);
    renderBookings(trip);
    renderFoodShop(trip);
    renderBudget(trip);
    renderPacking(trip);
    renderChecklist(trip);
  }

  function renderHeader(trip) {
    const selector = document.getElementById("tripSelector");
    selector.innerHTML = state.trips
      .map((t) => `<option value="${escapeHtml(t.id)}" ${t.id === trip.id ? "selected" : ""}>${escapeHtml(t.title)}</option>`)
      .join("");

    const totalDays = calcTripDaysCount(trip);
    const nights = Math.max(0, totalDays - 1);
    document.getElementById("headerMeta").textContent =
      `${trip.destination || "目的地未填"} · ${trip.hotelBase ? `住 ${trip.hotelBase}` : trip.style}`;

    document.getElementById("statDays").textContent = `${totalDays}天${nights}晚`;

    const allStops = trip.days.flatMap((d) => d.stops);
    const doneStops = allStops.filter((s) => s.done).length;
    document.getElementById("statProgress").textContent = `${doneStops}/${allStops.length}站`;

    const spent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    document.getElementById("statBudget").textContent = `¥${spent.toLocaleString()}`;

    const packTotal = trip.packing.length;
    const packDone = trip.packing.filter((p) => p.checked).length;
    document.getElementById("statPacking").textContent = `${packTotal ? Math.round((packDone / packTotal) * 100) : 0}%`;

    // 同步筛选下拉中的双方名字
    const packFilter = document.getElementById("packingOwnerFilter");
    if (packFilter) {
      const pA = trip.partnerA || "天豪";
      const pB = trip.partnerB || "紫薇";
      const optA = packFilter.querySelector('option[value="A"]');
      const optB = packFilter.querySelector('option[value="B"]');
      if (optA) optA.textContent = `${pA}负责带`;
      if (optB) optB.textContent = `${pB}负责带`;
    }
  }

  function renderSidebarTips(trip) {
    const tips = trip.tips && trip.tips.length > 0 ? trip.tips : DEFAULT_TIPS;
    if (tipIndex >= tips.length) tipIndex = 0;
    document.getElementById("coupleTipText").textContent = tips[tipIndex];
  }

  // 1. 渲染年轻化 Bento 行程总览
  function renderOverview(trip) {
    const pA = trip.partnerA || "天豪";
    const pB = trip.partnerB || "紫薇";
    const totalDays = calcTripDaysCount(trip);
    const nights = Math.max(0, totalDays - 1);

    document.getElementById("ovHeroDestinationBadge").textContent = `📍 ${trip.destination || "待定目的地"}`;
    document.getElementById("ovHeroStyleBadge").textContent = `✨ ${trip.style || "慢游度假"}`;
    document.getElementById("ovHeroTitle").textContent = trip.title;
    document.getElementById("ovHeroStartLabel").textContent = formatShortDate(trip.startDate, "出发日");
    document.getElementById("ovHeroEndLabel").textContent = formatShortDate(trip.endDate, "返程日");
    document.getElementById("ovHeroSpanBadge").textContent = `✈️ ${totalDays}天${nights}晚`;
    document.getElementById("ovBadgeA").textContent = `🧑 ${pA}`;
    document.getElementById("ovBadgeB").textContent = `👧 ${pB}`;
    document.getElementById("ovHeroHotelText").textContent = trip.hotelBase || "点击右上角修改添加酒店位置";

    const hotelLink = document.getElementById("ovHotelMapLink");
    if (trip.hotelBase) {
      hotelLink.href = formatAmapUrl(trip.hotelBase);
      hotelLink.style.display = "inline";
    } else {
      hotelLink.style.display = "none";
    }

    const cd = calcCountdownInfo(trip);
    document.getElementById("ovHeroCountdown").textContent = cd.big;
    document.getElementById("ovHeroCountdownSub").textContent = cd.sub;

    // Bento 1: 路线脉搏
    const totalStops = trip.days.reduce((sum, d) => sum + d.stops.length, 0);
    const doneStops = trip.days.reduce((sum, d) => sum + d.stops.filter((s) => s.done).length, 0);
    document.getElementById("ovBentoStops").textContent = `${totalStops} 站 · ${trip.days.length} 天`;
    document.getElementById("ovBentoStopsSub").textContent = `已打卡 ${doneStops} 站 · 点击下方直接查看当天线路图`;
    document.getElementById("ovBentoDayChips").innerHTML = trip.days.map((d, idx) => `
      <button class="mini-chip" data-jump-day="${idx}" type="button">${escapeHtml(d.label.split("·")[0].trim())} (${d.stops.length})</button>
    `).join("");

    // Bento 2: 预算进度
    const limit = Number(trip.budgetLimit || 0);
    const spent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const remaining = limit - spent;
    const pct = limit > 0 ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
    const remEl = document.getElementById("ovMetricRemaining");
    remEl.textContent = `余 ¥${remaining.toLocaleString()}`;
    remEl.style.color = remaining < 0 ? "var(--danger)" : "var(--teal)";
    document.getElementById("ovBentoBudgetSub").textContent = `目标 ¥${limit.toLocaleString()} · 已记 ¥${spent.toLocaleString()} (${pct}%)`;
    document.getElementById("ovBentoBudgetBar").style.width = `${pct}%`;

    // Bento 3: 天气穿搭
    document.getElementById("ovBentoWeather").textContent = trip.weather || "点击右上角添加当地天气与穿搭建议";

    // Bento 4: 预约 & 准备提醒
    const pendingRes = trip.reservations.filter((r) => r.status !== "已预约" && r.status !== "无需预约").length;
    const packDone = trip.packing.filter((p) => p.checked).length;
    const todoDone = trip.todos.filter((t) => t.done).length;
    document.getElementById("ovBentoAlarms").innerHTML = `
      <button class="mini-chip" data-goto-tab="bookings" type="button">🎫 待预约 ${pendingRes} 项</button>
      <button class="mini-chip" data-goto-tab="packing" type="button">🎒 行李 ${packDone}/${trip.packing.length}</button>
      <button class="mini-chip" data-goto-tab="checklist" type="button">✅ 待办 ${todoDone}/${trip.todos.length}</button>
      <button class="mini-chip" data-goto-tab="foodshop" type="button">🍜 探店 ${trip.foods.length} 家</button>
    `;

    // Bento 5: 偏好与应急
    document.getElementById("ovBentoPrefs").textContent = trip.preferences || "点击右上角写下双方的忌口、作息习惯与游玩节奏";
    document.getElementById("ovBentoEmergency").textContent = trip.emergency || "点击右上角补填酒店前台电话、紧急联系人与走散汇合点";

    // Bento 6: 体检芯片
    const checks = [
      { ok: Boolean(trip.destination && trip.startDate && trip.hotelBase), text: "目的地、日期与酒店据点", tab: "overview" },
      { ok: totalStops > 0, text: `路线节点 ${totalStops} 站`, tab: "routes" },
      { ok: trip.days.some((d) => d.stops.some((s) => s.planB)), text: "已备雨天/排队 Plan B", tab: "routes" },
      { ok: pendingRes === 0 && trip.reservations.length > 0, text: pendingRes === 0 ? "景区预约已搞定" : `${pendingRes} 项景区待预约`, tab: "bookings" },
      { ok: trip.transports.length > 0 && trip.stays.length > 0, text: `交通${trip.transports.length}程 / 住宿${trip.stays.length}组`, tab: "bookings" },
      { ok: Boolean(trip.emergency), text: "应急联络与汇合点", tab: "overview" }
    ];
    document.getElementById("readinessList").innerHTML = checks.map((c) => `
      <li>
        <button class="readiness-chip ${c.ok ? "is-ok" : ""}" data-goto-tab="${c.tab}" type="button">
          <span>${c.ok ? "✅" : "⏳"}</span>
          <span>${escapeHtml(c.text)}</span>
        </button>
      </li>
    `).join("");
  }

  function openQuickProfileModal() {
    const trip = currentTrip();
    const styles = ["跨年仪式感", "慢游度假", "城市漫步", "美食打卡", "自然自驾", "纪念日浪漫", "特种兵高效"];
    openModal("修改行程封面、日期与双方信息", `
      <form id="profileModalForm" class="form-grid">
        <div class="form-field span-2">
          <label>行程标题 *</label>
          <input name="title" type="text" value="${escapeHtml(trip.title)}" required />
        </div>
        <div class="form-field">
          <label>目的地</label>
          <input name="destination" type="text" value="${escapeHtml(trip.destination)}" />
        </div>
        <div class="form-field">
          <label>出行主题风格</label>
          <select name="style">
            ${styles.map((s) => `<option value="${s}" ${trip.style === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label>抵达日期</label>
          <input name="startDate" type="date" value="${escapeHtml(trip.startDate)}" />
        </div>
        <div class="form-field">
          <label>离开日期</label>
          <input name="endDate" type="date" value="${escapeHtml(trip.endDate)}" />
        </div>
        <div class="form-field">
          <label>TA 的称呼 (A)</label>
          <input name="partnerA" type="text" value="${escapeHtml(trip.partnerA)}" />
        </div>
        <div class="form-field">
          <label>TA 的称呼 (B)</label>
          <input name="partnerB" type="text" value="${escapeHtml(trip.partnerB)}" />
        </div>
        <div class="form-field span-2">
          <label>🏨 住宿大本营 / 酒店地址</label>
          <input name="hotelBase" type="text" value="${escapeHtml(trip.hotelBase)}" placeholder="例如：杭州市拱墅区环城西路92号" />
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelProf">取消</button>
          <button type="submit" class="btn btn-primary">保存更新</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelProf").onclick = closeModal;
      body.querySelector("#profileModalForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        trip.title = fd.get("title").trim() || trip.title;
        trip.destination = fd.get("destination").trim();
        trip.style = fd.get("style");
        trip.startDate = fd.get("startDate");
        trip.endDate = fd.get("endDate");
        trip.partnerA = fd.get("partnerA").trim() || "天豪";
        trip.partnerB = fd.get("partnerB").trim() || "紫薇";
        trip.hotelBase = fd.get("hotelBase").trim();
        const matched = matchPresetCoords(trip.hotelBase);
        if (matched) trip.hotelCoords = matched;
        saveState();
        closeModal();
        renderAll();
        showToast("已更新行程封面与基础信息");
      };
    });
  }

  function openWeatherModal() {
    const trip = currentTrip();
    openModal("编辑当地天气与穿搭提示", `
      <form id="weatherForm" class="form-grid">
        <div class="form-field span-2">
          <label>天气预报与穿搭提醒</label>
          <textarea name="weather" rows="4" required>${escapeHtml(trip.weather)}</textarea>
        </div>
        <div class="modal-footer span-2">
          <button type="submit" class="btn btn-primary">保存</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#weatherForm").onsubmit = (e) => {
        e.preventDefault();
        trip.weather = e.target.weather.value.trim();
        saveState();
        closeModal();
        renderOverview(trip);
        showToast("已更新天气穿搭提示");
      };
    });
  }

  function openNotesModal() {
    const trip = currentTrip();
    openModal("编辑旅行偏好、忌口与应急备忘", `
      <form id="notesForm" class="form-grid">
        <div class="form-field span-2">
          <label>🍽️ 双方吃喝忌口 & 游玩节奏</label>
          <textarea name="preferences" rows="3">${escapeHtml(trip.preferences)}</textarea>
        </div>
        <div class="form-field span-2">
          <label>🆘 应急电话 & 走散汇合点备忘</label>
          <textarea name="emergency" rows="3">${escapeHtml(trip.emergency)}</textarea>
        </div>
        <div class="modal-footer span-2">
          <button type="submit" class="btn btn-primary">保存</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#notesForm").onsubmit = (e) => {
        e.preventDefault();
        trip.preferences = e.target.preferences.value.trim();
        trip.emergency = e.target.emergency.value.trim();
        saveState();
        closeModal();
        renderOverview(trip);
        showToast("已更新旅行偏好与应急信息");
      };
    });
  }

  // 2. 渲染每日路线（地图视图 + 备选列表视图）
  function renderRoutes(trip) {
    const dayTabsBar = document.getElementById("dayTabsBar");
    dayTabsBar.innerHTML = trip.days
      .map((d, idx) => `
        <button class="day-tab ${idx === activeDayIndex ? "active" : ""}" data-day-idx="${idx}" type="button">
          ${escapeHtml(d.label)} (${d.stops.length})
        </button>
      `)
      .join("");

    const day = trip.days[activeDayIndex];
    const summaryBar = document.getElementById("daySummaryBar");
    const mapSection = document.getElementById("routeMapSection");
    const timeline = document.getElementById("routeTimeline");

    document.getElementById("btnViewMap").classList.toggle("active", routeViewMode === "map");
    document.getElementById("btnViewList").classList.toggle("active", routeViewMode === "list");

    if (!day) {
      summaryBar.innerHTML = "";
      mapSection.classList.add("hidden");
      timeline.classList.remove("hidden");
      timeline.innerHTML = `<div class="empty-state">还没有日程，点击右上角“+ 加一天”开始规划吧！</div>`;
      return;
    }

    const totalDist = day.stops.reduce((s, st) => s + Number(st.distanceKm || 0), 0);
    const totalMin = day.stops.reduce((s, st) => s + Number(st.durationMin || 0), 0);
    const totalEst = day.stops.reduce((s, st) => s + Number(st.estCost || 0), 0);
    const doneCount = day.stops.filter((s) => s.done).length;

    summaryBar.innerHTML = `
      <div class="day-summary-top">
        <div class="day-summary-stats">
          <span>📅 <strong>${escapeHtml(day.date || "未设日期")}</strong></span>
          <span>📍 <strong>${day.stops.length} 站</strong>（已打卡 ${doneCount}）</span>
          <span>🚗 <strong>${totalDist.toFixed(1)} km</strong></span>
          <span>⏱️ <strong>约 ${totalMin} 分钟</strong></span>
          <span>💸 预估 <strong>¥${totalEst.toLocaleString()}</strong></span>
        </div>
        <div class="header-btn-group">
          <button class="btn btn-outline btn-xs" id="btnMoveDayLeft" type="button" ${activeDayIndex === 0 ? "disabled" : ""}>← 前移</button>
          <button class="btn btn-outline btn-xs" id="btnMoveDayRight" type="button" ${activeDayIndex === trip.days.length - 1 ? "disabled" : ""}>后移 →</button>
          <button class="btn btn-dark btn-xs" id="btnEditDay" type="button">编辑当天</button>
          ${trip.days.length > 1 ? `<button class="btn btn-ghost btn-xs text-danger" id="btnRemoveDay" type="button">删当天</button>` : ""}
        </div>
      </div>
      <div class="day-summary-note">
        <span>📝 ${escapeHtml(day.note || "可点击“编辑当天”添加今日重点提示")}</span>
        ${trip.hotelBase ? `<a class="inline-link" href="${formatAmapUrl(trip.hotelBase)}" target="_blank" rel="noopener">🏨 ${escapeHtml(trip.hotelBase)} ↗</a>` : ""}
      </div>
    `;

    document.getElementById("btnMoveDayLeft").onclick = () => {
      if (activeDayIndex <= 0) return;
      [trip.days[activeDayIndex - 1], trip.days[activeDayIndex]] = [trip.days[activeDayIndex], trip.days[activeDayIndex - 1]];
      activeDayIndex -= 1;
      saveState();
      renderAll();
    };
    document.getElementById("btnMoveDayRight").onclick = () => {
      if (activeDayIndex >= trip.days.length - 1) return;
      [trip.days[activeDayIndex + 1], trip.days[activeDayIndex]] = [trip.days[activeDayIndex], trip.days[activeDayIndex + 1]];
      activeDayIndex += 1;
      saveState();
      renderAll();
    };
    document.getElementById("btnEditDay").onclick = () => openDayModal(activeDayIndex);

    const removeDayBtn = document.getElementById("btnRemoveDay");
    if (removeDayBtn) {
      removeDayBtn.onclick = () => {
        const removedIndex = activeDayIndex;
        const removedDay = trip.days.splice(removedIndex, 1)[0];
        activeDayIndex = Math.max(0, removedIndex - 1);
        mapState.selectedStopIdx = 0;
        saveState();
        renderAll();
        showToast(`已删除“${removedDay.label}”`, () => {
          trip.days.splice(removedIndex, 0, removedDay);
          activeDayIndex = removedIndex;
        });
      };
    }

    if (routeViewMode === "map") {
      mapSection.classList.remove("hidden");
      timeline.classList.add("hidden");
      if (mapState.selectedStopIdx >= day.stops.length) {
        mapState.selectedStopIdx = day.stops.length > 0 ? 0 : null;
      }
      renderMapOnly();
    } else {
      mapSection.classList.add("hidden");
      timeline.classList.remove("hidden");
      if (day.stops.length === 0) {
        timeline.innerHTML = `<div class="empty-state">这一天还是空白画布～ 点击右上角“+ 加一站”开始规划吧！</div>`;
        return;
      }
      timeline.innerHTML = day.stops.map((st, idx) => {
        const mapQuery = `${trip.destination || ""} ${st.name}`;
        return `
          <article class="stop-card ${st.done ? "is-done" : ""}">
            <div class="stop-top">
              <div class="stop-title-group">
                <span class="stop-time">${escapeHtml(st.time || "时间待定")}</span>
                <h3 class="stop-name">${idx + 1}. ${escapeHtml(st.name)}</h3>
                <span class="badge badge-teal">${escapeHtml(st.category || "景点")}</span>
                <span class="badge badge-amber">${escapeHtml(st.transportMode || "出行方式待定")}</span>
                ${Number(st.estCost) > 0 ? `<span class="badge badge-soft">预估 ¥${Number(st.estCost)}</span>` : ""}
                ${st.planBActive ? `<span class="badge badge-danger">⚡ Plan B 执行中</span>` : ""}
              </div>
              <div class="stop-actions">
                <a class="btn btn-dark btn-xs" href="${formatAmapUrl(mapQuery)}" target="_blank" rel="noopener">高德定位</a>
                <button class="btn ${st.done ? "btn-teal-soft" : "btn-outline"} btn-xs" data-act="toggle-stop" data-idx="${idx}" type="button">${st.done ? "↩ 撤销" : "✓ 打卡"}</button>
                ${st.planB ? `<button class="btn ${st.planBActive ? "btn-teal-soft" : "btn-outline"} btn-xs" data-act="toggle-planb" data-idx="${idx}" type="button">${st.planBActive ? "切回主方案" : "⚡ Plan B"}</button>` : ""}
                <button class="btn btn-outline btn-xs" data-act="up-stop" data-idx="${idx}" type="button" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button class="btn btn-outline btn-xs" data-act="down-stop" data-idx="${idx}" type="button" ${idx === day.stops.length - 1 ? "disabled" : ""}>↓</button>
                ${trip.days.length > 1 ? `<button class="btn btn-outline btn-xs" data-act="move-stop" data-idx="${idx}" type="button">↪ 换天</button>` : ""}
                <button class="btn btn-dark btn-xs" data-act="edit-stop" data-idx="${idx}" type="button">编辑</button>
                <button class="btn btn-ghost btn-xs text-danger" data-act="del-stop" data-idx="${idx}" type="button">删</button>
              </div>
            </div>
            <div class="road-type-box">
              <div class="road-item"><span>🛣️ 路型特征</span><strong>${escapeHtml(st.roadType || "常规市政道路")}</strong></div>
              <div class="road-item"><span>📏 距离耗时</span><strong>${Number(st.distanceKm || 0)} km · 约 ${Number(st.durationMin || 0)} 分钟</strong></div>
              <div class="road-item"><span>🅿️ 接驳提示</span><strong>${escapeHtml(st.transitNote || "暂无")}</strong></div>
              <div class="road-item"><span>🎫 预约要求</span><strong>${escapeHtml(st.bookingNeed || "无需预约")}</strong></div>
            </div>
            ${(st.planB || st.coupleTip) ? `
              <div class="stop-notes">
                ${st.planB ? `<div class="note-pill ${st.planBActive ? "is-planb-active" : ""}"><strong>🌧️ Plan B：</strong>${escapeHtml(st.planB)}</div>` : ""}
                ${st.coupleTip ? `<div class="note-pill"><strong>💕 贴士：</strong>${escapeHtml(st.coupleTip)}</div>` : ""}
              </div>
            ` : ""}
          </article>
        `;
      }).join("");
    }
  }

  function openDayModal(dayIdx) {
    const trip = currentTrip();
    const day = trip.days[dayIdx];
    if (!day) return;

    openModal("编辑当天日程信息", `
      <form id="dayEditForm" class="form-grid">
        <div class="form-field span-2">
          <label>当天标题 *</label>
          <input name="label" type="text" value="${escapeHtml(day.label)}" required />
        </div>
        <div class="form-field span-2">
          <label>具体日期</label>
          <input name="date" type="date" value="${escapeHtml(day.date || "")}" />
        </div>
        <div class="form-field span-2">
          <label>当日重点提醒 / 穿搭 / 预约提示</label>
          <textarea name="note" rows="3">${escapeHtml(day.note || "")}</textarea>
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelDay">取消</button>
          <button type="submit" class="btn btn-primary">保存当天信息</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelDay").onclick = closeModal;
      body.querySelector("#dayEditForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        day.label = fd.get("label").trim() || day.label;
        day.date = fd.get("date");
        day.note = fd.get("note").trim();
        saveState();
        closeModal();
        renderAll();
        showToast("已更新当天日程信息");
      };
    });
  }

  function openMoveStopModal(stopIndex) {
    const trip = currentTrip();
    const fromDay = trip.days[activeDayIndex];
    const st = fromDay?.stops[stopIndex];
    if (!st) return;

    openModal("移动到其他天", `
      <form id="moveStopForm" class="form-grid">
        <div class="form-field span-2">
          <label>将节点“${escapeHtml(st.name)}”移动到哪一天？</label>
          <select name="targetDayIdx">
            ${trip.days.map((d, i) => `
              <option value="${i}" ${i === activeDayIndex ? "disabled" : ""}>
                ${escapeHtml(d.label)} ${d.date ? `(${d.date})` : ""} ${i === activeDayIndex ? "【当前所在天】" : ""}
              </option>
            `).join("")}
          </select>
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelMoveStop">取消</button>
          <button type="submit" class="btn btn-primary">确认移动</button>
        </div>
      </form>
    `, (body) => {
      const sel = body.querySelector("select[name=targetDayIdx]");
      const firstAvailable = [...sel.options].find((o) => !o.disabled);
      if (firstAvailable) sel.value = firstAvailable.value;

      body.querySelector("#btnCancelMoveStop").onclick = closeModal;
      body.querySelector("#moveStopForm").onsubmit = (e) => {
        e.preventDefault();
        const targetIdx = parseInt(new FormData(e.target).get("targetDayIdx"), 10);
        if (Number.isNaN(targetIdx) || targetIdx === activeDayIndex) return;
        const [moved] = fromDay.stops.splice(stopIndex, 1);
        trip.days[targetIdx].stops.push(moved);
        activeDayIndex = targetIdx;
        mapState.selectedStopIdx = trip.days[targetIdx].stops.length - 1;
        fitMapToDay(trip, trip.days[targetIdx]);
        saveState();
        closeModal();
        renderAll();
        showToast(`已将“${moved.name}”移动到 ${trip.days[targetIdx].label}`);
      };
    });
  }

  function openStopModal(stopIndex = null, draftOverride = null) {
    const trip = currentTrip();
    const day = trip.days[activeDayIndex];
    if (!day) return;
    const isEdit = stopIndex !== null;
    const base = isEdit ? day.stops[stopIndex] : {
      time: "10:00 - 12:00",
      name: "",
      lat: trip.hotelCoords?.lat || 30.2718,
      lng: trip.hotelCoords?.lng || 120.1588,
      category: "自然风景",
      transportMode: "地铁 / 公交",
      estCost: 0,
      roadType: "",
      distanceKm: 3,
      durationMin: 20,
      transitNote: "",
      bookingNeed: "无需预约",
      planB: "",
      coupleTip: "",
      planBActive: false
    };
    const st = draftOverride ? { ...base, ...draftOverride } : base;

    const catOptions = STOP_CATEGORIES.includes(st.category) ? STOP_CATEGORIES : [st.category, ...STOP_CATEGORIES];
    const modeOptions = TRANSPORT_MODES.includes(st.transportMode) ? TRANSPORT_MODES : [st.transportMode, ...TRANSPORT_MODES];

    openModal(isEdit ? "编辑路线站点与坐标" : "添加路线站点与坐标", `
      <form id="stopForm" class="form-grid">
        <div class="form-field">
          <label>时间段</label>
          <input name="time" type="text" value="${escapeHtml(st.time)}" placeholder="例如：09:30 - 11:30" />
        </div>
        <div class="form-field">
          <label>站点分类</label>
          <select name="category">
            ${catOptions.map((c) => `<option value="${escapeHtml(c)}" ${st.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field span-2">
          <label>地点 / 站点名称 *</label>
          <input name="name" type="text" value="${escapeHtml(st.name)}" placeholder="例如：小河直街 / 灵隐寺" required />
        </div>
        <div class="form-field span-2">
          <label>📍 地图位置（选内置地标 或 在地图上直接点选位置）</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="stopPresetSelect" style="flex:1;min-width:180px;">
              <option value="">-- 一键套用常见杭州地标坐标 --</option>
              ${HANGZHOU_LANDMARKS.map((lm, i) => `<option value="${i}">${escapeHtml(lm.name)}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-outline btn-sm" id="btnPickOnMap">📍 在地图上点选</button>
          </div>
          <div style="display:flex;gap:8px;margin-top:6px;">
            <input name="lat" type="number" step="0.0001" value="${Number(st.lat).toFixed(4)}" placeholder="纬度 lat" />
            <input name="lng" type="number" step="0.0001" value="${Number(st.lng).toFixed(4)}" placeholder="经度 lng" />
          </div>
        </div>
        <div class="form-field">
          <label>出行方式</label>
          <select name="transportMode">
            ${modeOptions.map((m) => `<option value="${escapeHtml(m)}" ${st.transportMode === m ? "selected" : ""}>${escapeHtml(m)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label>预估花销 (元)</label>
          <input name="estCost" type="number" step="1" min="0" value="${Number(st.estCost || 0)}" />
        </div>
        <div class="form-field">
          <label>路程距离 (km)</label>
          <input name="distanceKm" type="number" step="0.1" min="0" value="${Number(st.distanceKm || 0)}" />
        </div>
        <div class="form-field">
          <label>预计耗时 (分钟)</label>
          <input name="durationMin" type="number" step="1" min="0" value="${Number(st.durationMin || 0)}" />
        </div>
        <div class="form-field span-2">
          <label>路型与路况特征</label>
          <input name="roadType" type="text" value="${escapeHtml(st.roadType)}" placeholder="例如：平坦石板步行街 / 景区单双号限行避自驾" />
        </div>
        <div class="form-field span-2">
          <label>接驳 / 乘车路线提示</label>
          <input name="transitNote" type="text" value="${escapeHtml(st.transitNote)}" placeholder="例如：武林门站乘3号线2站到黄龙洞换接驳公交" />
        </div>
        <div class="form-field span-2">
          <label>预约 / 门票要求</label>
          <input name="bookingNeed" type="text" value="${escapeHtml(st.bookingNeed)}" />
        </div>
        <div class="form-field span-2">
          <label>Plan B 备选方案</label>
          <input name="planB" type="text" value="${escapeHtml(st.planB)}" />
        </div>
        <div class="form-field span-2">
          <label>情侣贴士 / 拍照机位</label>
          <input name="coupleTip" type="text" value="${escapeHtml(st.coupleTip)}" />
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelStop">取消</button>
          <button type="submit" class="btn btn-primary">保存站点</button>
        </div>
      </form>
    `, (body) => {
      const form = body.querySelector("#stopForm");
      body.querySelector("#stopPresetSelect").onchange = (ev) => {
        const idx = ev.target.value;
        if (idx === "") return;
        const lm = HANGZHOU_LANDMARKS[parseInt(idx, 10)];
        if (lm) {
          form.lat.value = lm.lat.toFixed(4);
          form.lng.value = lm.lng.toFixed(4);
          if (!form.name.value.trim()) form.name.value = lm.name;
        }
      };

      body.querySelector("#btnPickOnMap").onclick = () => {
        const fd = new FormData(form);
        const draft = {
          time: fd.get("time").trim(),
          category: fd.get("category"),
          name: fd.get("name").trim(),
          transportMode: fd.get("transportMode"),
          estCost: parseFloat(fd.get("estCost")) || 0,
          distanceKm: parseFloat(fd.get("distanceKm")) || 0,
          durationMin: parseInt(fd.get("durationMin"), 10) || 0,
          roadType: fd.get("roadType").trim(),
          transitNote: fd.get("transitNote").trim(),
          bookingNeed: fd.get("bookingNeed").trim(),
          planB: fd.get("planB").trim(),
          coupleTip: fd.get("coupleTip").trim()
        };
        closeModal();
        // 切到地图视图并进入点选模式
        activeTab = "routes";
        routeViewMode = "map";
        document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === "routes"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-routes"));
        renderRoutes(trip);

        const vp = document.getElementById("routeMapViewport");
        const topOv = document.getElementById("mapTopOverlay");
        vp.classList.add("is-picking");
        topOv.classList.remove("hidden");
        topOv.innerHTML = `<span>📍 请直接点击地图选择站点位置</span><button class="btn btn-xs btn-outline" id="btnCancelPickMap" type="button" style="background:#fff;">取消</button>`;
        document.getElementById("btnCancelPickMap").onclick = () => {
          mapState.pickingCallback = null;
          vp.classList.remove("is-picking");
          topOv.classList.add("hidden");
          openStopModal(stopIndex, draft);
        };
        mapState.pickingCallback = (coords) => {
          mapState.pickingCallback = null;
          vp.classList.remove("is-picking");
          topOv.classList.add("hidden");
          openStopModal(stopIndex, { ...draft, lat: coords.lat, lng: coords.lng });
        };
      };

      body.querySelector("#btnCancelStop").onclick = closeModal;
      form.onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const nameVal = fd.get("name").trim();
        let latVal = parseFloat(fd.get("lat"));
        let lngVal = parseFloat(fd.get("lng"));
        if (Number.isNaN(latVal) || Number.isNaN(lngVal)) {
          const matched = matchPresetCoords(nameVal);
          latVal = matched ? matched.lat : (trip.hotelCoords?.lat || 30.2718);
          lngVal = matched ? matched.lng : (trip.hotelCoords?.lng || 120.1588);
        }
        const data = {
          id: isEdit ? st.id : uid(),
          done: isEdit ? st.done : false,
          planBActive: isEdit ? Boolean(st.planBActive) : false,
          time: fd.get("time").trim(),
          category: fd.get("category"),
          name: nameVal,
          lat: latVal,
          lng: lngVal,
          transportMode: fd.get("transportMode"),
          estCost: parseFloat(fd.get("estCost")) || 0,
          distanceKm: parseFloat(fd.get("distanceKm")) || 0,
          durationMin: parseInt(fd.get("durationMin"), 10) || 0,
          roadType: fd.get("roadType").trim(),
          transitNote: fd.get("transitNote").trim(),
          bookingNeed: fd.get("bookingNeed").trim(),
          planB: fd.get("planB").trim(),
          coupleTip: fd.get("coupleTip").trim()
        };
        if (isEdit) {
          day.stops[stopIndex] = data;
          mapState.selectedStopIdx = stopIndex;
        } else {
          day.stops.push(data);
          mapState.selectedStopIdx = day.stops.length - 1;
        }
        saveState();
        closeModal();
        renderAll();
        focusStopOnMap(mapState.selectedStopIdx);
        showToast(isEdit ? "已更新站点" : "已添加新站点到线路图");
      };
    });
  }

  // 3. 渲染交通、住宿与预约（全链路交互流程图 + 明细列表）
  function classifyTransport(tr) {
    const t = `${tr.type || ""} ${tr.code || ""}`;
    if (/返程|回程|离开/.test(t)) return "return";
    if (/市内|通勤|地铁|公交|租车|大巴|轮渡|接驳|打车|水上巴士/.test(t)) return "local";
    return "outbound";
  }

  function getBookingStatusTone(kind, status) {
    if (kind === "transport") {
      return ["已确认", "已出票", "已完成"].includes(status) ? "ok" : "warn";
    }
    if (kind === "stay") {
      if (status === "已确认" || status === "已入住") return "ok";
      if (status === "已预订") return "amber";
      return "warn";
    }
    if (status === "已预约" || status === "无需预约") return "ok";
    if (status === "待预约") return "amber";
    return "warn";
  }

  function flowOrthoPath(pts, r = 12) {
    if (!pts || pts.length < 2) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const next = pts[i + 1];
      const dx1 = cur.x - prev.x;
      const dy1 = cur.y - prev.y;
      const dx2 = next.x - cur.x;
      const dy2 = next.y - cur.y;
      const len1 = Math.hypot(dx1, dy1);
      const len2 = Math.hypot(dx2, dy2);
      const rad = Math.min(r, len1 / 2, len2 / 2);
      if (rad < 1 || len1 === 0 || len2 === 0) {
        d += ` L ${cur.x} ${cur.y}`;
      } else {
        const p1x = cur.x - (dx1 / len1) * rad;
        const p1y = cur.y - (dy1 / len1) * rad;
        const p2x = cur.x + (dx2 / len2) * rad;
        const p2y = cur.y + (dy2 / len2) * rad;
        d += ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${cur.x} ${cur.y} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
      }
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x} ${last.y}`;
    return d;
  }

  function ensureBookingSelection(trip) {
    if (bookingFlowState.selectedRef) {
      const [kind, rawIdx] = bookingFlowState.selectedRef.split(":");
      const idx = parseInt(rawIdx, 10);
      const arr = kind === "transport" ? trip.transports : kind === "stay" ? trip.stays : trip.reservations;
      if (arr && arr[idx]) return bookingFlowState.selectedRef;
    }
    const urgentResIdx = trip.reservations.findIndex((r) => getBookingStatusTone("res", r.status) !== "ok");
    if (urgentResIdx >= 0) return `res:${urgentResIdx}`;
    if (trip.transports.length > 0) return "transport:0";
    if (trip.stays.length > 0) return "stay:0";
    if (trip.reservations.length > 0) return "res:0";
    return null;
  }

  function applyBookingFlowTransform() {
    const stage = document.getElementById("bookingFlowStage");
    const badge = document.getElementById("flowZoomBadge");
    if (!stage) return;
    stage.style.width = `${bookingFlowState.stageW}px`;
    stage.style.height = `${bookingFlowState.stageH}px`;
    stage.style.transform = `translate(${bookingFlowState.tx.toFixed(1)}px, ${bookingFlowState.ty.toFixed(1)}px) scale(${bookingFlowState.scale.toFixed(3)})`;
    if (badge) badge.textContent = `${Math.round(bookingFlowState.scale * 100)}%`;
  }

  function fitBookingFlow() {
    const vp = document.getElementById("bookingFlowViewport");
    const vpW = (vp && vp.clientWidth > 60) ? vp.clientWidth : 1040;
    const vpH = (vp && vp.clientHeight > 60) ? vp.clientHeight : 620;
    const sw = bookingFlowState.stageW;
    const sh = bookingFlowState.stageH;
    const scale = Math.max(0.42, Math.min(1.06, Math.min((vpW - 24) / sw, (vpH - 20) / sh)));
    bookingFlowState.scale = scale;
    bookingFlowState.tx = Math.max(10, (vpW - sw * scale) / 2);
    bookingFlowState.ty = Math.max(10, (vpH - sh * scale) / 2);
    applyBookingFlowTransform();
  }

  function renderBookingFlowInspector(trip) {
    const el = document.getElementById("bookingFlowInspector");
    if (!el) return;
    const ref = ensureBookingSelection(trip);
    bookingFlowState.selectedRef = ref;
    if (!ref) {
      el.innerHTML = `<div class="flow-inspector-row"><span class="muted-text">点击顶部按钮或流程图里的虚线卡片，即可添加交通、住宿或景区预约节点。</span></div>`;
      return;
    }
    const [kind, rawIdx] = ref.split(":");
    const idx = parseInt(rawIdx, 10);

    if (kind === "transport" && trip.transports[idx]) {
      const tr = trip.transports[idx];
      const tone = getBookingStatusTone("transport", tr.status);
      el.innerHTML = `
        <div class="flow-inspector-row">
          <div class="flow-inspector-info">
            <h3 class="flow-inspector-title">
              <span>🚄</span>
              <span class="badge badge-teal">${escapeHtml(tr.type)}</span>
              <span>${escapeHtml(tr.code)}</span>
              <span class="badge ${tone === "ok" ? "badge-success" : "badge-amber"}">${escapeHtml(tr.status || "待预订")}</span>
            </h3>
            <div class="flow-inspector-chips">
              <span class="flow-inspector-chip">🕒 ${escapeHtml(tr.time || "时间待填")}</span>
              <span class="flow-inspector-chip">💺 ${escapeHtml(tr.seat || "座位/乘车说明待填")}</span>
              <span class="flow-inspector-chip">🔖 订单号：${escapeHtml(tr.orderNo || "待填")}</span>
            </div>
          </div>
          <div class="flow-inspector-actions">
            <button class="btn btn-outline btn-sm" data-flow-toggle="transport:${idx}" type="button">🔄 切换状态</button>
            <button class="btn btn-dark btn-sm" data-flow-edit="transport:${idx}" type="button">✏️ 修改详情</button>
            <button class="btn btn-ghost btn-sm text-danger" data-flow-del="transport:${idx}" type="button">删除</button>
          </div>
        </div>
      `;
      return;
    }

    if (kind === "stay" && trip.stays[idx]) {
      const st = trip.stays[idx];
      const tone = getBookingStatusTone("stay", st.status);
      el.innerHTML = `
        <div class="flow-inspector-row">
          <div class="flow-inspector-info">
            <h3 class="flow-inspector-title">
              <span>🏨</span>
              <span>${escapeHtml(st.name)}</span>
              <span class="badge badge-soft">¥${Number(st.price || 0)}</span>
              <span class="badge ${tone === "ok" ? "badge-success" : "badge-amber"}">${escapeHtml(st.status || "待预订")}</span>
            </h3>
            <div class="flow-inspector-chips">
              ${st.address ? `<span class="flow-inspector-chip">📍 ${escapeHtml(st.address)}</span>` : ""}
              <span class="flow-inspector-chip">📅 ${escapeHtml(st.dates || "日期待填")}</span>
              <span class="flow-inspector-chip">🛏️ ${escapeHtml(st.roomType || "房型待填")}</span>
              <span class="flow-inspector-chip">⚠️ ${escapeHtml(st.cancelRule || "退改规则待核对")}</span>
              <span class="flow-inspector-chip">🔖 单号：${escapeHtml(st.orderNo || "待填")}</span>
            </div>
          </div>
          <div class="flow-inspector-actions">
            ${st.address ? `<a class="btn btn-teal-soft btn-sm" href="${formatAmapUrl(st.address)}" target="_blank" rel="noopener">🗺️ 地图导航 ↗</a>` : ""}
            <button class="btn btn-outline btn-sm" data-flow-toggle="stay:${idx}" type="button">🔄 切换状态</button>
            <button class="btn btn-dark btn-sm" data-flow-edit="stay:${idx}" type="button">✏️ 修改详情</button>
            <button class="btn btn-ghost btn-sm text-danger" data-flow-del="stay:${idx}" type="button">删除</button>
          </div>
        </div>
      `;
      return;
    }

    if (kind === "res" && trip.reservations[idx]) {
      const r = trip.reservations[idx];
      const tone = getBookingStatusTone("res", r.status);
      el.innerHTML = `
        <div class="flow-inspector-row">
          <div class="flow-inspector-info">
            <h3 class="flow-inspector-title">
              <span>🎫</span>
              <span>${escapeHtml(r.name)}</span>
              <span class="badge ${tone === "ok" ? (r.status === "无需预约" ? "badge-teal" : "badge-success") : "badge-danger"}">${escapeHtml(r.status || "待预约")}</span>
            </h3>
            <div class="flow-inspector-chips">
              <span class="flow-inspector-chip">⏰ 放号/截止：${escapeHtml(r.timing || "-")}</span>
              <span class="flow-inspector-chip">📱 渠道：${escapeHtml(r.channel || "-")}</span>
              <span class="flow-inspector-chip">🪪 要求：${escapeHtml(r.requirement || "-")}</span>
            </div>
          </div>
          <div class="flow-inspector-actions">
            <button class="btn btn-outline btn-sm" data-flow-toggle="res:${idx}" type="button">🔄 切换状态</button>
            <button class="btn btn-dark btn-sm" data-flow-edit="res:${idx}" type="button">✏️ 修改详情</button>
            <button class="btn btn-ghost btn-sm text-danger" data-flow-del="res:${idx}" type="button">删除</button>
          </div>
        </div>
      `;
    }
  }

  function renderBookingFlowchart(trip) {
    const svgEl = document.getElementById("bookingFlowSvg");
    const nodesEl = document.getElementById("bookingFlowNodes");
    if (!svgEl || !nodesEl) return;

    const selectedRef = ensureBookingSelection(trip);
    bookingFlowState.selectedRef = selectedRef;
    const onlyPending = bookingFlowState.onlyPending;

    const outbound = [];
    const localTransits = [];
    const returnTransits = [];
    trip.transports.forEach((tr, idx) => {
      const bucket = classifyTransport(tr);
      if (bucket === "return") returnTransits.push({ item: tr, idx });
      else if (bucket === "local") localTransits.push({ item: tr, idx });
      else outbound.push({ item: tr, idx });
    });

    const stays = trip.stays.map((st, idx) => ({ item: st, idx }));
    const pendingRes = [];
    const readyRes = [];
    trip.reservations.forEach((r, idx) => {
      if (getBookingStatusTone("res", r.status) === "ok") readyRes.push({ item: r, idx });
      else pendingRes.push({ item: r, idx });
    });

    const svgShapes = [];
    const htmlPieces = [];
    const strokeColors = { ok: "#15803D", warn: "#E85541", hub: "#1E7A74", muted: "#94A3B8" };

    const addArrow = (pts, tone = "muted", dashed = false, label = null, labelPos = null) => {
      const color = strokeColors[tone] || strokeColors.muted;
      const marker = tone === "ok" ? "url(#flowArrOk)" : tone === "warn" ? "url(#flowArrWarn)" : tone === "hub" ? "url(#flowArrHub)" : "url(#flowArrMuted)";
      svgShapes.push(`<path d="${flowOrthoPath(pts)}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${dashed ? 'stroke-dasharray="7 5"' : ""} marker-end="${marker}" />`);
      if (label && labelPos) {
        const cls = tone === "warn" ? "is-warn" : tone === "ok" ? "is-ok" : tone === "hub" ? "is-hub" : "";
        htmlPieces.push(`<div class="flow-edge-pill ${cls}" style="left:${labelPos.x}px;top:${labelPos.y}px;">${escapeHtml(label)}</div>`);
      }
    };

    const addDiamond = (cx, cy, dw, dh, text, tone = "hub") => {
      const fill = tone === "ok" ? "#ECFDF5" : tone === "warn" ? "#FFF5F2" : "#FFFFFF";
      const stroke = tone === "ok" ? "#15803D" : tone === "warn" ? "#E85541" : "#1E7A74";
      const hw = dw / 2;
      const hh = dh / 2;
      const ptsStr = `${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`;
      svgShapes.push(`<polygon points="${ptsStr}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" filter="url(#flowShadow)" />`);
      htmlPieces.push(`<div class="flow-diamond-label" style="left:${cx}px;top:${cy}px;width:${dw - 14}px;">${escapeHtml(text).replace(/\n/g, "<br>")}</div>`);
    };

    const cardNodeHtml = ({ x, y, w, h, ref, kindLabel, status, tone, title, subText, isDone }) => {
      const dim = onlyPending && isDone ? "is-dimmed" : "";
      const sel = selectedRef === ref ? "is-selected" : "";
      const nodeCls = tone === "ok" ? "is-ok" : tone === "hub" ? "is-hub" : "is-warn";
      const stCls = tone === "ok" ? "is-ok" : tone === "amber" ? "is-amber" : status === "无需预约" ? "is-neutral" : "is-warn";
      return `
        <div class="flow-node ${nodeCls} ${sel} ${dim}" data-flow-select="${ref}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;">
          <div class="flow-node-top">
            <span class="flow-node-kind">${escapeHtml(kindLabel)}</span>
            <button class="flow-status-btn ${stCls}" data-flow-toggle="${ref}" type="button" title="点击一键切换状态">${escapeHtml(status)}</button>
          </div>
          <div class="flow-node-title" title="${escapeHtml(title)}">${escapeHtml(title)}</div>
          <div class="flow-node-bottom">
            <span class="flow-node-meta" title="${escapeHtml(subText)}">${escapeHtml(subText)}</span>
            <button class="btn btn-dark btn-xs" data-flow-edit="${ref}" type="button">改</button>
          </div>
        </div>
      `;
    };

    // ===== Row 1（左 -> 右）：出发 -> 去程判断 -> 去程节点 -> 在杭双核心（住宿 <-> 市内通勤）=====
    const startRect = { x: 22, y: 80, w: 130, h: 48 };
    htmlPieces.push(`<div class="flow-capsule is-start" style="left:${startRect.x}px;top:${startRect.y}px;width:${startRect.w}px;height:${startRect.h}px;">🛫 ${escapeHtml(formatShortDate(trip.startDate, "出发"))}</div>`);

    const d1 = { cx: 242, cy: 104, dw: 120, dh: 62 };
    const outAllOk = outbound.length > 0 && outbound.every((o) => getBookingStatusTone("transport", o.item.status) === "ok");
    addArrow([{ x: startRect.x + startRect.w, y: 104 }, { x: d1.cx - d1.dw / 2 - 4, y: 104 }], "hub");
    addDiamond(d1.cx, d1.cy, d1.dw, d1.dh, "去程车票\n订妥了吗?", outAllOk ? "ok" : "warn");

    const outX = 348;
    const outW = 236;
    const cardH = 104;
    const gapY = 16;
    const row1TopY = 58;
    let outBottom = row1TopY + cardH;

    if (outbound.length === 0) {
      addArrow([{ x: d1.cx + d1.dw / 2, y: 104 }, { x: outX - 4, y: 104 }], "warn", true);
      htmlPieces.push(`<button class="flow-node is-ghost" data-flow-add="outbound" type="button" style="left:${outX}px;top:${row1TopY}px;width:${outW}px;height:${cardH}px;">+ 添加去程高铁 / 航班</button>`);
    } else {
      outbound.forEach((entry, k) => {
        const ny = row1TopY + k * (cardH + gapY);
        const midY = ny + cardH / 2;
        const tone = getBookingStatusTone("transport", entry.item.status);
        if (k === 0) {
          addArrow([{ x: d1.cx + d1.dw / 2, y: 104 }, { x: outX - 4, y: 104 }], tone, tone !== "ok");
        } else {
          addArrow([{ x: d1.cx + d1.dw / 2, y: 104 }, { x: d1.cx + d1.dw / 2 + 18, y: 104 }, { x: d1.cx + d1.dw / 2 + 18, y: midY }, { x: outX - 4, y: midY }], tone, tone !== "ok");
        }
        htmlPieces.push(cardNodeHtml({
          x: outX, y: ny, w: outW, h: cardH,
          ref: `transport:${entry.idx}`,
          kindLabel: `🚄 ${entry.item.type}`,
          status: entry.item.status || "待预订",
          tone,
          title: entry.item.code || "车次待填",
          subText: `🕒 ${entry.item.time || "时间待填"}`,
          isDone: tone === "ok"
        }));
        outBottom = ny + cardH;
      });
    }

    // 在杭核心枢纽区（左：住宿大本营，右：市内通勤）
    const hubZoneX = 636;
    const hubZoneW = 482;
    const hubZoneY = 20;
    const stayX = 648;
    const stayW = 212;
    const localX = 892;
    const localW = 210;
    const hubStartY = 58;

    addArrow(
      [{ x: outX + outW, y: 104 }, { x: hubZoneX - 4, y: 104 }],
      outAllOk ? "ok" : "warn",
      !outAllOk,
      "抵达入住",
      { x: 610, y: 84 }
    );

    let stayBottom = hubStartY + cardH;
    if (stays.length === 0) {
      htmlPieces.push(`<button class="flow-node is-ghost" data-flow-add="stay" type="button" style="left:${stayX}px;top:${hubStartY}px;width:${stayW}px;height:${cardH}px;">+ 添加住宿酒店</button>`);
    } else {
      stays.forEach((entry, k) => {
        const ny = hubStartY + k * (cardH + gapY);
        if (k > 0) {
          addArrow([{ x: stayX + stayW / 2, y: ny - gapY }, { x: stayX + stayW / 2, y: ny - 3 }], "hub");
        }
        const tone = getBookingStatusTone("stay", entry.item.status);
        htmlPieces.push(cardNodeHtml({
          x: stayX, y: ny, w: stayW, h: cardH,
          ref: `stay:${entry.idx}`,
          kindLabel: `🏨 住宿 ¥${Number(entry.item.price || 0)}`,
          status: entry.item.status || "待预订",
          tone: tone === "ok" ? "ok" : tone,
          title: entry.item.name,
          subText: `📅 ${entry.item.dates || entry.item.address || "点击看详情"}`,
          isDone: tone === "ok"
        }));
        stayBottom = ny + cardH;
      });
    }

    let localBottom = hubStartY + cardH;
    if (localTransits.length === 0) {
      htmlPieces.push(`<button class="flow-node is-ghost" data-flow-add="local" type="button" style="left:${localX}px;top:${hubStartY}px;width:${localW}px;height:${cardH}px;">+ 添加市内通勤</button>`);
    } else {
      localTransits.forEach((entry, k) => {
        const ny = hubStartY + k * (cardH + gapY);
        if (k > 0) {
          addArrow([{ x: localX + localW / 2, y: ny - gapY }, { x: localX + localW / 2, y: ny - 3 }], "hub");
        }
        const tone = getBookingStatusTone("transport", entry.item.status);
        htmlPieces.push(cardNodeHtml({
          x: localX, y: ny, w: localW, h: cardH,
          ref: `transport:${entry.idx}`,
          kindLabel: `🚇 ${entry.item.type}`,
          status: entry.item.status || "待预订",
          tone: "hub",
          title: entry.item.code,
          subText: entry.item.seat || entry.item.time || "点击看通勤细节",
          isDone: tone === "ok"
        }));
        localBottom = ny + cardH;
      });
    }

    // 住宿与通勤之间横向虚线联动
    svgShapes.push(`<line x1="${stayX + stayW}" y1="104" x2="${localX}" y2="104" stroke="#1E7A74" stroke-width="2" stroke-dasharray="4 4" />`);
    htmlPieces.push(`<div class="flow-edge-pill is-hub" style="left:${Math.round((stayX + stayW + localX) / 2)}px;top:104px;">↔</div>`);

    const hubBottom = Math.max(stayBottom, localBottom) + 16;
    svgShapes.unshift(`<rect x="${hubZoneX}" y="${hubZoneY}" width="${hubZoneW}" height="${hubBottom - hubZoneY}" rx="18" fill="#F1F9F8" stroke="#B6DFDC" stroke-width="1.5" />`);
    htmlPieces.push(`<div class="flow-zone-label is-hub" style="left:${hubZoneX + 14}px;top:${hubZoneY + 8}px;">📍 在杭双核心枢纽（住哪 + 怎么逛）</div>`);

    const row1Bottom = Math.max(outBottom + 16, hubBottom);
    const bridgeY = row1Bottom + 26;

    // ===== Row 2（左 -> 右）：预约决策分流（红/绿两支路） -> 返程判断 -> 返程节点 -> 平安回家 =====
    const row2Top = bridgeY + 30;
    const laneX = 232;
    const laneW = 508;
    const resW = 230;
    const resH = 104;
    const resGapX = 18;
    const resGapY = 18;

    const layoutLane = (items, topY, laneKind) => {
      const rows = Math.max(1, Math.ceil(items.length / 2));
      const innerTop = topY + 34;
      const cardsEnd = innerTop + rows * resH + (rows - 1) * resGapY;
      const boxBottom = cardsEnd + 14;
      const midY = Math.round((topY + boxBottom) / 2);

      if (laneKind === "warn") {
        svgShapes.unshift(`<rect x="${laneX}" y="${topY}" width="${laneW}" height="${boxBottom - topY}" rx="18" fill="#FFF7F5" stroke="#FECACA" stroke-width="1.5" stroke-dasharray="6 4" />`);
        htmlPieces.push(`<div class="flow-zone-label is-warn" style="left:${laneX + 14}px;top:${topY + 8}px;">🔴 是 · 需抢号 / 提前预约支路（点击状态徽章过绿灯）</div>`);
      } else {
        svgShapes.unshift(`<rect x="${laneX}" y="${topY}" width="${laneW}" height="${boxBottom - topY}" rx="18" fill="#F0FDF6" stroke="#BBF7D0" stroke-width="1.5" />`);
        htmlPieces.push(`<div class="flow-zone-label is-ok" style="left:${laneX + 14}px;top:${topY + 8}px;">🟢 否 · 已约妥 / 免预约直通支路</div>`);
      }

      if (items.length === 0) {
        if (laneKind === "warn") {
          htmlPieces.push(`<div class="flow-node is-clear-banner" style="left:${laneX + 16}px;top:${innerTop}px;width:${laneW - 32}px;height:${resH}px;">🎉 太棒了！全部景区预约与抢号都已搞定</div>`);
        } else {
          htmlPieces.push(`<button class="flow-node is-ghost" data-flow-add="res" type="button" style="left:${laneX + 16}px;top:${innerTop}px;width:${laneW - 32}px;height:${resH}px;">+ 添加免预约或已预约项目（左侧切换后也会流转到此）</button>`);
        }
        return { boxBottom, midY };
      }

      items.forEach((entry, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const nx = laneX + 15 + col * (resW + resGapX);
        const ny = innerTop + row * (resH + resGapY);
        const lineTone = laneKind === "warn" ? "warn" : "ok";
        if (col === 1) {
          addArrow([{ x: nx - resGapX, y: ny + resH / 2 }, { x: nx - 3, y: ny + resH / 2 }], lineTone);
        } else if (row > 0) {
          addArrow([{ x: nx + resW / 2, y: ny - resGapY }, { x: nx + resW / 2, y: ny - 3 }], lineTone);
        }
        const tone = getBookingStatusTone("res", entry.item.status);
        htmlPieces.push(cardNodeHtml({
          x: nx, y: ny, w: resW, h: resH,
          ref: `res:${entry.idx}`,
          kindLabel: `🎫 ${entry.item.timing || "需确认时间"}`,
          status: entry.item.status || "待预约",
          tone,
          title: entry.item.name,
          subText: `📱 ${entry.item.channel || entry.item.requirement || "点击查看要求"}`,
          isDone: tone === "ok"
        }));
      });

      return { boxBottom, midY };
    };

    const lane1 = layoutLane(pendingRes, row2Top, "warn");
    const lane2Top = lane1.boxBottom + 16;
    const lane2 = layoutLane(readyRes, lane2Top, "ok");

    const d2 = { cx: 84, cy: Math.round((lane1.midY + lane2.midY) / 2), dw: 124, dh: 68 };
    // 从上排在杭枢纽平滑折返到下排预约判断起点
    addArrow(
      [{ x: hubZoneX + hubZoneW / 2, y: hubBottom }, { x: hubZoneX + hubZoneW / 2, y: bridgeY }, { x: d2.cx, y: bridgeY }, { x: d2.cx, y: d2.cy - d2.dh / 2 - 4 }],
      "hub",
      false,
      "安顿妥当 · 检查游玩预约分流",
      { x: 480, y: bridgeY }
    );
    addDiamond(d2.cx, d2.cy, d2.dw, d2.dh, "景区/餐饮\n要预约吗?", pendingRes.length > 0 ? "warn" : "ok");

    // 菱形 D2 分出上下两路箭头
    const splitX = 188;
    addArrow(
      [{ x: d2.cx + d2.dw / 2, y: d2.cy - 10 }, { x: splitX, y: d2.cy - 10 }, { x: splitX, y: lane1.midY }, { x: laneX - 4, y: lane1.midY }],
      "warn",
      pendingRes.length > 0,
      `⚠️ 是 (${pendingRes.length})`,
      { x: splitX, y: Math.round((d2.cy + lane1.midY) / 2) }
    );
    addArrow(
      [{ x: d2.cx + d2.dw / 2, y: d2.cy + 10 }, { x: splitX, y: d2.cy + 10 }, { x: splitX, y: lane2.midY }, { x: laneX - 4, y: lane2.midY }],
      "ok",
      false,
      `✅ 免/已 (${readyRes.length})`,
      { x: splitX, y: Math.round((d2.cy + lane2.midY) / 2) }
    );

    // ===== 右侧收尾链路：汇合 -> 返程判断 -> 返程车次 -> 平安到家 =====
    const rightColX = 848;
    const rightW = 270;
    const rightCx = rightColX + rightW / 2;
    const d3 = { cx: rightCx, cy: row2Top + 34, dw: 148, dh: 56 };
    const collectorX = 776;
    const retAllOk = returnTransits.length > 0 && returnTransits.every((o) => getBookingStatusTone("transport", o.item.status) === "ok");

    addArrow([{ x: laneX + laneW, y: lane1.midY }, { x: collectorX, y: lane1.midY }, { x: collectorX, y: d3.cy }, { x: d3.cx - d3.dw / 2 - 4, y: d3.cy }], pendingRes.length > 0 ? "warn" : "ok", pendingRes.length > 0);
    addArrow([{ x: laneX + laneW, y: lane2.midY }, { x: collectorX, y: lane2.midY }, { x: collectorX, y: d3.cy }, { x: d3.cx - d3.dw / 2 - 4, y: d3.cy }], "ok");
    htmlPieces.push(`<div class="flow-edge-pill ${pendingRes.length > 0 ? "is-warn" : "is-ok"}" style="left:842px;top:${d3.cy}px;">游玩结束</div>`);

    addDiamond(d3.cx, d3.cy, d3.dw, d3.dh, "返程交通\n出票了吗?", retAllOk ? "ok" : "warn");

    const retStartY = d3.cy + d3.dh / 2 + 28;
    let retBottom = retStartY + cardH;
    if (returnTransits.length === 0) {
      addArrow([{ x: d3.cx, y: d3.cy + d3.dh / 2 }, { x: rightCx, y: retStartY - 4 }], "warn", true);
      htmlPieces.push(`<button class="flow-node is-ghost" data-flow-add="return" type="button" style="left:${rightColX}px;top:${retStartY}px;width:${rightW}px;height:${cardH}px;">+ 添加返程高铁 / 航班</button>`);
    } else {
      returnTransits.forEach((entry, k) => {
        const ny = retStartY + k * (cardH + gapY);
        const tone = getBookingStatusTone("transport", entry.item.status);
        if (k === 0) {
          addArrow([{ x: d3.cx, y: d3.cy + d3.dh / 2 }, { x: rightCx, y: ny - 4 }], tone, tone !== "ok");
        } else {
          addArrow([{ x: rightCx, y: ny - gapY }, { x: rightCx, y: ny - 4 }], tone, tone !== "ok");
        }
        htmlPieces.push(cardNodeHtml({
          x: rightColX, y: ny, w: rightW, h: cardH,
          ref: `transport:${entry.idx}`,
          kindLabel: `🚄 ${entry.item.type}`,
          status: entry.item.status || "待预订",
          tone,
          title: entry.item.code || "返程车次待填",
          subText: `🕒 ${entry.item.time || "时间待填"}`,
          isDone: tone === "ok"
        }));
        retBottom = ny + cardH;
      });
    }

    const endY = retBottom + 28;
    const endH = 44;
    addArrow([{ x: rightCx, y: retBottom }, { x: rightCx, y: endY - 4 }], retAllOk ? "ok" : "hub", !retAllOk);
    htmlPieces.push(`<div class="flow-capsule is-end" style="left:${rightColX + 18}px;top:${endY}px;width:${rightW - 36}px;height:${endH}px;">🏁 ${escapeHtml(formatShortDate(trip.endDate, "返程"))} 满载回忆回家</div>`);

    bookingFlowState.stageW = 1140;
    bookingFlowState.stageH = Math.max(lane2.boxBottom + 22, endY + endH + 22);

    svgEl.setAttribute("viewBox", `0 0 ${bookingFlowState.stageW} ${bookingFlowState.stageH}`);
    svgEl.innerHTML = `
      <defs>
        <filter id="flowShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#18181B" flood-opacity="0.08" />
        </filter>
        <marker id="flowArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#15803D" /></marker>
        <marker id="flowArrWarn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#E85541" /></marker>
        <marker id="flowArrHub" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1E7A74" /></marker>
        <marker id="flowArrMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94A3B8" /></marker>
      </defs>
      ${svgShapes.join("")}
    `;
    nodesEl.innerHTML = htmlPieces.join("");
    renderBookingFlowInspector(trip);
    applyBookingFlowTransform();
  }

  function renderBookings(trip) {
    // 切换流程/列表视图
    const btnFlow = document.getElementById("btnBookingViewFlow");
    const btnList = document.getElementById("btnBookingViewList");
    const flowWrap = document.getElementById("bookingFlowWrap");
    const listWrap = document.getElementById("bookingListWrap");
    if (btnFlow && btnList && flowWrap && listWrap) {
      btnFlow.classList.toggle("active", bookingViewMode === "flow");
      btnList.classList.toggle("active", bookingViewMode === "list");
      flowWrap.classList.toggle("hidden", bookingViewMode !== "flow");
      listWrap.classList.toggle("hidden", bookingViewMode !== "list");
    }

    // 顶部流程进度汇总条
    const statsBar = document.getElementById("bookingFlowStats");
    if (statsBar) {
      const trOk = trip.transports.filter((t) => getBookingStatusTone("transport", t.status) === "ok").length;
      const stOk = trip.stays.filter((s) => getBookingStatusTone("stay", s.status) === "ok").length;
      const resOk = trip.reservations.filter((r) => getBookingStatusTone("res", r.status) === "ok").length;
      const pendingAll = (trip.transports.length - trOk) + (trip.stays.length - stOk) + (trip.reservations.length - resOk);
      statsBar.innerHTML = `
        <div class="flow-summary-pills">
          <span class="flow-sum-pill ${trOk === trip.transports.length && trip.transports.length > 0 ? "is-ok" : "is-warn"}">🚄 大交通 ${trOk}/${trip.transports.length}</span>
          <span class="flow-sum-pill ${stOk === trip.stays.length && trip.stays.length > 0 ? "is-ok" : "is-warn"}">🏨 住宿 ${stOk}/${trip.stays.length}</span>
          <span class="flow-sum-pill ${resOk === trip.reservations.length && trip.reservations.length > 0 ? "is-ok" : "is-warn"}">🎫 景区预约 ${resOk}/${trip.reservations.length}</span>
          <span class="flow-sum-pill ${pendingAll === 0 ? "is-ok" : "is-warn"}">${pendingAll === 0 ? "🎉 全流程已清零" : `⚡ 还剩 ${pendingAll} 项待搞定`}</span>
        </div>
        <button id="btnToggleFlowPending" class="btn ${bookingFlowState.onlyPending ? "btn-dark" : "btn-outline"} btn-sm flow-filter-btn" type="button">
          ${bookingFlowState.onlyPending ? "👁️ 显示全部节点" : "⚡ 只高亮待办节点"}
        </button>
      `;
    }

    renderBookingFlowchart(trip);

    const tList = document.getElementById("transportList");
    if (trip.transports.length === 0) {
      tList.innerHTML = `<div class="empty-state">暂无大交通记录，点击右上角添加航班、高铁或通勤卡信息</div>`;
    } else {
      tList.innerHTML = trip.transports.map((tr, idx) => `
        <div class="item-card">
          <div class="item-card-main">
            <h4><span class="badge badge-teal">${escapeHtml(tr.type)}</span><span>${escapeHtml(tr.code)}</span></h4>
            <div class="item-card-meta">
              <span>🕒 ${escapeHtml(tr.time || "时间待填")}</span>
              <span>💺 ${escapeHtml(tr.seat || "座位待选")}</span>
              <span>🔖 订单号: ${escapeHtml(tr.orderNo || "-")}</span>
            </div>
          </div>
          <div class="item-card-actions">
            <button class="badge badge-btn ${tr.status === "已确认" || tr.status === "已出票" || tr.status === "已完成" ? "badge-success" : "badge-amber"}"
              data-toggle-transport-status="${idx}" type="button" title="点击切换状态">${escapeHtml(tr.status || "待预订")}</button>
            <button class="btn btn-dark btn-xs" data-edit-transport="${idx}" type="button">编辑</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-transport="${idx}" type="button">删</button>
          </div>
        </div>
      `).join("");
    }

    const sList = document.getElementById("stayList");
    if (trip.stays.length === 0) {
      sList.innerHTML = `<div class="empty-state">暂无住宿记录，点击右上角添加酒店或民宿确认信息</div>`;
    } else {
      sList.innerHTML = trip.stays.map((st, idx) => `
        <div class="item-card">
          <div class="item-card-main">
            <h4><span>${escapeHtml(st.name)}</span><span class="badge badge-soft">¥${Number(st.price || 0)}</span></h4>
            <div class="item-card-meta">
              ${st.address ? `<span>📍 ${escapeHtml(st.address)} <a class="inline-link" href="${formatAmapUrl(st.address)}" target="_blank" rel="noopener">地图 ↗</a></span>` : ""}
              <span>📅 ${escapeHtml(st.dates || "日期待填")}</span>
              <span>🛏️ ${escapeHtml(st.roomType || "房型待填")}</span>
              <span>⚠️ ${escapeHtml(st.cancelRule || "请确认退改规则")}</span>
              <span>🔖 单号: ${escapeHtml(st.orderNo || "-")}</span>
            </div>
          </div>
          <div class="item-card-actions">
            <button class="badge badge-btn ${st.status === "已确认" || st.status === "已入住" ? "badge-success" : "badge-amber"}"
              data-toggle-stay-status="${idx}" type="button" title="点击切换状态">${escapeHtml(st.status || "待预订")}</button>
            <button class="btn btn-dark btn-xs" data-edit-stay="${idx}" type="button">编辑</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-stay="${idx}" type="button">删</button>
          </div>
        </div>
      `).join("");
    }

    const rList = document.getElementById("reservationList");
    if (trip.reservations.length === 0) {
      rList.innerHTML = `<div class="empty-state">暂无景区预约提醒，点击右上角“+ 添加预约提醒”</div>`;
    } else {
      rList.innerHTML = trip.reservations.map((r, idx) => `
        <div class="item-card ${r.status === "已预约" || r.status === "无需预约" ? "is-done" : ""}">
          <div class="item-card-main">
            <h4>${escapeHtml(r.name)}</h4>
            <div class="item-card-meta">
              <span>⏰ 放号/截止：<strong>${escapeHtml(r.timing || "-")}</strong></span>
              <span>📱 渠道：${escapeHtml(r.channel || "-")}</span>
              <span>🪪 要求：${escapeHtml(r.requirement || "-")}</span>
            </div>
          </div>
          <div class="item-card-actions">
            <button class="badge badge-btn ${r.status === "已预约" ? "badge-success" : r.status === "无需预约" ? "badge-soft" : "badge-danger"}"
              data-toggle-res-status="${idx}" type="button" title="点击切换预约状态">${escapeHtml(r.status || "待预约")}</button>
            <button class="btn btn-dark btn-xs" data-edit-res="${idx}" type="button">编辑</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-res="${idx}" type="button">删</button>
          </div>
        </div>
      `).join("");
    }
  }

  function openTransportModal(editIdx = null, defaultType = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const tr = isEdit ? trip.transports[editIdx] : { type: defaultType || "去程高铁", status: "待预订", code: "", time: "", seat: "", orderNo: "" };
    const types = ["去程高铁", "返程高铁", "去程航班", "返程航班", "市内主力通勤", "当地租车", "大巴 / 轮渡"];
    const typeList = types.includes(tr.type) ? types : [tr.type, ...types];

    openModal(isEdit ? "编辑交通记录" : "添加城际大交通 / 通勤策略", `
      <form id="transportForm" class="form-grid">
        <div class="form-field"><label>类型</label><select name="type">${typeList.map((t) => `<option value="${escapeHtml(t)}" ${tr.type === t ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}</select></div>
        <div class="form-field"><label>状态</label><select name="status">${TRANSPORT_STATUSES.map((s) => `<option value="${s}" ${tr.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
        <div class="form-field span-2"><label>车次 / 航班号 / 线路 *</label><input name="code" type="text" value="${escapeHtml(tr.code)}" required /></div>
        <div class="form-field span-2"><label>出发与到达时间</label><input name="time" type="text" value="${escapeHtml(tr.time)}" /></div>
        <div class="form-field"><label>座位 / 检票口</label><input name="seat" type="text" value="${escapeHtml(tr.seat)}" /></div>
        <div class="form-field"><label>订单号</label><input name="orderNo" type="text" value="${escapeHtml(tr.orderNo)}" /></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelTr">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelTr").onclick = closeModal;
      body.querySelector("#transportForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? tr.id : uid(), type: fd.get("type"), status: fd.get("status"), code: fd.get("code").trim(), time: fd.get("time").trim(), seat: fd.get("seat").trim(), orderNo: fd.get("orderNo").trim() };
        if (isEdit) trip.transports[editIdx] = item; else trip.transports.push(item);
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新交通记录" : "已添加交通记录");
      };
    });
  }

  function openStayModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const st = isEdit ? trip.stays[editIdx] : { name: "", address: trip.hotelBase || "", dates: "", roomType: "", price: 0, status: "已确认", cancelRule: "", orderNo: "" };

    openModal(isEdit ? "编辑住宿信息" : "添加住宿预订", `
      <form id="stayForm" class="form-grid">
        <div class="form-field span-2"><label>酒店 / 民宿名称 *</label><input name="name" type="text" value="${escapeHtml(st.name)}" required /></div>
        <div class="form-field span-2"><label>详细地址</label><input name="address" type="text" value="${escapeHtml(st.address || "")}" /></div>
        <div class="form-field"><label>入住退房日期</label><input name="dates" type="text" value="${escapeHtml(st.dates)}" /></div>
        <div class="form-field"><label>房型与早餐</label><input name="roomType" type="text" value="${escapeHtml(st.roomType)}" /></div>
        <div class="form-field"><label>总房价 (元)</label><input name="price" type="number" min="0" value="${Number(st.price || 0)}" /></div>
        <div class="form-field"><label>预订状态</label><select name="status">${STAY_STATUSES.map((s) => `<option value="${s}" ${st.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
        <div class="form-field span-2"><label>退改规则</label><input name="cancelRule" type="text" value="${escapeHtml(st.cancelRule)}" /></div>
        <div class="form-field span-2"><label>订单号 / 前台电话</label><input name="orderNo" type="text" value="${escapeHtml(st.orderNo)}" /></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelStay">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelStay").onclick = closeModal;
      body.querySelector("#stayForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? st.id : uid(), name: fd.get("name").trim(), address: fd.get("address").trim(), dates: fd.get("dates").trim(), roomType: fd.get("roomType").trim(), price: parseFloat(fd.get("price")) || 0, status: fd.get("status"), cancelRule: fd.get("cancelRule").trim(), orderNo: fd.get("orderNo").trim() };
        if (isEdit) trip.stays[editIdx] = item; else trip.stays.push(item);
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新住宿信息" : "已添加住宿记录");
      };
    });
  }

  function openReservationModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const r = isEdit ? trip.reservations[editIdx] : { name: "", timing: "", channel: "", requirement: "", status: "待预约" };

    openModal(isEdit ? "编辑景区预约提醒" : "添加景区预约 / 门票闹钟", `
      <form id="resForm" class="form-grid">
        <div class="form-field span-2"><label>项目名称 *</label><input name="name" type="text" value="${escapeHtml(r.name)}" required /></div>
        <div class="form-field"><label>放号 / 预约时间</label><input name="timing" type="text" value="${escapeHtml(r.timing)}" /></div>
        <div class="form-field"><label>当前状态</label><select name="status">${RES_STATUSES.map((s) => `<option value="${s}" ${r.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
        <div class="form-field span-2"><label>预约渠道</label><input name="channel" type="text" value="${escapeHtml(r.channel)}" /></div>
        <div class="form-field span-2"><label>入园要求</label><input name="requirement" type="text" value="${escapeHtml(r.requirement)}" /></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelRes">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelRes").onclick = closeModal;
      body.querySelector("#resForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? r.id : uid(), name: fd.get("name").trim(), timing: fd.get("timing").trim(), status: fd.get("status"), channel: fd.get("channel").trim(), requirement: fd.get("requirement").trim() };
        if (isEdit) trip.reservations[editIdx] = item; else trip.reservations.push(item);
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新预约提醒" : "已添加预约提醒");
      };
    });
  }

  // 4. 美食与伴手礼
  function renderFoodShop(trip) {
    const filterEl = document.getElementById("foodAreaFilter");
    const prevFilter = filterEl.value || "all";
    const areas = [...new Set(trip.foods.map((f) => f.area).filter(Boolean))];
    filterEl.innerHTML = `<option value="all">全部区域 (${trip.foods.length})</option>` + areas.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
    filterEl.value = areas.includes(prevFilter) ? prevFilter : "all";

    const currentArea = filterEl.value;
    const fList = document.getElementById("foodList");
    const visibleFoods = trip.foods.map((f, idx) => ({ ...f, idx })).filter((f) => currentArea === "all" || f.area === currentArea);

    fList.innerHTML = visibleFoods.length === 0
      ? `<div class="empty-state">暂无该区域的美食记录，点右上角“+ 添加餐厅”补充吧！</div>`
      : visibleFoods.map((f) => `
        <div class="item-card ${f.done ? "is-done" : ""}">
          <div class="item-card-main">
            <h4>
              <span class="badge badge-teal">${escapeHtml(f.area || "其他")}</span>
              <span>${escapeHtml(f.name)}</span>
              ${Number(f.avgPrice) > 0 ? `<span class="badge badge-soft">人均 ¥${Number(f.avgPrice)}</span>` : ""}
            </h4>
            <div class="item-card-meta">
              <span>🍽️ 推荐：${escapeHtml(f.dishes || "-")}</span>
              <span>💡 提示：${escapeHtml(f.tip || "-")}</span>
            </div>
          </div>
          <div class="item-card-actions">
            <a class="btn btn-dark btn-xs" href="${formatAmapUrl(`${trip.destination || ""} ${f.name}`)}" target="_blank" rel="noopener">定位</a>
            <button class="badge badge-btn ${f.done ? "badge-success" : "badge-amber"}" data-toggle-food="${f.idx}" type="button">${f.done ? "✓ 已吃" : "想去"}</button>
            <button class="btn btn-dark btn-xs" data-edit-food="${f.idx}" type="button">编辑</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-food="${f.idx}" type="button">删</button>
          </div>
        </div>
      `).join("");

    const svList = document.getElementById("souvenirList");
    svList.innerHTML = trip.souvenirs.length === 0
      ? `<div class="empty-state">暂无伴手礼或纪念品清单，点右上角添加吧！</div>`
      : trip.souvenirs.map((s, idx) => `
        <div class="item-card ${s.done ? "is-done" : ""}">
          <div class="item-card-main">
            <h4><span>${escapeHtml(s.name)}</span>${Number(s.estPrice) > 0 ? `<span class="badge badge-soft">约 ¥${Number(s.estPrice)}</span>` : ""}</h4>
            <div class="item-card-meta"><span>👤 对象：${escapeHtml(s.recipient || "自留/送人")}</span><span>🛍️ 渠道：${escapeHtml(s.channel || "-")}</span></div>
          </div>
          <div class="item-card-actions">
            <button class="badge badge-btn ${s.done ? "badge-success" : "badge-amber"}" data-toggle-souvenir="${idx}" type="button">${s.done ? "✓ 已买" : "待采购"}</button>
            <button class="btn btn-dark btn-xs" data-edit-souvenir="${idx}" type="button">编辑</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-souvenir="${idx}" type="button">删</button>
          </div>
        </div>
      `).join("");
  }

  function openFoodModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const f = isEdit ? trip.foods[editIdx] : { name: "", area: "武林门/环城西路", dishes: "", avgPrice: 60, tip: "", done: false };
    const areaPresets = ["武林门/环城西路", "西湖湖滨", "小河直街/拱宸桥", "南宋御街/河坊街", "龙井/满觉陇", "其他"];

    openModal(isEdit ? "编辑美食餐厅" : "添加美食 / 咖啡馆", `
      <form id="foodForm" class="form-grid">
        <div class="form-field span-2"><label>店名 *</label><input name="name" type="text" value="${escapeHtml(f.name)}" required /></div>
        <div class="form-field"><label>所在区域</label><input name="area" list="foodAreaList" type="text" value="${escapeHtml(f.area)}" /><datalist id="foodAreaList">${areaPresets.map((a) => `<option value="${a}">`).join("")}</datalist></div>
        <div class="form-field"><label>预估人均 (元)</label><input name="avgPrice" type="number" min="0" value="${Number(f.avgPrice || 0)}" /></div>
        <div class="form-field span-2"><label>招牌必点</label><input name="dishes" type="text" value="${escapeHtml(f.dishes)}" /></div>
        <div class="form-field span-2"><label>备注提示</label><input name="tip" type="text" value="${escapeHtml(f.tip)}" /></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelFood">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelFood").onclick = closeModal;
      body.querySelector("#foodForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? f.id : uid(), done: isEdit ? Boolean(f.done) : false, name: fd.get("name").trim(), area: fd.get("area").trim() || "其他", avgPrice: parseFloat(fd.get("avgPrice")) || 0, dishes: fd.get("dishes").trim(), tip: fd.get("tip").trim() };
        if (isEdit) trip.foods[editIdx] = item;
        else {
          trip.foods.push(item);
          const filterEl = document.getElementById("foodAreaFilter");
          if (filterEl && filterEl.value !== "all" && filterEl.value !== item.area) filterEl.value = "all";
        }
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新美食清单" : "已添加到美食榜");
      };
    });
  }

  function openSouvenirModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const s = isEdit ? trip.souvenirs[editIdx] : { name: "", recipient: "双人留念", estPrice: 80, channel: "", done: false };

    openModal(isEdit ? "编辑伴手礼 / 纪念品" : "添加伴手礼 / 纪念品", `
      <form id="souvenirForm" class="form-grid">
        <div class="form-field span-2"><label>物品名称 *</label><input name="name" type="text" value="${escapeHtml(s.name)}" required /></div>
        <div class="form-field"><label>送给谁 / 用途</label><input name="recipient" type="text" value="${escapeHtml(s.recipient)}" /></div>
        <div class="form-field"><label>预估金额 (元)</label><input name="estPrice" type="number" min="0" value="${Number(s.estPrice || 0)}" /></div>
        <div class="form-field span-2"><label>购买渠道 / 寄回方式</label><input name="channel" type="text" value="${escapeHtml(s.channel)}" /></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelSouvenir">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelSouvenir").onclick = closeModal;
      body.querySelector("#souvenirForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? s.id : uid(), done: isEdit ? Boolean(s.done) : false, name: fd.get("name").trim(), recipient: fd.get("recipient").trim(), estPrice: parseFloat(fd.get("estPrice")) || 0, channel: fd.get("channel").trim() };
        if (isEdit) trip.souvenirs[editIdx] = item; else trip.souvenirs.push(item);
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新伴手礼清单" : "已添加采购项");
      };
    });
  }

  // 5. 预算与记账
  function renderBudget(trip) {
    const limit = Number(trip.budgetLimit || 0);
    const totalSpent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const pct = limit > 0 ? Math.min(100, Math.round((totalSpent / limit) * 100)) : 0;

    document.getElementById("bdTarget").textContent = `¥${limit.toLocaleString()}`;
    document.getElementById("bdProgressBar").style.width = `${pct}%`;
    document.getElementById("bdProgressNote").textContent = limit > 0 ? `已使用 ${pct}%${totalSpent > limit ? "（已超预算！）" : ""}` : "未设置预算上限";
    document.getElementById("bdTotalSpent").textContent = `¥${totalSpent.toLocaleString()}`;
    document.getElementById("bdPerPerson").textContent = `共 ${trip.expenses.length} 笔花销 · 人均约 ¥${(totalSpent / 2).toFixed(0)}`;

    const remaining = limit - totalSpent;
    const remEl = document.getElementById("bdRemaining");
    remEl.textContent = `¥${remaining.toLocaleString()}`;
    remEl.style.color = remaining < 0 ? "var(--danger)" : "var(--teal)";
    document.getElementById("bdRemainingNote").textContent = limit <= 0 ? "点击右上角修改总预算" : (remaining >= 0 ? "预算空间充足" : `已超出预算 ¥${Math.abs(remaining).toLocaleString()}`);

    const pA = trip.partnerA || "天豪";
    const pB = trip.partnerB || "紫薇";
    const catTotals = {};
    DEFAULT_EXPENSE_CATEGORIES.forEach((c) => { catTotals[c] = 0; });
    trip.expenses.forEach((e) => {
      const cat = e.category || "其他";
      catTotals[cat] = (catTotals[cat] || 0) + Number(e.amount || 0);
    });

    document.getElementById("budgetCategories").innerHTML = Object.entries(catTotals).map(([cat, val]) => {
      const ratio = totalSpent > 0 ? Math.round((val / totalSpent) * 100) : 0;
      return `<div><div class="cat-row-top"><span>${escapeHtml(cat)}</span><strong>¥${val.toLocaleString()} (${ratio}%)</strong></div><div class="progress-track"><div class="progress-fill" style="width:${ratio}%"></div></div></div>`;
    }).join("");

    const expList = document.getElementById("expenseList");
    expList.innerHTML = trip.expenses.length === 0
      ? `<div class="empty-state">还没有记账，点击右上角“+ 记一笔花销”</div>`
      : trip.expenses.map((e, idx) => {
        const payerLabel = e.payer === "A" ? pA : (e.payer === "B" ? pB : "共同");
        return `
          <div class="expense-row">
            <div>
              <strong>${escapeHtml(e.title)}</strong>
              <div class="muted-text">${escapeHtml(e.date || "")} · ${escapeHtml(e.category)} · ${escapeHtml(payerLabel)}支出${e.note ? ` · ${escapeHtml(e.note)}` : ""}</div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="expense-amount">¥${Number(e.amount).toLocaleString()}</span>
              <button class="btn btn-dark btn-xs" data-edit-expense="${idx}" type="button">编辑</button>
              <button class="btn btn-ghost btn-xs text-danger" data-del-expense="${idx}" type="button">删</button>
            </div>
          </div>
        `;
      }).join("");
  }

  function openBudgetLimitModal() {
    const trip = currentTrip();
    openModal("修改双人总预算目标", `
      <form id="budgetLimitForm" class="form-grid">
        <div class="form-field span-2"><label>总预算上限 (元)</label><input name="limit" type="number" min="0" step="100" value="${Number(trip.budgetLimit || 0)}" required /></div>
        <div class="modal-footer span-2"><button type="submit" class="btn btn-primary">保存</button></div>
      </form>
    `, (body) => {
      body.querySelector("#budgetLimitForm").onsubmit = (e) => {
        e.preventDefault();
        trip.budgetLimit = parseFloat(e.target.limit.value) || 0;
        saveState(); closeModal(); renderAll(); showToast("已更新预算上限");
      };
    });
  }

  function openExpenseModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const exp = isEdit ? trip.expenses[editIdx] : { title: "", amount: "", category: DEFAULT_EXPENSE_CATEGORIES[2], payer: "shared", date: new Date().toISOString().slice(0, 10), note: "" };
    const pA = escapeHtml(trip.partnerA || "天豪");
    const pB = escapeHtml(trip.partnerB || "紫薇");
    const catList = [...new Set([...DEFAULT_EXPENSE_CATEGORIES, ...trip.expenses.map((e) => e.category).filter(Boolean)])];

    openModal(isEdit ? "编辑花销记录" : "记一笔旅行花销", `
      <form id="expenseForm" class="form-grid">
        <div class="form-field span-2"><label>消费项目 *</label><input name="title" type="text" value="${escapeHtml(exp.title)}" required /></div>
        <div class="form-field"><label>金额 (元) *</label><input name="amount" type="number" step="0.1" min="0" value="${escapeHtml(exp.amount)}" required /></div>
        <div class="form-field"><label>分类（支持自定义）</label><input name="category" list="expCatList" type="text" value="${escapeHtml(exp.category)}" required /><datalist id="expCatList">${catList.map((c) => `<option value="${escapeHtml(c)}">`).join("")}</datalist></div>
        <div class="form-field"><label>付款人记录</label><select name="payer"><option value="shared" ${exp.payer === "shared" ? "selected" : ""}>共同支出</option><option value="A" ${exp.payer === "A" ? "selected" : ""}>${pA}</option><option value="B" ${exp.payer === "B" ? "selected" : ""}>${pB}</option></select></div>
        <div class="form-field"><label>消费日期</label><input name="date" type="date" value="${escapeHtml(exp.date || "")}" /></div>
        <div class="form-field span-2"><label>备注（选填）</label><input name="note" type="text" value="${escapeHtml(exp.note || "")}" /></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelExp">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "记入账本"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelExp").onclick = closeModal;
      body.querySelector("#expenseForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? exp.id : uid(), title: fd.get("title").trim(), amount: parseFloat(fd.get("amount")) || 0, category: fd.get("category").trim() || "其他", payer: fd.get("payer"), date: fd.get("date"), note: fd.get("note").trim() };
        if (isEdit) trip.expenses[editIdx] = item; else trip.expenses.unshift(item);
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新花销记录" : "已记入账本");
      };
    });
  }

  // 6. 行李清单
  function renderPacking(trip) {
    const filter = document.getElementById("packingOwnerFilter").value;
    const pA = trip.partnerA || "天豪";
    const pB = trip.partnerB || "紫薇";
    const ownerMap = { A: pA + "带", B: pB + "带", both: "各自带" };

    const grid = document.getElementById("packingGrid");
    const groups = {};
    DEFAULT_PACKING_CATEGORIES.forEach((c) => { groups[c] = []; });
    trip.packing.forEach((item) => { if (item.category && !groups[item.category]) groups[item.category] = []; });

    trip.packing.forEach((item, originalIdx) => {
      if (filter === "unchecked" && item.checked) return;
      if ((filter === "A" || filter === "B" || filter === "both") && item.owner !== filter) return;
      const cat = item.category || "其他物品";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push({ ...item, originalIdx });
    });

    grid.innerHTML = Object.entries(groups).map(([cat, items]) => `
      <div class="card">
        <div class="card-header-row">
          <h2 class="card-title">${escapeHtml(cat)} (${items.filter((i) => i.checked).length}/${items.length})</h2>
          <button class="btn btn-dark btn-xs" data-add-pack-cat="${escapeHtml(cat)}" type="button">+ 添加</button>
        </div>
        <div class="check-list">
          ${items.length === 0 ? `<div class="muted-text">该筛选下暂无物品</div>` : items.map((item) => `
            <div class="check-row ${item.checked ? "checked" : ""}">
              <label class="check-left">
                <input type="checkbox" data-toggle-pack="${item.originalIdx}" ${item.checked ? "checked" : ""} />
                <span class="check-title">${escapeHtml(item.name)}</span>
              </label>
              <div class="row-actions">
                <button class="badge badge-btn ${item.owner === "A" ? "badge-teal" : item.owner === "B" ? "badge-amber" : "badge-soft"}"
                  data-cycle-pack-owner="${item.originalIdx}" type="button" title="点击切换负责人">${escapeHtml(ownerMap[item.owner] || "各自带")}</button>
                <button class="btn btn-dark btn-xs" data-edit-pack="${item.originalIdx}" type="button">改</button>
                <button class="btn btn-ghost btn-xs text-danger" data-del-pack="${item.originalIdx}" type="button">删</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  function openPackingModal(editIdx = null, presetCategory = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const p = isEdit ? trip.packing[editIdx] : { name: "", category: presetCategory || DEFAULT_PACKING_CATEGORIES[0], owner: "both", checked: false };
    const catList = [...new Set([...DEFAULT_PACKING_CATEGORIES, ...trip.packing.map((x) => x.category).filter(Boolean)])];

    openModal(isEdit ? "编辑行李物品" : "添加行李物品", `
      <form id="packingForm" class="form-grid">
        <div class="form-field span-2"><label>物品名称 *</label><input name="name" type="text" value="${escapeHtml(p.name)}" required /></div>
        <div class="form-field"><label>分类（支持自定义）</label><input name="category" list="packCatList" type="text" value="${escapeHtml(p.category)}" required /><datalist id="packCatList">${catList.map((c) => `<option value="${escapeHtml(c)}">`).join("")}</datalist></div>
        <div class="form-field"><label>由谁负责带？</label><select name="owner"><option value="both" ${p.owner === "both" ? "selected" : ""}>各自携带</option><option value="A" ${p.owner === "A" ? "selected" : ""}>${escapeHtml(trip.partnerA || "天豪")}负责带</option><option value="B" ${p.owner === "B" ? "selected" : ""}>${escapeHtml(trip.partnerB || "紫薇")}负责带</option></select></div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelPack">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存修改" : "加入清单"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelPack").onclick = closeModal;
      body.querySelector("#packingForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? p.id : uid(), name: fd.get("name").trim(), category: fd.get("category").trim() || "其他物品", owner: fd.get("owner"), checked: isEdit ? Boolean(p.checked) : false };
        if (isEdit) trip.packing[editIdx] = item;
        else {
          trip.packing.push(item);
          const packFilter = document.getElementById("packingOwnerFilter");
          if (packFilter && packFilter.value !== "all" && packFilter.value !== item.owner && packFilter.value !== "unchecked") packFilter.value = "all";
        }
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新行李物品" : "已添加到行李清单");
      };
    });
  }

  // 7. 待办与愿望单
  function renderChecklist(trip) {
    const todoEl = document.getElementById("todoList");
    todoEl.innerHTML = trip.todos.length === 0
      ? `<div class="empty-state">暂无待办事项</div>`
      : trip.todos.map((t, idx) => `
        <div class="check-row ${t.done ? "checked" : ""}">
          <label class="check-left">
            <input type="checkbox" data-toggle-todo="${idx}" ${t.done ? "checked" : ""} />
            ${t.stage ? `<span class="badge badge-teal">${escapeHtml(t.stage)}</span>` : ""}
            <span class="check-title">${escapeHtml(t.text)}</span>
          </label>
          <div class="row-actions">
            <button class="btn btn-outline btn-xs" data-up-todo="${idx}" type="button" ${idx === 0 ? "disabled" : ""}>↑</button>
            <button class="btn btn-outline btn-xs" data-down-todo="${idx}" type="button" ${idx === trip.todos.length - 1 ? "disabled" : ""}>↓</button>
            <button class="btn btn-dark btn-xs" data-edit-todo="${idx}" type="button">改</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-todo="${idx}" type="button">删</button>
          </div>
        </div>
      `).join("");

    const wishEl = document.getElementById("wishList");
    wishEl.innerHTML = trip.wishes.length === 0
      ? `<div class="empty-state">写下你们最想一起做的事或小约定吧！</div>`
      : trip.wishes.map((w, idx) => `
        <div class="check-row ${w.done ? "checked" : ""}">
          <label class="check-left">
            <input type="checkbox" data-toggle-wish="${idx}" ${w.done ? "checked" : ""} />
            <span class="check-title">${escapeHtml(w.text)}</span>
          </label>
          <div class="row-actions">
            <button class="btn btn-outline btn-xs" data-up-wish="${idx}" type="button" ${idx === 0 ? "disabled" : ""}>↑</button>
            <button class="btn btn-outline btn-xs" data-down-wish="${idx}" type="button" ${idx === trip.wishes.length - 1 ? "disabled" : ""}>↓</button>
            <button class="btn btn-dark btn-xs" data-edit-wish="${idx}" type="button">改</button>
            <button class="btn btn-ghost btn-xs text-danger" data-del-wish="${idx}" type="button">删</button>
          </div>
        </div>
      `).join("");
  }

  function openTodoModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const t = isEdit ? trip.todos[editIdx] : { stage: "出发前3天", text: "", done: false };
    const stages = ["出发前7天", "出发前3天", "出发前1天", "当天出门前", "旅途中", "返程前"];

    openModal(isEdit ? "编辑行前待办" : "添加行前待办事项", `
      <form id="todoForm" class="form-grid">
        <div class="form-field span-2"><label>时间阶段</label><input name="stage" list="todoStages" type="text" value="${escapeHtml(t.stage || "")}" /><datalist id="todoStages">${stages.map((s) => `<option value="${s}">`).join("")}</datalist></div>
        <div class="form-field span-2"><label>待办内容 *</label><input name="text" type="text" value="${escapeHtml(t.text)}" required /></div>
        <div class="modal-footer span-2"><button type="button" class="btn btn-outline" id="btnCancelTodo">取消</button><button type="submit" class="btn btn-primary">${isEdit ? "保存" : "添加"}</button></div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelTodo").onclick = closeModal;
      body.querySelector("#todoForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = { id: isEdit ? t.id : uid(), stage: fd.get("stage").trim(), text: fd.get("text").trim(), done: isEdit ? Boolean(t.done) : false };
        if (!item.text) return;
        if (isEdit) trip.todos[editIdx] = item; else trip.todos.push(item);
        saveState(); closeModal(); renderAll(); showToast(isEdit ? "已更新待办" : "已添加行前待办");
      };
    });
  }

  function openWishModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const w = isEdit ? trip.wishes[editIdx] : { text: "", done: false };

    openModal(isEdit ? "编辑心愿 / 约定" : "添加双人愿望 / 约定", `
      <form id="wishForm" class="form-grid">
        <div class="form-field span-2"><label>内容 *</label><input name="text" type="text" value="${escapeHtml(w.text)}" required /></div>
        <div class="modal-footer span-2"><button type="button" class="btn btn-outline" id="btnCancelWish">取消</button><button type="submit" class="btn btn-primary">${isEdit ? "保存" : "添加"}</button></div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelWish").onclick = closeModal;
      body.querySelector("#wishForm").onsubmit = (e) => {
        e.preventDefault();
        const text = e.target.text.value.trim();
        if (!text) return;
        const item = { id: isEdit ? w.id : uid(), text, done: isEdit ? Boolean(w.done) : false };
        if (isEdit) trip.wishes[editIdx] = item; else trip.wishes.push(item);
        saveState(); closeModal(); renderChecklist(trip); showToast(isEdit ? "已更新愿望单" : "已添加到愿望单");
      };
    });
  }

  function openTipsManagerModal() {
    const trip = currentTrip();
    const syncInputsToTips = (body) => {
      const inputs = [...body.querySelectorAll(".tip-edit-input")];
      if (inputs.length > 0) trip.tips = inputs.map((inp) => inp.value);
    };
    const renderTipsBody = (body) => {
      const tips = trip.tips || [];
      body.innerHTML = `
        <div class="stack-list">
          ${tips.map((t, i) => `
            <div class="check-row">
              <input type="text" class="tip-edit-input" data-tip-idx="${i}" value="${escapeHtml(t)}" />
              <button class="btn btn-ghost btn-xs text-danger" data-del-tip="${i}" type="button">删</button>
            </div>
          `).join("")}
        </div>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <input id="newTipInput" type="text" placeholder="输入一条新的双人小约定..." />
          <button id="btnAddTipItem" class="btn btn-outline btn-sm" type="button">+ 添加</button>
        </div>
        <div class="modal-footer"><button id="btnSaveTipsModal" class="btn btn-primary" type="button">保存全部约定</button></div>
      `;
      body.querySelectorAll("[data-del-tip]").forEach((btn) => {
        btn.onclick = () => { syncInputsToTips(body); trip.tips.splice(parseInt(btn.dataset.delTip, 10), 1); renderTipsBody(body); };
      });
      body.querySelector("#btnAddTipItem").onclick = () => {
        syncInputsToTips(body);
        const val = body.querySelector("#newTipInput").value.trim();
        if (!val) return;
        trip.tips.push(val);
        renderTipsBody(body);
      };
      body.querySelector("#btnSaveTipsModal").onclick = () => {
        syncInputsToTips(body);
        trip.tips = trip.tips.map((s) => s.trim()).filter(Boolean);
        if (trip.tips.length === 0) trip.tips = [...DEFAULT_TIPS];
        saveState(); closeModal(); renderSidebarTips(trip); showToast("已更新双人小约定");
      };
    };
    openModal("编辑“双人小约定”", "", renderTipsBody);
  }

  function buildShareText(trip) {
    const lines = [
      `💖 ${trip.partnerA || "天豪"}＆${trip.partnerB || "紫薇"} · ${trip.title}`,
      `📍 ${trip.destination || "-"} ｜ 📅 ${trip.startDate || "?"} ~ ${trip.endDate || "?"}`,
      trip.hotelBase ? `🏨 酒店据点：${trip.hotelBase}` : "",
      trip.weather ? `🧥 天气穿衣：${trip.weather}` : "",
      ""
    ].filter((x) => x !== "");
    trip.days.forEach((d) => {
      lines.push(`=== ${d.label}${d.date ? ` (${d.date})` : ""} ===`);
      if (d.note) lines.push(`提示：${d.note}`);
      d.stops.forEach((s, i) => {
        lines.push(`${i + 1}. [${s.time || "时间待定"}] ${s.name}（${s.transportMode} · 约${s.durationMin || 0}分钟）`);
        if (s.transitNote) lines.push(`   接驳：${s.transitNote}`);
        if (s.bookingNeed && s.bookingNeed !== "无需预约" && s.bookingNeed !== "无需提前预约") lines.push(`   预约：${s.bookingNeed}`);
        if (s.planB) lines.push(`   Plan B：${s.planB}`);
      });
      lines.push("");
    });
    return lines.join("\n");
  }

  function switchToTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
    if (tabName === "routes" && routeViewMode === "map") {
      setTimeout(() => {
        const trip = currentTrip();
        fitMapToDay(trip, trip.days[activeDayIndex]);
        renderMapOnly();
      }, 20);
    }
    if (tabName === "bookings" && bookingViewMode === "flow") {
      setTimeout(() => {
        fitBookingFlow();
      }, 20);
    }
  }

  // ================= 事件绑定 =================
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchToTab(btn.dataset.tab));
  });

  document.getElementById("tab-overview").addEventListener("click", (e) => {
    const gotoBtn = e.target.closest("[data-goto-tab]");
    if (gotoBtn) {
      switchToTab(gotoBtn.dataset.gotoTab);
      return;
    }
    const dayBtn = e.target.closest("[data-jump-day]");
    if (dayBtn) {
      activeDayIndex = parseInt(dayBtn.dataset.jumpDay, 10);
      mapState.selectedStopIdx = 0;
      switchToTab("routes");
      renderRoutes(currentTrip());
    }
  });

  document.getElementById("btnJumpToMap").addEventListener("click", () => switchToTab("routes"));
  document.getElementById("btnQuickEditProfile").addEventListener("click", openQuickProfileModal);
  document.getElementById("btnEditWeatherCard").addEventListener("click", openWeatherModal);
  document.getElementById("btnEditNotesCard").addEventListener("click", openNotesModal);
  document.getElementById("btnOverviewEditBudget").addEventListener("click", openBudgetLimitModal);

  document.getElementById("btnNextTip").addEventListener("click", () => {
    const trip = currentTrip();
    const tips = trip.tips && trip.tips.length > 0 ? trip.tips : DEFAULT_TIPS;
    tipIndex = (tipIndex + 1) % tips.length;
    renderSidebarTips(trip);
  });
  document.getElementById("btnManageTips").addEventListener("click", openTipsManagerModal);

  document.getElementById("tripSelector").addEventListener("change", (e) => {
    state.activeTripId = e.target.value;
    activeDayIndex = 0;
    mapState.selectedStopIdx = 0;
    fitMapToDay(currentTrip(), currentTrip().days[0]);
    saveState();
    renderAll();
  });

  document.getElementById("btnNewTrip").addEventListener("click", () => {
    openModal("新建双人旅行计划", `
      <form id="newTripForm" class="form-grid">
        <div class="form-field span-2"><label>行程名称 *</label><input name="title" type="text" placeholder="例如：青岛 3天2晚 看海吃海鲜" required /></div>
        <div class="form-field span-2"><label>目的地</label><input name="destination" type="text" placeholder="例如：山东 · 青岛" /></div>
        <div class="form-field"><label>出发日期</label><input name="startDate" type="date" /></div>
        <div class="form-field"><label>返程日期</label><input name="endDate" type="date" /></div>
        <div class="modal-footer span-2"><button type="submit" class="btn btn-primary">创建并开始规划</button></div>
      </form>
    `, (body) => {
      body.querySelector("#newTripForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const nt = createBlankTrip(fd.get("title").trim(), fd.get("destination").trim(), fd.get("startDate"), fd.get("endDate"));
        state.trips.unshift(nt);
        state.activeTripId = nt.id;
        activeDayIndex = 0;
        mapState.selectedStopIdx = 0;
        saveState(); closeModal(); renderAll(); showToast("已创建新行程！");
      };
    });
  });

  document.getElementById("btnResetSample").addEventListener("click", () => {
    const sample = createSampleTrip();
    state.trips.unshift(sample);
    state.activeTripId = sample.id;
    activeDayIndex = 0;
    mapState.selectedStopIdx = 0;
    fitMapToDay(sample, sample.days[0]);
    saveState();
    renderAll();
    showToast("已载入默认《元旦杭州》跨年方案（原行程已保留在下拉列表）");
  });

  document.getElementById("btnDeleteTrip").addEventListener("click", () => {
    if (state.trips.length <= 1) {
      showToast("至少需要保留一个行程，你可以直接修改当前行程或先新建一个");
      return;
    }
    const trip = currentTrip();
    const idx = state.trips.findIndex((t) => t.id === trip.id);
    if (!confirm(`确定要删除行程“${trip.title}”吗？`)) return;
    state.trips.splice(idx, 1);
    state.activeTripId = state.trips[0].id;
    activeDayIndex = 0;
    saveState(); renderAll();
    showToast(`已删除行程“${trip.title}”`, () => { state.trips.splice(idx, 0, trip); state.activeTripId = trip.id; });
  });

  // 路线视图切换 & 天数切换
  document.getElementById("btnViewMap").addEventListener("click", () => {
    routeViewMode = "map";
    renderRoutes(currentTrip());
    fitMapToDay(currentTrip(), currentTrip().days[activeDayIndex]);
    renderMapOnly();
  });
  document.getElementById("btnViewList").addEventListener("click", () => {
    routeViewMode = "list";
    renderRoutes(currentTrip());
  });

  document.getElementById("dayTabsBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".day-tab");
    if (!btn) return;
    activeDayIndex = parseInt(btn.dataset.dayIdx, 10);
    const day = currentTrip().days[activeDayIndex];
    mapState.selectedStopIdx = day && day.stops.length > 0 ? 0 : null;
    fitMapToDay(currentTrip(), day);
    renderRoutes(currentTrip());
  });

  document.getElementById("btnAddDay").addEventListener("click", () => {
    const trip = currentTrip();
    const n = trip.days.length;
    trip.days.push({ id: uid(), date: "", label: `Day ${n} · 新日程`, note: "", stops: [] });
    activeDayIndex = trip.days.length - 1;
    mapState.selectedStopIdx = null;
    saveState(); renderAll();
    showToast("已新增一天日程，可点击“编辑当天”修改标题和日期");
  });

  document.getElementById("btnOpenAddStop").addEventListener("click", () => openStopModal(null));

  // 地图拖拽、滚轮缩放、Pinch 缩放与点选事件
  const mapVp = document.getElementById("routeMapViewport");
  let dragInfo = null;
  let pinchStartDist = null;
  let pinchStartZoom = null;

  mapVp.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".map-controls, .map-mode-bar, .map-inspector, .map-top-overlay")) return;
    if (e.target.closest(".map-pin")) return; // 交由 click 处理站点选择
    mapVp.setPointerCapture(e.pointerId);
    dragInfo = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startCenterLat: mapState.centerLat,
      startCenterLng: mapState.centerLng,
      moved: false
    };
  });

  mapVp.addEventListener("pointermove", (e) => {
    if (!dragInfo || dragInfo.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragInfo.startX;
    const dy = e.clientY - dragInfo.startY;
    if (Math.hypot(dx, dy) > 4) dragInfo.moved = true;
    const startWX = lngToWorldX(dragInfo.startCenterLng, mapState.zoom);
    const startWY = latToWorldY(dragInfo.startCenterLat, mapState.zoom);
    const next = worldXYToLatLng(startWX - dx, startWY - dy, mapState.zoom);
    mapState.centerLat = next.lat;
    mapState.centerLng = next.lng;
    renderMapOnly();
  });

  mapVp.addEventListener("pointerup", (e) => {
    if (dragInfo && dragInfo.pointerId === e.pointerId) {
      const wasMoved = dragInfo.moved;
      dragInfo = null;
      if (!wasMoved && mapState.pickingCallback) {
        const rect = mapVp.getBoundingClientRect();
        const coords = screenToLatLng(e.clientX - rect.left, e.clientY - rect.top);
        mapState.pickingCallback(coords);
      }
    }
  });

  mapVp.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = mapVp.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const cursorGeo = screenToLatLng(mx, my);
    const delta = e.deltaY < 0 ? 0.45 : -0.45;
    const newZ = Math.max(10.5, Math.min(17.5, Number((mapState.zoom + delta).toFixed(2))));
    if (newZ === mapState.zoom) return;
    mapState.zoom = newZ;
    const { w, h } = getViewportSize();
    const newCenterWX = lngToWorldX(cursorGeo.lng, newZ) - (mx - w / 2);
    const newCenterWY = latToWorldY(cursorGeo.lat, newZ) - (my - h / 2);
    const nc = worldXYToLatLng(newCenterWX, newCenterWY, newZ);
    mapState.centerLat = nc.lat;
    mapState.centerLng = nc.lng;
    renderMapOnly();
  }, { passive: false });

  // 双指缩放支持（移动端）
  mapVp.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      pinchStartDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pinchStartZoom = mapState.zoom;
    }
  }, { passive: true });

  mapVp.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2 && pinchStartDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / pinchStartDist;
      const newZ = Math.max(10.5, Math.min(17.5, pinchStartZoom + Math.log2(ratio)));
      mapState.zoom = Number(newZ.toFixed(2));
      renderMapOnly();
    }
  }, { passive: true });

  mapVp.addEventListener("touchend", () => { pinchStartDist = null; }, { passive: true });

  // 地图内站点点击、底图切换、缩放按钮
  mapVp.addEventListener("click", (e) => {
    if (mapState.pickingCallback) return;
    const pinStop = e.target.closest("[data-pin-stop]");
    if (pinStop) {
      focusStopOnMap(parseInt(pinStop.dataset.pinStop, 10));
      return;
    }
    const pinHotel = e.target.closest("[data-pin-hotel]");
    if (pinHotel) {
      const hc = currentTrip().hotelCoords || { lat: 30.2718, lng: 120.1588 };
      mapState.centerLat = hc.lat;
      mapState.centerLng = hc.lng;
      mapState.zoom = 15.0;
      renderMapOnly();
      showToast(`已定位到酒店：${currentTrip().hotelBase || "环城西路92号"}`);
    }
  });

  document.getElementById("btnMapStyleReal").addEventListener("click", () => {
    mapState.style = "real";
    document.getElementById("btnMapStyleReal").classList.add("active");
    document.getElementById("btnMapStyleSat").classList.remove("active");
    document.getElementById("btnMapStyleSketch").classList.remove("active");
    renderMapOnly();
  });
  document.getElementById("btnMapStyleSat").addEventListener("click", () => {
    mapState.style = "sat";
    document.getElementById("btnMapStyleSat").classList.add("active");
    document.getElementById("btnMapStyleReal").classList.remove("active");
    document.getElementById("btnMapStyleSketch").classList.remove("active");
    renderMapOnly();
  });
  document.getElementById("btnMapStyleSketch").addEventListener("click", () => {
    mapState.style = "sketch";
    document.getElementById("btnMapStyleSketch").classList.add("active");
    document.getElementById("btnMapStyleReal").classList.remove("active");
    document.getElementById("btnMapStyleSat").classList.remove("active");
    renderMapOnly();
  });

  document.getElementById("btnZoomIn").addEventListener("click", () => {
    mapState.zoom = Math.min(18.0, Number((mapState.zoom + 0.5).toFixed(2)));
    renderMapOnly();
  });
  document.getElementById("btnZoomOut").addEventListener("click", () => {
    mapState.zoom = Math.max(10.5, Number((mapState.zoom - 0.5).toFixed(2)));
    renderMapOnly();
  });
  document.getElementById("btnMapFit").addEventListener("click", () => {
    const trip = currentTrip();
    fitMapToDay(trip, trip.days[activeDayIndex]);
    renderMapOnly();
  });
  document.getElementById("btnMapHotel").addEventListener("click", () => {
    const hc = currentTrip().hotelCoords || { lat: 30.2718, lng: 120.1588 };
    mapState.centerLat = hc.lat;
    mapState.centerLng = hc.lng;
    mapState.zoom = 15.2;
    renderMapOnly();
  });
  document.getElementById("btnMapFullscreen").addEventListener("click", () => {
    mapState.fullscreen = !mapState.fullscreen;
    mapVp.classList.toggle("is-fullscreen", mapState.fullscreen);
    setTimeout(() => {
      fitMapToDay(currentTrip(), currentTrip().days[activeDayIndex]);
      renderMapOnly();
    }, 30);
  });

  // 地图悬浮详情卡 + 地铁条点击 + 列表视图共用节点操作
  function handleStopAction(act, idx) {
    const trip = currentTrip();
    const day = trip.days[activeDayIndex];
    if (!day || !day.stops[idx]) return;

    if (act === "toggle-stop") {
      day.stops[idx].done = !day.stops[idx].done;
    } else if (act === "toggle-planb") {
      day.stops[idx].planBActive = !day.stops[idx].planBActive;
      showToast(day.stops[idx].planBActive ? "已切换为 Plan B 执行中" : "已切回原主方案");
    } else if (act === "up-stop" && idx > 0) {
      [day.stops[idx - 1], day.stops[idx]] = [day.stops[idx], day.stops[idx - 1]];
      mapState.selectedStopIdx = idx - 1;
    } else if (act === "down-stop" && idx < day.stops.length - 1) {
      [day.stops[idx + 1], day.stops[idx]] = [day.stops[idx], day.stops[idx + 1]];
      mapState.selectedStopIdx = idx + 1;
    } else if (act === "move-stop") {
      openMoveStopModal(idx);
      return;
    } else if (act === "edit-stop") {
      openStopModal(idx);
      return;
    } else if (act === "del-stop") {
      const removed = day.stops.splice(idx, 1)[0];
      mapState.selectedStopIdx = day.stops.length > 0 ? Math.max(0, idx - 1) : null;
      saveState();
      renderAll();
      showToast(`已删除节点“${removed.name}”`, () => {
        day.stops.splice(idx, 0, removed);
        mapState.selectedStopIdx = idx;
      });
      return;
    }
    saveState();
    renderAll();
  }

  document.getElementById("mapInspectorCard").addEventListener("click", (e) => {
    if (e.target.closest("#btnCloseInspector")) {
      mapState.selectedStopIdx = null;
      renderMapOnly();
      return;
    }
    const navBtn = e.target.closest("[data-insp-nav]");
    if (navBtn) {
      focusStopOnMap(parseInt(navBtn.dataset.inspNav, 10));
      return;
    }
    const actBtn = e.target.closest("button[data-act]");
    if (actBtn) handleStopAction(actBtn.dataset.act, parseInt(actBtn.dataset.idx, 10));
  });

  document.getElementById("mapMetroStrip").addEventListener("click", (e) => {
    const stopBtn = e.target.closest("[data-strip-stop]");
    if (stopBtn) {
      focusStopOnMap(parseInt(stopBtn.dataset.stripStop, 10));
      return;
    }
    if (e.target.closest("[data-strip-hotel]")) {
      const hc = currentTrip().hotelCoords || { lat: 30.2718, lng: 120.1588 };
      mapState.centerLat = hc.lat;
      mapState.centerLng = hc.lng;
      mapState.zoom = 15.0;
      renderMapOnly();
    }
  });

  document.getElementById("routeTimeline").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (btn) handleStopAction(btn.dataset.act, parseInt(btn.dataset.idx, 10));
  });

  // 交通、住宿、预约事件（流程图交互 + 列表操作）
  document.getElementById("btnAddTransport").addEventListener("click", () => openTransportModal(null));
  document.getElementById("btnAddStay").addEventListener("click", () => openStayModal(null));
  document.getElementById("btnAddReservation").addEventListener("click", () => openReservationModal(null));

  document.getElementById("btnBookingViewFlow").addEventListener("click", () => {
    bookingViewMode = "flow";
    renderBookings(currentTrip());
    setTimeout(fitBookingFlow, 15);
  });
  document.getElementById("btnBookingViewList").addEventListener("click", () => {
    bookingViewMode = "list";
    renderBookings(currentTrip());
  });

  document.getElementById("bookingFlowStats").addEventListener("click", (e) => {
    if (e.target.closest("#btnToggleFlowPending")) {
      bookingFlowState.onlyPending = !bookingFlowState.onlyPending;
      renderBookings(currentTrip());
    }
  });

  function handleFlowActionTarget(target) {
    const trip = currentTrip();
    const toggleEl = target.closest("[data-flow-toggle]");
    if (toggleEl) {
      const [kind, rawIdx] = toggleEl.dataset.flowToggle.split(":");
      const idx = parseInt(rawIdx, 10);
      if (kind === "transport" && trip.transports[idx]) {
        trip.transports[idx].status = cycleItem(TRANSPORT_STATUSES, trip.transports[idx].status);
        showToast(`交通状态已切换为：${trip.transports[idx].status}`);
      } else if (kind === "stay" && trip.stays[idx]) {
        trip.stays[idx].status = cycleItem(STAY_STATUSES, trip.stays[idx].status);
        showToast(`住宿状态已切换为：${trip.stays[idx].status}`);
      } else if (kind === "res" && trip.reservations[idx]) {
        trip.reservations[idx].status = cycleItem(RES_STATUSES, trip.reservations[idx].status);
        showToast(`预约状态已切换为：${trip.reservations[idx].status}`);
      }
      bookingFlowState.selectedRef = `${kind}:${idx}`;
      saveState();
      renderAll();
      return true;
    }

    const editEl = target.closest("[data-flow-edit]");
    if (editEl) {
      const [kind, rawIdx] = editEl.dataset.flowEdit.split(":");
      const idx = parseInt(rawIdx, 10);
      bookingFlowState.selectedRef = `${kind}:${idx}`;
      if (kind === "transport") openTransportModal(idx);
      else if (kind === "stay") openStayModal(idx);
      else if (kind === "res") openReservationModal(idx);
      return true;
    }

    const delEl = target.closest("[data-flow-del]");
    if (delEl) {
      const [kind, rawIdx] = delEl.dataset.flowDel.split(":");
      const idx = parseInt(rawIdx, 10);
      bookingFlowState.selectedRef = null;
      if (kind === "transport" && trip.transports[idx]) {
        const rm = trip.transports.splice(idx, 1)[0];
        saveState(); renderAll();
        showToast("已删除交通节点", () => trip.transports.splice(idx, 0, rm));
      } else if (kind === "stay" && trip.stays[idx]) {
        const rm = trip.stays.splice(idx, 1)[0];
        saveState(); renderAll();
        showToast("已删除住宿节点", () => trip.stays.splice(idx, 0, rm));
      } else if (kind === "res" && trip.reservations[idx]) {
        const rm = trip.reservations.splice(idx, 1)[0];
        saveState(); renderAll();
        showToast("已删除预约节点", () => trip.reservations.splice(idx, 0, rm));
      }
      return true;
    }

    const addEl = target.closest("[data-flow-add]");
    if (addEl) {
      const mode = addEl.dataset.flowAdd;
      if (mode === "outbound") openTransportModal(null, "去程高铁");
      else if (mode === "local") openTransportModal(null, "市内主力通勤");
      else if (mode === "return") openTransportModal(null, "返程高铁");
      else if (mode === "stay") openStayModal(null);
      else if (mode === "res") openReservationModal(null);
      return true;
    }

    const selEl = target.closest("[data-flow-select]");
    if (selEl) {
      bookingFlowState.selectedRef = selEl.dataset.flowSelect;
      renderBookingFlowchart(trip);
      return true;
    }
    return false;
  }

  document.getElementById("bookingFlowNodes").addEventListener("click", (e) => {
    handleFlowActionTarget(e.target);
  });

  document.getElementById("bookingFlowInspector").addEventListener("click", (e) => {
    handleFlowActionTarget(e.target);
  });

  // 流程图画布拖拽与缩放
  const flowVp = document.getElementById("bookingFlowViewport");
  let flowDrag = null;
  flowVp.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".flow-node, button, a")) return;
    flowVp.setPointerCapture(e.pointerId);
    flowVp.classList.add("is-dragging");
    flowDrag = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, startTx: bookingFlowState.tx, startTy: bookingFlowState.ty };
  });
  flowVp.addEventListener("pointermove", (e) => {
    if (!flowDrag || flowDrag.pointerId !== e.pointerId) return;
    bookingFlowState.tx = flowDrag.startTx + (e.clientX - flowDrag.startX);
    bookingFlowState.ty = flowDrag.startTy + (e.clientY - flowDrag.startY);
    applyBookingFlowTransform();
  });
  flowVp.addEventListener("pointerup", (e) => {
    if (flowDrag && flowDrag.pointerId === e.pointerId) {
      flowDrag = null;
      flowVp.classList.remove("is-dragging");
    }
  });
  flowVp.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = flowVp.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const oldScale = bookingFlowState.scale;
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    const newScale = Math.max(0.42, Math.min(1.8, oldScale * factor));
    if (Math.abs(newScale - oldScale) < 0.002) return;
    bookingFlowState.tx = mx - ((mx - bookingFlowState.tx) / oldScale) * newScale;
    bookingFlowState.ty = my - ((my - bookingFlowState.ty) / oldScale) * newScale;
    bookingFlowState.scale = newScale;
    applyBookingFlowTransform();
  }, { passive: false });

  document.getElementById("btnFlowZoomIn").addEventListener("click", () => {
    const vp = document.getElementById("bookingFlowViewport");
    const cx = (vp.clientWidth || 1000) / 2;
    const cy = (vp.clientHeight || 600) / 2;
    const oldS = bookingFlowState.scale;
    const newS = Math.min(1.8, oldS * 1.18);
    bookingFlowState.tx = cx - ((cx - bookingFlowState.tx) / oldS) * newS;
    bookingFlowState.ty = cy - ((cy - bookingFlowState.ty) / oldS) * newS;
    bookingFlowState.scale = newS;
    applyBookingFlowTransform();
  });
  document.getElementById("btnFlowZoomOut").addEventListener("click", () => {
    const vp = document.getElementById("bookingFlowViewport");
    const cx = (vp.clientWidth || 1000) / 2;
    const cy = (vp.clientHeight || 600) / 2;
    const oldS = bookingFlowState.scale;
    const newS = Math.max(0.42, oldS * 0.85);
    bookingFlowState.tx = cx - ((cx - bookingFlowState.tx) / oldS) * newS;
    bookingFlowState.ty = cy - ((cy - bookingFlowState.ty) / oldS) * newS;
    bookingFlowState.scale = newS;
    applyBookingFlowTransform();
  });
  document.getElementById("btnFlowFit").addEventListener("click", fitBookingFlow);

  document.getElementById("transportList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-transport-status]");
    if (toggleBtn) { trip.transports[parseInt(toggleBtn.dataset.toggleTransportStatus, 10)].status = cycleItem(TRANSPORT_STATUSES, trip.transports[parseInt(toggleBtn.dataset.toggleTransportStatus, 10)].status); saveState(); renderAll(); return; }
    const editBtn = e.target.closest("[data-edit-transport]");
    if (editBtn) { openTransportModal(parseInt(editBtn.dataset.editTransport, 10)); return; }
    const delBtn = e.target.closest("[data-del-transport]");
    if (delBtn) { const i = parseInt(delBtn.dataset.delTransport, 10); const removed = trip.transports.splice(i, 1)[0]; saveState(); renderAll(); showToast("已删除交通记录", () => trip.transports.splice(i, 0, removed)); }
  });

  document.getElementById("stayList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-stay-status]");
    if (toggleBtn) { const i = parseInt(toggleBtn.dataset.toggleStayStatus, 10); trip.stays[i].status = cycleItem(STAY_STATUSES, trip.stays[i].status); saveState(); renderAll(); return; }
    const editBtn = e.target.closest("[data-edit-stay]");
    if (editBtn) { openStayModal(parseInt(editBtn.dataset.editStay, 10)); return; }
    const delBtn = e.target.closest("[data-del-stay]");
    if (delBtn) { const i = parseInt(delBtn.dataset.delStay, 10); const removed = trip.stays.splice(i, 1)[0]; saveState(); renderAll(); showToast("已删除住宿记录", () => trip.stays.splice(i, 0, removed)); }
  });

  document.getElementById("reservationList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-res-status]");
    if (toggleBtn) { const i = parseInt(toggleBtn.dataset.toggleResStatus, 10); trip.reservations[i].status = cycleItem(RES_STATUSES, trip.reservations[i].status); saveState(); renderAll(); return; }
    const editBtn = e.target.closest("[data-edit-res]");
    if (editBtn) { openReservationModal(parseInt(editBtn.dataset.editRes, 10)); return; }
    const delBtn = e.target.closest("[data-del-res]");
    if (delBtn) { const i = parseInt(delBtn.dataset.delRes, 10); const removed = trip.reservations.splice(i, 1)[0]; saveState(); renderAll(); showToast("已删除预约提醒", () => trip.reservations.splice(i, 0, removed)); }
  });

  // 美食与伴手礼事件
  document.getElementById("foodAreaFilter").addEventListener("change", () => renderFoodShop(currentTrip()));
  document.getElementById("btnAddFood").addEventListener("click", () => openFoodModal(null));
  document.getElementById("btnAddSouvenir").addEventListener("click", () => openSouvenirModal(null));

  document.getElementById("foodList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const t = e.target.closest("[data-toggle-food]");
    if (t) { const i = parseInt(t.dataset.toggleFood, 10); trip.foods[i].done = !trip.foods[i].done; saveState(); renderFoodShop(trip); return; }
    const ed = e.target.closest("[data-edit-food]");
    if (ed) { openFoodModal(parseInt(ed.dataset.editFood, 10)); return; }
    const dl = e.target.closest("[data-del-food]");
    if (dl) { const i = parseInt(dl.dataset.delFood, 10); const rm = trip.foods.splice(i, 1)[0]; saveState(); renderFoodShop(trip); showToast("已删除美食项", () => trip.foods.splice(i, 0, rm)); }
  });

  document.getElementById("souvenirList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const t = e.target.closest("[data-toggle-souvenir]");
    if (t) { const i = parseInt(t.dataset.toggleSouvenir, 10); trip.souvenirs[i].done = !trip.souvenirs[i].done; saveState(); renderFoodShop(trip); return; }
    const ed = e.target.closest("[data-edit-souvenir]");
    if (ed) { openSouvenirModal(parseInt(ed.dataset.editSouvenir, 10)); return; }
    const dl = e.target.closest("[data-del-souvenir]");
    if (dl) { const i = parseInt(dl.dataset.delSouvenir, 10); const rm = trip.souvenirs.splice(i, 1)[0]; saveState(); renderFoodShop(trip); showToast("已删除伴手礼项", () => trip.souvenirs.splice(i, 0, rm)); }
  });

  // 预算与花销
  document.getElementById("btnEditBudgetLimit").addEventListener("click", openBudgetLimitModal);
  document.getElementById("btnOpenAddExpense").addEventListener("click", () => openExpenseModal(null));
  document.getElementById("expenseList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const ed = e.target.closest("[data-edit-expense]");
    if (ed) { openExpenseModal(parseInt(ed.dataset.editExpense, 10)); return; }
    const dl = e.target.closest("[data-del-expense]");
    if (dl) { const i = parseInt(dl.dataset.delExpense, 10); const rm = trip.expenses.splice(i, 1)[0]; saveState(); renderAll(); showToast("已删除该笔花销", () => trip.expenses.splice(i, 0, rm)); }
  });

  // 行李清单
  document.getElementById("packingOwnerFilter").addEventListener("change", () => renderPacking(currentTrip()));
  document.getElementById("btnAddPacking").addEventListener("click", () => openPackingModal(null, null));
  document.getElementById("packingGrid").addEventListener("change", (e) => {
    const cb = e.target.closest("[data-toggle-pack]");
    if (!cb) return;
    currentTrip().packing[parseInt(cb.dataset.togglePack, 10)].checked = cb.checked;
    saveState(); renderAll();
  });
  document.getElementById("packingGrid").addEventListener("click", (e) => {
    const trip = currentTrip();
    const addCat = e.target.closest("[data-add-pack-cat]");
    if (addCat) { openPackingModal(null, addCat.dataset.addPackCat); return; }
    const ow = e.target.closest("[data-cycle-pack-owner]");
    if (ow) { const i = parseInt(ow.dataset.cyclePackOwner, 10); trip.packing[i].owner = cycleItem(["both", "A", "B"], trip.packing[i].owner); saveState(); renderPacking(trip); return; }
    const ed = e.target.closest("[data-edit-pack]");
    if (ed) { openPackingModal(parseInt(ed.dataset.editPack, 10)); return; }
    const dl = e.target.closest("[data-del-pack]");
    if (dl) { const i = parseInt(dl.dataset.delPack, 10); const rm = trip.packing.splice(i, 1)[0]; saveState(); renderAll(); showToast("已删除物品", () => trip.packing.splice(i, 0, rm)); }
  });

  // 待办与愿望单
  document.getElementById("btnAddTodo").addEventListener("click", () => openTodoModal(null));
  document.getElementById("btnAddWish").addEventListener("click", () => openWishModal(null));
  document.getElementById("todoList").addEventListener("change", (e) => {
    const cb = e.target.closest("[data-toggle-todo]");
    if (!cb) return;
    currentTrip().todos[parseInt(cb.dataset.toggleTodo, 10)].done = cb.checked;
    saveState(); renderAll();
  });
  document.getElementById("todoList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const up = e.target.closest("[data-up-todo]");
    if (up) { const i = parseInt(up.dataset.upTodo, 10); if (i > 0) [trip.todos[i - 1], trip.todos[i]] = [trip.todos[i], trip.todos[i - 1]]; saveState(); renderChecklist(trip); return; }
    const down = e.target.closest("[data-down-todo]");
    if (down) { const i = parseInt(down.dataset.downTodo, 10); if (i < trip.todos.length - 1) [trip.todos[i + 1], trip.todos[i]] = [trip.todos[i], trip.todos[i + 1]]; saveState(); renderChecklist(trip); return; }
    const ed = e.target.closest("[data-edit-todo]");
    if (ed) { openTodoModal(parseInt(ed.dataset.editTodo, 10)); return; }
    const dl = e.target.closest("[data-del-todo]");
    if (dl) { const i = parseInt(dl.dataset.delTodo, 10); const rm = trip.todos.splice(i, 1)[0]; saveState(); renderAll(); showToast("已删除待办", () => trip.todos.splice(i, 0, rm)); }
  });
  document.getElementById("wishList").addEventListener("change", (e) => {
    const cb = e.target.closest("[data-toggle-wish]");
    if (!cb) return;
    currentTrip().wishes[parseInt(cb.dataset.toggleWish, 10)].done = cb.checked;
    saveState(); renderChecklist(currentTrip());
  });
  document.getElementById("wishList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const up = e.target.closest("[data-up-wish]");
    if (up) { const i = parseInt(up.dataset.upWish, 10); if (i > 0) [trip.wishes[i - 1], trip.wishes[i]] = [trip.wishes[i], trip.wishes[i - 1]]; saveState(); renderChecklist(trip); return; }
    const down = e.target.closest("[data-down-wish]");
    if (down) { const i = parseInt(down.dataset.downWish, 10); if (i < trip.wishes.length - 1) [trip.wishes[i + 1], trip.wishes[i]] = [trip.wishes[i], trip.wishes[i + 1]]; saveState(); renderChecklist(trip); return; }
    const ed = e.target.closest("[data-edit-wish]");
    if (ed) { openWishModal(parseInt(ed.dataset.editWish, 10)); return; }
    const dl = e.target.closest("[data-del-wish]");
    if (dl) { const i = parseInt(dl.dataset.delWish, 10); const rm = trip.wishes.splice(i, 1)[0]; saveState(); renderChecklist(trip); showToast("已删除心愿", () => trip.wishes.splice(i, 0, rm)); }
  });

  // 文字复制 / 导出 / 导入 / 打印
  document.getElementById("btnCopyText").addEventListener("click", async () => {
    const text = buildShareText(currentTrip());
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); copied = true; }
    } catch { copied = false; }
    openModal("文字版行程单（发微信直接看）", `
      <div class="form-grid">
        <div class="form-field span-2">
          <label>${copied ? "✅ 已自动复制到剪贴板！" : "请选中复制以下文字："}</label>
          <textarea id="copyPreviewBox" class="copy-preview" readonly>${escapeHtml(text)}</textarea>
        </div>
        <div class="modal-footer span-2"><button id="btnSelectCopy" class="btn btn-primary" type="button">一键全选复制</button></div>
      </div>
    `, (body) => {
      const box = body.querySelector("#copyPreviewBox");
      body.querySelector("#btnSelectCopy").onclick = () => { box.select(); document.execCommand("copy"); showToast("已复制到剪贴板！"); };
    });
  });

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const trip = currentTrip();
    const blob = new Blob([JSON.stringify(trip, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${trip.title.replace(/[\\/:*?"<>|]/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出 JSON 行程文件，发给对方导入即可同步！");
  });

  document.getElementById("inputImportJson").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || !imported.title || !Array.isArray(imported.days)) throw new Error("格式不正确");
        const normalized = normalizeTrip(imported);
        openModal("导入行程方式选择", `
          <div class="form-grid">
            <p class="span-2" style="margin:0;">即将导入：<strong>${escapeHtml(normalized.title)}</strong></p>
            <div class="modal-footer span-2" style="justify-content:flex-start;">
              <button id="btnImportAsNew" class="btn btn-primary" type="button">作为新行程添加到列表</button>
              <button id="btnImportOverwrite" class="btn btn-outline" type="button">覆盖更新当前正在看的行程</button>
            </div>
          </div>
        `, (body) => {
          body.querySelector("#btnImportAsNew").onclick = () => {
            normalized.id = uid();
            state.trips.unshift(normalized);
            state.activeTripId = normalized.id;
            activeDayIndex = 0;
            mapState.selectedStopIdx = 0;
            saveState(); closeModal(); renderAll(); showToast(`已导入新行程：${normalized.title}`);
          };
          body.querySelector("#btnImportOverwrite").onclick = () => {
            const cur = currentTrip();
            const curIdx = state.trips.findIndex((t) => t.id === cur.id);
            normalized.id = cur.id;
            state.trips[curIdx] = normalized;
            activeDayIndex = 0;
            mapState.selectedStopIdx = 0;
            saveState(); closeModal(); renderAll(); showToast(`已覆盖更新：${normalized.title}`);
          };
        });
      } catch {
        alert("导入失败：请确认选择的是本工具导出的 .json 行程文件。");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("btnCloudSync").addEventListener("click", openCloudSyncModal);

  document.getElementById("btnPrint").addEventListener("click", () => window.print());
  window.addEventListener("resize", () => {
    if (activeTab === "routes" && routeViewMode === "map") renderMapOnly();
    if (activeTab === "bookings" && bookingViewMode === "flow") fitBookingFlow();
  });

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && syncCfg) pullFromCloud({ silent: true });
    });
  }
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("focus", () => {
      if (syncCfg) pullFromCloud({ silent: true });
    });
    window.addEventListener("online", () => {
      if (!syncCfg) return;
      if (syncCfg.dirty) pushToCloud();
      else pullFromCloud({ silent: true });
      connectSyncChannels();
    });
  }

  // 初始化
  const fromMagicHash = handleMagicSyncHash();
  fitMapToDay(currentTrip(), currentTrip().days[0]);
  renderAll();
  fitBookingFlow();
  updateSyncPill();
  if (syncCfg && syncCfg.roomId && syncCfg.pin) {
    connectSyncChannels();
    if (fromMagicHash) {
      pullFromCloud({ force: true, silent: true }).then(() => {
        showToast(`☁️ 已自动连上双人同步房间！当前设备：${getActorName()}`);
      });
    } else if (syncCfg.dirty) {
      pushToCloud();
    } else {
      pullFromCloud({ silent: true });
    }
  }
})();

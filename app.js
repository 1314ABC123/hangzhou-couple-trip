(() => {
  const STORAGE_KEY = "couple_travel_planner_v3";

  const DEFAULT_TIPS = [
    "每天留出 30% 空白时间，累了就钻进附近咖啡馆或茶室暖暖手，所有计划都能在本页随时拖拽或跨天调整。",
    "元旦西湖及灵隐周边单双号限行且极易堵车，住环城西路92号旁边就是地铁武林门站（2/3号线），优先地铁+步行最省心。",
    "灵隐飞来峰免门票但必须提前1~7天（每日8:00放号）在“杭州灵隐飞来峰”小程序实名预约，务必带好实体身份证原件！",
    "12月31日晚湖滨和武林广场人流极大，逛完旁边的武林夜市步行几分钟就能回酒店跨年，不挤地铁也不冻脚。",
    "遇到下雨、排队太久或太冷时，直接在路线卡片上点“⚡ 启用 Plan B”切换室内备选方案，不带情绪赶路。"
  ];

  const DEFAULT_EXPENSE_CATEGORIES = [
    "大交通",
    "住宿",
    "餐饮美食",
    "市内交通/打车",
    "门票与体验",
    "伴手礼与购物"
  ];

  const DEFAULT_PACKING_CATEGORIES = [
    "证件与重要文件",
    "电子与拍照装备",
    "常备药品与保暖神器",
    "护肤保湿与洗漱",
    "冬日洋葱穿搭与鞋履"
  ];

  const TRANSPORT_STATUSES = ["待预订", "已确认", "已出票", "已完成"];
  const STAY_STATUSES = ["待预订", "已预订", "已确认", "已入住"];
  const RES_STATUSES = ["待预约", "待抢号", "已预约", "无需预约"];
  const STOP_CATEGORIES = ["自然风景", "人文古迹", "餐饮美食", "逛街打卡", "交通/入住", "休闲体验", "演出夜游"];
  const TRANSPORT_MODES = ["步行 CityWalk", "地铁 / 公交", "打车 / 网约车", "水上巴士 / 游船", "骑行 / 单车", "租车自驾", "大交通接驳"];

  const uid = () => "id_" + Math.random().toString(36).slice(2, 10);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createSampleTrip() {
    return {
      id: uid(),
      title: "杭州元旦 · 跨年4天3晚双人计划（环城西路92号出发）",
      destination: "浙江 · 杭州",
      style: "跨年仪式感",
      startDate: "2026-12-31",
      endDate: "2027-01-03",
      partnerA: "我",
      partnerB: "对象",
      hotelBase: "杭州市拱墅区环城西路92号",
      weather: "12月底~1月初 0~11°C 江南湿冷，湖边/钱塘江边风大，需保暖内衣+毛衣+防风羽绒服+围巾手套+防滑鞋",
      preferences: "【可随时修改】31日晚抵杭、3日中午离杭；以环城西路92号为据点少走回头路；不吃太辣/提前在线取号减少排队；走累了随时进咖啡馆休息",
      budgetLimit: 4500,
      emergency: "酒店地址：杭州市拱墅区环城西路92号（入住后补填前台电话）；杭州文旅/市民热线：12345；灵隐预约：微信/支付宝“杭州灵隐飞来峰”；走散约定汇合点：地铁武林门站或酒店大堂",
      tips: [...DEFAULT_TIPS],
      days: [
        {
          id: uid(),
          date: "2026-12-31",
          label: "Day 0 · 12/31 晚抵达 & 武林夜市跨年",
          note: "🏨 今晚住环城西路92号｜重点：避开湖滨跨年人潮限流，步行几分钟逛武林夜市吃热乎夜宵跨年",
          stops: [
            {
              id: uid(),
              time: "19:30 - 21:00",
              name: "抵达杭州 → 入住拱墅区环城西路92号酒店",
              category: "交通/入住",
              transportMode: "地铁 / 公交",
              estCost: 30,
              roadType: "地下轨道直达（避开12/31晚地面跨年高峰拥堵），出站步行约1~2分钟即到酒店",
              distanceKm: 11.5,
              durationMin: 35,
              transitNote: "杭州东站乘地铁1号线到西湖文化广场换3号线，或打铁关转5号/打车，直达【武林门站】；行李重可直接地铁口或站外打网约车",
              bookingNeed: "办理入住时顺便问前台能否3号中午略微延迟退房，确认空调暖气与热水",
              planB: "若车次较晚、拎箱子太累，出站直接打网约车到环城西路92号门口省力",
              coupleTip: "先放好行李、把围巾厚外套穿上再出门，轻装去吃跨年夜宵",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "21:15 - 23:30",
              name: "武林夜市（龙游路）跨年逛吃 & 回酒店倒数",
              category: "逛街打卡",
              transportMode: "步行 CityWalk",
              estCost: 160,
              roadType: "夜间步行街与城市人行道（路面平坦，跨年夜人群热闹，全程紧邻酒店）",
              distanceKm: 0.7,
              durationMin: 10,
              transitNote: "从环城西路92号步行约5~8分钟即达龙游路武林夜市（营业至23点后）；注意保管手机钱包",
              bookingNeed: "免费街区无需预约，小吃现买现吃",
              planB: "如果外面太冷或不想挤夜市，直接逛武林D11食尚城室内餐饮或回酒店点热乎片儿川/烧烤外卖跨年",
              coupleTip: "湖滨/武林广场31日晚深夜容易限流且难打车，在武林夜市买杯热奶茶和文创小礼物散步回酒店倒数超惬意",
              planBActive: false,
              done: false
            }
          ]
        },
        {
          id: uid(),
          date: "2027-01-01",
          label: "Day 1 · 1/1 灵隐新年祈福 & 断桥白堤日落",
          note: "🎫 务必提前1~7天早8:00预约【杭州灵隐飞来峰】上午场 + 带实体身份证！严禁开车进景区",
          stops: [
            {
              id: uid(),
              time: "07:30 - 11:30",
              name: "灵隐飞来峰景区（灵隐寺 + 永福寺）元旦祈福",
              category: "人文古迹",
              transportMode: "地铁 / 公交",
              estCost: 80,
              roadType: "景区公交专用接驳道 + 寺庙石板山阶（元旦人流大且山间石阶微冷防滑，需穿平底运动鞋）",
              distanceKm: 9.0,
              durationMin: 35,
              transitNote: "步行1分钟至【武林门站】乘地铁3号线（仅2站到黄龙洞站），出站换乘灵隐公交接驳专线直达门口（切勿打车硬堵）",
              bookingNeed: "提前1~7天每日8:00在“杭州灵隐飞来峰”小程序实名预约上午场（7:30-12:00），刷实体身份证原件入园！",
              planB: "如果灵隐主殿人实在太多，灵隐出来立刻往山上走去清幽的【永福寺】，在山顶“慈杯”咖啡厅喝杯热拿铁俯瞰茶园",
              coupleTip: "7:30早起人最少、禅意最浓；可在门口一起请十八籽手串作新年第一份礼物",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "12:00 - 14:00",
              name: "西湖北线 / 黄龙商圈 杭帮菜午餐休整",
              category: "餐饮美食",
              transportMode: "地铁 / 公交",
              estCost: 220,
              roadType: "景区公交接驳至北山街/黄龙一带市政道路（午间餐厅易排队，建议手机提前取号）",
              distanceKm: 5.5,
              durationMin: 25,
              transitNote: "从灵隐乘接驳公交出来至黄龙洞或岳庙站下车，找餐厅暖和吃午饭歇脚",
              bookingNeed: "热门杭帮菜馆建议上午11点出景区前就在手机上先取号",
              planB: "若景区周边餐厅全在等大队，直接乘地铁3号线2站回武林门，吃【武林坊】或【杭州酒家环城北路店】",
              coupleTip: "中午多点热汤暖胃（如宋嫂鱼羹/片儿川/东坡肉），吃完稍微坐一会恢复体力",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "14:30 - 17:15",
              name: "断桥残雪 → 白堤 → 平湖秋月 → 孤山看日落",
              category: "自然风景",
              transportMode: "步行 CityWalk",
              estCost: 0,
              roadType: "平坦湖滨柏油与石板步道（全程无机动车，湖面风较大注意戴围巾帽子）",
              distanceKm: 3.4,
              durationMin: 50,
              transitNote: "沿着西湖北岸由东向西牵手慢逛；冬日太阳落山早，约16:40~17:10在平湖秋月或断桥看橘子海晚霞",
              bookingNeed: "西湖景区免费开放，无需预约",
              planB: "如遇元旦降雨或寒风太冷，转入孤山脚下的【浙江省博物馆（孤山馆区）】或北山街老洋房咖啡馆室内取暖",
              coupleTip: "带轻量三脚架或找路人互拍背影剪影，孤山与白堤冬日枯荷别有氛围感",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "17:45 - 20:30",
              name: "湖滨步行街晚餐 & 19:30西湖音乐喷泉",
              category: "演出夜游",
              transportMode: "步行 CityWalk",
              estCost: 240,
              roadType: "湖滨商圈平坦步行街（晚间19:00后喷泉周边限流拥挤，逛完回酒店很近）",
              distanceKm: 2.0,
              durationMin: 25,
              transitNote: "从断桥沿湖滨路走到in77商圈吃饭；回酒店可从龙翔桥站乘地铁1号线转2/3号线回武林门，或沿环城西路打车起步价回",
              bookingNeed: "餐厅务必提前线上排队；音乐喷泉以当日官方是否开放公告为准（通常19:30）",
              planB: "湖滨如果人多到挤不动，直接往北走到凤起路或回酒店旁武林夜市/忠儿面馆吃地道小馆",
              coupleTip: "看完夜景慢慢散步或打车几分钟就能回到环城西路92号躺平",
              planBActive: false,
              done: false
            }
          ]
        },
        {
          id: uid(),
          date: "2027-01-02",
          label: "Day 2 · 1/2 运河水上巴士 & 小河直街 & 钱江灯光秀",
          note: "🚢 武林门码头就在酒店旁！坐3元水上巴士1号线北上小河直街；晚上钱江新城灯光秀记得穿厚防风",
          stops: [
            {
              id: uid(),
              time: "09:30 - 12:30",
              name: "武林门码头乘3元水上巴士1号线 → 运河漫游至小河直街",
              category: "休闲体验",
              transportMode: "水上巴士 / 游船",
              estCost: 10,
              roadType: "京杭大运河水上公交航线（航行平稳，船行约35分钟；下船后为江南石板步行街）",
              distanceKm: 6.5,
              durationMin: 40,
              transitNote: "酒店步行前往【武林门码头】，支付宝刷“杭州公交码”仅3元/人！节假日排队人多，建议提前25分钟到码头，并在微信“水上巴士”小程序查实时班次",
              bookingNeed: "无需线上买票，现场刷公交码登船；坐到信义坊站或拱宸桥/运河天地站下船",
              planB: "若码头排队太长或遇停航，直接从酒店门口武林门站乘地铁3号线转5号线（或打车约15分钟）直达小河直街",
              coupleTip: "抢船头/靠窗或船尾露天位拍运河两岸老桥和白墙黛瓦超有感觉",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "12:30 - 15:00",
              name: "小河直街午餐 & 运河边独立咖啡馆慢时光",
              category: "餐饮美食",
              transportMode: "步行 CityWalk",
              estCost: 180,
              roadType: "小河直街青石板古街（全程步行禁止机动车，咖啡馆、手作小店密集）",
              distanceKm: 1.5,
              durationMin: 20,
              transitNote: "可先去【老桥头面馆】吃碗炸大排面，再去【河下咖啡 / 大橘家 / 寒煙咖啡】点手冲逗猫晒太阳",
              bookingNeed: "无需预约，网红窗边位避开14点高峰更容易坐到",
              planB: "如果小河直街客流较大，步行几分钟去旁边的【大兜路历史街区】或【小河公园】，人少清静更好拍",
              coupleTip: "这里是整趟行程最松弛出片的一站，留足时间互拍好看照片",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "15:15 - 17:30",
              name: "拱宸桥 & 桥西历史街区博物馆群（室内暖和又好逛）",
              category: "人文古迹",
              transportMode: "步行 CityWalk",
              estCost: 60,
              roadType: "古石桥 + 室内展馆平坦路面（冬天室内有暖气很舒服，不用一直吹冷风）",
              distanceKm: 1.8,
              durationMin: 25,
              transitNote: "逛完可从桥西附近的地铁5号线【大运河站】或【拱宸桥东站】出发去下一站",
              bookingNeed: "中国京杭大运河博物馆、扇/伞/刀剪剑博物馆多免费开放，刷实体身份证进入",
              planB: "如果想改成自然景观，也可改为从武林门直接坐地铁3号线去【西溪湿地】坐手摇橹船看冬日芦苇",
              coupleTip: "可以在运河邮局或文创馆一起盖纪念章、寄一张新年明信片",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "18:30 - 21:00",
              name: "钱江新城城市阳台看冬令时灯光秀 & 晚餐",
              category: "演出夜游",
              transportMode: "地铁 / 公交",
              estCost: 220,
              roadType: "城市地铁换乘 + 江畔开阔景观平台（路面平但钱塘江边风极大，必戴帽子手套）",
              distanceKm: 13.0,
              durationMin: 35,
              transitNote: "乘地铁至【市民中心站】或【江锦路站】出站即达城市阳台；看完乘地铁4号线换2号线直达【武林门站】回酒店",
              bookingNeed: "免费观看；冬令时周六常规场次为18:30、19:30（元旦假期加场请当日看“杭州发布”核对）",
              planB: "如果降温太冷不想去江边吹风，直接改逛【南宋御街 & 河坊街】喝热藕粉，或回武林门附近吃一顿热乎杭帮菜/火锅",
              coupleTip: "看完19:30那场刚好在来福士/万象城吃个暖心晚饭再轻松坐地铁回酒店",
              planBActive: false,
              done: false
            }
          ]
        },
        {
          id: uid(),
          date: "2027-01-03",
          label: "Day 3 · 1/3 晨间轻游 & 伴手礼 -> 中午离开杭州",
          note: "🧳 中午离杭！今日绝不排远景点，围绕环城西路92号酒店附近吃早饭、买伴手礼、从容赶车",
          stops: [
            {
              id: uid(),
              time: "08:45 - 11:00",
              name: "地道杭城早餐 + 宝石山保俶塔轻登高 / 买伴手礼",
              category: "采购手信",
              transportMode: "步行 CityWalk",
              estCost: 220,
              roadType: "市区平坦步道 + 宝石山轻缓石阶（约15~20分钟登顶，俯瞰西湖全景）",
              distanceKm: 2.2,
              durationMin: 25,
              transitNote: "先在酒店周边吃【忠儿面馆/新丰小吃】当早餐，再看体力决定登宝石山或去【知味观】买伴手礼",
              bookingNeed: "知味观条头糕、定胜糕、龙井茶酥、西湖藕粉等礼盒太重可直接门店快递寄回家",
              planB: "想睡到自然醒的话跳过登山，10点退房前收拾好行李，楼下喝杯早咖直接去买伴手礼",
              coupleTip: "宝石山蛤蟆峰或保俶塔前视野无敌，上午阳光照在西湖上拍收官合照超棒",
              planBActive: false,
              done: false
            },
            {
              id: uid(),
              time: "11:15 - 12:30",
              name: "酒店退房 → 乘地铁前往杭州东站 / 萧山机场离开杭州",
              category: "交通/入住",
              transportMode: "地铁 / 公交",
              estCost: 40,
              roadType: "地铁轨道交通直达枢纽（元旦返程日地面易堵车，地铁最准点不误车）",
              distanceKm: 12.0,
              durationMin: 35,
              transitNote: "确认房间无遗漏物品后，步行1分钟至【武林门站】乘地铁转1号线去杭州东站（或19号线去萧山机场），预留45~60分钟进站安检",
              bookingNeed: "一般酒店12:00前退房，如有需要提前一天沟通延迟或免费寄存行李",
              planB: "行李特别多且时间充裕，可提前预约网约车直达车站/机场",
              coupleTip: "返程路上正好在手机相册选几张最喜欢的跨年合照存起来",
              planBActive: false,
              done: false
            }
          ]
        }
      ],
      transports: [
        {
          id: uid(),
          type: "去程高铁/航班",
          code: "示例：待填车次/航班 → 杭州东站",
          time: "12月31日 晚上抵达杭州",
          seat: "靠窗连座（出票后点编辑填写）",
          orderNo: "待填写",
          status: "待预订"
        },
        {
          id: uid(),
          type: "市内主力通勤",
          code: "地铁 2/3号线（武林门站）+ 3元水上巴士1号线 + 灵隐专线",
          time: "12月31日 - 1月3日 全程",
          seat: "支付宝/微信领“杭州地铁乘车码 & 公交码”",
          orderNo: "无需订单",
          status: "已确认"
        },
        {
          id: uid(),
          type: "返程高铁/航班",
          code: "示例：杭州东站 → 返程城市",
          time: "1月3日 中午离开杭州",
          seat: "靠窗连座（出票后点编辑填写）",
          orderNo: "待填写",
          status: "待预订"
        }
      ],
      stays: [
        {
          id: uid(),
          name: "杭州西湖武林广场环岛国际酒店一带（环城西路92号）",
          address: "杭州市拱墅区环城西路92号",
          dates: "12月31日入住 - 1月3日退房（共3晚）",
          roomType: "大床房（已订好可点编辑补充房型/早餐/订单号）",
          price: 1350,
          cancelRule: "建议核对最晚免费取消时间 & 确认3日中午退房时间",
          orderNo: "可点击编辑补充订单号与前台电话",
          status: "已确认"
        }
      ],
      reservations: [
        {
          id: uid(),
          name: "灵隐飞来峰景区（含灵隐寺、永福寺）",
          timing: "必须提前1~7天（每日 08:00 放号）",
          channel: "微信/支付宝搜索“杭州灵隐飞来峰”小程序",
          requirement: "实名预约1月1日上午场（7:30-12:00），刷实体身份证原件入园",
          status: "待抢号"
        },
        {
          id: uid(),
          name: "运河水上巴士 1 号线（武林门码头 → 小河直街）",
          timing: "1月2日 出发前 1 小时查当日实时航班",
          channel: "微信“水上巴士”小程序 /“运河水上巴士”公众号",
          requirement: "3元/人，现场支付宝刷杭州公交码，提前25分钟排队",
          status: "待预约"
        },
        {
          id: uid(),
          name: "钱江新城灯光秀场次确认",
          timing: "1月2日 白天核对当晚加场信息",
          channel: "微信公众号“杭州发布”",
          requirement: "免费观看，冬令时周六常规 18:30 / 19:30（节假日可能加场）",
          status: "无需预约"
        },
        {
          id: uid(),
          name: "湖滨 / 武林商圈热门杭帮菜线上取号",
          timing: "用餐前 40~60 分钟",
          channel: "美团 / 大众点评 / 美味不用等",
          requirement: "元旦排队人多，进店前先线上排号少挨冻",
          status: "待预约"
        }
      ],
      foods: [
        {
          id: uid(),
          name: "武林夜市（龙游路）",
          area: "武林门/环城西路",
          dishes: "葱包桧、泰式奶茶、烤串、手工小吃",
          avgPrice: 50,
          tip: "距环城西路92号步行5-8分钟，17:00-23:00+ 营业，适合31日晚跨年",
          done: false
        },
        {
          id: uid(),
          name: "杭州酒家（环城北路店） / 武林坊（混堂桥4号）",
          area: "武林门/环城西路",
          dishes: "东坡肉、龙井虾仁、熟醉沼虾、黄鱼年糕",
          avgPrice: 110,
          tip: "都在酒店步行/起步价范围内，武林坊家常精致偏温和",
          done: false
        },
        {
          id: uid(),
          name: "忠儿面馆 / 新丰小吃",
          area: "武林门/环城西路",
          dishes: "片儿川、猪肝拌川、虾肉小笼、牛肉粉丝汤",
          avgPrice: 28,
          tip: "早餐或不想排队时的宝藏暖胃之选",
          done: false
        },
        {
          id: uid(),
          name: "老桥头面馆",
          area: "小河直街/拱宸桥",
          dishes: "炸大排面、老底子拌面",
          avgPrice: 30,
          tip: "小河直街1-6号，烟火气足、分量实惠",
          done: false
        },
        {
          id: uid(),
          name: "河下咖啡 / 大橘家 / 寒煙咖啡",
          area: "小河直街/拱宸桥",
          dishes: "手冲咖啡、创意特调、小蛋糕（部分店有猫）",
          avgPrice: 45,
          tip: "小河直街临河必坐，下午拍照歇脚绝佳",
          done: false
        }
      ],
      souvenirs: [
        {
          id: uid(),
          name: "知味观糕点礼盒（条头糕/绿豆糕/定胜糕）",
          recipient: "长辈 / 朋友",
          estPrice: 120,
          channel: "知味观门店买完可顺丰直接寄回家",
          done: false
        },
        {
          id: uid(),
          name: "灵隐寺十八籽手串 / 新年祈福周边",
          recipient: "情侣双方互赠纪念",
          estPrice: 92,
          channel: "灵隐寺/永福寺内流通处",
          done: false
        },
        {
          id: uid(),
          name: "小河直街方增昌酱园 / 运河文创冰箱贴",
          recipient: "双人留念",
          estPrice: 60,
          channel: "小河直街 / 桥西博物馆文创店",
          done: false
        }
      ],
      expenses: [
        { id: uid(), date: "2026-12-31", title: "环城西路92号酒店（3晚住宿）", category: "住宿", amount: 1350, payer: "shared", note: "12.31-1.3 共3晚" },
        { id: uid(), date: "2026-12-31", title: "双人往返高铁/车票预估", category: "大交通", amount: 640, payer: "shared", note: "出票后可改实际金额" }
      ],
      packing: [
        { id: uid(), category: "证件与重要文件", name: "实体身份证原件（灵隐飞来峰刷证 + 酒店入住必带！）", owner: "both", checked: false },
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
        { id: uid(), stage: "出发前3天", text: "确认12月31日晚抵达大交通与1月3日中午返程车次/航班，并补录进预订墙", done: false },
        { id: uid(), stage: "出发前1天", text: "看杭州12.31-1.3最新天气预报（是否下雨降温），增减雨具与暖宝宝", done: false },
        { id: uid(), stage: "当天出门前", text: "双方互相核对实体身份证原件都在随身包里，关好门窗水电", done: false }
      ],
      wishes: [
        { id: uid(), text: "[我的心愿] 12/31 晚牵手逛完武林夜市，舒舒服服步行回酒店一起倒数跨年", done: false },
        { id: uid(), text: "[对象心愿] 元旦清晨去灵隐寺 & 永福寺喝热咖啡祈福，在西湖边看一次夕阳", done: false },
        { id: uid(), text: "[双人约定] 互相给对方拍到满意为止，走累了或遇冷风就立刻切到 Plan B 进店取暖", done: false }
      ]
    };
  }

  function createBlankTrip(title, destination, startDate, endDate) {
    const start = startDate || new Date().toISOString().slice(0, 10);
    const end = endDate || start;
    return {
      id: uid(),
      title: title || "我们的新旅行计划",
      destination: destination || "待定目的地",
      style: "慢游度假",
      startDate: start,
      endDate: end,
      partnerA: "我",
      partnerB: "对象",
      hotelBase: "",
      weather: "",
      preferences: "",
      budgetLimit: 5000,
      emergency: "",
      tips: [...DEFAULT_TIPS],
      days: [
        { id: uid(), date: start, label: "Day 1 · 出发与初探", note: "", stops: [] }
      ],
      transports: [],
      stays: [],
      reservations: [],
      foods: [],
      souvenirs: [],
      expenses: [],
      packing: [
        { id: uid(), category: "证件与重要文件", name: "身份证 / 护照", owner: "both", checked: false },
        { id: uid(), category: "电子与拍照装备", name: "充电宝 + 充电线", owner: "A", checked: false },
        { id: uid(), category: "常备药品与保暖神器", name: "创可贴、肠胃药、晕车药", owner: "B", checked: false }
      ],
      todos: [
        { id: uid(), stage: "出发前3天", text: "确认往返交通与酒店预订", done: false },
        { id: uid(), stage: "出发前1天", text: "查看目的地天气并准备衣物", done: false }
      ],
      wishes: [
        { id: uid(), text: "[双人约定] 开心不赶路，遇事不埋怨", done: false }
      ]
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
    trip.partnerA = trip.partnerA || "我";
    trip.partnerB = trip.partnerB || "对象";
    trip.hotelBase = trip.hotelBase || "";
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
      stops: Array.isArray(d.stops) ? d.stops.map((s) => ({
        id: s.id || uid(),
        time: s.time || "",
        name: s.name || "",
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
      })) : []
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
  let tipIndex = 0;
  let lastUndo = null;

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
      // 迁移 v2/v1 中用户自定义行程，并将新版元旦杭州计划放在首位
      const sample = createSampleTrip();
      const extraTrips = [];
      ["couple_travel_planner_v2", "couple_travel_planner_v1"].forEach((key) => {
        const oldRaw = localStorage.getItem(key);
        if (!oldRaw) return;
        const oldParsed = JSON.parse(oldRaw);
        if (oldParsed && Array.isArray(oldParsed.trips)) {
          oldParsed.trips.forEach((t) => {
            if (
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

  function saveState(msg = "已自动保存") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const badge = document.getElementById("saveIndicator");
    if (badge) {
      badge.textContent = msg;
      clearTimeout(saveState._badgeTimer);
      saveState._badgeTimer = setTimeout(() => {
        badge.textContent = "已自动保存";
      }, 1500);
    }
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

  // 日期工具
  function calcTripDaysCount(trip) {
    if (!trip.startDate || !trip.endDate) return trip.days.length || 1;
    const s = new Date(trip.startDate);
    const e = new Date(trip.endDate);
    const diff = Math.round((e - s) / 86400000) + 1;
    return diff > 0 ? diff : (trip.days.length || 1);
  }

  function calcCountdownText(trip) {
    if (!trip.startDate) return "未设定日期";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(trip.startDate);
    start.setHours(0, 0, 0, 0);
    const diff = Math.round((start - today) / 86400000);
    if (diff > 0) return `距出发 ${diff} 天`;
    if (diff === 0) return "今天出发 🎉";
    return `${trip.startDate} ~ ${trip.endDate || ""}`;
  }

  function formatAmapUrl(query) {
    return `https://ditu.amap.com/search?query=${encodeURIComponent(query)}`;
  }

  // 弹窗工具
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
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalOverlay.classList.contains("hidden")) {
      closeModal();
    }
  });

  // 渲染总入口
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
      `${trip.destination || "目的地未填"} · ${trip.hotelBase ? `住 ${trip.hotelBase}` : trip.style} · ${calcCountdownText(trip)}`;

    document.getElementById("statDays").textContent = `${totalDays}天${nights}晚`;

    const allStops = trip.days.flatMap((d) => d.stops);
    const doneStops = allStops.filter((s) => s.done).length;
    document.getElementById("statProgress").textContent = `${doneStops}/${allStops.length}站`;

    const spent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    document.getElementById("statBudget").textContent = `¥${spent.toLocaleString()}`;

    const packTotal = trip.packing.length;
    const packDone = trip.packing.filter((p) => p.checked).length;
    const packPct = packTotal ? Math.round((packDone / packTotal) * 100) : 0;
    document.getElementById("statPacking").textContent = `${packPct}%`;
  }

  function renderSidebarTips(trip) {
    const tips = trip.tips && trip.tips.length > 0 ? trip.tips : DEFAULT_TIPS;
    if (tipIndex >= tips.length) tipIndex = 0;
    document.getElementById("coupleTipText").textContent = tips[tipIndex];
  }

  // 1. 渲染总览（避免在聚焦输入时重覆改写当前输入框）
  function renderOverview(trip) {
    const activeEl = document.activeElement;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && el !== activeEl) el.value = val;
    };

    setVal("ovTitle", trip.title || "");
    setVal("ovDestination", trip.destination || "");
    setVal("ovStyle", trip.style || "慢游度假");
    setVal("ovStartDate", trip.startDate || "");
    setVal("ovEndDate", trip.endDate || "");
    setVal("ovPartnerA", trip.partnerA || "我");
    setVal("ovPartnerB", trip.partnerB || "对象");
    setVal("ovHotelBase", trip.hotelBase || "");
    setVal("ovWeather", trip.weather || "");
    setVal("ovBudgetLimit", trip.budgetLimit ?? 0);
    setVal("ovPreferences", trip.preferences || "");
    setVal("ovEmergency", trip.emergency || "");

    renderOverviewMetrics(trip);
  }

  function renderOverviewMetrics(trip) {
    const hotelLink = document.getElementById("ovHotelMapLink");
    if (trip.hotelBase) {
      hotelLink.href = formatAmapUrl(trip.hotelBase);
      hotelLink.style.display = "inline";
    } else {
      hotelLink.style.display = "none";
    }

    const totalDays = calcTripDaysCount(trip);
    const totalStops = trip.days.reduce((sum, d) => sum + d.stops.length, 0);
    const estStopsCost = trip.days.reduce(
      (sum, d) => sum + d.stops.reduce((ds, s) => ds + Number(s.estCost || 0), 0),
      0
    );
    const spent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const remaining = Number(trip.budgetLimit || 0) - spent;

    document.getElementById("ovMetricDays").textContent = `${totalDays}天 / ${trip.days.length}栏`;
    document.getElementById("ovMetricStops").textContent = `${totalStops}站 · 约¥${estStopsCost.toLocaleString()}`;
    document.getElementById("ovMetricBookings").textContent =
      `${trip.transports.length}程 / ${trip.stays.length}住 / ${trip.reservations.length}约`;
    const remEl = document.getElementById("ovMetricRemaining");
    remEl.textContent = `¥${remaining.toLocaleString()}`;
    remEl.style.color = remaining < 0 ? "var(--danger)" : "var(--teal)";

    const checks = [
      { ok: Boolean(trip.destination && trip.startDate && trip.hotelBase), text: "已设定目的地、日期与酒店大本营地址" },
      { ok: totalStops > 0, text: `已规划 ${totalStops} 个路线节点与路型信息` },
      { ok: trip.days.some((d) => d.stops.some((s) => s.planB)), text: "已为行程设置雨天/排队备选方案（Plan B）" },
      { ok: trip.reservations.length > 0, text: `已添加 ${trip.reservations.length} 条景区预约/取号提醒` },
      { ok: trip.transports.length > 0 && trip.stays.length > 0, text: "已录入往返大交通与住宿信息" },
      { ok: Boolean(trip.emergency), text: "已填写应急电话与走散汇合点备忘" }
    ];

    document.getElementById("readinessList").innerHTML = checks
      .map((c) => `<li><span>${c.ok ? "✅" : "⬜"}</span><span>${escapeHtml(c.text)}</span></li>`)
      .join("");
  }

  // 2. 渲染路线与路型规划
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
    const timeline = document.getElementById("routeTimeline");

    if (!day) {
      summaryBar.innerHTML = "";
      timeline.innerHTML = `<div class="empty-state">还没有日程，点击右上角“+ 增加一天”开始规划吧！</div>`;
      return;
    }

    const totalDist = day.stops.reduce((s, st) => s + Number(st.distanceKm || 0), 0);
    const totalMin = day.stops.reduce((s, st) => s + Number(st.durationMin || 0), 0);
    const totalEst = day.stops.reduce((s, st) => s + Number(st.estCost || 0), 0);
    const doneCount = day.stops.filter((s) => s.done).length;

    summaryBar.innerHTML = `
      <div class="day-summary-top">
        <div class="day-summary-stats">
          <span>📅 日期：<strong>${escapeHtml(day.date || "未设日期")}</strong></span>
          <span>📍 本日节点：<strong>${day.stops.length} 站</strong>（已完成 ${doneCount}）</span>
          <span>🚗 累计路程：<strong>${totalDist.toFixed(1)} km</strong></span>
          <span>⏱️ 在途耗时：<strong>约 ${totalMin} 分钟</strong></span>
          <span>💸 节点预估：<strong>¥${totalEst.toLocaleString()}</strong></span>
        </div>
        <div class="header-btn-group">
          <button class="btn btn-ghost btn-xs" id="btnMoveDayLeft" type="button" ${activeDayIndex === 0 ? "disabled" : ""} title="将当天前移一天">← 前移</button>
          <button class="btn btn-ghost btn-xs" id="btnMoveDayRight" type="button" ${activeDayIndex === trip.days.length - 1 ? "disabled" : ""} title="将当天后移一天">后移 →</button>
          <button class="btn btn-outline btn-xs" id="btnEditDay" type="button">编辑当天信息</button>
          ${trip.days.length > 1 ? `<button class="btn btn-ghost btn-xs text-danger" id="btnRemoveDay" type="button">删除当天</button>` : ""}
        </div>
      </div>
      <div class="day-summary-note">
        <span>📝 ${escapeHtml(day.note || "可点击“编辑当天信息”添加今日天气穿衣、酒店出发提示或核心目标")}</span>
        ${trip.hotelBase ? `<a class="inline-link" href="${formatAmapUrl(trip.hotelBase)}" target="_blank" rel="noopener">酒店定位：${escapeHtml(trip.hotelBase)} ↗</a>` : ""}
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
        saveState();
        renderAll();
        showToast(`已删除“${removedDay.label}”`, () => {
          trip.days.splice(removedIndex, 0, removedDay);
          activeDayIndex = removedIndex;
        });
      };
    }

    if (day.stops.length === 0) {
      timeline.innerHTML = `<div class="empty-state">这一天还是空白画布～ 点击右上角“+ 添加路线节点”来规划时间、路型与 Plan B 吧！</div>`;
      return;
    }

    timeline.innerHTML = day.stops
      .map((st, idx) => {
        const mapQuery = `${trip.destination || ""} ${st.name}`;
        return `
          <article class="stop-card ${st.done ? "is-done" : ""}">
            <div class="stop-top">
              <div class="stop-title-group">
                <span class="stop-time">${escapeHtml(st.time || "时间待定")}</span>
                <h3 class="stop-name">${escapeHtml(st.name)}</h3>
                <span class="badge badge-teal">${escapeHtml(st.category || "景点")}</span>
                <span class="badge badge-amber">${escapeHtml(st.transportMode || "出行方式待定")}</span>
                ${Number(st.estCost) > 0 ? `<span class="badge badge-soft">预估 ¥${Number(st.estCost)}</span>` : ""}
                ${st.planBActive ? `<span class="badge badge-danger">⚡ Plan B 执行中</span>` : ""}
              </div>
              <div class="stop-actions">
                <a class="btn btn-ghost btn-xs" href="${formatAmapUrl(mapQuery)}" target="_blank" rel="noopener">高德定位</a>
                <button class="btn btn-ghost btn-xs" data-act="toggle-stop" data-idx="${idx}" type="button">${st.done ? "↩ 撤销打卡" : "✓ 打卡"}</button>
                ${st.planB ? `<button class="btn ${st.planBActive ? "btn-teal-soft" : "btn-ghost"} btn-xs" data-act="toggle-planb" data-idx="${idx}" type="button">${st.planBActive ? "切回主方案" : "⚡ 启用Plan B"}</button>` : ""}
                <button class="btn btn-ghost btn-xs" data-act="up-stop" data-idx="${idx}" type="button" ${idx === 0 ? "disabled" : ""} title="上移">↑</button>
                <button class="btn btn-ghost btn-xs" data-act="down-stop" data-idx="${idx}" type="button" ${idx === day.stops.length - 1 ? "disabled" : ""} title="下移">↓</button>
                ${trip.days.length > 1 ? `<button class="btn btn-ghost btn-xs" data-act="move-stop" data-idx="${idx}" type="button" title="移动到另一天">↪ 换天</button>` : ""}
                <button class="btn btn-ghost btn-xs" data-act="clone-stop" data-idx="${idx}" type="button" title="复制节点">复制</button>
                <button class="btn btn-outline btn-xs" data-act="edit-stop" data-idx="${idx}" type="button">编辑</button>
                <button class="btn btn-ghost btn-xs text-danger" data-act="del-stop" data-idx="${idx}" type="button">删除</button>
              </div>
            </div>

            <div class="road-type-box">
              <div class="road-item">
                <span>🛣️ 路型与路况特征</span>
                <strong>${escapeHtml(st.roadType || "常规市政道路")}</strong>
              </div>
              <div class="road-item">
                <span>📏 距离与预计耗时</span>
                <strong>${Number(st.distanceKm || 0)} km · 约 ${Number(st.durationMin || 0)} 分钟</strong>
              </div>
              <div class="road-item">
                <span>🅿️ 出发 / 接驳 / 入口提示</span>
                <strong>${escapeHtml(st.transitNote || "暂无特殊接驳备注")}</strong>
              </div>
              <div class="road-item">
                <span>🎫 预约 / 门票要求</span>
                <strong>${escapeHtml(st.bookingNeed || "无需提前预约")}</strong>
              </div>
            </div>

            ${(st.planB || st.coupleTip) ? `
              <div class="stop-notes">
                ${st.planB ? `<div class="note-pill ${st.planBActive ? "is-planb-active" : ""}"><strong>🌧️ ${st.planBActive ? "当前启用 Plan B：" : "Plan B 备选："}</strong>${escapeHtml(st.planB)}</div>` : ""}
                ${st.coupleTip ? `<div class="note-pill"><strong>💕 情侣贴士 / 机位：</strong>${escapeHtml(st.coupleTip)}</div>` : ""}
              </div>
            ` : ""}
          </article>
        `;
      })
      .join("");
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
          <textarea name="note" rows="3" placeholder="例如：今天要带实体身份证、穿防滑鞋、19:30看灯光秀记得多带围巾">${escapeHtml(day.note || "")}</textarea>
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
        saveState();
        closeModal();
        renderAll();
        showToast(`已将“${moved.name}”移动到 ${trip.days[targetIdx].label}`);
      };
    });
  }

  function openStopModal(stopIndex = null) {
    const trip = currentTrip();
    const day = trip.days[activeDayIndex];
    if (!day) return;
    const isEdit = stopIndex !== null;
    const st = isEdit ? day.stops[stopIndex] : {
      time: "10:00 - 12:00",
      name: "",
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

    const catOptions = STOP_CATEGORIES.includes(st.category) ? STOP_CATEGORIES : [st.category, ...STOP_CATEGORIES];
    const modeOptions = TRANSPORT_MODES.includes(st.transportMode) ? TRANSPORT_MODES : [st.transportMode, ...TRANSPORT_MODES];

    openModal(isEdit ? "编辑路线节点与路型" : "添加路线节点与路型", `
      <form id="stopForm" class="form-grid">
        <div class="form-field">
          <label>时间段</label>
          <input name="time" type="text" value="${escapeHtml(st.time)}" placeholder="例如：09:30 - 11:30" />
        </div>
        <div class="form-field">
          <label>节点分类</label>
          <select name="category">
            ${catOptions.map((c) => `<option value="${escapeHtml(c)}" ${st.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field span-2">
          <label>地点 / 站点名称 *</label>
          <input name="name" type="text" value="${escapeHtml(st.name)}" placeholder="例如：武林门码头 → 小河直街" required />
        </div>
        <div class="form-field">
          <label>出行方式</label>
          <select name="transportMode">
            ${modeOptions.map((m) => `<option value="${escapeHtml(m)}" ${st.transportMode === m ? "selected" : ""}>${escapeHtml(m)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label>预估人均/双人花销 (元)</label>
          <input name="estCost" type="number" step="1" min="0" value="${Number(st.estCost || 0)}" />
        </div>
        <div class="form-field">
          <label>路程距离 (km)</label>
          <input name="distanceKm" type="number" step="0.1" min="0" value="${Number(st.distanceKm || 0)}" />
        </div>
        <div class="form-field">
          <label>预计在途耗时 (分钟)</label>
          <input name="durationMin" type="number" step="1" min="0" value="${Number(st.durationMin || 0)}" />
        </div>
        <div class="form-field span-2">
          <label>路型与路况特征</label>
          <input name="roadType" type="text" value="${escapeHtml(st.roadType)}" placeholder="例如：平坦石板步行街 / 景区单双号限行避自驾 / 盘山弯道多" />
        </div>
        <div class="form-field span-2">
          <label>从酒店/上一站出发 & 停车接驳提示</label>
          <input name="transitNote" type="text" value="${escapeHtml(st.transitNote)}" placeholder="例如：武林门站乘3号线2站到黄龙洞换接驳公交" />
        </div>
        <div class="form-field span-2">
          <label>预约 / 门票要求</label>
          <input name="bookingNeed" type="text" value="${escapeHtml(st.bookingNeed)}" placeholder="例如：提前1天小程序预约，带实体身份证" />
        </div>
        <div class="form-field span-2">
          <label>Plan B 备选方案（下雨 / 排队 / 太冷时）</label>
          <input name="planB" type="text" value="${escapeHtml(st.planB)}" placeholder="例如：若排队太久直接去旁边的室内咖啡馆" />
        </div>
        <div class="form-field span-2">
          <label>情侣贴士 / 拍照机位备注</label>
          <input name="coupleTip" type="text" value="${escapeHtml(st.coupleTip)}" placeholder="例如：16:40前到达看落日拍逆光剪影" />
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelStop">取消</button>
          <button type="submit" class="btn btn-primary">保存节点</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelStop").onclick = closeModal;
      body.querySelector("#stopForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const data = {
          id: isEdit ? st.id : uid(),
          done: isEdit ? st.done : false,
          planBActive: isEdit ? Boolean(st.planBActive) : false,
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
        if (isEdit) {
          day.stops[stopIndex] = data;
        } else {
          day.stops.push(data);
        }
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新路线节点" : "已添加新路线节点");
      };
    });
  }

  // 3. 渲染交通、住宿与预约看板
  function renderBookings(trip) {
    const tList = document.getElementById("transportList");
    if (trip.transports.length === 0) {
      tList.innerHTML = `<div class="empty-state">暂无大交通记录，点击右上角添加航班、高铁或通勤卡信息</div>`;
    } else {
      tList.innerHTML = trip.transports
        .map((tr, idx) => `
          <div class="item-card">
            <div class="item-card-main">
              <h4>
                <span class="badge badge-teal">${escapeHtml(tr.type)}</span>
                <span>${escapeHtml(tr.code)}</span>
              </h4>
              <div class="item-card-meta">
                <span>🕒 ${escapeHtml(tr.time || "时间待填")}</span>
                <span>💺 ${escapeHtml(tr.seat || "座位待选")}</span>
                <span>🔖 订单号: ${escapeHtml(tr.orderNo || "-")}</span>
              </div>
            </div>
            <div class="item-card-actions">
              <button class="badge badge-btn ${tr.status === "已确认" || tr.status === "已出票" || tr.status === "已完成" ? "badge-success" : "badge-amber"}"
                data-toggle-transport-status="${idx}" type="button" title="点击切换状态">${escapeHtml(tr.status || "待预订")}</button>
              <button class="btn btn-outline btn-xs" data-edit-transport="${idx}" type="button">编辑</button>
              <button class="btn btn-ghost btn-xs text-danger" data-del-transport="${idx}" type="button">删</button>
            </div>
          </div>
        `).join("");
    }

    const sList = document.getElementById("stayList");
    if (trip.stays.length === 0) {
      sList.innerHTML = `<div class="empty-state">暂无住宿记录，点击右上角添加酒店或民宿确认信息</div>`;
    } else {
      sList.innerHTML = trip.stays
        .map((st, idx) => `
          <div class="item-card">
            <div class="item-card-main">
              <h4>
                <span>${escapeHtml(st.name)}</span>
                <span class="badge badge-soft">¥${Number(st.price || 0)}</span>
              </h4>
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
              <button class="btn btn-outline btn-xs" data-edit-stay="${idx}" type="button">编辑</button>
              <button class="btn btn-ghost btn-xs text-danger" data-del-stay="${idx}" type="button">删</button>
            </div>
          </div>
        `).join("");
    }

    const rList = document.getElementById("reservationList");
    if (trip.reservations.length === 0) {
      rList.innerHTML = `<div class="empty-state">暂无景区预约提醒，点击右上角“+ 添加预约提醒”</div>`;
    } else {
      rList.innerHTML = trip.reservations
        .map((r, idx) => `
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
              <button class="btn btn-outline btn-xs" data-edit-res="${idx}" type="button">编辑</button>
              <button class="btn btn-ghost btn-xs text-danger" data-del-res="${idx}" type="button">删</button>
            </div>
          </div>
        `).join("");
    }
  }

  function openTransportModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const tr = isEdit ? trip.transports[editIdx] : {
      type: "去程高铁",
      status: "待预订",
      code: "",
      time: "",
      seat: "",
      orderNo: ""
    };
    const types = ["去程高铁", "返程高铁", "去程航班", "返程航班", "市内主力通勤", "当地租车", "大巴 / 轮渡"];
    const typeList = types.includes(tr.type) ? types : [tr.type, ...types];

    openModal(isEdit ? "编辑交通记录" : "添加城际大交通 / 通勤策略", `
      <form id="transportForm" class="form-grid">
        <div class="form-field">
          <label>类型</label>
          <select name="type">
            ${typeList.map((t) => `<option value="${escapeHtml(t)}" ${tr.type === t ? "selected" : ""}>${escapeHtml(t)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label>状态</label>
          <select name="status">
            ${TRANSPORT_STATUSES.map((s) => `<option value="${s}" ${tr.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>
        <div class="form-field span-2">
          <label>车次 / 航班号 / 线路 *</label>
          <input name="code" type="text" value="${escapeHtml(tr.code)}" placeholder="例如：G1234 / 出发地 → 杭州东站" required />
        </div>
        <div class="form-field span-2">
          <label>出发与到达时间</label>
          <input name="time" type="text" value="${escapeHtml(tr.time)}" placeholder="例如：12月31日 18:20 - 20:05" />
        </div>
        <div class="form-field">
          <label>座位 / 检票口 / 备注</label>
          <input name="seat" type="text" value="${escapeHtml(tr.seat)}" placeholder="例如：05车12A/12B" />
        </div>
        <div class="form-field">
          <label>订单号</label>
          <input name="orderNo" type="text" value="${escapeHtml(tr.orderNo)}" placeholder="选填" />
        </div>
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
        const item = {
          id: isEdit ? tr.id : uid(),
          type: fd.get("type"),
          status: fd.get("status"),
          code: fd.get("code").trim(),
          time: fd.get("time").trim(),
          seat: fd.get("seat").trim(),
          orderNo: fd.get("orderNo").trim()
        };
        if (isEdit) trip.transports[editIdx] = item;
        else trip.transports.push(item);
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新交通记录" : "已添加交通记录");
      };
    });
  }

  function openStayModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const st = isEdit ? trip.stays[editIdx] : {
      name: "",
      address: trip.hotelBase || "",
      dates: "",
      roomType: "",
      price: 0,
      status: "已确认",
      cancelRule: "",
      orderNo: ""
    };

    openModal(isEdit ? "编辑住宿信息" : "添加住宿预订", `
      <form id="stayForm" class="form-grid">
        <div class="form-field span-2">
          <label>酒店 / 民宿名称 *</label>
          <input name="name" type="text" value="${escapeHtml(st.name)}" placeholder="例如：环城西路92号酒店" required />
        </div>
        <div class="form-field span-2">
          <label>详细地址（可用于地图导航）</label>
          <input name="address" type="text" value="${escapeHtml(st.address || "")}" placeholder="例如：杭州市拱墅区环城西路92号" />
        </div>
        <div class="form-field">
          <label>入住退房日期</label>
          <input name="dates" type="text" value="${escapeHtml(st.dates)}" placeholder="例如：12月31日 - 1月3日（3晚）" />
        </div>
        <div class="form-field">
          <label>房型与早餐</label>
          <input name="roomType" type="text" value="${escapeHtml(st.roomType)}" placeholder="例如：大床房（含双早）" />
        </div>
        <div class="form-field">
          <label>总房价 (元)</label>
          <input name="price" type="number" min="0" value="${Number(st.price || 0)}" />
        </div>
        <div class="form-field">
          <label>预订状态</label>
          <select name="status">
            ${STAY_STATUSES.map((s) => `<option value="${s}" ${st.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>
        <div class="form-field span-2">
          <label>退改规则 / 延迟退房备注</label>
          <input name="cancelRule" type="text" value="${escapeHtml(st.cancelRule)}" placeholder="例如：12月30日前可免费取消 / 12:00前退房" />
        </div>
        <div class="form-field span-2">
          <label>订单号 / 前台电话</label>
          <input name="orderNo" type="text" value="${escapeHtml(st.orderNo)}" placeholder="选填" />
        </div>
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
        const item = {
          id: isEdit ? st.id : uid(),
          name: fd.get("name").trim(),
          address: fd.get("address").trim(),
          dates: fd.get("dates").trim(),
          roomType: fd.get("roomType").trim(),
          price: parseFloat(fd.get("price")) || 0,
          status: fd.get("status"),
          cancelRule: fd.get("cancelRule").trim(),
          orderNo: fd.get("orderNo").trim()
        };
        if (isEdit) trip.stays[editIdx] = item;
        else trip.stays.push(item);
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新住宿信息" : "已添加住宿记录");
      };
    });
  }

  function openReservationModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const r = isEdit ? trip.reservations[editIdx] : {
      name: "",
      timing: "",
      channel: "",
      requirement: "",
      status: "待预约"
    };

    openModal(isEdit ? "编辑景区预约提醒" : "添加景区预约 / 门票闹钟", `
      <form id="resForm" class="form-grid">
        <div class="form-field span-2">
          <label>景点 / 演出 / 项目名称 *</label>
          <input name="name" type="text" value="${escapeHtml(r.name)}" placeholder="例如：灵隐飞来峰景区" required />
        </div>
        <div class="form-field">
          <label>放号 / 预约时间</label>
          <input name="timing" type="text" value="${escapeHtml(r.timing)}" placeholder="例如：提前1-7天 08:00" />
        </div>
        <div class="form-field">
          <label>当前状态</label>
          <select name="status">
            ${RES_STATUSES.map((s) => `<option value="${s}" ${r.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>
        <div class="form-field span-2">
          <label>预约渠道 / 小程序 / 网址</label>
          <input name="channel" type="text" value="${escapeHtml(r.channel)}" placeholder="例如：微信搜索“杭州灵隐飞来峰”" />
        </div>
        <div class="form-field span-2">
          <label>携带证件与入园要求</label>
          <input name="requirement" type="text" value="${escapeHtml(r.requirement)}" placeholder="例如：实名制，必须带实体身份证原件刷证入园" />
        </div>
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
        const item = {
          id: isEdit ? r.id : uid(),
          name: fd.get("name").trim(),
          timing: fd.get("timing").trim(),
          status: fd.get("status"),
          channel: fd.get("channel").trim(),
          requirement: fd.get("requirement").trim()
        };
        if (isEdit) trip.reservations[editIdx] = item;
        else trip.reservations.push(item);
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新预约提醒" : "已添加预约提醒");
      };
    });
  }

  // 4. 渲染美食探店 & 伴手礼
  function renderFoodShop(trip) {
    const filterEl = document.getElementById("foodAreaFilter");
    const prevFilter = filterEl.value || "all";
    const areas = [...new Set(trip.foods.map((f) => f.area).filter(Boolean))];
    filterEl.innerHTML = `<option value="all">全部区域 (${trip.foods.length})</option>` +
      areas.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
    filterEl.value = areas.includes(prevFilter) ? prevFilter : "all";

    const currentArea = filterEl.value;
    const fList = document.getElementById("foodList");
    const visibleFoods = trip.foods
      .map((f, idx) => ({ ...f, idx }))
      .filter((f) => currentArea === "all" || f.area === currentArea);

    if (visibleFoods.length === 0) {
      fList.innerHTML = `<div class="empty-state">暂无该区域的美食记录，点右上角“+ 添加餐厅”补充吧！</div>`;
    } else {
      fList.innerHTML = visibleFoods
        .map((f) => `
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
              <a class="btn btn-ghost btn-xs" href="${formatAmapUrl(`${trip.destination || ""} ${f.name}`)}" target="_blank" rel="noopener">定位</a>
              <button class="badge badge-btn ${f.done ? "badge-success" : "badge-amber"}" data-toggle-food="${f.idx}" type="button">${f.done ? "✓ 已吃" : "想去"}</button>
              <button class="btn btn-outline btn-xs" data-edit-food="${f.idx}" type="button">编辑</button>
              <button class="btn btn-ghost btn-xs text-danger" data-del-food="${f.idx}" type="button">删</button>
            </div>
          </div>
        `).join("");
    }

    const svList = document.getElementById("souvenirList");
    if (trip.souvenirs.length === 0) {
      svList.innerHTML = `<div class="empty-state">暂无伴手礼或纪念品清单，点右上角添加吧！</div>`;
    } else {
      svList.innerHTML = trip.souvenirs
        .map((s, idx) => `
          <div class="item-card ${s.done ? "is-done" : ""}">
            <div class="item-card-main">
              <h4>
                <span>${escapeHtml(s.name)}</span>
                ${Number(s.estPrice) > 0 ? `<span class="badge badge-soft">约 ¥${Number(s.estPrice)}</span>` : ""}
              </h4>
              <div class="item-card-meta">
                <span>👤 对象：${escapeHtml(s.recipient || "自留/送人")}</span>
                <span>🛍️ 渠道：${escapeHtml(s.channel || "-")}</span>
              </div>
            </div>
            <div class="item-card-actions">
              <button class="badge badge-btn ${s.done ? "badge-success" : "badge-amber"}" data-toggle-souvenir="${idx}" type="button">${s.done ? "✓ 已买" : "待采购"}</button>
              <button class="btn btn-outline btn-xs" data-edit-souvenir="${idx}" type="button">编辑</button>
              <button class="btn btn-ghost btn-xs text-danger" data-del-souvenir="${idx}" type="button">删</button>
            </div>
          </div>
        `).join("");
    }
  }

  function openFoodModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const f = isEdit ? trip.foods[editIdx] : {
      name: "",
      area: "武林门/环城西路",
      dishes: "",
      avgPrice: 60,
      tip: "",
      done: false
    };
    const areaPresets = ["武林门/环城西路", "西湖湖滨", "小河直街/拱宸桥", "南宋御街/河坊街", "龙井/满觉陇", "其他"];

    openModal(isEdit ? "编辑美食餐厅" : "添加想去吃的美食 / 咖啡馆", `
      <form id="foodForm" class="form-grid">
        <div class="form-field span-2">
          <label>餐厅 / 咖啡馆 / 小吃街名称 *</label>
          <input name="name" type="text" value="${escapeHtml(f.name)}" placeholder="例如：武林坊 / 河下咖啡" required />
        </div>
        <div class="form-field">
          <label>所在区域（可直接输入新区域）</label>
          <input name="area" list="foodAreaList" type="text" value="${escapeHtml(f.area)}" />
          <datalist id="foodAreaList">
            ${areaPresets.map((a) => `<option value="${a}">`).join("")}
          </datalist>
        </div>
        <div class="form-field">
          <label>预估人均 (元)</label>
          <input name="avgPrice" type="number" min="0" value="${Number(f.avgPrice || 0)}" />
        </div>
        <div class="form-field span-2">
          <label>招牌必点菜品 / 饮品</label>
          <input name="dishes" type="text" value="${escapeHtml(f.dishes)}" placeholder="例如：东坡肉、片儿川、桂花拿铁" />
        </div>
        <div class="form-field span-2">
          <label>排队 / 营业时间 / 忌口备注</label>
          <input name="tip" type="text" value="${escapeHtml(f.tip)}" placeholder="例如：离酒店步行5分钟，可提前点评取号" />
        </div>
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
        const item = {
          id: isEdit ? f.id : uid(),
          done: isEdit ? Boolean(f.done) : false,
          name: fd.get("name").trim(),
          area: fd.get("area").trim() || "其他",
          avgPrice: parseFloat(fd.get("avgPrice")) || 0,
          dishes: fd.get("dishes").trim(),
          tip: fd.get("tip").trim()
        };
        if (isEdit) trip.foods[editIdx] = item;
        else {
          trip.foods.push(item);
          const filterEl = document.getElementById("foodAreaFilter");
          if (filterEl && filterEl.value !== "all" && filterEl.value !== item.area) {
            filterEl.value = "all";
          }
        }
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新美食清单" : "已添加到美食榜");
      };
    });
  }

  function openSouvenirModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const s = isEdit ? trip.souvenirs[editIdx] : {
      name: "",
      recipient: "双人留念",
      estPrice: 80,
      channel: "",
      done: false
    };

    openModal(isEdit ? "编辑伴手礼 / 纪念品" : "添加伴手礼 / 纪念品", `
      <form id="souvenirForm" class="form-grid">
        <div class="form-field span-2">
          <label>物品名称 *</label>
          <input name="name" type="text" value="${escapeHtml(s.name)}" placeholder="例如：知味观条头糕礼盒 / 西湖冰箱贴" required />
        </div>
        <div class="form-field">
          <label>送给谁 / 用途</label>
          <input name="recipient" type="text" value="${escapeHtml(s.recipient)}" placeholder="例如：父母长辈 / 双人留念" />
        </div>
        <div class="form-field">
          <label>预估金额 (元)</label>
          <input name="estPrice" type="number" min="0" value="${Number(s.estPrice || 0)}" />
        </div>
        <div class="form-field span-2">
          <label>购买渠道 / 寄回方式</label>
          <input name="channel" type="text" value="${escapeHtml(s.channel)}" placeholder="例如：门店直接顺丰寄回家" />
        </div>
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
        const item = {
          id: isEdit ? s.id : uid(),
          done: isEdit ? Boolean(s.done) : false,
          name: fd.get("name").trim(),
          recipient: fd.get("recipient").trim(),
          estPrice: parseFloat(fd.get("estPrice")) || 0,
          channel: fd.get("channel").trim()
        };
        if (isEdit) trip.souvenirs[editIdx] = item;
        else trip.souvenirs.push(item);
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新伴手礼清单" : "已添加采购项");
      };
    });
  }

  // 5. 渲染预算与记账
  function renderBudget(trip) {
    const limit = Number(trip.budgetLimit || 0);
    const totalSpent = trip.expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const pct = limit > 0 ? Math.min(100, Math.round((totalSpent / limit) * 100)) : 0;

    document.getElementById("bdTarget").textContent = `¥${limit.toLocaleString()}`;
    document.getElementById("bdProgressBar").style.width = `${pct}%`;
    document.getElementById("bdProgressNote").textContent =
      limit > 0 ? `已使用 ${pct}%${totalSpent > limit ? "（已超预算！）" : ""}` : "未设置预算上限";
    document.getElementById("bdTotalSpent").textContent = `¥${totalSpent.toLocaleString()}`;
    document.getElementById("bdPerPerson").textContent = `共 ${trip.expenses.length} 笔花销 · 人均约 ¥${(totalSpent / 2).toFixed(0)}`;

    const remaining = limit - totalSpent;
    const remEl = document.getElementById("bdRemaining");
    remEl.textContent = `¥${remaining.toLocaleString()}`;
    remEl.style.color = remaining < 0 ? "var(--danger)" : "var(--teal)";
    document.getElementById("bdRemainingNote").textContent =
      limit <= 0 ? "点击右上角修改总预算" : (remaining >= 0 ? "预算空间充足" : `已超出预算 ¥${Math.abs(remaining).toLocaleString()}`);

    const pA = trip.partnerA || "我";
    const pB = trip.partnerB || "对象";

    const catTotals = {};
    DEFAULT_EXPENSE_CATEGORIES.forEach((c) => { catTotals[c] = 0; });
    trip.expenses.forEach((e) => {
      const cat = e.category || "其他";
      catTotals[cat] = (catTotals[cat] || 0) + Number(e.amount || 0);
    });

    document.getElementById("budgetCategories").innerHTML = Object.entries(catTotals)
      .map(([cat, val]) => {
        const ratio = totalSpent > 0 ? Math.round((val / totalSpent) * 100) : 0;
        return `
          <div>
            <div class="cat-row-top">
              <span>${escapeHtml(cat)}</span>
              <strong>¥${val.toLocaleString()} (${ratio}%)</strong>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${ratio}%"></div></div>
          </div>
        `;
      }).join("");

    const expList = document.getElementById("expenseList");
    if (trip.expenses.length === 0) {
      expList.innerHTML = `<div class="empty-state">还没有记账，点击右上角“+ 记一笔花销”</div>`;
    } else {
      expList.innerHTML = trip.expenses
        .map((e, idx) => {
          const payerLabel = e.payer === "A" ? pA : (e.payer === "B" ? pB : "共同");
          return `
            <div class="expense-row">
              <div>
                <strong>${escapeHtml(e.title)}</strong>
                <div class="muted-text">
                  ${escapeHtml(e.date || "")} · ${escapeHtml(e.category)} · ${escapeHtml(payerLabel)}支出
                  ${e.note ? ` · ${escapeHtml(e.note)}` : ""}
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="expense-amount">¥${Number(e.amount).toLocaleString()}</span>
                <button class="btn btn-outline btn-xs" data-edit-expense="${idx}" type="button">编辑</button>
                <button class="btn btn-ghost btn-xs text-danger" data-del-expense="${idx}" type="button">删</button>
              </div>
            </div>
          `;
        }).join("");
    }
  }

  function openExpenseModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const exp = isEdit ? trip.expenses[editIdx] : {
      title: "",
      amount: "",
      category: DEFAULT_EXPENSE_CATEGORIES[2],
      payer: "shared",
      date: new Date().toISOString().slice(0, 10),
      note: ""
    };
    const pA = escapeHtml(trip.partnerA || "我");
    const pB = escapeHtml(trip.partnerB || "对象");
    const catList = [...new Set([...DEFAULT_EXPENSE_CATEGORIES, ...trip.expenses.map((e) => e.category).filter(Boolean)])];

    openModal(isEdit ? "编辑花销记录" : "记一笔旅行花销", `
      <form id="expenseForm" class="form-grid">
        <div class="form-field span-2">
          <label>消费项目 *</label>
          <input name="title" type="text" value="${escapeHtml(exp.title)}" placeholder="例如：杭帮菜晚餐 / 灵隐香花券" required />
        </div>
        <div class="form-field">
          <label>金额 (元) *</label>
          <input name="amount" type="number" step="0.1" min="0" value="${escapeHtml(exp.amount)}" required />
        </div>
        <div class="form-field">
          <label>分类（可直接输入自定义分类）</label>
          <input name="category" list="expCatList" type="text" value="${escapeHtml(exp.category)}" required />
          <datalist id="expCatList">
            ${catList.map((c) => `<option value="${escapeHtml(c)}">`).join("")}
          </datalist>
        </div>
        <div class="form-field">
          <label>付款人记录</label>
          <select name="payer">
            <option value="shared" ${exp.payer === "shared" ? "selected" : ""}>共同支出</option>
            <option value="A" ${exp.payer === "A" ? "selected" : ""}>${pA}</option>
            <option value="B" ${exp.payer === "B" ? "selected" : ""}>${pB}</option>
          </select>
        </div>
        <div class="form-field">
          <label>消费日期</label>
          <input name="date" type="date" value="${escapeHtml(exp.date || "")}" />
        </div>
        <div class="form-field span-2">
          <label>备注（选填）</label>
          <input name="note" type="text" value="${escapeHtml(exp.note || "")}" placeholder="例如：门店满减 / 含两张门票" />
        </div>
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
        const item = {
          id: isEdit ? exp.id : uid(),
          title: fd.get("title").trim(),
          amount: parseFloat(fd.get("amount")) || 0,
          category: fd.get("category").trim() || "其他",
          payer: fd.get("payer"),
          date: fd.get("date"),
          note: fd.get("note").trim()
        };
        if (isEdit) trip.expenses[editIdx] = item;
        else trip.expenses.unshift(item);
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新花销记录" : "已记入账本");
      };
    });
  }

  // 6. 渲染行李清单
  function renderPacking(trip) {
    const filter = document.getElementById("packingOwnerFilter").value;
    const pA = trip.partnerA || "我";
    const pB = trip.partnerB || "对象";
    const ownerMap = { A: pA + "带", B: pB + "带", both: "各自带" };

    const grid = document.getElementById("packingGrid");
    const groups = {};
    DEFAULT_PACKING_CATEGORIES.forEach((c) => { groups[c] = []; });
    trip.packing.forEach((item) => {
      if (item.category && !groups[item.category]) groups[item.category] = [];
    });

    trip.packing.forEach((item, originalIdx) => {
      if (filter === "unchecked" && item.checked) return;
      if ((filter === "A" || filter === "B" || filter === "both") && item.owner !== filter) return;
      const cat = item.category || "其他物品";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push({ ...item, originalIdx });
    });

    grid.innerHTML = Object.entries(groups)
      .map(([cat, items]) => `
        <div class="card">
          <div class="card-header-row">
            <h2 class="card-title">${escapeHtml(cat)} (${items.filter((i) => i.checked).length}/${items.length})</h2>
            <button class="btn btn-ghost btn-xs" data-add-pack-cat="${escapeHtml(cat)}" type="button">+ 添加</button>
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
                    data-cycle-pack-owner="${item.originalIdx}" type="button" title="点击切换负责人">
                    ${escapeHtml(ownerMap[item.owner] || "各自带")}
                  </button>
                  <button class="btn btn-ghost btn-xs" data-edit-pack="${item.originalIdx}" type="button">改</button>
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
    const p = isEdit ? trip.packing[editIdx] : {
      name: "",
      category: presetCategory || DEFAULT_PACKING_CATEGORIES[0],
      owner: "both",
      checked: false
    };
    const catList = [...new Set([...DEFAULT_PACKING_CATEGORIES, ...trip.packing.map((x) => x.category).filter(Boolean)])];

    openModal(isEdit ? "编辑行李物品" : "添加行李物品", `
      <form id="packingForm" class="form-grid">
        <div class="form-field span-2">
          <label>物品名称 *</label>
          <input name="name" type="text" value="${escapeHtml(p.name)}" placeholder="例如：暖宝宝 / 折叠烧水壶" required />
        </div>
        <div class="form-field">
          <label>分类（支持自定义输入）</label>
          <input name="category" list="packCatList" type="text" value="${escapeHtml(p.category)}" required />
          <datalist id="packCatList">
            ${catList.map((c) => `<option value="${escapeHtml(c)}">`).join("")}
          </datalist>
        </div>
        <div class="form-field">
          <label>由谁负责带？</label>
          <select name="owner">
            <option value="both" ${p.owner === "both" ? "selected" : ""}>各自携带</option>
            <option value="A" ${p.owner === "A" ? "selected" : ""}>${escapeHtml(trip.partnerA || "我")}负责带（共用）</option>
            <option value="B" ${p.owner === "B" ? "selected" : ""}>${escapeHtml(trip.partnerB || "对象")}负责带（共用）</option>
          </select>
        </div>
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
        const item = {
          id: isEdit ? p.id : uid(),
          name: fd.get("name").trim(),
          category: fd.get("category").trim() || "其他物品",
          owner: fd.get("owner"),
          checked: isEdit ? Boolean(p.checked) : false
        };
        if (isEdit) trip.packing[editIdx] = item;
        else {
          trip.packing.push(item);
          const packFilter = document.getElementById("packingOwnerFilter");
          if (packFilter && packFilter.value !== "all" && packFilter.value !== item.owner && packFilter.value !== "unchecked") {
            packFilter.value = "all";
          }
        }
        saveState();
        closeModal();
        renderAll();
        showToast(isEdit ? "已更新行李物品" : "已添加到行李清单");
      };
    });
  }

  // 7. 渲染待办与愿望单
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
            <button class="btn btn-ghost btn-xs" data-up-todo="${idx}" type="button" ${idx === 0 ? "disabled" : ""}>↑</button>
            <button class="btn btn-ghost btn-xs" data-down-todo="${idx}" type="button" ${idx === trip.todos.length - 1 ? "disabled" : ""}>↓</button>
            <button class="btn btn-ghost btn-xs" data-edit-todo="${idx}" type="button">改</button>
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
            <button class="btn btn-ghost btn-xs" data-up-wish="${idx}" type="button" ${idx === 0 ? "disabled" : ""}>↑</button>
            <button class="btn btn-ghost btn-xs" data-down-wish="${idx}" type="button" ${idx === trip.wishes.length - 1 ? "disabled" : ""}>↓</button>
            <button class="btn btn-ghost btn-xs" data-edit-wish="${idx}" type="button">改</button>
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
        <div class="form-field span-2">
          <label>时间阶段</label>
          <input name="stage" list="todoStages" type="text" value="${escapeHtml(t.stage || "")}" placeholder="例如：出发前3天" />
          <datalist id="todoStages">
            ${stages.map((s) => `<option value="${s}">`).join("")}
          </datalist>
        </div>
        <div class="form-field span-2">
          <label>待办内容 *</label>
          <input name="text" type="text" value="${escapeHtml(t.text)}" placeholder="例如：在小程序实名预约灵隐飞来峰" required />
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelTodo">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelTodo").onclick = closeModal;
      body.querySelector("#todoForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const item = {
          id: isEdit ? t.id : uid(),
          stage: fd.get("stage").trim(),
          text: fd.get("text").trim(),
          done: isEdit ? Boolean(t.done) : false
        };
        if (!item.text) return;
        if (isEdit) trip.todos[editIdx] = item;
        else trip.todos.push(item);
        saveState();
        closeModal();
        renderChecklist(trip);
        showToast(isEdit ? "已更新待办" : "已添加行前待办");
      };
    });
  }

  function openWishModal(editIdx = null) {
    const trip = currentTrip();
    const isEdit = editIdx !== null;
    const w = isEdit ? trip.wishes[editIdx] : { text: "", done: false };

    openModal(isEdit ? "编辑心愿 / 约定" : "添加双人愿望 / 约定", `
      <form id="wishForm" class="form-grid">
        <div class="form-field span-2">
          <label>内容 *</label>
          <input name="text" type="text" value="${escapeHtml(w.text)}" placeholder="例如：[对象心愿] 一起看一次西湖日落" required />
        </div>
        <div class="modal-footer span-2">
          <button type="button" class="btn btn-outline" id="btnCancelWish">取消</button>
          <button type="submit" class="btn btn-primary">${isEdit ? "保存" : "添加"}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#btnCancelWish").onclick = closeModal;
      body.querySelector("#wishForm").onsubmit = (e) => {
        e.preventDefault();
        const text = e.target.text.value.trim();
        if (!text) return;
        const item = {
          id: isEdit ? w.id : uid(),
          text,
          done: isEdit ? Boolean(w.done) : false
        };
        if (isEdit) trip.wishes[editIdx] = item;
        else trip.wishes.push(item);
        saveState();
        closeModal();
        renderChecklist(trip);
        showToast(isEdit ? "已更新愿望单" : "已添加到愿望单");
      };
    });
  }

  // 管理双人出行约定（Sidebar Tips）
  function openTipsManagerModal() {
    const trip = currentTrip();
    const syncInputsToTips = (body) => {
      const inputs = [...body.querySelectorAll(".tip-edit-input")];
      if (inputs.length > 0) {
        trip.tips = inputs.map((inp) => inp.value);
      }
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
        <div class="modal-footer">
          <button id="btnSaveTipsModal" class="btn btn-primary" type="button">保存全部约定</button>
        </div>
      `;

      body.querySelectorAll("[data-del-tip]").forEach((btn) => {
        btn.onclick = () => {
          syncInputsToTips(body);
          const i = parseInt(btn.dataset.delTip, 10);
          trip.tips.splice(i, 1);
          renderTipsBody(body);
        };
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
        saveState();
        closeModal();
        renderSidebarTips(trip);
        showToast("已更新我们的出行约定");
      };
    };

    openModal("编辑“我们的出行约定”", "", renderTipsBody);
  }

  // 生成文字版行程（方便发微信）
  function buildShareText(trip) {
    const lines = [
      `✈️ ${trip.title}`,
      `📍 目的地：${trip.destination || "-"} ｜ 📅 ${trip.startDate || "?"} ~ ${trip.endDate || "?"}`,
      trip.hotelBase ? `🏨 酒店据点：${trip.hotelBase}` : "",
      trip.weather ? `🌤️ 天气穿衣：${trip.weather}` : "",
      ""
    ].filter((x) => x !== "");

    trip.days.forEach((d) => {
      lines.push(`=== ${d.label}${d.date ? ` (${d.date})` : ""} ===`);
      if (d.note) lines.push(`提示：${d.note}`);
      d.stops.forEach((s, i) => {
        lines.push(`${i + 1}. [${s.time || "时间待定"}] ${s.name}（${s.transportMode} · 约${s.durationMin || 0}分钟）`);
        if (s.transitNote) lines.push(`   接驳：${s.transitNote}`);
        if (s.bookingNeed && s.bookingNeed !== "无需预约" && s.bookingNeed !== "无需提前预约") {
          lines.push(`   预约：${s.bookingNeed}`);
        }
        if (s.planB) lines.push(`   Plan B：${s.planB}`);
      });
      lines.push("");
    });

    if (trip.reservations.length > 0) {
      lines.push("🎫 预约提醒：");
      trip.reservations.forEach((r) => lines.push(`- ${r.name}（${r.status}）：${r.timing} · ${r.channel}`));
    }
    return lines.join("\n");
  }

  // ================= 事件绑定 =================

  // 导航切换
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${activeTab}`));
    });
  });

  // 贴士切换与编辑
  document.getElementById("btnNextTip").addEventListener("click", () => {
    const trip = currentTrip();
    const tips = trip.tips && trip.tips.length > 0 ? trip.tips : DEFAULT_TIPS;
    tipIndex = (tipIndex + 1) % tips.length;
    renderSidebarTips(trip);
  });
  document.getElementById("btnManageTips").addEventListener("click", openTipsManagerModal);

  // 切换行程
  document.getElementById("tripSelector").addEventListener("change", (e) => {
    state.activeTripId = e.target.value;
    activeDayIndex = 0;
    saveState();
    renderAll();
  });

  // 新建行程
  document.getElementById("btnNewTrip").addEventListener("click", () => {
    openModal("新建双人旅行计划", `
      <form id="newTripForm" class="form-grid">
        <div class="form-field span-2">
          <label>行程名称 *</label>
          <input name="title" type="text" placeholder="例如：青岛 3天2晚 看海吃海鲜" required />
        </div>
        <div class="form-field span-2">
          <label>目的地</label>
          <input name="destination" type="text" placeholder="例如：山东 · 青岛" />
        </div>
        <div class="form-field">
          <label>出发日期</label>
          <input name="startDate" type="date" />
        </div>
        <div class="form-field">
          <label>返程日期</label>
          <input name="endDate" type="date" />
        </div>
        <div class="modal-footer span-2">
          <button type="submit" class="btn btn-primary">创建并开始规划</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#newTripForm").onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const nt = createBlankTrip(fd.get("title").trim(), fd.get("destination").trim(), fd.get("startDate"), fd.get("endDate"));
        state.trips.unshift(nt);
        state.activeTripId = nt.id;
        activeDayIndex = 0;
        saveState();
        closeModal();
        renderAll();
        showToast("已创建新行程！");
      };
    });
  });

  // 总览表单实时自动保存
  function syncOverviewFromDom(showFeedback = false) {
    const trip = currentTrip();
    if (!trip) return;
    trip.title = document.getElementById("ovTitle").value.trim() || trip.title;
    trip.destination = document.getElementById("ovDestination").value.trim();
    trip.style = document.getElementById("ovStyle").value;
    trip.startDate = document.getElementById("ovStartDate").value;
    trip.endDate = document.getElementById("ovEndDate").value;
    trip.partnerA = document.getElementById("ovPartnerA").value.trim() || "我";
    trip.partnerB = document.getElementById("ovPartnerB").value.trim() || "对象";
    trip.hotelBase = document.getElementById("ovHotelBase").value.trim();
    trip.weather = document.getElementById("ovWeather").value.trim();
    trip.budgetLimit = parseFloat(document.getElementById("ovBudgetLimit").value) || 0;
    trip.preferences = document.getElementById("ovPreferences").value.trim();
    trip.emergency = document.getElementById("ovEmergency").value.trim();
    saveState();
    renderHeader(trip);
    renderOverviewMetrics(trip);
    renderBudget(trip);
    renderPacking(trip);
    if (showFeedback) showToast("基础信息已保存！");
  }

  document.getElementById("overviewForm").addEventListener("input", () => syncOverviewFromDom(false));
  document.getElementById("overviewForm").addEventListener("change", () => syncOverviewFromDom(false));
  document.getElementById("btnSaveOverview").addEventListener("click", () => syncOverviewFromDom(true));

  // 恢复默认 & 删除行程
  document.getElementById("btnResetSample").addEventListener("click", () => {
    const sample = createSampleTrip();
    state.trips.unshift(sample);
    state.activeTripId = sample.id;
    activeDayIndex = 0;
    saveState();
    renderAll();
    showToast("已载入一份新的《元旦杭州》官方默认模板（原行程已保留在下拉列表中）");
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
    saveState();
    renderAll();
    showToast(`已删除行程“${trip.title}”`, () => {
      state.trips.splice(idx, 0, trip);
      state.activeTripId = trip.id;
    });
  });

  // 路线日程切换 & 增删节点
  document.getElementById("dayTabsBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".day-tab");
    if (!btn) return;
    activeDayIndex = parseInt(btn.dataset.dayIdx, 10);
    renderRoutes(currentTrip());
  });

  document.getElementById("btnAddDay").addEventListener("click", () => {
    const trip = currentTrip();
    const n = trip.days.length;
    trip.days.push({ id: uid(), date: "", label: `Day ${n} · 新日程`, note: "", stops: [] });
    activeDayIndex = trip.days.length - 1;
    saveState();
    renderAll();
    showToast("已新增一天日程，可点击“编辑当天信息”修改标题和日期");
  });

  document.getElementById("btnOpenAddStop").addEventListener("click", () => openStopModal(null));

  document.getElementById("routeTimeline").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const trip = currentTrip();
    const day = trip.days[activeDayIndex];
    const idx = parseInt(btn.dataset.idx, 10);
    const act = btn.dataset.act;

    if (act === "toggle-stop") {
      day.stops[idx].done = !day.stops[idx].done;
    } else if (act === "toggle-planb") {
      day.stops[idx].planBActive = !day.stops[idx].planBActive;
      showToast(day.stops[idx].planBActive ? "已切换为 Plan B 执行中" : "已切回原主方案");
    } else if (act === "up-stop" && idx > 0) {
      [day.stops[idx - 1], day.stops[idx]] = [day.stops[idx], day.stops[idx - 1]];
    } else if (act === "down-stop" && idx < day.stops.length - 1) {
      [day.stops[idx + 1], day.stops[idx]] = [day.stops[idx], day.stops[idx + 1]];
    } else if (act === "move-stop") {
      openMoveStopModal(idx);
      return;
    } else if (act === "clone-stop") {
      const copy = { ...day.stops[idx], id: uid(), name: `${day.stops[idx].name}（副本）`, done: false };
      day.stops.splice(idx + 1, 0, copy);
      showToast("已复制该路线节点");
    } else if (act === "edit-stop") {
      openStopModal(idx);
      return;
    } else if (act === "del-stop") {
      const removed = day.stops.splice(idx, 1)[0];
      saveState();
      renderAll();
      showToast(`已删除节点“${removed.name}”`, () => {
        day.stops.splice(idx, 0, removed);
      });
      return;
    }
    saveState();
    renderAll();
  });

  // 交通、住宿、预约事件
  document.getElementById("btnAddTransport").addEventListener("click", () => openTransportModal(null));
  document.getElementById("btnAddStay").addEventListener("click", () => openStayModal(null));
  document.getElementById("btnAddReservation").addEventListener("click", () => openReservationModal(null));

  document.getElementById("transportList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-transport-status]");
    if (toggleBtn) {
      const i = parseInt(toggleBtn.dataset.toggleTransportStatus, 10);
      trip.transports[i].status = cycleItem(TRANSPORT_STATUSES, trip.transports[i].status);
      saveState();
      renderAll();
      return;
    }
    const editBtn = e.target.closest("[data-edit-transport]");
    if (editBtn) {
      openTransportModal(parseInt(editBtn.dataset.editTransport, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-transport]");
    if (delBtn) {
      const i = parseInt(delBtn.dataset.delTransport, 10);
      const removed = trip.transports.splice(i, 1)[0];
      saveState();
      renderAll();
      showToast("已删除交通记录", () => trip.transports.splice(i, 0, removed));
    }
  });

  document.getElementById("stayList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-stay-status]");
    if (toggleBtn) {
      const i = parseInt(toggleBtn.dataset.toggleStayStatus, 10);
      trip.stays[i].status = cycleItem(STAY_STATUSES, trip.stays[i].status);
      saveState();
      renderAll();
      return;
    }
    const editBtn = e.target.closest("[data-edit-stay]");
    if (editBtn) {
      openStayModal(parseInt(editBtn.dataset.editStay, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-stay]");
    if (delBtn) {
      const i = parseInt(delBtn.dataset.delStay, 10);
      const removed = trip.stays.splice(i, 1)[0];
      saveState();
      renderAll();
      showToast("已删除住宿记录", () => trip.stays.splice(i, 0, removed));
    }
  });

  document.getElementById("reservationList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-res-status]");
    if (toggleBtn) {
      const i = parseInt(toggleBtn.dataset.toggleResStatus, 10);
      trip.reservations[i].status = cycleItem(RES_STATUSES, trip.reservations[i].status);
      saveState();
      renderAll();
      return;
    }
    const editBtn = e.target.closest("[data-edit-res]");
    if (editBtn) {
      openReservationModal(parseInt(editBtn.dataset.editRes, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-res]");
    if (delBtn) {
      const i = parseInt(delBtn.dataset.delRes, 10);
      const removed = trip.reservations.splice(i, 1)[0];
      saveState();
      renderAll();
      showToast("已删除预约提醒", () => trip.reservations.splice(i, 0, removed));
    }
  });

  // 美食与伴手礼事件
  document.getElementById("foodAreaFilter").addEventListener("change", () => renderFoodShop(currentTrip()));
  document.getElementById("btnAddFood").addEventListener("click", () => openFoodModal(null));
  document.getElementById("btnAddSouvenir").addEventListener("click", () => openSouvenirModal(null));

  document.getElementById("foodList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-food]");
    if (toggleBtn) {
      const i = parseInt(toggleBtn.dataset.toggleFood, 10);
      trip.foods[i].done = !trip.foods[i].done;
      saveState();
      renderFoodShop(trip);
      return;
    }
    const editBtn = e.target.closest("[data-edit-food]");
    if (editBtn) {
      openFoodModal(parseInt(editBtn.dataset.editFood, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-food]");
    if (delBtn) {
      const i = parseInt(delBtn.dataset.delFood, 10);
      const removed = trip.foods.splice(i, 1)[0];
      saveState();
      renderFoodShop(trip);
      showToast("已删除美食项", () => trip.foods.splice(i, 0, removed));
    }
  });

  document.getElementById("souvenirList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const toggleBtn = e.target.closest("[data-toggle-souvenir]");
    if (toggleBtn) {
      const i = parseInt(toggleBtn.dataset.toggleSouvenir, 10);
      trip.souvenirs[i].done = !trip.souvenirs[i].done;
      saveState();
      renderFoodShop(trip);
      return;
    }
    const editBtn = e.target.closest("[data-edit-souvenir]");
    if (editBtn) {
      openSouvenirModal(parseInt(editBtn.dataset.editSouvenir, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-souvenir]");
    if (delBtn) {
      const i = parseInt(delBtn.dataset.delSouvenir, 10);
      const removed = trip.souvenirs.splice(i, 1)[0];
      saveState();
      renderFoodShop(trip);
      showToast("已删除伴手礼项", () => trip.souvenirs.splice(i, 0, removed));
    }
  });

  // 预算与花销
  document.getElementById("btnEditBudgetLimit").addEventListener("click", () => {
    const trip = currentTrip();
    openModal("修改双人总预算目标", `
      <form id="budgetLimitForm" class="form-grid">
        <div class="form-field span-2">
          <label>总预算上限 (元)</label>
          <input name="limit" type="number" min="0" step="100" value="${Number(trip.budgetLimit || 0)}" required />
        </div>
        <div class="modal-footer span-2">
          <button type="submit" class="btn btn-primary">保存</button>
        </div>
      </form>
    `, (body) => {
      body.querySelector("#budgetLimitForm").onsubmit = (e) => {
        e.preventDefault();
        trip.budgetLimit = parseFloat(e.target.limit.value) || 0;
        saveState();
        closeModal();
        renderAll();
        showToast("已更新预算上限");
      };
    });
  });

  document.getElementById("btnOpenAddExpense").addEventListener("click", () => openExpenseModal(null));

  document.getElementById("expenseList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const editBtn = e.target.closest("[data-edit-expense]");
    if (editBtn) {
      openExpenseModal(parseInt(editBtn.dataset.editExpense, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-expense]");
    if (delBtn) {
      const i = parseInt(delBtn.dataset.delExpense, 10);
      const removed = trip.expenses.splice(i, 1)[0];
      saveState();
      renderAll();
      showToast("已删除该笔花销", () => trip.expenses.splice(i, 0, removed));
    }
  });

  // 行李清单交互
  document.getElementById("packingOwnerFilter").addEventListener("change", () => renderPacking(currentTrip()));
  document.getElementById("btnAddPacking").addEventListener("click", () => openPackingModal(null, null));

  document.getElementById("packingGrid").addEventListener("change", (e) => {
    const cb = e.target.closest("[data-toggle-pack]");
    if (!cb) return;
    const idx = parseInt(cb.dataset.togglePack, 10);
    currentTrip().packing[idx].checked = cb.checked;
    saveState();
    renderAll();
  });

  document.getElementById("packingGrid").addEventListener("click", (e) => {
    const trip = currentTrip();
    const addCatBtn = e.target.closest("[data-add-pack-cat]");
    if (addCatBtn) {
      openPackingModal(null, addCatBtn.dataset.addPackCat);
      return;
    }
    const ownerBtn = e.target.closest("[data-cycle-pack-owner]");
    if (ownerBtn) {
      const idx = parseInt(ownerBtn.dataset.cyclePackOwner, 10);
      trip.packing[idx].owner = cycleItem(["both", "A", "B"], trip.packing[idx].owner);
      saveState();
      renderPacking(trip);
      return;
    }
    const editBtn = e.target.closest("[data-edit-pack]");
    if (editBtn) {
      openPackingModal(parseInt(editBtn.dataset.editPack, 10));
      return;
    }
    const delBtn = e.target.closest("[data-del-pack]");
    if (delBtn) {
      const idx = parseInt(delBtn.dataset.delPack, 10);
      const removed = trip.packing.splice(idx, 1)[0];
      saveState();
      renderAll();
      showToast("已删除物品", () => trip.packing.splice(idx, 0, removed));
    }
  });

  // 待办与愿望单
  document.getElementById("btnAddTodo").addEventListener("click", () => openTodoModal(null));
  document.getElementById("btnAddWish").addEventListener("click", () => openWishModal(null));

  document.getElementById("todoList").addEventListener("change", (e) => {
    const cb = e.target.closest("[data-toggle-todo]");
    if (!cb) return;
    currentTrip().todos[parseInt(cb.dataset.toggleTodo, 10)].done = cb.checked;
    saveState();
    renderChecklist(currentTrip());
  });

  document.getElementById("todoList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const up = e.target.closest("[data-up-todo]");
    if (up) {
      const i = parseInt(up.dataset.upTodo, 10);
      if (i > 0) [trip.todos[i - 1], trip.todos[i]] = [trip.todos[i], trip.todos[i - 1]];
      saveState();
      renderChecklist(trip);
      return;
    }
    const down = e.target.closest("[data-down-todo]");
    if (down) {
      const i = parseInt(down.dataset.downTodo, 10);
      if (i < trip.todos.length - 1) [trip.todos[i + 1], trip.todos[i]] = [trip.todos[i], trip.todos[i + 1]];
      saveState();
      renderChecklist(trip);
      return;
    }
    const edit = e.target.closest("[data-edit-todo]");
    if (edit) {
      openTodoModal(parseInt(edit.dataset.editTodo, 10));
      return;
    }
    const del = e.target.closest("[data-del-todo]");
    if (del) {
      const i = parseInt(del.dataset.delTodo, 10);
      const removed = trip.todos.splice(i, 1)[0];
      saveState();
      renderChecklist(trip);
      showToast("已删除待办", () => trip.todos.splice(i, 0, removed));
    }
  });

  document.getElementById("wishList").addEventListener("change", (e) => {
    const cb = e.target.closest("[data-toggle-wish]");
    if (!cb) return;
    currentTrip().wishes[parseInt(cb.dataset.toggleWish, 10)].done = cb.checked;
    saveState();
    renderChecklist(currentTrip());
  });

  document.getElementById("wishList").addEventListener("click", (e) => {
    const trip = currentTrip();
    const up = e.target.closest("[data-up-wish]");
    if (up) {
      const i = parseInt(up.dataset.upWish, 10);
      if (i > 0) [trip.wishes[i - 1], trip.wishes[i]] = [trip.wishes[i], trip.wishes[i - 1]];
      saveState();
      renderChecklist(trip);
      return;
    }
    const down = e.target.closest("[data-down-wish]");
    if (down) {
      const i = parseInt(down.dataset.downWish, 10);
      if (i < trip.wishes.length - 1) [trip.wishes[i + 1], trip.wishes[i]] = [trip.wishes[i], trip.wishes[i + 1]];
      saveState();
      renderChecklist(trip);
      return;
    }
    const edit = e.target.closest("[data-edit-wish]");
    if (edit) {
      openWishModal(parseInt(edit.dataset.editWish, 10));
      return;
    }
    const del = e.target.closest("[data-del-wish]");
    if (del) {
      const i = parseInt(del.dataset.delWish, 10);
      const removed = trip.wishes.splice(i, 1)[0];
      saveState();
      renderChecklist(trip);
      showToast("已删除心愿", () => trip.wishes.splice(i, 0, removed));
    }
  });

  // 复制文字版 / 导出 JSON / 导入 JSON / 打印
  document.getElementById("btnCopyText").addEventListener("click", async () => {
    const text = buildShareText(currentTrip());
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }
    openModal("文字版行程单（可直接发微信给对象）", `
      <div class="form-grid">
        <div class="form-field span-2">
          <label>${copied ? "✅ 已自动复制到剪贴板！也可以在这里检查或再次复制：" : "请选中复制以下文字发送给对象："}</label>
          <textarea id="copyPreviewBox" class="copy-preview" readonly>${escapeHtml(text)}</textarea>
        </div>
        <div class="modal-footer span-2">
          <button id="btnSelectCopy" class="btn btn-primary" type="button">一键全选复制</button>
        </div>
      </div>
    `, (body) => {
      const box = body.querySelector("#copyPreviewBox");
      body.querySelector("#btnSelectCopy").onclick = () => {
        box.select();
        document.execCommand("copy");
        showToast("已复制到剪贴板！");
      };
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
    showToast("已导出行程 JSON 文件，可发给对象导入！");
  });

  document.getElementById("inputImportJson").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || !imported.title || !Array.isArray(imported.days)) {
          throw new Error("格式不正确");
        }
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
            saveState();
            closeModal();
            renderAll();
            showToast(`已导入新行程：${normalized.title}`);
          };
          body.querySelector("#btnImportOverwrite").onclick = () => {
            const cur = currentTrip();
            const curIdx = state.trips.findIndex((t) => t.id === cur.id);
            normalized.id = cur.id;
            state.trips[curIdx] = normalized;
            activeDayIndex = 0;
            saveState();
            closeModal();
            renderAll();
            showToast(`已覆盖更新：${normalized.title}`);
          };
        });
      } catch (err) {
        alert("导入失败：请确认选择的是本工具导出的 .json 行程文件。");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("btnPrint").addEventListener("click", () => {
    window.print();
  });

  // 初始化渲染
  renderAll();
})();

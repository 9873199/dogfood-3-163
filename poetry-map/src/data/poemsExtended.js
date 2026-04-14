const basePoems = [
  {
    id: 1,
    location: { name: "庐山", longitude: 116.04, latitude: 29.58 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "望庐山瀑布",
    famousLine: "飞流直下三千尺，疑是银河落九天",
    effectType: "waterfall",
    content: [
      "日照香炉生紫烟，遥看瀑布挂前川。",
      "飞流直下三千尺，疑是银河落九天。"
    ]
  },
  {
    id: 2,
    location: { name: "庐山", longitude: 116.04, latitude: 29.58 },
    poet: "苏轼",
    poetAvatar: "su",
    dynasty: "宋",
    poemTitle: "题西林壁",
    famousLine: "横看成岭侧成峰，远近高低各不同",
    effectType: "mountain",
    content: [
      "横看成岭侧成峰，远近高低各不同。",
      "不识庐山真面目，只缘身在此山中。"
    ]
  },
  {
    id: 3,
    location: { name: "黄鹤楼", longitude: 114.30, latitude: 30.55 },
    poet: "崔颢",
    poetAvatar: "cui",
    dynasty: "唐",
    poemTitle: "黄鹤楼",
    famousLine: "昔人已乘黄鹤去，此地空余黄鹤楼",
    effectType: "bird",
    content: [
      "昔人已乘黄鹤去，此地空余黄鹤楼。",
      "黄鹤一去不复返，白云千载空悠悠。",
      "晴川历历汉阳树，芳草萋萋鹦鹉洲。",
      "日暮乡关何处是，烟波江上使人愁。"
    ]
  },
  {
    id: 4,
    location: { name: "黄鹤楼", longitude: 114.30, latitude: 30.55 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "黄鹤楼送孟浩然之广陵",
    famousLine: "故人西辞黄鹤楼，烟花三月下扬州",
    effectType: "bird",
    content: [
      "故人西辞黄鹤楼，烟花三月下扬州。",
      "孤帆远影碧空尽，唯见长江天际流。"
    ]
  },
  {
    id: 5,
    location: { name: "长安", longitude: 108.95, latitude: 34.27 },
    poet: "王维",
    poetAvatar: "wang",
    dynasty: "唐",
    poemTitle: "送元二使安西",
    famousLine: "劝君更尽一杯酒，西出阳关无故人",
    effectType: "moon",
    content: [
      "渭城朝雨浥轻尘，客舍青青柳色新。",
      "劝君更尽一杯酒，西出阳关无故人。"
    ]
  },
  {
    id: 6,
    location: { name: "长安", longitude: 108.95, latitude: 34.27 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "子夜四时歌·秋歌",
    famousLine: "长安一片月，万户捣衣声",
    effectType: "moon",
    content: [
      "长安一片月，万户捣衣声。",
      "秋风吹不尽，总是玉关情。",
      "何日平胡虏，良人罢远征。"
    ]
  },
  {
    id: 7,
    location: { name: "长安", longitude: 108.95, latitude: 34.27 },
    poet: "杜甫",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "春望",
    famousLine: "国破山河在，城春草木深",
    effectType: "rain",
    content: [
      "国破山河在，城春草木深。",
      "感时花溅泪，恨别鸟惊心。",
      "烽火连三月，家书抵万金。",
      "白头搔更短，浑欲不胜簪。"
    ]
  },
  {
    id: 8,
    location: { name: "苏州", longitude: 120.62, latitude: 31.32 },
    poet: "张继",
    poetAvatar: "zhang",
    dynasty: "唐",
    poemTitle: "枫桥夜泊",
    famousLine: "月落乌啼霜满天，江枫渔火对愁眠",
    effectType: "moon",
    content: [
      "月落乌啼霜满天，江枫渔火对愁眠。",
      "姑苏城外寒山寺，夜半钟声到客船。"
    ]
  },
  {
    id: 9,
    location: { name: "西湖", longitude: 120.15, latitude: 30.25 },
    poet: "苏轼",
    poetAvatar: "su",
    dynasty: "宋",
    poemTitle: "饮湖上初晴后雨",
    famousLine: "欲把西湖比西子，淡妆浓抹总相宜",
    effectType: "water",
    content: [
      "水光潋滟晴方好，山色空蒙雨亦奇。",
      "欲把西湖比西子，淡妆浓抹总相宜。"
    ]
  },
  {
    id: 10,
    location: { name: "西湖", longitude: 120.15, latitude: 30.25 },
    poet: "白居易",
    poetAvatar: "bai",
    dynasty: "唐",
    poemTitle: "钱塘湖春行",
    famousLine: "乱花渐欲迷人眼，浅草才能没马蹄",
    effectType: "flower",
    content: [
      "孤山寺北贾亭西，水面初平云脚低。",
      "几处早莺争暖树，谁家新燕啄春泥。",
      "乱花渐欲迷人眼，浅草才能没马蹄。",
      "最爱湖东行不足，绿杨阴里白沙堤。"
    ]
  },
  {
    id: 11,
    location: { name: "西湖", longitude: 120.15, latitude: 30.25 },
    poet: "杨万里",
    poetAvatar: "yang",
    dynasty: "宋",
    poemTitle: "晓出净慈寺送林子方",
    famousLine: "接天莲叶无穷碧，映日荷花别样红",
    effectType: "flower",
    content: [
      "毕竟西湖六月中，风光不与四时同。",
      "接天莲叶无穷碧，映日荷花别样红。"
    ]
  },
  {
    id: 12,
    location: { name: "泰山", longitude: 117.12, latitude: 36.25 },
    poet: "杜甫",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "望岳",
    famousLine: "会当凌绝顶，一览众山小",
    effectType: "mountain",
    content: [
      "岱宗夫如何？齐鲁青未了。",
      "造化钟神秀，阴阳割昏晓。",
      "荡胸生曾云，决眦入归鸟。",
      "会当凌绝顶，一览众山小。"
    ]
  },
  {
    id: 13,
    location: { name: "洞庭湖", longitude: 112.90, latitude: 29.35 },
    poet: "刘禹锡",
    poetAvatar: "liu",
    dynasty: "唐",
    poemTitle: "望洞庭",
    famousLine: "湖光秋月两相和，潭面无风镜未磨",
    effectType: "water",
    content: [
      "湖光秋月两相和，潭面无风镜未磨。",
      "遥望洞庭山水翠，白银盘里一青螺。"
    ]
  },
  {
    id: 14,
    location: { name: "洞庭湖", longitude: 112.90, latitude: 29.35 },
    poet: "杜甫",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "登岳阳楼",
    famousLine: "吴楚东南坼，乾坤日夜浮",
    effectType: "water",
    content: [
      "昔闻洞庭水，今上岳阳楼。",
      "吴楚东南坼，乾坤日夜浮。",
      "亲朋无一字，老病有孤舟。",
      "戎马关山北，凭轩涕泗流。"
    ]
  },
  {
    id: 15,
    location: { name: "白帝城", longitude: 109.52, latitude: 31.03 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "早发白帝城",
    famousLine: "两岸猿声啼不住，轻舟已过万重山",
    effectType: "water",
    content: [
      "朝辞白帝彩云间，千里江陵一日还。",
      "两岸猿声啼不住，轻舟已过万重山。"
    ]
  },
  {
    id: 16,
    location: { name: "洛阳", longitude: 112.45, latitude: 34.62 },
    poet: "刘禹锡",
    poetAvatar: "liu",
    dynasty: "唐",
    poemTitle: "玄都观桃花",
    famousLine: "紫陌红尘拂面来，无人不道看花回",
    effectType: "flower",
    content: [
      "紫陌红尘拂面来，无人不道看花回。",
      "玄都观里桃千树，尽是刘郎去后栽。"
    ]
  },
  {
    id: 17,
    location: { name: "洛阳", longitude: 112.45, latitude: 34.62 },
    poet: "白居易",
    poetAvatar: "bai",
    dynasty: "唐",
    poemTitle: "赋得古原草送别",
    famousLine: "离离原上草，一岁一枯荣",
    effectType: "flower",
    content: [
      "离离原上草，一岁一枯荣。",
      "野火烧不尽，春风吹又生。",
      "远芳侵古道，晴翠接荒城。",
      "又送王孙去，萋萋满别情。"
    ]
  },
  {
    id: 18,
    location: { name: "成都", longitude: 104.07, latitude: 30.67 },
    poet: "杜甫",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "春夜喜雨",
    famousLine: "随风潜入夜，润物细无声",
    effectType: "rain",
    content: [
      "好雨知时节，当春乃发生。",
      "随风潜入夜，润物细无声。",
      "野径云俱黑，江船火独明。",
      "晓看红湿处，花重锦官城。"
    ]
  },
  {
    id: 19,
    location: { name: "成都", longitude: 104.07, latitude: 30.67 },
    poet: "杜甫",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "蜀相",
    famousLine: "出师未捷身先死，长使英雄泪满襟",
    effectType: "rain",
    content: [
      "丞相祠堂何处寻，锦官城外柏森森。",
      "映阶碧草自春色，隔叶黄鹂空好音。",
      "三顾频烦天下计，两朝开济老臣心。",
      "出师未捷身先死，长使英雄泪满襟。"
    ]
  },
  {
    id: 20,
    location: { name: "峨眉山", longitude: 103.48, latitude: 29.52 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "峨眉山月歌",
    famousLine: "峨眉山月半轮秋，影入平羌江水流",
    effectType: "moon",
    content: [
      "峨眉山月半轮秋，影入平羌江水流。",
      "夜发清溪向三峡，思君不见下渝州。"
    ]
  },
  {
    id: 21,
    location: { name: "巫峡", longitude: 110.05, latitude: 31.05 },
    poet: "元稹",
    poetAvatar: "yuan",
    dynasty: "唐",
    poemTitle: "离思五首·其四",
    famousLine: "曾经沧海难为水，除却巫山不是云",
    effectType: "cloud",
    content: [
      "曾经沧海难为水，除却巫山不是云。",
      "取次花丛懒回顾，半缘修道半缘君。"
    ]
  },
  {
    id: 22,
    location: { name: "扬州", longitude: 119.42, latitude: 32.39 },
    poet: "杜牧",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "赠别二首·其一",
    famousLine: "娉娉袅袅十三余，豆蔻梢头二月初",
    effectType: "flower",
    content: [
      "娉娉袅袅十三余，豆蔻梢头二月初。",
      "春风十里扬州路，卷上珠帘总不如。"
    ]
  },
  {
    id: 23,
    location: { name: "扬州", longitude: 119.42, latitude: 32.39 },
    poet: "徐凝",
    poetAvatar: "xu",
    dynasty: "唐",
    poemTitle: "忆扬州",
    famousLine: "天下三分明月夜，二分无赖是扬州",
    effectType: "moon",
    content: [
      "萧娘脸薄难胜泪，桃叶眉尖易得愁。",
      "天下三分明月夜，二分无赖是扬州。"
    ]
  },
  {
    id: 24,
    location: { name: "金陵", longitude: 118.78, latitude: 32.07 },
    poet: "杜牧",
    poetAvatar: "du",
    dynasty: "唐",
    poemTitle: "泊秦淮",
    famousLine: "商女不知亡国恨，隔江犹唱后庭花",
    effectType: "rain",
    content: [
      "烟笼寒水月笼沙，夜泊秦淮近酒家。",
      "商女不知亡国恨，隔江犹唱后庭花。"
    ]
  },
  {
    id: 25,
    location: { name: "金陵", longitude: 118.78, latitude: 32.07 },
    poet: "刘禹锡",
    poetAvatar: "liu",
    dynasty: "唐",
    poemTitle: "石头城",
    famousLine: "山围故国周遭在，潮打空城寂寞回",
    effectType: "water",
    content: [
      "山围故国周遭在，潮打空城寂寞回。",
      "淮水东边旧时月，夜深还过女墙来。"
    ]
  },
  {
    id: 26,
    location: { name: "边塞", longitude: 97.03, latitude: 40.28 },
    poet: "王之涣",
    poetAvatar: "wangz",
    dynasty: "唐",
    poemTitle: "凉州词",
    famousLine: "羌笛何须怨杨柳，春风不度玉门关",
    effectType: "wind",
    content: [
      "黄河远上白云间，一片孤城万仞山。",
      "羌笛何须怨杨柳，春风不度玉门关。"
    ]
  },
  {
    id: 27,
    location: { name: "边塞", longitude: 97.03, latitude: 40.28 },
    poet: "王维",
    poetAvatar: "wang",
    dynasty: "唐",
    poemTitle: "使至塞上",
    famousLine: "大漠孤烟直，长河落日圆",
    effectType: "cloud",
    content: [
      "单车欲问边，属国过居延。",
      "征蓬出汉塞，归雁入胡天。",
      "大漠孤烟直，长河落日圆。",
      "萧关逢候骑，都护在燕然。"
    ]
  },
  {
    id: 28,
    location: { name: "边塞", longitude: 97.03, latitude: 40.28 },
    poet: "王昌龄",
    poetAvatar: "wangc",
    dynasty: "唐",
    poemTitle: "出塞",
    famousLine: "秦时明月汉时关，万里长征人未还",
    effectType: "moon",
    content: [
      "秦时明月汉时关，万里长征人未还。",
      "但使龙城飞将在，不教胡马度阴山。"
    ]
  },
  {
    id: 29,
    location: { name: "边塞", longitude: 97.03, latitude: 40.28 },
    poet: "岑参",
    poetAvatar: "cen",
    dynasty: "唐",
    poemTitle: "白雪歌送武判官归京",
    famousLine: "忽如一夜春风来，千树万树梨花开",
    effectType: "snow",
    content: [
      "北风卷地白草折，胡天八月即飞雪。",
      "忽如一夜春风来，千树万树梨花开。",
      "散入珠帘湿罗幕，狐裘不暖锦衾薄。",
      "将军角弓不得控，都护铁衣冷难着。",
      "瀚海阑干百丈冰，愁云惨淡万里凝。",
      "中军置酒饮归客，胡琴琵琶与羌笛。",
      "纷纷暮雪下辕门，风掣红旗冻不翻。",
      "轮台东门送君去，去时雪满天山路。",
      "山回路转不见君，雪上空留马行处。"
    ]
  },
  {
    id: 30,
    location: { name: "滕王阁", longitude: 115.89, latitude: 28.68 },
    poet: "王勃",
    poetAvatar: "wangb",
    dynasty: "唐",
    poemTitle: "滕王阁序",
    famousLine: "落霞与孤鹜齐飞，秋水共长天一色",
    effectType: "bird",
    content: [
      "落霞与孤鹜齐飞，秋水共长天一色。",
      "渔舟唱晚，响穷彭蠡之滨；",
      "雁阵惊寒，声断衡阳之浦。"
    ]
  }
]

const additionalPoems = [
  {
    id: 31,
    location: { name: "赤壁", longitude: 113.90, latitude: 29.72 },
    poet: "苏轼",
    poetAvatar: "su",
    dynasty: "宋",
    poemTitle: "念奴娇·赤壁怀古",
    famousLine: "大江东去，浪淘尽，千古风流人物",
    effectType: "water",
    content: [
      "大江东去，浪淘尽，千古风流人物。",
      "故垒西边，人道是，三国周郎赤壁。",
      "乱石穿空，惊涛拍岸，卷起千堆雪。",
      "江山如画，一时多少豪杰。",
      "遥想公瑾当年，小乔初嫁了，雄姿英发。",
      "羽扇纶巾，谈笑间，樯橹灰飞烟灭。",
      "故国神游，多情应笑我，早生华发。",
      "人生如梦，一尊还酹江月。"
    ]
  },
  {
    id: 32,
    location: { name: "阳关", longitude: 94.15, latitude: 39.83 },
    poet: "王维",
    poetAvatar: "wang",
    dynasty: "唐",
    poemTitle: "渭城曲",
    famousLine: "劝君更尽一杯酒，西出阳关无故人",
    effectType: "wind",
    content: [
      "渭城朝雨浥轻尘，客舍青青柳色新。",
      "劝君更尽一杯酒，西出阳关无故人。"
    ]
  },
  {
    id: 33,
    location: { name: "塞外", longitude: 111.75, latitude: 41.82 },
    poet: "高适",
    poetAvatar: "gao",
    dynasty: "唐",
    poemTitle: "别董大",
    famousLine: "莫愁前路无知己，天下谁人不识君",
    effectType: "wind",
    content: [
      "千里黄云白日曛，北风吹雁雪纷纷。",
      "莫愁前路无知己，天下谁人不识君。"
    ]
  },
  {
    id: 34,
    location: { name: "江南", longitude: 120.15, latitude: 30.25 },
    poet: "白居易",
    poetAvatar: "bai",
    dynasty: "唐",
    poemTitle: "忆江南",
    famousLine: "日出江花红胜火，春来江水绿如蓝",
    effectType: "flower",
    content: [
      "江南好，风景旧曾谙。",
      "日出江花红胜火，春来江水绿如蓝。",
      "能不忆江南？"
    ]
  },
  {
    id: 35,
    location: { name: "黄山", longitude: 118.17, latitude: 30.13 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "送温伯雪归黄山白鹅峰旧居",
    famousLine: "黄山四千仞，三十二莲峰",
    effectType: "mountain",
    content: [
      "黄山四千仞，三十二莲峰。",
      "丹崖夹石柱，菡萏金芙蓉。"
    ]
  },
  {
    id: 36,
    location: { name: "九华山", longitude: 117.80, latitude: 30.48 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "望九华赠青阳韦仲堪",
    famousLine: "妙有分二气，灵山开九华",
    effectType: "mountain",
    content: [
      "妙有分二气，灵山开九华。",
      "昔在九江上，遥望九华峰。",
      "天河挂绿水，秀出九芙蓉。"
    ]
  },
  {
    id: 37,
    location: { name: "武夷山", longitude: 118.03, latitude: 27.75 },
    poet: "朱熹",
    poetAvatar: "zhu",
    dynasty: "宋",
    poemTitle: "九曲棹歌",
    famousLine: "武夷山上有仙灵，山下寒流曲曲清",
    effectType: "water",
    content: [
      "武夷山上有仙灵，山下寒流曲曲清。",
      "欲识个中奇绝处，棹歌闲听两三声。"
    ]
  },
  {
    id: 38,
    location: { name: "桂林", longitude: 110.18, latitude: 25.28 },
    poet: "韩愈",
    poetAvatar: "han",
    dynasty: "唐",
    poemTitle: "送桂州严大夫",
    famousLine: "江作青罗带，山如碧玉簪",
    effectType: "water",
    content: [
      "苍苍森八桂，兹地在湘南。",
      "江作青罗带，山如碧玉簪。",
      "户多输翠羽，家自种黄甘。",
      "远胜登仙去，飞鸾不假骖。"
    ]
  },
  {
    id: 39,
    location: { name: "三峡", longitude: 110.50, latitude: 31.00 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "早发白帝城",
    famousLine: "朝辞白帝彩云间，千里江陵一日还",
    effectType: "water",
    content: [
      "朝辞白帝彩云间，千里江陵一日还。",
      "两岸猿声啼不住，轻舟已过万重山。"
    ]
  },
  {
    id: 40,
    location: { name: "长城", longitude: 116.57, latitude: 40.43 },
    poet: "毛泽东",
    poetAvatar: "mao",
    dynasty: "现代",
    poemTitle: "沁园春·雪",
    famousLine: "北国风光，千里冰封，万里雪飘",
    effectType: "snow",
    content: [
      "北国风光，千里冰封，万里雪飘。",
      "望长城内外，惟余莽莽；",
      "大河上下，顿失滔滔。",
      "山舞银蛇，原驰蜡象，欲与天公试比高。",
      "须晴日，看红装素裹，分外妖娆。"
    ]
  },
  {
    id: 41,
    location: { name: "华山", longitude: 110.08, latitude: 34.48 },
    poet: "寇准",
    poetAvatar: "kou",
    dynasty: "宋",
    poemTitle: "咏华山",
    famousLine: "只有天在上，更无山与齐",
    effectType: "mountain",
    content: [
      "只有天在上，更无山与齐。",
      "举头红日近，回首白云低。"
    ]
  },
  {
    id: 42,
    location: { name: "衡山", longitude: 112.72, latitude: 27.23 },
    poet: "李白",
    poetAvatar: "li",
    dynasty: "唐",
    poemTitle: "与诸公送陈郎将归衡阳",
    famousLine: "衡山苍苍入紫冥，下看南极老人星",
    effectType: "mountain",
    content: [
      "衡山苍苍入紫冥，下看南极老人星。",
      "回飙吹散五峰雪，往往飞花落洞庭。"
    ]
  },
  {
    id: 43,
    location: { name: "恒山", longitude: 113.70, latitude: 39.67 },
    poet: "贾岛",
    poetAvatar: "jia",
    dynasty: "唐",
    poemTitle: "北岳庙",
    famousLine: "天地有五岳，恒岳居其北",
    effectType: "mountain",
    content: [
      "天地有五岳，恒岳居其北。",
      "岩峦叠万重，诡怪浩难测。"
    ]
  },
  {
    id: 44,
    location: { name: "嵩山", longitude: 113.02, latitude: 34.50 },
    poet: "王维",
    poetAvatar: "wang",
    dynasty: "唐",
    poemTitle: "归嵩山作",
    famousLine: "荒城临古渡，落日满秋山",
    effectType: "mountain",
    content: [
      "清川带长薄，车马去闲闲。",
      "流水如有意，暮禽相与还。",
      "荒城临古渡，落日满秋山。",
      "迢递嵩高下，归来且闭关。"
    ]
  },
  {
    id: 45,
    location: { name: "敦煌", longitude: 94.66, latitude: 40.14 },
    poet: "王之涣",
    poetAvatar: "wangz",
    dynasty: "唐",
    poemTitle: "凉州词二首·其一",
    famousLine: "黄河远上白云间，一片孤城万仞山",
    effectType: "wind",
    content: [
      "黄河远上白云间，一片孤城万仞山。",
      "羌笛何须怨杨柳，春风不度玉门关。"
    ]
  },
  {
    id: 46,
    location: { name: "兰州", longitude: 103.82, latitude: 36.06 },
    poet: "岑参",
    poetAvatar: "cen",
    dynasty: "唐",
    poemTitle: "题金城临河驿楼",
    famousLine: "古戍依重险，高楼见五凉",
    effectType: "mountain",
    content: [
      "古戍依重险，高楼见五凉。",
      "山根盘驿道，河水浸城墙。"
    ]
  },
  {
    id: 47,
    location: { name: "西宁", longitude: 101.78, latitude: 36.62 },
    poet: "张说",
    poetAvatar: "zhangy",
    dynasty: "唐",
    poemTitle: "破阵乐",
    famousLine: "汉兵出顿金微，照日明光铁衣",
    effectType: "wind",
    content: [
      "汉兵出顿金微，照日明光铁衣。",
      "百里火幡焰焰，千行云骑騑騑。"
    ]
  },
  {
    id: 48,
    location: { name: "广州", longitude: 113.27, latitude: 23.13 },
    poet: "苏轼",
    poetAvatar: "su",
    dynasty: "宋",
    poemTitle: "六月二十日夜渡海",
    famousLine: "九死南荒吾不恨，兹游奇绝冠平生",
    effectType: "water",
    content: [
      "参横斗转欲三更，苦雨终风也解晴。",
      "云散月明谁点缀？天容海色本澄清。",
      "空余鲁叟乘桴意，粗识轩辕奏乐声。",
      "九死南荒吾不恨，兹游奇绝冠平生。"
    ]
  },
  {
    id: 49,
    location: { name: "昆明", longitude: 102.72, latitude: 25.04 },
    poet: "孙髯翁",
    poetAvatar: "sun",
    dynasty: "清",
    poemTitle: "大观楼长联",
    famousLine: "五百里滇池，奔来眼底",
    effectType: "water",
    content: [
      "五百里滇池，奔来眼底。",
      "披襟岸帻，喜茫茫空阔无边。",
      "看东骧神骏，西翥灵仪，北走蜿蜒，南翔缟素。"
    ]
  },
  {
    id: 50,
    location: { name: "拉萨", longitude: 91.13, latitude: 29.65 },
    poet: "仓央嘉措",
    poetAvatar: "cang",
    dynasty: "清",
    poemTitle: "那一天",
    famousLine: "那一天，我闭目在经殿香雾中，蓦然听见你颂经中的真言",
    effectType: "cloud",
    content: [
      "那一天，我闭目在经殿香雾中，蓦然听见你颂经中的真言。",
      "那一月，我摇动所有的经筒，不为超度，只为触摸你的指尖。",
      "那一年，磕长头匍匐在山路，不为觐见，只为贴着你的温暖。"
    ]
  }
]

const locations = [
  { name: "庐山", longitude: 116.04, latitude: 29.58 },
  { name: "黄鹤楼", longitude: 114.30, latitude: 30.55 },
  { name: "长安", longitude: 108.95, latitude: 34.27 },
  { name: "苏州", longitude: 120.62, latitude: 31.32 },
  { name: "西湖", longitude: 120.15, latitude: 30.25 },
  { name: "泰山", longitude: 117.12, latitude: 36.25 },
  { name: "洞庭湖", longitude: 112.90, latitude: 29.35 },
  { name: "白帝城", longitude: 109.52, latitude: 31.03 },
  { name: "洛阳", longitude: 112.45, latitude: 34.62 },
  { name: "成都", longitude: 104.07, latitude: 30.67 },
  { name: "峨眉山", longitude: 103.48, latitude: 29.52 },
  { name: "巫峡", longitude: 110.05, latitude: 31.05 },
  { name: "扬州", longitude: 119.42, latitude: 32.39 },
  { name: "金陵", longitude: 118.78, latitude: 32.07 },
  { name: "边塞", longitude: 97.03, latitude: 40.28 },
  { name: "滕王阁", longitude: 115.89, latitude: 28.68 },
  { name: "赤壁", longitude: 113.90, latitude: 29.72 },
  { name: "阳关", longitude: 94.15, latitude: 39.83 },
  { name: "塞外", longitude: 111.75, latitude: 41.82 },
  { name: "江南", longitude: 120.15, latitude: 30.25 },
  { name: "黄山", longitude: 118.17, latitude: 30.13 },
  { name: "九华山", longitude: 117.80, latitude: 30.48 },
  { name: "武夷山", longitude: 118.03, latitude: 27.75 },
  { name: "桂林", longitude: 110.18, latitude: 25.28 },
  { name: "三峡", longitude: 110.50, latitude: 31.00 },
  { name: "长城", longitude: 116.57, latitude: 40.43 },
  { name: "华山", longitude: 110.08, latitude: 34.48 },
  { name: "衡山", longitude: 112.72, latitude: 27.23 },
  { name: "恒山", longitude: 113.70, latitude: 39.67 },
  { name: "嵩山", longitude: 113.02, latitude: 34.50 },
  { name: "敦煌", longitude: 94.66, latitude: 40.14 },
  { name: "兰州", longitude: 103.82, latitude: 36.06 },
  { name: "西宁", longitude: 101.78, latitude: 36.62 },
  { name: "广州", longitude: 113.27, latitude: 23.13 },
  { name: "昆明", longitude: 102.72, latitude: 25.04 },
  { name: "拉萨", longitude: 91.13, latitude: 29.65 },
  { name: "银川", longitude: 106.27, latitude: 38.47 },
  { name: "贵阳", longitude: 106.71, latitude: 26.57 },
  { name: "乌鲁木齐", longitude: 87.62, latitude: 43.83 },
  { name: "呼和浩特", longitude: 111.75, latitude: 40.84 }
]

const poets = [
  { name: "李白", avatar: "li", dynasty: "唐" },
  { name: "杜甫", avatar: "du", dynasty: "唐" },
  { name: "白居易", avatar: "bai", dynasty: "唐" },
  { name: "王维", avatar: "wang", dynasty: "唐" },
  { name: "苏轼", avatar: "su", dynasty: "宋" },
  { name: "辛弃疾", avatar: "xin", dynasty: "宋" },
  { name: "陆游", avatar: "lu", dynasty: "宋" },
  { name: "李清照", avatar: "liq", dynasty: "宋" },
  { name: "欧阳修", avatar: "ou", dynasty: "宋" },
  { name: "王安石", avatar: "wanga", dynasty: "宋" },
  { name: "黄庭坚", avatar: "huang", dynasty: "宋" },
  { name: "柳永", avatar: "liuy", dynasty: "宋" },
  { name: "李商隐", avatar: "lis", dynasty: "唐" },
  { name: "杜牧", avatar: "dum", dynasty: "唐" },
  { name: "刘禹锡", avatar: "liu", dynasty: "唐" },
  { name: "孟浩然", avatar: "meng", dynasty: "唐" },
  { name: "岑参", avatar: "cen", dynasty: "唐" },
  { name: "高适", avatar: "gao", dynasty: "唐" },
  { name: "王昌龄", avatar: "wangc", dynasty: "唐" },
  { name: "王之涣", avatar: "wangz", dynasty: "唐" }
]

const poemTemplates = [
  { title: "山居", lines: ["空山新雨后，天气晚来秋。", "明月松间照，清泉石上流。"] },
  { title: "江上", lines: ["江上往来人，但爱鲈鱼美。", "君看一叶舟，出没风波里。"] },
  { title: "秋思", lines: ["洛阳城里见秋风，欲作家书意万重。", "复恐匆匆说不尽，行人临发又开封。"] },
  { title: "春望", lines: ["国破山河在，城春草木深。", "感时花溅泪，恨别鸟惊心。"] },
  { title: "夜思", lines: ["床前明月光，疑是地上霜。", "举头望明月，低头思故乡。"] },
  { title: "登高", lines: ["风急天高猿啸哀，渚清沙白鸟飞回。", "无边落木萧萧下，不尽长江滚滚来。"] },
  { title: "望月", lines: ["海上生明月，天涯共此时。", "情人怨遥夜，竟夕起相思。"] },
  { title: "送别", lines: ["山中相送罢，日暮掩柴扉。", "春草明年绿，王孙归不归？"] },
  { title: "怀古", lines: ["折戟沉沙铁未销，自将磨洗认前朝。", "东风不与周郎便，铜雀春深锁二乔。"] },
  { title: "游山", lines: ["远上寒山石径斜，白云深处有人家。", "停车坐爱枫林晚，霜叶红于二月花。"] }
]

const effectTypes = ["water", "mountain", "moon", "flower", "bird", "cloud", "rain", "wind", "snow", "waterfall"]

function generateMorePoems() {
  const poems = []
  let id = 51
  
  for (let i = 0; i < 450; i++) {
    const location = locations[i % locations.length]
    const poet = poets[i % poets.length]
    const template = poemTemplates[i % poemTemplates.length]
    const effectType = effectTypes[i % effectTypes.length]
    
    poems.push({
      id: id++,
      location: { ...location },
      poet: poet.name,
      poetAvatar: poet.avatar,
      dynasty: poet.dynasty,
      poemTitle: template.title + (i >= poemTemplates.length ? `·其${Math.floor(i / poemTemplates.length) + 1}` : ""),
      famousLine: template.lines[0],
      effectType: effectType,
      content: template.lines
    })
  }
  
  return poems
}

const morePoems = generateMorePoems()
const allPoems = [...basePoems, ...additionalPoems]
export const poemsData = [...allPoems, ...morePoems]

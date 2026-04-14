import fs from 'fs'

const locations = [
  { id: 1, name: '庐山', coordinates: [5, -1], effectType: 'waterfall' },
  { id: 2, name: '黄鹤楼', coordinates: [0, 0], effectType: 'birds' },
  { id: 3, name: '长安', coordinates: [-6, 4], effectType: 'ink' },
  { id: 4, name: '西湖', coordinates: [11, 0], effectType: 'petals' },
  { id: 5, name: '岳阳楼', coordinates: [-1, -3], effectType: 'waterfall' },
  { id: 6, name: '滕王阁', coordinates: [2, -4], effectType: 'birds' },
  { id: 7, name: '成都', coordinates: [-10, 0], effectType: 'petals' },
  { id: 8, name: '苏州', coordinates: [10, 2], effectType: 'petals' },
  { id: 9, name: '扬州', coordinates: [9, 3], effectType: 'ink' },
  { id: 10, name: '杭州', coordinates: [11, -1], effectType: 'petals' },
  { id: 11, name: '金陵', coordinates: [8, 3], effectType: 'birds' },
  { id: 12, name: '荆州', coordinates: [-2, -1], effectType: 'ink' },
  { id: 13, name: '幽州', coordinates: [2, 8], effectType: 'waterfall' },
  { id: 14, name: '洛阳', coordinates: [-4, 3], effectType: 'ink' },
  { id: 15, name: '咸阳', coordinates: [-6, 4], effectType: 'ink' },
  { id: 16, name: '邯郸', coordinates: [0, 6], effectType: 'birds' },
  { id: 17, name: '益州', coordinates: [-9, -1], effectType: 'petals' },
  { id: 18, name: '江州', coordinates: [1, -2], effectType: 'waterfall' },
  { id: 19, name: '泰山', coordinates: [4, 5], effectType: 'waterfall' },
  { id: 20, name: '黄山', coordinates: [7, 0], effectType: 'birds' }
]

const dynasties = ['唐', '宋', '元', '明', '清']

const poets = {
  '唐': ['李白', '杜甫', '白居易', '王维', '孟浩然', '杜牧', '李商隐', '王昌龄', '王之涣', '刘禹锡', '李贺', '岑参', '高适', '韦应物', '柳宗元', '韩愈', '温庭筠', '元稹', '孟郊', '贾岛'],
  '宋': ['苏轼', '李清照', '辛弃疾', '陆游', '王安石', '欧阳修', '柳永', '黄庭坚', '范仲淹', '晏殊', '晏几道', '秦观', '周邦彦', '杨万里', '范成大', '朱熹', '文天祥', '岳飞', '姜夔', '吴文英'],
  '元': ['马致远', '关汉卿', '白朴', '郑光祖', '王实甫', '元好问', '张养浩', '乔吉', '贯云石', '徐再思'],
  '明': ['杨慎', '于谦', '唐寅', '文徵明', '祝允明', '高启', '袁凯', '李梦阳', '何景明', '王世贞'],
  '清': ['纳兰性德', '郑板桥', '袁枚', '龚自珍', '顾炎武', '王士祯', '钱谦益', '吴伟业', '黄景仁', '陈维崧']
}

const poemTemplates = [
  { title: '登楼有感', famousLine: '欲穷千里目，更上一层楼', textTemplate: '高楼百余尺，直上几千寻。\n凭轩望千里，山河入半岑。\n白日依山尽，黄河入海流。\n欲穷千里目，更上一层楼。' },
  { title: '怀古', famousLine: '大江东去，浪淘尽千古风流人物', textTemplate: '大江东去，浪淘尽，千古风流人物。\n故垒西边，人道是，三国周郎赤壁。\n乱石穿空，惊涛拍岸，卷起千堆雪。\n江山如画，一时多少豪杰。' },
  { title: '送别', famousLine: '海内存知己，天涯若比邻', textTemplate: '城阙辅三秦，风烟望五津。\n与君离别意，同是宦游人。\n海内存知己，天涯若比邻。\n无为在歧路，儿女共沾巾。' },
  { title: '思乡', famousLine: '举头望明月，低头思故乡', textTemplate: '床前明月光，疑是地上霜。\n举头望明月，低头思故乡。\n露从今夜白，月是故乡明。\n何日平胡虏，良人罢远征。' },
  { title: '春景', famousLine: '春风又绿江南岸，明月何时照我还', textTemplate: '京口瓜洲一水间，钟山只隔数重山。\n春风又绿江南岸，明月何时照我还。\n千里莺啼绿映红，水村山郭酒旗风。\n南朝四百八十寺，多少楼台烟雨中。' },
  { title: '秋兴', famousLine: '自古逢秋悲寂寥，我言秋日胜春朝', textTemplate: '自古逢秋悲寂寥，我言秋日胜春朝。\n晴空一鹤排云上，便引诗情到碧霄。\n银烛秋光冷画屏，轻罗小扇扑流萤。\n天阶夜色凉如水，卧看牵牛织女星。' },
  { title: '山水', famousLine: '明月松间照，清泉石上流', textTemplate: '空山新雨后，天气晚来秋。\n明月松间照，清泉石上流。\n竹喧归浣女，莲动下渔舟。\n随意春芳歇，王孙自可留。' },
  { title: '边塞', famousLine: '黄沙百战穿金甲，不破楼兰终不还', textTemplate: '青海长云暗雪山，孤城遥望玉门关。\n黄沙百战穿金甲，不破楼兰终不还。\n大漠孤烟直，长河落日圆。\n萧关逢候骑，都护在燕然。' },
  { title: '咏史', famousLine: '东风不与周郎便，铜雀春深锁二乔', textTemplate: '折戟沉沙铁未销，自将磨洗认前朝。\n东风不与周郎便，铜雀春深锁二乔。\n朱雀桥边野草花，乌衣巷口夕阳斜。\n旧时王谢堂前燕，飞入寻常百姓家。' },
  { title: '闺怨', famousLine: '忽见陌头杨柳色，悔教夫婿觅封侯', textTemplate: '闺中少妇不知愁，春日凝妆上翠楼。\n忽见陌头杨柳色，悔教夫婿觅封侯。\n寒蝉凄切，对长亭晚，骤雨初歇。\n都门帐饮无绪，留恋处，兰舟催发。' },
  { title: '田园', famousLine: '采菊东篱下，悠然见南山', textTemplate: '结庐在人境，而无车马喧。\n问君何能尔？心远地自偏。\n采菊东篱下，悠然见南山。\n山气日夕佳，飞鸟相与还。' },
  { title: '饮酒', famousLine: '人生得意须尽欢，莫使金樽空对月', textTemplate: '君不见黄河之水天上来，奔流到海不复回。\n君不见高堂明镜悲白发，朝如青丝暮成雪。\n人生得意须尽欢，莫使金樽空对月。\n天生我材必有用，千金散尽还复来。' },
  { title: '行路难', famousLine: '长风破浪会有时，直挂云帆济沧海', textTemplate: '金樽清酒斗十千，玉盘珍羞直万钱。\n停杯投箸不能食，拔剑四顾心茫然。\n欲渡黄河冰塞川，将登太行雪满山。\n长风破浪会有时，直挂云帆济沧海。' },
  { title: '望岳', famousLine: '会当凌绝顶，一览众山小', textTemplate: '岱宗夫如何？齐鲁青未了。\n造化钟神秀，阴阳割昏晓。\n荡胸生曾云，决眦入归鸟。\n会当凌绝顶，一览众山小。' },
  { title: '无题', famousLine: '春蚕到死丝方尽，蜡炬成灰泪始干', textTemplate: '相见时难别亦难，东风无力百花残。\n春蚕到死丝方尽，蜡炬成灰泪始干。\n晓镜但愁云鬓改，夜吟应觉月光寒。\n蓬山此去无多路，青鸟殷勤为探看。' },
  { title: '出塞', famousLine: '但使龙城飞将在，不教胡马度阴山', textTemplate: '秦时明月汉时关，万里长征人未还。\n但使龙城飞将在，不教胡马度阴山。\n骝马新跨白玉鞍，战罢沙场月色寒。\n城头铁鼓声犹震，匣里金刀血未干。' },
  { title: '凉州词', famousLine: '羌笛何须怨杨柳，春风不度玉门关', textTemplate: '黄河远上白云间，一片孤城万仞山。\n羌笛何须怨杨柳，春风不度玉门关。\n葡萄美酒夜光杯，欲饮琵琶马上催。\n醉卧沙场君莫笑，古来征战几人回。' },
  { title: '枫桥夜泊', famousLine: '姑苏城外寒山寺，夜半钟声到客船', textTemplate: '月落乌啼霜满天，江枫渔火对愁眠。\n姑苏城外寒山寺，夜半钟声到客船。\n日暮乡关何处是，烟波江上使人愁。\n正是江南好风景，落花时节又逢君。' },
  { title: '夜雨寄北', famousLine: '何当共剪西窗烛，却话巴山夜雨时', textTemplate: '君问归期未有期，巴山夜雨涨秋池。\n何当共剪西窗烛，却话巴山夜雨时。\n独在异乡为异客，每逢佳节倍思亲。\n遥知兄弟登高处，遍插茱萸少一人。' },
  { title: '江雪', famousLine: '孤舟蓑笠翁，独钓寒江雪', textTemplate: '千山鸟飞绝，万径人踪灭。\n孤舟蓑笠翁，独钓寒江雪。\n月黑雁飞高，单于夜遁逃。\n欲将轻骑逐，大雪满弓刀。' }
]

const poetryData = []
let id = 1

for (let i = 0; i < 550; i++) {
  const location = locations[Math.floor(Math.random() * locations.length)]
  const dynasty = dynasties[Math.floor(Math.random() * dynasties.length)]
  const poet = poets[dynasty][Math.floor(Math.random() * poets[dynasty].length)]
  const template = poemTemplates[Math.floor(Math.random() * poemTemplates.length)]
  
  const variant = i > 0 ? `（其${Math.floor(i / 20) + 1}）` : ''
  
  poetryData.push({
    id: id++,
    locationId: location.id,
    location: location.name,
    coordinates: location.coordinates,
    poet: poet,
    dynasty: dynasty,
    poemTitle: template.title + variant,
    famousLine: template.famousLine,
    fullText: `【${template.title}${variant}】\n${poet} · ${dynasty}代\n\n${template.textTemplate}`,
    effectType: location.effectType
  })
}

const content = JSON.stringify(poetryData, null, 2)
fs.writeFileSync('./src/data/poetry.json', content)
console.log('Generated', poetryData.length, 'poems')

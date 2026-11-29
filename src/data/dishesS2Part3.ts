import { Dish } from '../types/culinary'

export const DISHES_S2_PART3: Dish[] = [
  {
    id: 's2-19',
    name: '油浸笋壳鱼（精准控油脆皮嫩肉）',
    englishName: 'Precision Oil-Poached Crispy-Skin Marble Goby',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 南京丽思卡尔顿行政总厨张龙入局大作',
    chefId: 'zhang-long',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '入局晋级',
    difficulty: '进阶功底',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-19-oil-goby.jpg',
    tagline: '粤菜最考验油温微操的巅峰鱼肴：115°C低温慢浸锁如玉嫩肉，180°C猛浇激出酥脆鳞皮',
    story:
      '南京丽思卡尔顿帝粤轩行政总厨张龙在第二季首轮端出极考验火候基本功的广府名菜“油浸笋壳鱼”。不同于干炸的老柴，油浸法讲究低温慢泡令厚实雪白的笋壳鱼肉刚好离骨嫩滑如豆腐，起锅前一刻再升温淋油激出琥珀酥脆外衣，浇一勺自熬葱姜甜豉油，鲜滑惊人！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '油浸鱼最怕外面炸黑了里面还是生的，或者浸太久发干。张龙把鱼肉浸得像刚蒸出来的蒜瓣一样爆汁，外皮还薄脆飘香，极老道！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '控油极其干爽，吃完盘底没有多余油渍，鱼肉鲜甜纯粹，是粤菜鱼肴的典范。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活笋壳鱼（约650g，或桂鱼/多宝鱼平替）', amount: 650, unit: 'g', note: '去鳞鳃内脏，两面斜划深刀至骨方便受热' },
          { name: '海盐 3g + 姜汁 10ml + 花雕 10ml（薄码底味）', amount: 23, unit: 'g' },
          { name: '花生油（浸鱼专用，用后滤净可复用）', amount: 600, unit: 'ml' },
        ],
      },
      {
        category: '广府甜鲜淋汁与点缀',
        items: [
          { name: '自熬白灼鱼露豉油（头抽30ml+美极5ml+冰糖6g+香菜葱洋葱水50ml）', amount: 90, unit: 'ml' },
          { name: '极细大葱丝 + 红椒丝 + 姜丝 + 香菜叶', amount: 35, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '改刀风干防溅油',
        title: '鱼身两面斜切深柳叶刀，码淡味并用厨房纸彻底吸干',
        instruction:
          '活笋壳鱼洗净腹腔黑膜血线，在鱼身最厚背肉两侧各斜划三道深至鱼骨的柳叶刀；用盐、姜汁与花雕轻涂鱼身腌8分钟，随后务必用多张厨房纸将鱼身内外彻底拍至绝对干爽（丝毫不拍粉！）。',
        heatLevel: '常温精加工',
        durationMinutes: 12,
        visualCue: '鱼皮干爽紧致、切口清晰。',
        chefTip: '油浸鱼绝不裹淀粉！靠鱼皮自身干爽直接入低温油，成品才透亮洁净。',
      },
      {
        stepNumber: 2,
        phase: '115°C低温慢浸6分钟',
        title: '四成温油温柔浸熟鱼肉，保持油面仅冒极细微泡',
        instruction:
          '宽口深锅倒入600ml花生油，中小火加热至115°C-120°C（插入筷子仅冒极细小微泡）。顺锅边轻柔滑入笋壳鱼，保持极小火让油温恒定在115°C左右缓慢浸熟约6分钟（期间用勺轻淋油覆过未没过的鱼背），至鱼眼微微凸出、背鳍轻扯即可松动！',
        heatLevel: '极低温慢浸 · 115°C-120°C',
        durationMinutes: 6,
        visualCue: '鱼肉雪白如玉、细腻水润，刀口微张如蒜瓣。',
        chefTip: '低温慢浸就像“油温版水波煮”，把鱼肉所有鲜甜汁水牢牢封在里面！',
      },
      {
        stepNumber: 3,
        phase: '185°C高油猛淋30秒逼脆排油',
        title: '捞起鱼身升高油温，滚油急淋鱼皮激脆并瞬间逼出多余油脂',
        instruction:
          '用双漏勺小心托起笋壳鱼架在盆上，锅内油大火升至185°C，用汤勺舀滚油从头到尾反复急淋鱼身约25秒，看见鱼皮瞬间泛起细密金黄酥泡同时将之前渗入的表层浮油高温逼净！立刻沥干盛入温热长鱼盘。',
        heatLevel: '滚油急淋逼脆 · 185°C',
        durationMinutes: 2,
        visualCue: '鱼皮微金薄脆、肉质依然嫩过蒸鱼，盘面干爽不油腻！',
        chefTip: '“先低温浸嫩、后高温逼油”是顺德与广州高端粤菜酒楼油浸鱼不腻口的终极秘密！',
      },
      {
        stepNumber: 4,
        phase: '三丝铺顶沿边浇豉油',
        title: '码葱姜红椒三丝，沿鱼盘四周缓缓注入温热甜鲜豉油',
        instruction:
          '鱼身铺上冰水泡卷的葱姜红椒三丝，将温热自熬鱼露豉油沿鱼身边缘缓缓淋入盘底（绝不直接淋透脆皮），趁热夹起蒜瓣鱼肉蘸豉油入口，鲜嫩销魂！',
        heatLevel: '即刻呈席',
        durationMinutes: 1,
        visualCue: '金脆鱼皮、雪白鱼肉、翠红三丝、琥珀豉油，大师级粤菜典范。',
        chefTip: '滤净后的油非常干净清香，拿来炒青菜或拌面香绝！',
      },
    ],
    homeAdaptation: {
      equipment: '家用圆底炒锅（聚油省油，500ml油即可浸一条1.2斤鲜鱼）+ 厨房温度计。',
      substitutions: [
        '买不到鲜活笋壳鱼，用“鲜桂鱼（鳜鱼）”、“海鲈鱼”或“多宝鱼”完全适用！',
      ],
      platingGuide: '纯白长椭圆深鱼盘，鱼头朝左、三丝堆成优雅轻云，极致广府宴席气度。',
    },
    tags: ['第二季殿堂大厨', '顺德粤菜控油绝技', '外脆里爆汁', '第1期入局战'],
  },
  {
    id: 's2-20',
    name: '金枪鱼拿破仑配脆炸土豆塔',
    englishName: 'Alan Yu’s Bluefin Tuna Tartare Napoleon with Crisp Potato Mille-Feuille',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 前米其林三星大厨余溟烨（Alan Yu）临场应变代表作',
    chefId: 'yu-mingye',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-20-tuna-napoleon.jpg',
    tagline: '计算机硕士出身的传奇米其林大厨：薄如纸片的金脆千层土豆片，层层叠藏丰腴蓝鳍金枪鱼塔塔',
    story:
      '杭州米其林一星 Ambré Ciel 珀·餐厅总厨余溟烨（Alan Yu）在第二季首轮展现出顶级星厨的冷静结构美学：受限于现场设备，他果断以极薄脆炸土豆片构建出轻盈酥脆的拿破仑千层塔结构，中间夹入融入日式柚子胡椒、牛油果与紫苏的丰腴蓝鳍金枪鱼塔塔，冷嫩与热脆在舌尖轰然共鸣！',
    flavorProfile: { umami: 5, aroma: 4, spicy: 2, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '在有限条件下瞬间把酥皮替换成极薄千层脆土豆片，反而带来了更清爽的咸香酥脆感，柚子胡椒提亮了金枪鱼油脂，非常高级！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          'Alan 对结构和温度反差的把控太精准了，一口咬下去脆片碎裂，冰润丰腴的金枪鱼立刻融化在嘴里！',
      },
    ],
    ingredients: [
      {
        category: '冰鲜金枪鱼塔塔',
        items: [
          { name: '刺身级金枪鱼中腹/赤身（冰镇切5mm规整方丁）', amount: 180, unit: 'g' },
          { name: '熟软牛油果（切5mm方丁拌几滴青柠防氧化）', amount: 70, unit: 'g' },
          { name: '红葱头极细末 10g + 细香葱末 8g + 紫苏叶细丝 4g', amount: 22, unit: 'g' },
          { name: '日式淡口酱油 10ml + 柚子醋 10ml + 柚子胡椒膏 2g + 冷榨芝麻油 5ml', amount: 27, unit: 'g' },
        ],
      },
      {
        category: '千层脆土豆薄片（拿破仑结构）',
        items: [
          { name: '黄心大土豆（擦1mm透明薄片，裁成5×8cm工整长方形）', amount: 200, unit: 'g' },
          { name: '海盐片 + 极少许海苔粉/黑胡椒', amount: 3, unit: 'g' },
          { name: '鱼子酱或三文鱼籽（顶饰点睛）', amount: 10, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '洗淀粉烤炸1mm金脆土豆瓦片',
        title: '土豆薄片洗净淀粉吸干，165°C慢炸或190°C烤成玻璃脆矩形片',
        instruction:
          '将裁成5×8cm长方形的1mm薄土豆片清水漂洗两遍去掉多余游离淀粉，用厨房纸彻底按干水分。投入165°C温油中慢炸2分30秒至通体浅金黄极度酥脆（或双面薄刷油夹在两层油纸+烤盘之间190°C烤14分钟保持绝对平整！），捞出吸油撒微盐保温。',
        heatLevel: '165°C低温炸脆 / 190°C压烤',
        durationMinutes: 14,
        visualCue: '土豆片如金黄薯片般平整轻薄、一掰清脆作响。',
        chefTip: '用两个烤盘夹着烤1mm土豆片，烤出来笔直如尺子，搭拿破仑塔简直像艺术雕塑！',
      },
      {
        stepNumber: 2,
        phase: '轻拌柚子胡椒金枪鱼塔塔',
        title: '冰镇金枪鱼丁现切现拌，柚子胡椒与芝麻油激发东方鲜香',
        instruction:
          '务必在上桌前5分钟内操作！将冰凉的金枪鱼方丁与红葱末、紫苏细丝、淡口酱油、柚子醋、柚子胡椒膏及芝麻油轻柔翻拌均匀（切忌用力压碎鱼肉纤维），牛油果丁单独加青柠汁微拌海盐压成细腻微颗粒泥。',
        heatLevel: '冰镇现拌 · 4°C',
        durationMinutes: 5,
        visualCue: '金枪鱼丁红润发亮、颗颗饱满弹嫩，散发清新柑橘微辛香。',
        chefTip: '酱油和醋必须临装盘前才拌入，久腌会让金枪鱼表面变灰失去宝石红泽！',
      },
      {
        stepNumber: 3,
        phase: '三层拿破仑建筑叠塔',
        title: '脆土豆片→牛油果→金枪鱼塔塔层层交叠，顶缀鱼籽与微香草',
        instruction:
          '暗色石板中央点一滴牛油果泥固定第一片脆土豆片，依次堆叠：脆土豆片 → 饱满金枪鱼塔塔 → 第二片脆土豆片 → 绵密牛油果层与金枪鱼 → 第三片金脆土豆顶盖，最顶轻放一勺亮黑鱼子酱/三文鱼籽与两叶嫩紫苏芽，3分钟内趁冷热极脆大口咬下！',
        heatLevel: '冷热现叠即食',
        durationMinutes: 3,
        visualCue: '三层金脆几何高塔红绿金黑分明，米其林三星精致感拉满！',
        chefTip: '不敢吃生金枪鱼？换成“炙烤半熟三文鱼丁”或“白灼冷切大虾仁丁”一样惊艳四座！',
      },
    ],
    homeAdaptation: {
      equipment: '削片器 + 平底锅/烤箱，20分钟零技术壁垒在家端出米其林三星前菜！',
      substitutions: [
        '嫌切炸土豆片麻烦，直接买原味薄脆无添加方形“烤土豆脆片/春卷脆片”10分钟速成！',
      ],
      platingGuide: '深黑哑光方盘居中立塔，旁画两道翠绿香葱油，极致现代艺术范。',
    },
    tags: ['前米其林三星大厨', '法日融合前菜', '冷热酥脆反差', '第1期入局战'],
  },
  {
    id: 's2-21',
    name: '南洋三地一心叻沙慢煮龙虾',
    englishName: 'VOON’s Tri-Heritage Nanyang Laksa Butter-Poached Lobster',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 香港 VOON 主厨温有成新马法三地融合代表作',
    chefId: 'wen-youcheng',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 35,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-21-laksa-lobster.jpg',
    tagline: '新加坡、马来西亚与法兰西的深情对话：十种南洋香料慢熬丝绒叻沙浓汁，托起黄油慢煮弹嫩龙虾',
    story:
      '香港坚尼地城名店 VOON 主厨温有成以“新、马、法三地一心”的跨国风味闻名。他在第二季首轮将街头魂“南洋叻沙”以法餐熬制甲壳浓汤的严谨工艺重构：香茅、南姜、石栗、虾膏与鲜椰浆小火慢焙乳化出如丝缎般金红馥郁的叻沙酱汁，配以65°C黄油微浸至晶莹爆汁的波士顿/小青龙虾肉，惊艳四座！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '南洋香料通常极其浓烈霸道，但他用法餐的过滤与乳化手法把叻沙做得如天鹅绒般细腻高雅，完全没有抢走龙虾的清甜！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '一入口就是东南亚阳光海风加上法国餐厅的极致精致，龙虾熟度嫩得像生蚝一样弹滑！',
      },
    ],
    ingredients: [
      {
        category: '黄油低温慢煮龙虾',
        items: [
          { name: '鲜活波士顿龙虾 / 小青龙（约550g，拆取完整龙虾尾肉，壳熬汤）', amount: 550, unit: 'g' },
          { name: '无盐黄油 50g + 清水 30ml + 香茅拍裂1根（黄油乳化浸煮液）', amount: 80, unit: 'g' },
        ],
      },
      {
        category: '法式丝绒南洋叻沙浓汁',
        items: [
          { name: '新鲜香茅白茎 2根 + 南姜 20g + 黄姜 15g + 红葱头 40g + 蒜瓣 15g', amount: 120, unit: 'g' },
          { name: '泡软干红辣椒 15g + 金钩虾米 25g + 马来马拉盏虾膏 8g', amount: 48, unit: 'g' },
          { name: '新鲜越南叻沙叶（或薄荷叶+香菜根替代）', amount: 15, unit: 'g' },
          { name: '顶级纯厚椰浆（Coconut Cream）', amount: 160, unit: 'ml' },
          { name: '龙虾壳熬制鲜高汤', amount: 260, unit: 'ml' },
          { name: '椰糖/冰糖 12g + 鱼露 12ml + 青柠汁 10ml', amount: 34, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '研磨慢炒南洋灵魂香料膏',
        title: '香茅南姜红葱虾米破壁成细蓉，小火耐心炒出红亮香料油',
        instruction:
          '将香茅、南姜、黄姜、红葱头、蒜、泡软干辣椒、泡软虾米与马拉盏虾膏加少许油放入破壁机打成细腻金红香料膏。厚锅下35ml油，全程中小火不停翻炒香料膏约8分钟，直至生涩草味彻底消失、渗出红亮油光并散发出摄人心魄的南洋异域浓香！',
        heatLevel: '中小火慢焙 · 135°C',
        durationMinutes: 10,
        visualCue: '香料膏浓稠焦香泛起红油，香气穿透全屋。',
        chefTip: '炒透香料膏（马来语叫 Tumis）是正宗叻沙零生涩味的绝对核心，耐心炒足8分钟！',
      },
      {
        stepNumber: 2,
        phase: '椰浆虾汤丝绒乳化过筛',
        title: '注入龙虾壳汤与厚椰浆微沸慢煨，过极细筛得米其林丝绒叻沙汁',
        instruction:
          '向炒透的香料膏中冲入260ml滚烫龙虾壳高汤煮沸5分钟，再缓缓倒入160ml纯厚椰浆与叻沙叶，调入椰糖与鱼露转极小火微沸煮4分钟（椰浆绝不可猛火滚沸防油水分离！）。用极细网筛用力压榨过滤除尽所有纤维渣滓，关火挤入10ml鲜青柠汁提亮果酸，得一锅如绸缎般顺滑的橘红叻沙浓汁！',
        heatLevel: '极小火微沸 · 90°C',
        durationMinutes: 12,
        visualCue: '酱汁如丝绒奶油般光泽细腻、零渣滓，辣、鲜、椰香、青柠酸完美融合。',
        chefTip: '过细筛去掉所有粗糙香茅碎，正是街头叻沙跃升米其林殿堂酱汁的关键一步！',
      },
      {
        stepNumber: 3,
        phase: '65°C法式黄油乳化浸熟龙虾尾',
        title: '水与黄油乳化成70°C温润黄油浴，慢浸龙虾肉5分钟呈珠光嫩弹',
        instruction:
          '小锅烧沸30ml清水加香茅段后转极小火，分次搅入50g冰黄油使其乳化成不透明奶黄色的“法式黄油浴（Beurre Monté）”，保持70°C绝不沸腾。放入完整生龙虾尾肉，不停舀温黄油浇淋慢浸5分钟至中心刚好转为晶莹珠光白（58°C）立刻取出吸干切片！',
        heatLevel: '黄油浴慢浸 · 70°C',
        durationMinutes: 6,
        visualCue: '龙虾肉晶莹弹嫩如溏心玉石，入口满腔黄油清甜毫无纤维柴感！',
        chefTip: '这一招“法式黄油浴”浸虾、浸带子、浸鱼排统统封神，绝不老柴！',
      },
      {
        stepNumber: 4,
        phase: '南洋法式呈盘',
        title: '温热深盘铺细丝米粉或单独盛盘，浇丝绒叻沙汁稳卧龙虾肉',
        instruction:
          '预热深白盘中央先卧上切片的珠光黄油龙虾尾（可垫一小撮烫熟的细米线或炸豆泡吸汁），沿四周缓缓倾入温热橘红丝绒叻沙浓汁，表面点缀几滴翡翠叻沙香草油、一缕炸脆红葱丝与鲜红指天椒丝即成！',
        heatLevel: '温热上桌',
        durationMinutes: 2,
        visualCue: '金红浓汁映衬雪白红边龙虾肉，南洋热情与法式高雅绝美交融。',
        chefTip: '日常复刻用现成高品质“新加坡百胜厨叻沙酱”+ 鲜椰浆 + 虾壳汤过细筛，15分钟还原85%神韵！',
      },
    ],
    homeAdaptation: {
      equipment: '破壁机 + 小奶锅 + 细滤网即可轻松在家复刻香港名店 VOON 灵魂料理！',
      substitutions: [
        '龙虾可用“大个头鲜活黑虎虾”或“北海道厚带子”替代，同样弹甜惊艳！',
        '买不到十种南洋鲜香料时，可用“新加坡叻沙酱 45g + 鲜椰浆 160ml + 现熬虾头汤 250ml”高速破壁过滤！',
      ],
      platingGuide: '大留白法式浅汤盘，让丝绒橘红酱汁与雪白龙虾肉形成极致奢华视觉。',
    },
    tags: ['新马法三地融合', '法式黄油浴嫩虾', '丝绒滤渣叻沙', '第二季殿堂大厨'],
  },
  {
    id: 's2-22',
    name: '曼谷蔡家菜炭烤黑椒大头虾',
    englishName: 'Bangkok Chai Jia Chai Charcoal-Grilled Black Pepper River Prawns',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 曼谷黑珍珠二钻主厨蔡世伟海外中餐代表作',
    chefId: 'cai-shiwei',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-22-pepper-prawns.jpg',
    tagline: '曼谷黑珍珠二钻神级虾肴：对剖爆膏大头罗氏虾高温炭烤，淋滚烫现碾砂拉越黑胡椒奶油汁',
    story:
      '泰国曼谷黑珍珠二钻中餐厅“蔡家菜”掌舵人蔡世伟在第二季尽显海外精致中餐硬核实力：严选泰国河鲜王者“巨型爆膏大头罗氏虾”背脊对剖，炭火猛烤令橘红流沙虾膏滋滋冒泡、虾肉紧实焦香；灵魂在于现烘粗碾的砂拉越黑胡椒、红葱头、发酵黑豆豉与黄油白兰地融合成的中式黑椒浓釉，每一口都香气核爆！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '黑胡椒最怕用现成胡椒粉炒出死辣味，蔡师傅现焙现碾粗粒黑胡椒，香气层次像烟花一样炸开，大头虾膏流沙丰腴得太销魂了！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '既有曼谷河畔炭烤大头虾的热辣奔放，又有高端粤菜黑椒酱汁的深厚功力，好吃到连虾壳都想舔干净！',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活大个头满膏罗氏虾（或黑虎大明虾，约100g/只）', amount: 4, unit: '只', note: '从背部纵剖至九成断，完整保留饱满虾膏！' },
          { name: '无盐黄油（融化刷虾用）+ 海盐', amount: 20, unit: 'g' },
        ],
      },
      {
        category: '蔡家菜现碾双椒黑胡椒浓汁',
        items: [
          { name: '优质砂拉越/海南整粒黑胡椒（干锅焙香粗碾成碎粒！）', amount: 12, unit: 'g', note: '切忌用超市细粉！' },
          { name: '红葱头细末 35g + 蒜末 20g + 鲜咖喱叶/香菜梗 8g', amount: 65, unit: 'g' },
          { name: '发酵黑豆豉（洗净切极细碎，中式风味暗码）', amount: 8, unit: 'g' },
          { name: '无盐黄油 30g + 蚝油 15g + 头抽 10ml + 老抽 3ml + 白糖 8g', amount: 66, unit: 'g' },
          { name: '白兰地 / 花雕酒 20ml + 清鸡汤 80ml', amount: 100, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '干焙现碾黑胡椒粒',
        title: '整粒黑胡椒无油小火焙出松木焦香，现捣成绿豆半大粗碎',
        instruction:
          '平底锅干锅最小火将12g整粒黑胡椒慢烘约90秒至微微爆响散发强烈辛香，立刻倒出用刀背或研钵压碾成大小微异的粗碎颗粒（保留极富冲击力的果木香与椒麻感）。',
        heatLevel: '干锅小火焙香 · 130°C',
        durationMinutes: 3,
        visualCue: '黑胡椒微焦发脆、香气比罐装细粉浓郁五倍以上！',
        chefTip: '现焙现碾黑胡椒粒，就是米其林黑椒蟹/黑椒虾和普通快餐黑椒汁的鸿沟！',
      },
      {
        stepNumber: 2,
        phase: '熬制中泰黑椒黄油浓釉',
        title: '黄油慢煸红葱蒜豆豉与现碾黑胡椒，烹白兰地收浓至挂勺',
        instruction:
          '小锅融化30g黄油，中小火把红葱头末、蒜末与切细的黑豆豉耐心炒至金黄焦香；投入粗碾黑胡椒粒与咖喱叶炒出暴烈辛香，烹20ml白兰地激出火焰酒气，加入蚝油、头抽、老抽、白糖与80ml清鸡汤中小火收浓约3分钟至乌亮黏稠挂勺关火保温。',
        heatLevel: '中小火熬汁 · 110°C',
        durationMinutes: 6,
        visualCue: '酱汁深琥珀油亮、颗粒感鲜明，辛香、奶香、豆豉鲜三位一体。',
        chefTip: '藏入8g切极细的黑豆豉是海外顶级粤菜馆黑椒汁“咸鲜悠长不发寡”的秘密配方！',
      },
      {
        stepNumber: 3,
        phase: '高温炭烤 / 烤箱直炙大头虾',
        title: '大头虾背脊对剖刷黄油，230°C上火猛烤6分钟至虾膏微焦冒泡',
        instruction:
          '大头虾从头部背脊一刀纵剖展开（保留完整鲜嫩橘红虾膏！去泥线），刷一层融化黄油撒极少许海盐。置入预热230°C烤箱上层（或炭烤架/空气炸锅210°C）猛烤6分钟，直至虾肉雪白微卷、虾壳炭香红艳、虾头橘红膏脂微微冒泡流沙！',
        heatLevel: '230°C 上火猛炙 · 6分钟',
        durationMinutes: 6,
        visualCue: '橘红虾膏焦边流油、虾肉紧实饱满弹牙。',
        chefTip: '最后1分钟在虾肉上刷一层浓稠黑胡椒黄油釉再炙烤45秒，焦香感直接炸穿天花板！',
      },
      {
        stepNumber: 4,
        phase: '淋滚烫黑椒釉霸气出盘',
        title: '烤虾码入深盘，大方淋满滚烫现碾黑椒黄油釉配青柠角',
        instruction:
          '深色粗陶大盘码齐四只焦红诱人的对剖大头虾，趁极滚烫在虾肉与盘底淋上醇厚黑胡椒浓汁，点缀炸脆咖喱叶/香菜与青柠角即刻上手大快朵颐！',
        heatLevel: '滚烫上桌',
        durationMinutes: 1,
        visualCue: '橘红爆膏、焦金虾肉、黑亮椒釉，东南亚奢华夜市感扑面而来。',
        chefTip: '配烤脆法棍或白米饭蘸盘底的“虾膏黑椒黄油汁”，好吃到怀疑人生！',
      },
    ],
    homeAdaptation: {
      equipment: '家用烤箱或空气炸锅210°C烤6分钟零油烟，15分钟轻松复刻曼谷黑珍珠二钻招牌！',
      substitutions: [
        '没有大头罗氏虾，换用“大号黑虎虾”或“青蟹/面包蟹”套用同款现碾黑椒汁直接化身新加坡黑胡椒蟹！',
      ],
      platingGuide: '选深色长方形石板或黑色哑光大盘，四只对剖大虾整齐排阵，霸气十足。',
    },
    tags: ['曼谷黑珍珠二钻', '现碾黑胡椒核爆香', '空气炸锅6分钟', '爆膏大头虾'],
  },
  {
    id: 's2-23',
    name: '滇派松茸油鸡枞菌焖饭',
    englishName: 'Yunnan Heritage Matsutake & Crispy Termitomyces Claypot Rice',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 滇菜世家总厨王刚（彩丰楼）山珍代表作',
    chefId: 'wang-gang-chef',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-23-matsutake-rice.jpg',
    tagline: '国宝级滇菜大师之子的山林礼赞：宣威老火腿、油鸡枞与鲜松茸一煲焖透，揭盖鲜香震四座',
    story:
      '东莞洲际彩丰楼行政总厨王刚出身云南国宝级滇菜世家，在第二季首轮以一煲极简至奢的「滇派松茸油鸡枞菌焖饭」完美扣题《一饭封神》：宣威三年老火腿丁煸出咸鲜猪脂，与云南油鸡枞、鲜牛肝菌焖透东北五常米，最后三分钟铺满现切香格里拉鲜松茸薄片借余温焖醒，开盖瞬间仿佛置身云南雨后松林！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '松茸绝对不能早下锅久焖，他在最后三分钟靠砂锅余温把松茸片焖到微微出汗，香气和脆嫩度保留得100%完美，宣威火腿的咸度给米饭打了绝妙底味！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '揭开锅盖那一瞬间整个演播厅都是云南森林的香气！真正做到了一锅好饭封神！',
      },
    ],
    ingredients: [
      {
        category: '云南雨季山珍主料',
        items: [
          { name: '香格里拉新鲜松茸（或冻鲜松茸，软布轻擦泥土切3mm厚片，切忌水泡！）', amount: 80, unit: 'g' },
          { name: '云南自制/瓶装油鸡枞菌（连醇香菌油一起用！）', amount: 60, unit: 'g' },
          { name: '云南宣威老火腿（肥瘦相间切5mm小丁）', amount: 50, unit: 'g' },
          { name: '鲜姬松茸 / 鸡油菌 / 褐菇（切丁打底增复合菌鲜）', amount: 80, unit: 'g' },
        ],
      },
      {
        category: '焖饭主材与山珍高汤',
        items: [
          { name: '五常稻花香大米（提前淘洗浸泡25分钟沥干）', amount: 220, unit: 'g' },
          { name: '澄清老鸡高汤（或菌菇清汤，水米比1:1.25）', amount: 280, unit: 'ml' },
          { name: '生抽 10ml + 蚝油 6g + 熟猪油 10g + 细香葱花 15g', amount: 40, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '擦净松茸 + 煸出火腿菌香油',
        title: '湿布轻擦松茸切片保香，小火煸透宣威火腿丁与打底菌丁',
        instruction:
          '鲜松茸用湿厨房纸轻轻擦净表皮细土、削去根部老皮后切成3mm厚片（万万不可水浸冲洗，松茸香气极易溶于水！）。砂锅小火放10g猪油与15ml油鸡枞菌油，煸炒宣威火腿丁至肥边透明吐香，下入打底菌菇丁炒软出菌香。',
        heatLevel: '中小火慢煸 · 140°C',
        durationMinutes: 6,
        visualCue: '火腿金亮、菌香浓郁四溢。',
        chefTip: '油鸡枞瓶里那层浸满鸡枞鲜味的菜籽油，是让每粒大米亮晶晶香气爆炸的秘密宝藏！',
      },
      {
        stepNumber: 2,
        phase: '生米吸油入高汤小火焖煮',
        title: '泡好的大米下锅炒匀吸满火腿菌油，注热鸡汤小火焖12分钟',
        instruction:
          '倒入沥干的五常大米轻轻翻炒1分钟使每粒米裹满火腿鸡枞菌油；注入280ml滚烫清鸡汤与10ml生抽、6g蚝油拌匀。大火烧沸3分钟后加盖转极小火慢焖11分钟至米面水汽基本收干出现细密米孔。',
        heatLevel: '大火3分钟 → 极小火11分钟',
        durationMinutes: 14,
        visualCue: '米饭九成熟颗粒晶莹饱满，散发出浓醇火腿与鸡汤焦香。',
        chefTip: '宣威火腿本身咸度较高，生抽切忌放多，10ml提鲜上浅金底色足矣！',
      },
      {
        stepNumber: 3,
        phase: '最后3分钟铺松茸与油鸡枞“醒香”',
        title: '开盖铺满鲜松茸片与油鸡枞，盖盖关火借余温焖醒5分钟',
        instruction:
          '迅速揭盖，在滚烫的米饭表面呈莲花状铺满3mm鲜松茸片与60g云南油鸡枞，沿砂锅边再淋一勺油鸡枞香油炙脆锅巴1分钟后立刻熄火！不开盖，静静借砂锅余温焖醒5分钟，让松茸最娇嫩的松林清香完全沁入热米饭中！',
        heatLevel: '炙脆1分钟 + 关火余温焖醒5分钟',
        durationMinutes: 6,
        visualCue: '揭盖刹那松茸片微润透亮、饱满脆嫩，满屋皆是香格里拉森林气息！',
        chefTip: '鲜松茸绝不可全程跟米一起煮！最后关火余温焖5分钟，吃起来又脆又香到发颤！',
      },
      {
        stepNumber: 4,
        phase: '撒葱花翻起金脆锅巴',
        title: '撒翠绿香葱花，当面翻拌松茸火腿与底锅金黄脆锅巴',
        instruction:
          '当着家人朋友的面揭开厚重陶盖，撒入翠绿小葱花，用木饭勺沿锅底铲起一整片金黄酥脆的火腿菌油锅巴与嫩脆松茸一同盛碗，不需要任何配菜就能连炫三碗！',
        heatLevel: '滚烫上桌',
        durationMinutes: 1,
        visualCue: '金米、脆巴、红火腿、褐油鸡枞、玉白鲜松茸，满分“一饭封神”！',
        chefTip: '家里用电饭煲复刻同样100%成功：最后剩5分钟时开盖铺松茸与油鸡枞继续保温5分钟即可！',
      },
    ],
    homeAdaptation: {
      equipment: '砂锅或普通家用电饭煲一键还原，零翻车、堪称全馆最治愈的一锅神仙焖饭！',
      substitutions: [
        '非松茸季可用“冻干松茸片/鲜牛肝菌/鲜杏鲍菇薄片”搭配网购云南瓶装“油鸡枞”完美复刻！',
        '宣威火腿可用“金华火腿丁”或“广式腊肉丁”替代。',
      ],
      platingGuide: '整只古朴黑砂煲坐草编垫端上餐桌，揭盖那一瞬间的松林菌香最动人！',
    },
    tags: ['滇菜世家传承', '电饭煲一键封神', '香格里拉松茸焖饭', '零失败硬核主食'],
  },
  {
    id: 's2-24',
    name: '全素海藻分子解构“海八鲜”',
    englishName: 'Avant-Garde 100% Plant-Based Kelp & Seaweed “Eight Ocean Treasures”',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 00后新锐先锋小厨全素创意震撼入局作',
    chefId: 'li-feiyue',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 40,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-24-vegan-ocean.jpg',
    tagline: '不用一只海鲜却吃出整片大海！以昆布、海葡萄、裙带菜、魔芋与海藻酸钠重塑素食“海八鲜”',
    story:
      '第二季首轮入局战中最具环保与科学先锋精神的惊艳之作：00后新生代小厨挑战“零海鲜做出整片深海风味”——以北海道昆布、干香菇、烤海苔慢萃深邃海洋鲜汤（富含天然谷氨酸与鸟苷酸协同鲜度），搭配爽脆海葡萄、精雕魔芋“素墨鱼”、酥炸海苔脆片、白玉杏鲍菇“素带子”与海藻鱼籽爆珠，令评委啧啧称奇！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 3 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '完全没有一克海鲜，竟然让我喝出了太平洋海风的咸鲜！海葡萄在嘴里爆开的感觉太妙了，这就是新一代年轻厨师的先锋世界观！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '把昆布的鲜和烤海苔的焦香叠加，再用不同藻类的脆、滑、爆珠做出丰富质感，高水平现代素食料理！',
      },
    ],
    ingredients: [
      {
        category: '深海全素“海八鲜”组件（家庭精简版）',
        items: [
          { name: '粗壮杏鲍菇（刻交叉花刀煎出“素北海道带子”）', amount: 140, unit: 'g' },
          { name: '新鲜冲绳/海南海葡萄（天然爆珠“绿色鱼子酱”）', amount: 40, unit: 'g', note: '清水轻冲30秒即食，绝不可加热！' },
          { name: '白魔芋块（切花刀焯煮拟态“素爽脆墨鱼”）', amount: 100, unit: 'g' },
          { name: '新鲜脆海带芽（裙带菜）+ 头水紫菜 + 鲜白玉菇', amount: 90, unit: 'g' },
          { name: '海苔脆片 / 素海藻黑鱼籽（市售海藻分子素鱼籽）', amount: 15, unit: 'g' },
        ],
      },
      {
        category: '双鲜协同：昆布烤海苔海洋清汤',
        items: [
          { name: '厚身日高昆布 / 海带干（擦净白霜不洗，冷水浸1小时）', amount: 20, unit: 'g', note: '富含天然谷氨酸钠（鲜味核心）' },
          { name: '花菇干（温水泡发）', amount: 25, unit: 'g', note: '富含鸟苷酸，与昆布协同鲜度倍增8倍！' },
          { name: '原味寿司烤海苔片（撕碎增海风焦香）', amount: 2, unit: '张' },
          { name: '白酱油 10ml + 味淋/冰糖 6g + 姜片 2片 + 纯净水 600ml', amount: 620, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '60°C科学萃鲜：全素深海清汤',
        title: '昆布香菇低温60°C慢浸20分钟，起锅前捞出昆布冲入烤海苔',
        instruction:
          '提前冷水泡1小时的昆布与香菇连水入锅，极小火缓慢升温至60°C-65°C保持微温慢浸20分钟（绝不煮沸！煮沸昆布会析出滑腻苦涩黏液）。在即将沸腾前夹出昆布，投入撕碎的烤海苔片浸泡3分钟，过滤出晶莹如茶的极鲜海洋素高汤，调白酱油、味淋与微盐保温！',
        heatLevel: '精准低温萃鲜 · 65°C',
        durationMinutes: 25,
        visualCue: '汤色浅琥珀澄澈见底，抿一口鲜得舌头发颤，宛若顶级清炖海鲜汤！',
        chefTip: '谷氨酸（昆布）+ 鸟苷酸（干香菇）= 食品科学界著名的“鲜味相乘效应”，鲜度放大7-8倍！',
      },
      {
        stepNumber: 2,
        phase: '拟态“素带子”与“素墨鱼”',
        title: '杏鲍菇厚墩刻花刀煎金褐；白魔芋切花刀入昆布汤微煨入味',
        instruction:
          '杏鲍菇切2.5cm圆墩两面划交叉浅格纹，少许橄榄油中火煎至双面焦金如香煎干贝，撒极少许海盐；白魔芋划麦穗刀沸水去碱味后，入两勺海洋素高汤中微煮4分钟吸饱海鲜味，同时烫熟嫩裙带菜与白玉菇。',
        heatLevel: '中火炙煎 + 微煮入味',
        durationMinutes: 10,
        visualCue: '焦金“素带子”肉感十足，雪白魔芋卷弹脆剔透。',
        chefTip: '魔芋提前焯淡醋水1分钟能彻底去除魔芋碱味，立刻变得弹牙清甜！',
      },
      {
        stepNumber: 3,
        phase: '深海生态画卷装盘',
        title: '海鲜素组件错落立于深蓝/深黑汤碗，现冲热汤后顶缀冰爽海葡萄与素鱼籽',
        instruction:
          '温热深海蓝釉或黑陶浅汤碗中，依次立码焦香杏鲍菇“带子”、雪白魔芋“墨鱼”、翠绿裙带菜与白玉菇，缓缓绕边注入温热清澈的昆布烤海苔深海清汤；最后顶置冰爽翠绿的海葡萄、一勺闪亮海藻黑鱼籽与烤脆紫菜薄片，瞬间完成零杀生却鲜透灵魂的“素海八鲜”！',
        heatLevel: '温热清汤配冰爽海葡萄',
        durationMinutes: 3,
        visualCue: '仿佛将一片微缩海洋珊瑚礁搬进碗中，清雅脱俗震撼味蕾。',
        chefTip: '海葡萄绝对不能泡进滚烫热汤里太久！最后摆在最高处点缀，入口咔嚓爆出海水咸鲜！',
      },
    ],
    homeAdaptation: {
      equipment: '家用小汤锅 + 平底锅即可复刻，全素食/轻食/海鲜过敏人群的终极海洋救星！',
      substitutions: [
        '买不到鲜海葡萄时，可用“冰镇脆秋葵薄片”或“海藻素鱼籽”替代爆脆口感。',
      ],
      platingGuide: '强烈推荐用深海蓝窑变陶瓷碗盛装，仿佛一眼望见深邃海洋。',
    },
    tags: ['全素零海鲜奇迹', '科学8倍鲜味公式', '00后先锋素食', '海鲜过敏福音'],
  },
  {
    id: 's2-25',
    name: '兰州百合五重奏「百合荷塘」',
    englishName: '“Lotus Pond” Lanzhou Sweet Lily Bulb Five-Texture Symphony',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 16省市宝藏食材「甘肃兰州百合」单一食材极致意象名作',
    chefId: 'shanye-xiaobeilou',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 35,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s2-25-lily-pond.jpg',
    tagline: '单一食材做到极致有多美？把一颗九年甘肃兰州甜百合化作泥、羹、炙、脆、鲜五重荷塘诗意',
    story:
      '第二季第2期16省市宝藏食材战中最令评审动容的极简艺术作：面对全国唯一可生食的九年甜品级“甘肃兰州鲜百合”，选手彻底放弃堆砌肉禽海鲜，只凭这一颗洁白百合，演绎出【冰脆鲜百合瓣】【丝绒热百合泥】【清甜百合藕粉羹】【焦糖炙烤百合】【金脆炸百合片】五重口感，宛若盛夏一池月下荷塘！',
    flavorProfile: { umami: 3, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '太克制、太优雅了！全场大家都在拼大鱼大肉，居然有人敢只用一颗兰州百合做出五种截然不同的温度和质地，像一首安静的中国诗！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '生吃脆甜如梨、烤完焦香粉糯、打泥丝滑如奶，把甘肃兰州百合九年沉淀的甘甜发挥到了极致！',
      },
    ],
    ingredients: [
      {
        category: '唯一主角：甘肃兰州九年鲜百合',
        items: [
          { name: '鲜活甘肃兰州九年甜百合（约3颗大头，剥瓣洗净修去微褐边）', amount: 300, unit: 'g', note: '按瓣大小自然分为五份：内芯嫩瓣生食，厚瓣炙烤与炸脆，外瓣蒸泥与熬羹' },
        ],
      },
      {
        category: '清雅点睛辅料',
        items: [
          { name: '全脂牛奶 60ml + 淡奶油 30ml + 无盐黄油 10g（打丝绒百合泥）', amount: 100, unit: 'g' },
          { name: '清鸡汤或清甜雪梨水 180ml + 极少许藕粉 6g（调荷塘清羹）', amount: 185, unit: 'ml' },
          { name: '桂花蜂蜜 10g + 片状海盐 1g + 食用嫩荷叶/薄荷嫩叶点翠', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '一瓣五分（极简备料美学）',
        title: '精挑细选百合鳞片，按老嫩厚薄各归其位',
        instruction:
          '兰州鲜百合小心剥瓣洗净：① 挑10片最洁白小巧的中心嫩瓣浸冰柠檬水保雪白生脆（【鲜】）；② 取10片肥厚中瓣留作炙烤（【炙】）；③ 取10片极薄匀瓣彻底吸干留作炸脆片（【脆】）；④ 剩余约150g百合瓣蒸12分钟至粉糯，取100g做【泥】、50g做【羹】！',
        heatLevel: '分级预处理',
        durationMinutes: 15,
        visualCue: '玉白百合瓣瓣如洁白莲花瓣，毫无黑斑。',
        chefTip: '唯有“甘肃兰州鲜百合”是完全无苦味的甜百合！切忌买错南方苦药百合！',
      },
      {
        stepNumber: 2,
        phase: '【泥】与【羹】双温润基底',
        title: '蒸熟百合打成奶油般丝绒泥；另煮晶莹微稠清甜百合羹',
        instruction:
          '① 100g热熟百合加60ml热牛奶、30ml淡奶油、10g黄油与极少许海盐高速破壁打成云朵般丝滑的雪白百合泥保温。② 180ml清汤/梨水煮沸，下50g熟百合压微碎，勾极薄6g藕粉芡加半勺桂花蜜，化作透明晶莹如荷塘秋水般的温润清羹！',
        heatLevel: '破壁 + 微沸勾薄芡',
        durationMinutes: 10,
        visualCue: '一抹如奶油厚润、一湾如荷塘明镜清亮。',
        chefTip: '加入0.5g极少许海盐能让兰州百合的天然甘甜放大三倍而不腻！',
      },
      {
        stepNumber: 3,
        phase: '【炙】焦香厚瓣 & 【脆】金衣薄瓣',
        title: '黄油焦香微煎厚百合瓣；160°C慢炸薄百合瓣成玉脆片',
        instruction:
          '① 平底锅少许黄油中火将10片肥厚百合瓣两面煎至边缘焦糖微黄（或用喷枪轻炙表面起焦糖斑），粉糯焦甜；② 另用小锅160°C油温将彻底擦干的10片薄百合瓣慢炸90秒至呈浅金黄酥脆如薯片捞出吸油！',
        heatLevel: '中火炙焦 + 160°C慢炸',
        durationMinutes: 6,
        visualCue: '炙烤瓣焦边粉甜，油炸瓣薄脆咔哧飘香。',
        chefTip: '炸百合片油温切勿高于165°C，兰州百合含糖极高，高油温瞬间焦苦！',
      },
      {
        stepNumber: 4,
        phase: '月下荷塘诗意构图',
        title: '百合泥构白玉莲座，浇荷塘清羹，立插鲜、炙、脆三态花瓣',
        instruction:
          '清雅青瓷或哑光灰深盘中央挤一团丝绒热百合泥作莲心，四周缓缓注入晶莹微温的桂花百合清羹作池水；沿着莲心由内向外错落插起冰脆鲜百合瓣、焦糖炙百合瓣与金黄脆百合瓣，如同一朵凌波盛放的东方白莲，点缀两滴翡翠薄荷油即成封神艺术作！',
        heatLevel: '冷热五重交织',
        durationMinutes: 3,
        visualCue: '一盘见荷塘月色，五种质感在同一颗百合上奇妙绽放！',
        chefTip: '这绝对是一场家宴上最能令所有人掏出手机狂拍的禅意东方创意菜！',
      },
    ],
    homeAdaptation: {
      equipment: '蒸锅 + 破壁机 + 平底锅，食材纯天然且极易网购顺丰直达的甘肃兰州鲜百合！',
      substitutions: [
        '想做成咸鲜热菜版，只需把荷塘清羹改为“澄清老母鸡清汤”，点缀两颗鲜甜青豆与一丝火腿末，同样惊为天人！',
      ],
      platingGuide: '强烈推荐用天青色或哑光水墨灰宽口浅汤盘，瞬间唤醒“接天莲叶无穷碧”的东方美感。',
    },
    tags: ['单一食材极致美学', '东方诗意禅菜', '五重口感交响', '第2期16省市'],
  },
  {
    id: 's2-26',
    name: '海鲜酿鸡翅配大连厦门双味宫保汁',
    englishName: 'Seafood-Stuffed Crispy Chicken Wings with Dual Coastal Kung Pao Glaze',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 2V2 经典爆改宫保鸡丁跨界黑马之作',
    chefId: 'ou-haoran',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 35,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s2-26-seafood-wings.jpg',
    tagline: '颠覆传统的“爆改宫保鸡丁”！去骨鸡翅酿入弹牙海胆虾滑，碰撞大连海鲜咸鲜与厦门沙茶糊辣宫保釉',
    story:
      '第二季第2期“爆改国民宫保鸡丁”挑战赛中，新锐小厨跳出“鸡丁炒花生”框架，用“鸡翅包海鲜”实现华丽变身：手工剔净中翅双骨，饱满酿入鲜虾滑、带子丁与脆花生碎，外皮煎至咔哧金脆；灵魂宫保酱汁融合大连海鲜干贝鲜味与厦门微甜沙茶糊辣荔枝口，一口咬下外脆里弹爆海鲜鲜汁！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '把宫保鸡丁解构成“海鲜酿鸡翅配双味宫保汁”，切开时鸡皮脆响、里面虾滑和脆花生粒居然完美呼应了宫保鸡丁的基因，太有巧思了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '鸡翅去骨填馅极其工整没有胀裂，大连干贝鲜和川式荔枝酸甜辣平衡得非常讨喜。',
      },
    ],
    ingredients: [
      {
        category: '去骨酿馅主料',
        items: [
          { name: '饱满大鸡中翅（手工抽净两根骨头保持完整鸡皮口袋）', amount: 8, unit: '只' },
          { name: '鲜虾滑（鲜大虾仁180g剁胶+鲜带子肉60g切小丁）', amount: 240, unit: 'g' },
          { name: '去皮烤脆花生粗碎 + 脆马蹄碎（藏入内馅呼应宫保脆感！）', amount: 40, unit: 'g' },
          { name: '蛋清 15g + 白胡椒 1g + 盐 2g + 葱姜花雕水 15ml', amount: 33, unit: 'g' },
        ],
      },
      {
        category: '大连 × 厦门双味宫保浓釉',
        items: [
          { name: '四川糊辣干辣椒段 12g + 红花椒 3g + 大葱白末 25g', amount: 40, unit: 'g' },
          { name: '厦门沙茶酱 12g + 大连干贝XO酱/干贝碎 15g', amount: 27, unit: 'g', note: '山海风味双核密码！' },
          { name: '白砂糖 20g + 保宁香醋 18ml + 生抽 15ml + 清鸡汤 60ml + 水淀粉 15ml', amount: 128, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '巧手30秒鸡翅抽骨',
        title: '剪断鸡翅关节软筋，顺骨扭转完整抽出双骨留完整脆皮袋',
        instruction:
          '用厨房剪剪断鸡中翅两端连接骨头的白色脆筋，用手分别握住一根骨头左右轻拧一圈即可顺滑抽出完整两根鸡骨，绝不划破外皮！去骨鸡翅加生抽5ml、料酒10ml、白胡椒微腌15分钟。',
        heatLevel: '手工拆骨',
        durationMinutes: 12,
        visualCue: '鸡翅完好无损如鼓囊小口袋，外皮完整光洁。',
        chefTip: '先剪断两端白筋再扭转抽骨，新手也能15秒抽出一根完整鸡翅骨！',
      },
      {
        stepNumber: 2,
        phase: '酿入海鲜花生脆馅',
        title: '虾滑拌入带子丁与脆花生碎，装裱花袋挤满八分满防胀破',
        instruction:
          '将手打鲜虾滑、鲜带子丁、烤脆花生碎与马蹄碎加少许蛋清盐拌匀，装入裱花袋饱满挤入去骨鸡翅内（留约20%空间避免加热膨胀爆皮！），开口处用半根牙签封口固定。',
        heatLevel: '常温填馅',
        durationMinutes: 8,
        visualCue: '每一只酿鸡翅圆润胖嘟嘟宛若饱满金元宝。',
        chefTip: '千万别塞满到100%！八分满受热膨胀后刚好紧实饱满绝不破皮！',
      },
      {
        stepNumber: 3,
        phase: '慢煎至金黄脆皮熟透',
        title: '冷锅少油中小火双面慢煎8分钟，逼出鸡油至琥珀焦脆',
        instruction:
          '平底锅薄刷一层油，将酿鸡翅皮厚一面朝下排列，中小火加盖焖煎4分钟使内馅海鲜完全熟透，揭盖翻面继续中火煎4分钟逼干水汽至两面金黄极度酥脆，拔去牙签盛出沥油！',
        heatLevel: '中小火焖煎 + 中火脆皮 · 165°C',
        durationMinutes: 9,
        visualCue: '鸡翅金黄鼓胀、表皮咔哧焦脆、内里海鲜爆汁。',
        chefTip: '也可以放空气炸锅190°C烤14分钟（中途翻面一次），零油烟一样金脆爆汁！',
      },
      {
        stepNumber: 4,
        phase: '熬双味海鲜宫保浓釉裹身',
        title: '小火煸糊辣壳下干贝沙茶与荔枝汁，收亮裹满脆酿鸡翅',
        instruction:
          '净锅少油小火煸香干辣椒节与花椒至棕红糊辣，下葱白、干贝碎与12g沙茶酱炒出绝顶海洋坚果香；倒入糖、香醋、生抽与鸡汤煮沸，淋水淀粉收成红亮浓稠的琥珀双味宫保釉！将脆酿鸡翅斜对半切开露出饱满粉白海鲜花生切面，淋上滚烫宫保浓釉、撒炸酥花生碎与葱丝即成！',
        heatLevel: '中小火收釉 · 115°C',
        durationMinutes: 4,
        visualCue: '红亮浓釉挂满金脆鸡翅，咬破脆皮瞬间爆出鲜虾带子与香脆花生粒！',
        chefTip: '斜刀对半切开装盘不仅方便入口，还能一眼惊艳所有食客的眼球！',
      },
    ],
    homeAdaptation: {
      equipment: '家用平底锅或空气炸锅轻松搞定，大人小孩通吃的周末王炸大菜！',
      substitutions: [
        '超市冷冻柜可直接买“现成去骨鸡中翅”+“手打鲜虾滑”，省去全部拆骨剁馅步骤，15分钟封神！',
      ],
      platingGuide: '选深色宽长盘，酿鸡翅斜切竖立摆阵，盘底画一道红亮双味宫保釉。',
    },
    tags: ['爆改宫保鸡丁', '海鲜酿鸡翅', '空气炸锅可做', '第2期2V2'],
  },
  {
    id: 's2-27',
    name: '贵州酸汤山坑鳗二弄',
    englishName: 'Guizhou Fermented Red-Sour Broth Mountain Stream Eel Two Ways',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 南京丽思卡尔顿总厨张龙招牌「黔粤跨界」名作',
    chefId: 'zhang-long',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s2-27-sour-eel.jpg',
    tagline: '贵州大山与岭南精细粤菜的惊艳联姻：肥嫩山坑鳗一半炭火脆皮烧、一半浸入红艳发酵凯里酸汤！',
    story:
      '出身贵州却执掌南京丽思卡尔顿顶级粤餐厅的张龙大师，将故乡魂宝“凯里红酸汤”与广府高档食材“山坑鳗（花鳗鲡）”融为一菜二吃：鳗鱼中段挂脆皮炙烤出焦香丰腴的脆皮白烧鳗，鳗尾与鳗骨则入木姜子番茄发酵红酸汤慢煮，酸爽清冽瞬间化去鳗鱼肥脂，一脆一润双绝！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 5, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '鳗鱼油脂极其丰富，通常吃两块就发腻，配上一口明亮的贵州发酵红酸汤和木姜子香气，瞬间清爽得能吃下一整条！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '二弄把同一条鱼的肥瘦部位做了极合理的分工，脆皮焦香、酸汤透亮，黔粤融合非常有辨识度。',
      },
    ],
    ingredients: [
      {
        category: '主料拆解',
        items: [
          { name: '鲜活活杀河鳗 / 白鳝 / 山坑鳗（约600g，热水烫去表面黏液）', amount: 600, unit: 'g', note: '中段厚肉350g做炭烤脆皮白烧，尾段与鳗骨做酸汤' },
          { name: '海盐 + 现磨黑胡椒 + 山葵/芥末少许（白烧段用）', amount: 5, unit: 'g' },
        ],
      },
      {
        category: '正宗贵州凯里红酸汤底',
        items: [
          { name: '贵州凯里发酵红酸汤（毛辣果糟辣椒发酵原汤）', amount: 160, unit: 'g' },
          { name: '成熟鲜番茄（切碎增自然鲜甜）', amount: 150, unit: 'g' },
          { name: '新鲜木姜子（或优质木姜子油4滴，贵州魂！）', amount: 6, unit: 'g' },
          { name: '糟辣椒 25g + 拍蒜 20g + 姜片 15g + 清高汤 450ml', amount: 510, unit: 'g' },
          { name: '黄豆芽 + 嫩豆腐 + 嫩西芹碎/薄荷叶', amount: 120, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '70°C烫刮鳗鱼黏液 + 分部位改刀',
        title: '温热烫水彻底刮净鱼身白膜去土腥，中段改花刀、尾骨留煮汤',
        instruction:
          '将宰净的河鳗放入70°C热水中烫10秒，立刻用小刀将表面泛白的滑腻黏液彻底刮洗干净（零土腥绝对关键！）。肥厚中段顺鱼背剔净中骨切成4cm宽块并在鱼皮上细密划浅花刀；鱼尾切段与鳗鱼骨留作酸汤。',
        heatLevel: '70°C烫刮去黏液',
        durationMinutes: 12,
        visualCue: '鳗鱼表皮黑亮洁净无白膜，肉质雪白紧弹。',
        chefTip: '千万别用100°C沸水猛烫，70°C温水刚好令黏液变白易刮又不伤娇嫩鱼皮！',
      },
      {
        stepNumber: 2,
        phase: '一弄：熬沸木姜子红酸汤煨鳗段',
        title: '煸香鳗骨番茄糟辣椒，冲发酵红酸汤大火熬出璀璨红汤煨熟鳗尾',
        instruction:
          '砂锅放20ml油先将鳗鱼骨与姜蒜煎焦香，下番茄碎与25g糟辣椒炒出红油，倒入160g贵州凯里红酸汤与450ml滚烫高汤大火滚煮8分钟，滤净鱼骨后下黄豆芽、嫩豆腐与鳗鱼尾段中小火滚煮5分钟至鱼肉饱满弹牙，关火点入木姜子油与嫩薄荷叶！',
        heatLevel: '大火熬红汤 + 中小火煮鳗 · 100°C',
        durationMinutes: 15,
        visualCue: '红酸汤鲜亮红艳、酸香中带着摄人魂魄的木姜子柑橘山野香！',
        chefTip: '木姜子油极霸道，3-4滴足矣，点完瞬间把你送到贵州凯里苗寨！',
      },
      {
        stepNumber: 3,
        phase: '二弄：高火焦香白烧脆皮鳗段',
        title: '皮朝下干煎逼出丰腴鳗脂至鱼皮起焦泡，入215°C烤箱炙脆4分钟',
        instruction:
          '鳗鱼中段彻底吸干抹海盐。平底锅不放油直接鱼皮朝下中火慢煎3分钟逼出大量清香鳗鱼油，直至鱼皮起金黄酥脆小泡，翻面微煎30秒，送入215°C烤箱再炙烤4分钟至通体焦金卷脆、入口咯吱带丰沛胶质！',
        heatLevel: '无油煎皮 + 215°C脆烤',
        durationMinutes: 8,
        visualCue: '鳗皮如烤脆培根般酥香卷曲，鳗肉雪白肥润似鹅肝！',
        chefTip: '先吃一口原味白烧脆鳗配一丁点海盐与山葵，再把另一块脆鳗蘸进滚烫贵州红酸汤里吃第二重宇宙！',
      },
    ],
    homeAdaptation: {
      equipment: '砂锅 + 平底锅/空气炸锅（200°C烤白烧鳗8分钟），居家轻松复刻丽思卡尔顿招牌一鱼二吃！',
      substitutions: [
        '电商随手买瓶装正宗“贵州凯里红酸汤（玉梦/苗姑娘牌）”+“木姜子油”，3分钟还原正宗苗家发酵酸魂！',
        '买不到鲜活河鳗可用“鲜黑鱼厚排”或“肥美鲜鲶鱼/鮰鱼”平替。',
      ],
      platingGuide: '哑光黑石盘左侧置一小砂钵滚烫红酸汤鳗，右侧置三块焦金白烧脆鳗配青柠与新鲜山葵。',
    },
    tags: ['黔粤大师跨界', '一鳗两吃', '木姜子发酵红酸汤', '丽思卡尔顿招牌'],
  },
  {
    id: 's2-28',
    name: '老派川味葱末滑嫩猪肝片',
    englishName: 'Old-School Sichuan Scallion-Velveted Tender Pork Liver',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 · 知乎热议火候天花板 荣派泰斗邓华东基本功示范',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '经典名作',
    difficulty: '进阶功底',
    prepTimeMinutes: 20,
    cookTimeMinutes: 5,
    baseServings: 2,
    image: '/images/dishes/s2-28-scallion-liver.jpg',
    tagline: '知乎硬核技术流逐帧研读的“8秒成菜神技”！嫩过鹅肝、零腥零血水、满口葱香爆锅气',
    story:
      '老川菜最检验厨师基本功的“急火短炒”神作——葱末肝片！全过程开锅爆炒不超过15秒：精准刀工将鲜猪肝片成柳叶薄片、反复漂清血水用红薯淀粉厚浆锁汁，提前对好黄金碗汁，下锅8秒断生、5秒合入漫天翠绿葱末收汁亮油，入口粉嫩脆滑如顶级鹅肝，毫无半分老柴腥气！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '猪肝炒多三秒就发硬发苦、少两秒就带血水，邓大师把这“8秒生死线”拿捏得宛若神迹，嫩脆化渣、葱香扑鼻！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '我平时很少吃猪肝，但这盘真的像在吃极嫩的法式香煎鹅肝，老派中餐的精准度完全不输分子料理！',
      },
    ],
    ingredients: [
      {
        category: '主料（急火短炒黄金配比）',
        items: [
          { name: '极新鲜鲜猪肝（选色紫红有光泽粉肝，切2.5mm均匀柳叶薄片）', amount: 280, unit: 'g', note: '剔净白色粗筋膜' },
          { name: '新鲜小香葱末 + 大葱白末（葱量要足，整道菜的香气灵魂！）', amount: 75, unit: 'g' },
          { name: '老姜末 + 蒜末', amount: 20, unit: 'g' },
        ],
      },
      {
        category: '猪肝去腥锁汁厚浆',
        items: [
          { name: '细盐 2g + 白胡椒粉 1.5g + 花雕酒 15ml', amount: 18, unit: 'g' },
          { name: '优质红薯淀粉（加15ml水化开成糊状挂浆）', amount: 22, unit: 'g', note: '红薯淀粉滑嫩弹脆力完胜玉米淀粉！' },
        ],
      },
      {
        category: '一气呵成“15秒急炒碗汁”（务必提前调齐！）',
        items: [
          { name: '酿造生抽 18ml + 保宁醋 8ml（去腥提鲜隐酸）+ 老抽 2ml', amount: 28, unit: 'ml' },
          { name: '白糖 5g + 料酒 10ml + 清汤/水 25ml + 红薯淀粉 4g', amount: 44, unit: 'g' },
          { name: '熟猪油 + 菜籽油（滑炒与激锅气）', amount: 65, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '三遍流水漂血水 + 厚浆锁嫩',
        title: '切2.5mm极匀柳叶片，反复漂抓至血水尽净后挤干挂厚浆',
        instruction:
          '猪肝切厚薄高度一致的2.5mm薄片（厚薄不一必致生熟不均！）。放入清水中加半勺白醋与少许盐轻抓清洗三遍，直至洗出的水彻底清澈、猪肝片泛微淡粉白无血污，立刻用手轻轻挤干水分并厨房纸按干！加入盐、白胡椒、花雕抓匀吸干，再裹上湿润的红薯淀粉厚浆并封10ml油防粘。',
        heatLevel: '彻底去血水 + 上浆',
        durationMinutes: 12,
        visualCue: '肝片表面包覆均匀透亮淀粉护甲，盆底无血水积液。',
        chefTip: '猪肝去腥90%靠这一步“加半勺醋流水洗净血水并彻底吸干”！',
      },
      {
        stepNumber: 2,
        phase: '宽油六成热“8秒极速滑油”',
        title: '油温175°C下肝片迅速划散，刚变色微卷（8秒！）立刻控油捞出',
        instruction:
          '提前把全部碗汁搅匀、姜蒜葱末全放在灶台伸手可及之处！熟铁锅大火烧热倒60ml油至六成热（约175°C），倒入上好浆的猪肝片飞快划散，精准默数8-10秒，看见肝片全部刚变浅褐泛白、尚保持极致鼓胀嫩滑的一瞬间，火速倒出控油（千万别恋战！）。',
        heatLevel: '六成热油急滑 · 175°C · 8秒',
        durationMinutes: 1,
        visualCue: '肝片饱满微卷、切开中心刚断生粉嫩无血水、外浆滑亮！',
        chefTip: '这一步的生死铁律：宁早捞2秒绝不晚捞2秒，因为下一步合汁还有5秒高温余热！',
      },
      {
        stepNumber: 3,
        phase: '5秒猛火爆葱末收汁封神',
        title: '留底油爆姜蒜与大量葱末，回锅肝片烹碗汁猛颠5秒起锅',
        instruction:
          '锅留15ml滚烫底油，最大火先爆香姜蒜末与一半葱白，瞬间倒回滑嫩的猪肝片与漫天翠绿葱花，紧跟着把搅匀的碗汁沿滚烫锅边淋入，疯狂颠锅5-6秒至琥珀浓汁瞬间糊化紧裹每片猪肝、盘底见油不见汤，火速出锅装盘！',
        heatLevel: '最大猛火合味 · 220°C · 5秒',
        durationMinutes: 1,
        visualCue: '深琥珀滑嫩肝片满缀翡翠葱花，滚烫锅气扑面，一咬脆嫩化渣零腥味！',
        chefTip: '刚出锅3分钟内是巅峰赏味期，趁滚烫配一碗热腾腾白米饭直接封神！',
      },
    ],
    homeAdaptation: {
      equipment: '家用燃气灶 + 圆底铁锅，只要备齐碗汁一气呵成，下锅到装盘全程不到1分钟！',
      substitutions: [
        '不习惯滑油的家庭厨房，可用宽水锅加料酒姜片90°C微沸滑烫15秒定型控干，再猛火下葱末与碗汁急炒5秒，同样嫩到怀疑人生！',
      ],
      platingGuide: '纯白中式浅盘趁滚烫端上，红褐油亮与翠绿葱末交相辉映，极简高级。',
    },
    tags: ['15秒急火封神', '嫩过法式鹅肝', '川菜基本功试金石', '下饭核弹'],
  },
  {
    id: 's2-29',
    name: '大厨极致刀工青椒肉丝配热米饭',
    englishName: 'Grandmaster Precision Knife-Cut Green Pepper & Velveted Pork Strips',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 小红书/知乎全网热议「越家常越见功底」底线封神菜',
    chefId: 'huang-huiming',
    faction: '大厨',
    cuisine: '湘菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 15,
    cookTimeMinutes: 6,
    baseServings: 2,
    image: '/images/dishes/s2-29-pepper-pork.jpg',
    tagline: '全网美食博主争相逐帧复刻的国民天花板！粗细如牙签的二粗丝、三秒锁汁嫩肉与虎皮脆椒香',
    story:
      '《一饭封神》第二季播出后，小红书与知乎讨论度最高的竟是一道寻常不过的“青椒肉丝”！越是家常越藏不住拙：大厨们将猪梅花肉与青二荆条切出毫米级一致的“二粗丝”，以“肥瘦分炒、辣椒先干煸起虎皮、瘦肉温油滑嫩、最后猛火锅边呛醋酱油合体”四步法则，做出干爽不泄水、拌三碗饭都嫌少的神级青椒肉丝！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '评判一个中餐厨师行不行，别看他做鱼翅燕窝，就看他炒一盘青椒肉丝！这盘肉丝嫩滑不柴、青椒脆爽断生且带焦香、盘底干干净净只有一薄层亮油，无可挑剔！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '吃进嘴里满脑子都是幸福感，肉丝和青椒丝粗细完全一样，每一筷夹起来比例都刚刚好，太绝了！',
      },
    ],
    ingredients: [
      {
        category: '毫米级等粗主料',
        items: [
          { name: '鲜猪梅花肉（或前腿二刀肉，肥瘦分开切2.5mm均匀细丝！）', amount: 240, unit: 'g', note: '切200g瘦丝 + 40g纯肥肉细丝炼油增香' },
          { name: '鲜薄皮青二荆条 / 螺丝椒（去籽顺斜切等粗细丝）', amount: 220, unit: 'g' },
          { name: '大蒜拍碎切粒 + 鲜姜细丝', amount: 20, unit: 'g' },
        ],
      },
      {
        category: '瘦肉丝嫩滑锁水浆',
        items: [
          { name: '生抽 8ml + 老抽 2ml + 料酒 8ml + 清水 15ml（打水嫩肉！）', amount: 33, unit: 'ml' },
          { name: '红薯淀粉/玉米淀粉 8g + 食用油 10ml（封浆不粘锅）', amount: 18, unit: 'g' },
        ],
      },
      {
        category: '出锅呛香调料',
        items: [
          { name: '头抽生抽 12ml + 蚝油 6g + 盐 2g + 极少许白糖 1.5g + 锅边陈醋 3滴', amount: 22, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '顺纹切丝 + 打水抓浆',
        title: '肥瘦分切等粗“二粗丝”，瘦肉丝分两次打水抓透再挂薄浆',
        instruction:
          '瘦肉顺肉丝纹理切成2.5mm均匀细丝（炒后不断碎！），另切40g肥肉丝备用。瘦肉丝加生抽、老抽、料酒与15ml清水用力抓揉1分钟至水分被肉纤彻底“吃”进去发黏（俗称打水，是肉丝嫩爆汁的头号秘密！），再加8g淀粉抓匀并封10ml油静置5分钟。青椒去蒂去籽斜切等粗细丝。',
        heatLevel: '精细刀工 + 打水抓浆',
        durationMinutes: 12,
        visualCue: '肉丝光润饱满无游离水分，青椒丝粗细与肉丝高度统一。',
        chefTip: '打入15ml清水让肉丝喝饱水再用淀粉封住，炒完嫩过牛柳！',
      },
      {
        stepNumber: 2,
        phase: '干锅压盐煸出脆香虎皮椒丝',
        title: '热锅不放油先煸青椒丝加1g盐，出焦虎皮斑立刻盛出',
        instruction:
          '铁锅大火烧热不放油，倒入青椒丝撒1g细盐，大火按压翻炒约50秒至表层水分收干、局部微起焦香虎皮斑且散发浓郁椒香，立刻盛出备用（既去生青味又提前入底味还保持极脆！）。',
        heatLevel: '无油干煸 · 210°C',
        durationMinutes: 1,
        visualCue: '青椒丝翠绿微焦、脆挺不软塌。',
        chefTip: '青椒和肉丝分开初加工，绝不会出现“辣椒生脆肉老了”或“肉嫩辣椒烂了”的悲剧！',
      },
      {
        stepNumber: 3,
        phase: '煸出纯猪油滑散瘦肉丝',
        title: '小火煸出40g肥肉丝纯猪油，转中火滑散瘦肉丝至八成熟盛出',
        instruction:
          '锅内放少许底油，中小火将40g肥肉丝煸至金黄吐出满锅醇香鲜猪油（留酥脆油渣在锅更香！）；放入姜丝蒜粒爆香，转中大火滑入浆好的瘦肉丝迅速划散约30秒至全部变色散开（八成熟！）！',
        heatLevel: '中大火滑散 · 185°C',
        durationMinutes: 2,
        visualCue: '肉丝根根分明油亮弹嫩，肥油渣酥香诱人。',
        chefTip: '用肥肉现熬出的鲜猪油炒肉丝，香气比植物油暴涨三倍！',
      },
      {
        stepNumber: 4,
        phase: '猛火15秒合体呛出殿堂锅气',
        title: '虎皮青椒回锅，沿滚烫锅边淋生抽蚝油与3滴陈醋急颠出锅',
        instruction:
          '拧至最大火力倒入虎皮青椒丝，沿滚烫空锅壁淋入12ml生抽、6g蚝油、1.5g白糖与3滴陈醋（3滴醋吃不出酸味却能把肉香与椒香瞬间推向顶点！），大火疯狂翻抛15秒即可出锅，趁滚烫盖在雪白热米饭上封神！',
        heatLevel: '最大猛火合炒 · 225°C · 15秒',
        durationMinutes: 1,
        visualCue: '琥珀嫩肉丝与翠绿虎皮椒丝根根分明、干爽亮油，盘底无一滴浑汤！',
        chefTip: '记住这3滴锅边“隐形醋”，所有中餐爆炒小炒瞬间多出一层大师级复合回香！',
      },
    ],
    homeAdaptation: {
      equipment: '家用熟铁锅6分钟闪电封神，堪称全馆最高频复刻的日常餐桌之王！',
      substitutions: [
        '怕肥肉者可直接用“15ml现成熟猪油 + 15ml菜籽油”代替现煸肥肉丝。',
      ],
      platingGuide: '素白圆盘堆叠成小山，旁边一定配一碗热气腾腾的东北大米饭！',
    },
    tags: ['全网爆火复刻王', '6分钟神级下饭菜', '3滴锅边醋秘籍', '中餐底线测试'],
  },
]

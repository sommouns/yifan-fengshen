import { Dish } from '../types/culinary'

export const DISHES_S1_PART2: Dish[] = [
  {
    id: 's1-10',
    name: '燕窝芙蓉猪脑羹 & 古法卤水脑花',
    englishName: 'Master Double Pork Brain: Bird’s Nest Custard & Spiced Braised Brain',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 大小厨 1V1 四川食材「脑花」巅峰对决',
    chefId: 'shao-delong',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '经典名作',
    difficulty: '大师挑战',
    prepTimeMinutes: 45,
    cookTimeMinutes: 40,
    baseServings: 2,
    image: '/images/dishes/s1-10-braised-brain.jpg',
    tagline: '61岁首批米其林泰斗的极致细工：竹签挑净每根血筋，一菜两吃典范',
    story:
      '第2期1V1“脑花”主题战成为第一季最高能的新老碰撞。61岁的粤川名厨邵德龙（红棉行政总厨）展现老派大师风范：用竹签一丝不苟剔净猪脑筋膜彻底去腥，一半入秘制卤水低温慢浸配清脆白芦笋与辣椒蒜醋；另一半与顶级老鸡清汤、蛋白打茸蒸成洁白芙蓉羹，顶覆燕窝与龙虾红油，优雅至极。',
    flavorProfile: { umami: 5, aroma: 4, spicy: 2, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '猪脑处理得一丝腥味都没有，芙蓉羹嫩如白玉，卤水脑花温润绵密，这是几十年扎实基本功沉淀出来的沉稳大师味。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '搭配白芦笋的爽脆和蒜醋的酸度，完美中和了脑花的高胆固醇厚重感，高级粤菜思维展现得淋漓尽致。',
      },
    ],
    ingredients: [
      {
        category: '主料与极致去腥',
        items: [
          { name: '极新鲜完整猪脑花', amount: 2, unit: '副', note: '约200g，色粉红有弹性' },
          { name: '花雕酒 + 葱姜汁', amount: 30, unit: 'ml', note: '去腥腌浸' },
        ],
      },
      {
        category: '一吃：燕窝芙蓉脑花羹',
        items: [
          { name: '新鲜鸡蛋清', amount: 90, unit: 'g', note: '约3个蛋清' },
          { name: '澄清浓鸡汤（冷却）', amount: 150, unit: 'ml' },
          { name: '即食炖燕窝（或银耳羹平替）', amount: 30, unit: 'g' },
          { name: '红油 / 龙虾辣椒油', amount: 5, unit: 'ml', note: '提色提香点睛' },
        ],
      },
      {
        category: '二吃：古法卤水脑花配白芦笋',
        items: [
          { name: '广式白卤水（高汤400ml+八角1+桂皮3g+香叶2+沙姜5g+花雕20ml+盐6g）', amount: 450, unit: 'ml' },
          { name: '去皮白芦笋（或青芦笋嫩尖）', amount: 80, unit: 'g', note: '焯熟配爽脆口感' },
          { name: '蒜蓉红椒米醋汁（米醋15ml+蒜泥5g+红椒碎5g+糖3g）', amount: 25, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '竹签挑筋膜',
        title: '温水浸软后用竹签卷挑血筋，做到零腥味',
        instruction:
          '将猪脑轻泡在加了少许盐的微温水中5分钟使表面薄膜微微松弛。取一根细竹签，轻轻挑起表面透明薄膜一角，像卷意大利面一样顺势转动竹签，将所有红色血丝与薄膜完整剥离干净，再入葱姜花雕水轻泡10分钟吸干。',
        heatLevel: '细工预处理',
        durationMinutes: 15,
        visualCue: '猪脑洁白微粉，表面无一丝红血筋，触手嫩如内酯豆腐。',
        chefTip: '脑花腥味的99%全来自表层血筋！耐心挑净这一步，就已经成功了一大半。',
      },
      {
        stepNumber: 2,
        phase: '二吃：85°C低温卤浸',
        title: '香料卤水熬香关小火，微温浸熟半份脑花',
        instruction:
          '将卤水香料与高汤小火煮20分钟出香过滤，维持85°C不沸状态，轻柔滑入一副完整猪脑，微火慢浸12分钟至刚好定型熟透，关火在卤水中继续浸泡10分钟吸味。白芦笋去老皮入微盐微糖水中焯3分钟保持脆嫩。',
        heatLevel: '微火慢浸 · 85°C',
        durationMinutes: 22,
        visualCue: '卤脑花形态饱满完整不碎裂，内部呈鹅肝般的慕斯绵密质地。',
        chefTip: '千万不要大火翻滚卤煮，沸腾水花会把脑花瞬间打散成渣。',
      },
      {
        stepNumber: 3,
        phase: '一吃：制燕窝芙蓉羹',
        title: '熟脑花过筛成细腻乳浆，合蛋白鸡汤小火蒸8分钟',
        instruction:
          '将另一副猪脑隔水蒸8分钟定型后，用极细滤网压成顺滑无颗粒的脑花泥。与冷却的150ml鸡汤、90g蛋清与1.5g盐轻轻搅匀（切忌打出气泡），再次过筛倒入两只温热细瓷盅，盖耐高温保鲜膜扎3个小孔，水开后转最小火隔水慢蒸8-9分钟至中心微微颤动。',
        heatLevel: '微火隔水慢蒸 · 92°C',
        durationMinutes: 17,
        visualCue: '表面镜面般雪白光滑零蜂窝，轻晃如凝脂芙蓉般颤巍巍。',
        chefTip: '蛋清液务必过两次细筛并用厨房纸吸掉表面气泡，这是蒸出“零气孔镜面芙蓉”的绝对秘诀。',
      },
      {
        stepNumber: 4,
        phase: '双吃呈盘',
        title: '燕窝红油点睛芙蓉羹，白芦笋蒜醋衬卤脑花',
        instruction:
          '芙蓉脑花羹出锅后趁热放上一勺晶莹炖燕窝，沿边滴入3滴红亮龙虾辣椒油提鲜破腻；另一侧摆上清爽翠白芦笋与切片卤水脑花，淋上一勺开胃蒜蓉辣椒醋汁即完成大师级双吃。',
        heatLevel: '温热双呈',
        durationMinutes: 3,
        visualCue: '一碗素雅温润、一盘清冽鲜香，传统老派与当代审美完美兼得。',
        chefTip: '食用顺序建议先品温润细腻的芙蓉羹，再吃微酸解腻的卤水脑花配脆芦笋。',
      },
    ],
    homeAdaptation: {
      equipment: '家用蒸锅 + 细密面粉筛即可完成芙蓉羹，普通小汤锅就能控温卤浸。',
      substitutions: [
        '燕窝可无缝替换为“冰糖雪蛤”或“软糯银耳羹”，龙虾油可用虾头煸出的红油替代。',
        '若不敢尝试猪脑，将主料替换为“内酯豆腐+蟹黄/鹅肝”套用同款芙蓉工艺同样惊艳！',
      ],
      platingGuide: '采用长形黑岩板一左一右双器皿呈现，左侧白瓷小盅盛芙蓉羹，右侧浅碟码芦笋与卤脑花。',
    },
    tags: ['第2期脑花对决', '一菜两吃', '老派极致细工', '粤川大师'],
    duelId: 'duel-s1-brain',
  },
  {
    id: 's1-11',
    name: '麻辣脑花天妇罗配分子脑花蒸蛋',
    englishName: 'Crispy Mala Brain Tempura & Velvety Sichuan Custard',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 大小厨 1V1「脑花」对决（小厨胜出！）',
    chefId: 'ran-shao',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '对决胜出',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-11-tempura-brain.jpg',
    tagline: '23岁00后燃少逆袭61岁泰斗！以日料白子思维颠覆四川脑花',
    story:
      '面对德高望重的米其林前辈邵德龙，23岁黑珍珠主厨燃少（叶林辉）毫不怯场，大胆把猪脑类比为顶级日料“鳕鱼白子”与“嫩豆腐”，一半裹极薄冰水天妇罗面衣快炸出外酥里爆浆的麻辣天妇罗，另一半融合鲜牛奶与蛋白蒸制出极致顺滑的川味脑花蒸蛋，凭借破局创意险胜晋级！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 4, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '咬破天妇罗那一瞬间，外层酥脆如蕾丝，里面像热融的奶酪一样爆开，紧接着川味麻辣雪粉袭来，太有年轻主厨的冲击力了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '把脑花当成白子去炸天妇罗思路极佳，牛奶蒸蛋的质地也非常柔滑，在酥脆与绵密之间做出了令人兴奋的对比。',
      },
    ],
    ingredients: [
      {
        category: '主料预处理',
        items: [
          { name: '鲜猪脑花（挑净血筋）', amount: 2, unit: '副', note: '1副做天妇罗，1副做蒸蛋' },
          { name: '冰镇花雕葱姜水', amount: 40, unit: 'ml' },
        ],
      },
      {
        category: '麻辣天妇罗面糊与撒粉',
        items: [
          { name: '低筋面粉', amount: 50, unit: 'g', note: '提前冷冻15分钟防起筋' },
          { name: '玉米淀粉', amount: 20, unit: 'g' },
          { name: '冰镇苏打水（或冰啤酒）', amount: 95, unit: 'ml', note: '气泡让脆壳轻如蝉翼' },
          { name: '泡打粉', amount: 1.5, unit: 'g' },
          { name: '川式麻辣蘸粉（二荆条粉+汉源花椒粉+孜然+盐+花生碎）', amount: 12, unit: 'g' },
          { name: '紫苏叶（垫炸增清香）', amount: 4, unit: '片' },
        ],
      },
      {
        category: '牛奶脑花蒸蛋',
        items: [
          { name: '全脂鲜牛奶', amount: 80, unit: 'ml', note: '极致去腥增奶香' },
          { name: '鸡蛋', amount: 2, unit: '个', note: '全蛋加高汤顺滑' },
          { name: '鸡高汤', amount: 80, unit: 'ml' },
          { name: '川味红油与酥炸红葱碎', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '去筋预蒸定型',
        title: '挑净血筋并切块预蒸3分钟，防止下锅散花',
        instruction:
          '按竹签法剔净两副脑花的血筋，用葱姜花雕水轻浸10分钟去腥。取一副猪脑切成麻将大小方块，撒极少许盐与白胡椒，入蒸锅中火预蒸3分钟至表层略凝固（便于夹取裹浆），吸干表面水汽；另一副直接压成细蓉备用。',
        heatLevel: '中火预蒸3分钟',
        durationMinutes: 12,
        visualCue: '脑花方块边缘成型不瘫软，内部仍极度娇嫩。',
        chefTip: '先微蒸3分钟定型，家庭炸脑花绝不爆油也不会夹碎。',
      },
      {
        stepNumber: 2,
        phase: '牛奶脑花蒸蛋',
        title: '牛奶中和膻气，细筛蒸出布丁质感川味蛋羹',
        instruction:
          '将另一副脑花蓉与80ml鲜牛奶、80ml鸡高汤、2个打散的鸡蛋及2g盐拌匀，过两次细筛倒入耐热小杯，封保鲜膜扎孔，小火水开后蒸9分钟。出锅淋1勺川式红油、数滴香醋与酥脆炸葱碎。',
        heatLevel: '小火慢蒸 · 92°C',
        durationMinutes: 10,
        visualCue: '蛋羹如丝绒奶冻般顺滑，红油酥葱带来鲜明视觉与口感反差。',
        chefTip: '牛奶中的酪蛋白是天然去腥剂，还能让脑花蒸蛋散发高级白子奶香！',
      },
      {
        stepNumber: 3,
        phase: '冰气泡天妇罗挂糊',
        title: '冰粉兑冰苏打水轻拌三下，保留疙瘩面糊更酥脆',
        instruction:
          '将冷冻过的低筋粉、玉米淀粉、泡打粉混匀，倒入冰镇苏打水，用筷子像画“Z”字一样轻轻搅3-4下即可（保留少许小面疙瘩，千万不要搅匀起筋！）。油锅烧至175°C。',
        heatLevel: '油温预热 · 175°C',
        durationMinutes: 3,
        visualCue: '面糊清稀带气泡，滴一滴入油能立刻浮起开花。',
        chefTip: '冰面粉+冰苏打水+不过度搅拌=米其林日料级薄脆蕾丝天妇罗外壳！',
      },
      {
        stepNumber: 4,
        phase: '高温快炸撒麻辣雪',
        title: '紫苏叶托脑花块快炸90秒，趁热滚满麻辣香粉',
        instruction:
          '脑花块先薄扑一层干淀粉，轻夹入天妇罗面糊中滚一圈（可单面贴一片紫苏叶），立刻投入175°C热油中炸约90秒至外壳金黄酥脆、迅速捞出控油。趁外壳滚烫均匀筛撒川式麻辣香粉，与温热的脑花蒸蛋一同呈盘。',
        heatLevel: '高油温快炸 · 175°C',
        durationMinutes: 3,
        visualCue: '金黄脆衣蓬松起花，咬下“咔嚓”一声后内芯奶油般热流爆浆。',
        chefTip: '天妇罗出锅后3分钟内酥度达到巅峰，务必第一时间趁热入口！',
      },
    ],
    homeAdaptation: {
      equipment: '小深奶锅油炸仅需300ml油即可完成，零浪费；搭配蒸锅15分钟双品齐出。',
      substitutions: [
        '不吃猪脑的朋友，将主料换成“厚切嫩豆腐块”或“鳕鱼白子/牡蛎”，就是神级麻辣脆炸嫩豆腐！',
        '麻辣撒粉可直接用川味烧烤干碟+少许现磨花椒粉混合。',
      ],
      platingGuide: '黑色细砂石盘垫一张吸油和纸，码放两枚蕾丝天妇罗，一侧配暗釉小盅蒸蛋，年轻先锋感拉满。',
    },
    tags: ['第2期对决胜出', '00后破局创意', '外酥爆浆', '日川跨界'],
    duelId: 'duel-s1-brain',
  },
  {
    id: 's1-12',
    name: '古法慢炖醇香牛肋条',
    englishName: 'Heritage Slow-Braised Lacquered Beef Short Rib',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 大小厨 1V1「牛肉」巅峰对决',
    chefId: 'dong-jiaqi',
    faction: '大厨',
    cuisine: '本帮菜',
    verdict: '对决胜出',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 130,
    baseServings: 2,
    image: '/images/dishes/s1-12-braised-beef.jpg',
    tagline: '深耕牛肉二十载的定海神针，慢火收胶把牛肋条醇香推向顶峰',
    story:
      '从十八九岁便与牛肉朝夕相处的资深行政总厨董嘉琪，在第2期“牛肉”1V1对决中面对分子料理的炫技冲击，选择回归最硬核的传统慢炖之道：精选肥瘦相间的带筋牛肋条，两段焦糖化美拉德煎封，辅以陈皮、山楂与红酒黄酒双酒慢煨两小时，最终大火收汁成镜面琥珀釉，一筷即散、胶质粘唇。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '牛肉最怕炖散了没嚼头、或者没炖透咬不动，他的火候刚好停在筋膜全化、肉纤仍润的黄金节点，浓香醇厚无懈可击。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '香料用量极其克制，没有盖住牛肉本身的脂香与甜味，收汁光泽度和咸甜平衡达到了教科书水准。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '带筋膜雪花牛肋条（切5cm大方块）', amount: 650, unit: 'g', note: '选肥瘦3:7带薄筋者最佳' },
          { name: '白萝卜（或小樱桃萝卜配盘）', amount: 180, unit: 'g' },
        ],
      },
      {
        category: '克制香料与双酒汁',
        items: [
          { name: '京葱段 + 拍裂老姜', amount: 60, unit: 'g' },
          { name: '红葱头（对半切）', amount: 40, unit: 'g' },
          { name: '广式柱侯酱（或黄豆酱）', amount: 20, unit: 'g', note: '赋予深邃酱香' },
          { name: '花雕黄酒', amount: 60, unit: 'ml' },
          { name: '干红葡萄酒（去腻软肉）', amount: 50, unit: 'ml' },
          { name: '生抽 30ml + 老抽 10ml', amount: 40, unit: 'ml' },
          { name: '黄冰糖', amount: 22, unit: 'g' },
          { name: '香料包（八角1颗+桂皮1小段+陈皮3g+干山楂2片+香叶1片）', amount: 1, unit: '份' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '冷水排血不焯柴',
        title: '冷盐水浸泡排净血水，彻底擦干准备美拉德煎香',
        instruction:
          '牛肋条切5cm大块（炖后会缩水约25%），用淡盐冷水浸泡30分钟彻底泡出血水后沥干，再用厨房纸彻底拍干表面水分。用煎封法代替沸水猛焯，可完整锁住牛肉鲜味。',
        heatLevel: '冷水浸泡',
        durationMinutes: 30,
        visualCue: '牛肉表面干爽呈鲜红色，无血水渗出。',
        chefTip: '切块千万别切太小！5cm大块才能在两小时慢炖中留住饱满肉汁。',
      },
      {
        stepNumber: 2,
        phase: '高火焦香煎封',
        title: '热锅少油煎至四面金褐，逼出牛油炒透柱侯酱',
        instruction:
          '厚底铸铁锅大火烧热放10ml油，分批将牛肋条四面各煎1分30秒至呈深棕色焦壳，盛出备用。用锅内逼出的牛油转中小火煸香京葱、姜片与红葱头，放入20g柱侯酱小火炒出浓郁豉香。',
        heatLevel: '大火煎封 + 中小火炒酱',
        durationMinutes: 8,
        visualCue: '牛肉块表面焦香诱人，锅底产生珍贵的褐色焦糖风味物质。',
        chefTip: '牛肉必须分批下锅留出空隙，一股脑全倒进去会瞬间出水变成“煮肉”。',
      },
      {
        stepNumber: 3,
        phase: '双酒烹香文火慢煨',
        title: '花雕与干红齐下刮焦底，加滚水小火慢炖100分钟',
        instruction:
          '牛肋条回锅，沿锅边烹入花雕酒与干红葡萄酒，用木铲刮起锅底所有焦香物质；调入生抽、老抽、黄冰糖与香料包，冲入刚好没过牛肉的滚开水（约750ml，切忌加冷水使肉骤缩！）。水开撇浮沫后盖严锅盖，转最小火慢煨100分钟。',
        heatLevel: '极小火微沸慢煨 · 95°C',
        durationMinutes: 100,
        visualCue: '汤面仅保持温和冒小泡，满屋醇厚肉香与微醺酒香。',
        chefTip: '加入2片干山楂能依靠天然果酸加速牛肉筋膜软化，同时解油腻，但切忌多放发酸。',
      },
      {
        stepNumber: 4,
        phase: '添萝卜大火收胶',
        title: '捞净香料残渣，收汁至镜面琥珀釉紧紧包裹肉块',
        instruction:
          '炖满100分钟后，用筷子轻扎牛肋条能毫无阻力穿透，此时挑出全部葱姜与香料包，放入滚刀白萝卜块继续小火焖20分钟。最后转中大火不停用勺子舀汁反复浇淋肉面，收汁至浓稠发亮、每块肉如涂琥珀漆面即可关火。',
        heatLevel: '中大火浇汁收亮 · 110°C',
        durationMinutes: 25,
        visualCue: '酱汁浓稠挂勺如镜面，牛肋条胶质颤动、一抿即化。',
        chefTip: '收汁最后3分钟一定要紧盯锅底勤晃锅，富含胶原蛋白的浓汁非常容易糊底。',
      },
    ],
    homeAdaptation: {
      equipment: '厚底铸铁炖锅（如 Staub/LC）或普通砂锅最佳；赶时间可用电压力锅压32分钟后再倒回炒锅大火收汁。',
      substitutions: [
        '牛肋条可替换为“牛腩（坑腩）”或“带骨牛小排”。',
        '家中无干红葡萄酒，直接全部用花雕酒/黄酒替代同样醇香。',
      ],
      platingGuide: '取温热粗陶深盘，两块琥珀牛肋条居中叠加，旁衬透亮吸汁的白萝卜块与极细嫩葱丝，留一勺浓汁浇淋米饭绝配！',
    },
    tags: ['第2期牛肉对决', '一锅炖封神', '拌饭核武器', '家庭必学硬菜'],
    duelId: 'duel-s1-beef',
  },
  {
    id: 's1-13',
    name: '外婆红烧肉配溏心酱蛋',
    englishName: 'Grandma’s Shanghai Red-Braised Pork Belly with Jammy Soy Egg',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 · 帅大厨镇店封神代表作（线下排队长龙）',
    chefId: 'shuai-xiaojian',
    faction: '大厨',
    cuisine: '本帮菜',
    verdict: '经典名作',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 90,
    baseServings: 2,
    image: '/images/dishes/s1-13-hongshaorou.jpg',
    tagline: '帅晓剑最催泪的精致家常C位：琥珀凝脂不腻口，戳破溏心酱蛋幸福封神',
    story:
      '被誉为上海精致家常味标杆的帅晓剑，把这道看似人人都会的“外婆红烧肉”做到了令人落泪的高度。秘诀在于只取肋排部位的五花三层精品肉，全程不加一滴水全靠优质花雕慢烧，最后搭配单独6分半煮制的流心溏心酱蛋，肥肉入口即化如鹅肝，酱汁裹饭一绝。',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '咬下去肥肉完全没有油腻感，像在吃温热的焦糖脂玉，加上这颗溏心蛋流出来的蛋黄拌着浓油赤酱，真的有家的温度！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '浓油赤酱却甜而不齁，皮弹肉糯，色泽红亮得像红宝石一样，这就是顶级本帮菜的功力。',
      },
    ],
    ingredients: [
      {
        category: '精品五花肉',
        items: [
          { name: '带皮下五花肉（三肥两瘦）', amount: 600, unit: 'g', note: '切3.5cm规整麻将大方块' },
          { name: '可生食大鸡蛋', amount: 3, unit: '个', note: '制作6分30秒溏心酱蛋' },
          { name: '上海青 / 菜心', amount: 120, unit: 'g', note: '焯水围边解腻' },
        ],
      },
      {
        category: '本帮浓油赤酱底',
        items: [
          { name: '五年陈酿花雕酒', amount: 250, unit: 'ml', note: '以酒代水去腻增醇的核心' },
          { name: '开水', amount: 200, unit: 'ml' },
          { name: '头抽生抽', amount: 35, unit: 'ml' },
          { name: '广式草菇老抽', amount: 12, unit: 'ml', note: '赋予红宝石光泽' },
          { name: '黄冰糖（分两次用）', amount: 45, unit: 'g', note: '25g炖煮 + 20g最后亮色' },
          { name: '大葱打结 + 姜片', amount: 40, unit: 'g' },
          { name: '八角 1 颗 + 桂皮 1 小指节', amount: 1, unit: '份', note: '香料极简不抢肉香' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '烫皮去腥与干煸逼油',
        title: '炙皮洗净切大方块，干锅慢煸出多余猪油',
        instruction:
          '五花肉带皮面在烧热的干铁锅上烫炙30秒去猪毛腥味，温水刮净切3.5cm大方块，冷水下锅加葱姜料酒煮沸2分钟焯水捞出温水洗净。擦干水分后入无油热锅，中小火耐心煸炒6分钟，逼出约30ml多余猪油（倒出留用炒菜），至肉块表面微黄微卷。',
        heatLevel: '中小火干煸逼油 · 150°C',
        durationMinutes: 12,
        visualCue: '五花肉肥层略微透明收缩，四面金黄，锅底析出清澈猪油。',
        chefTip: '“多煸6分钟油”就是帅大厨红烧肉吃三块都不觉油腻的头号秘密！',
      },
      {
        stepNumber: 2,
        phase: '全酒慢烧',
        title: '250ml花雕齐下激香，极小火焖烧65分钟',
        instruction:
          '锅内留五花肉，下葱结、姜片、八角、桂皮炒香，倒入250ml花雕酒、200ml开水、生抽、老抽与25g黄冰糖。大火煮沸撇去表面浮沫与浮油，加盖转极小火慢炖65分钟至筷子可轻松插透猪皮。',
        heatLevel: '极小火慢烧 · 95°C',
        durationMinutes: 65,
        visualCue: '汤汁红亮香醇，肉块完整挺括不散架，猪皮软糯弹滑。',
        chefTip: '用大量花雕酒炖煮，酒精挥发后留下浓郁米酯香，且能彻底分解脂肪厚重感。',
      },
      {
        stepNumber: 3,
        phase: '精准6分30秒溏心蛋',
        title: '沸水精准计时煮蛋，剥壳入浓汁轻泡上色',
        instruction:
          '另起小锅宽水完全沸腾后，将室温鸡蛋轻放入水，精准计时6分30秒立刻捞出浸入冰水中彻底冰镇5分钟，剥壳即得完美流心溏心蛋。炖肉出锅前5分钟取1大勺红烧肉原汤稍微放温，将剥好的蛋浸泡15分钟（或最后1分钟入肉锅滚裹浓汁，切勿久煮把蛋黄煮老！）。',
        heatLevel: '沸水精准6分30秒',
        durationMinutes: 12,
        visualCue: '鸡蛋表面挂满琥珀酱色，切开内芯如橙红熔岩缓缓流动。',
        chefTip: '溏心蛋绝对不能放进锅里跟着炖！只需用温热的红烧浓汁滚裹挂色即可。',
      },
      {
        stepNumber: 4,
        phase: '二段冰糖收亮',
        title: '挑净香料加20g冰糖大火翻滚收出“玻璃红亮釉”',
        instruction:
          '挑净锅内葱姜香料，撇清表面多余明油，投入剩余20g黄冰糖，转中大火不停轻晃锅身并用勺子舀汁浇淋肉皮。待汤汁变得浓稠起大金泡、稳稳挂住每块肉面呈红宝石镜面质感时，立刻关火装盘，放上对半切开的溏心酱蛋与翠绿菜心。',
        heatLevel: '中大火收亮 · 115°C',
        durationMinutes: 8,
        visualCue: '肉块红亮照人，轻碰颤巍巍，盘底只有一薄层稠亮挂壁浓汁。',
        chefTip: '最后阶段放冰糖收汁被称为“挂冰糖亮衣”，比一开始炒糖色更安全零发苦，色泽反而更透亮！',
      },
    ],
    homeAdaptation: {
      equipment: '家用炒锅或铸铁炖锅均可轻松一次成功，堪称零失败宴客神菜。',
      substitutions: [
        '没有五年花雕，用普通塔牌/古越龙山加饭黄酒即可；忌酒者可用300ml清水+50ml苹果汁替代。',
        '不喜溏心蛋可将煮蛋时间改为8分钟，做成半凝固沙心酱蛋。',
      ],
      platingGuide: '纯白深盘居中叠成金字塔状，顶部半枚溏心酱蛋流心面向镜头，翡翠菜心环绕半圈，视觉绝美。',
    },
    tags: ['帅大厨镇店招牌', '本帮浓油赤酱', '溏心酱蛋绝配', '零失败复刻'],
  },
  {
    id: 's1-14',
    name: '油泼东星斑（人生料理）',
    englishName: 'Sizzling Hot-Oil Splashed Leopard Coral Grouper',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 · 亚军杨艳彬「人生料理」命题代表作',
    chefId: 'yang-yanbin',
    faction: '大厨',
    cuisine: '闽菜',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    baseServings: 2,
    image: '/images/dishes/s1-14-oil-grouper.jpg',
    tagline: '闽菜超新星杨艳彬的极致减法：九成火候蒸至离骨，双温热油激出山海至鲜',
    story:
      '作为第一季亚军与米其林年轻厨师奖得主，杨艳彬在“人生料理”环节化繁为简，致敬闽粤海鲜至高境界：精选一斤半鲜活东星斑起双飞厚片，精准蒸至中心8分半熟，铺上手工极细三丝与少许川式二荆条碎，用花生油与葱油混合激出滚烫香气，将闽菜清鲜与巴蜀灵动融为一体。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 1, rich: 3 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '海鲜蒸到这个火候太难得了！鱼肉紧实弹牙又带着玻璃般的透明光泽，最后那一勺油温拿捏得恰如其分，鲜味直冲天灵盖。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '看似清蒸鱼，但他在豉油里暗藏了香菇与昆布鲜度，再借川味油泼的微辣提神，层次极为优雅。',
      },
    ],
    ingredients: [
      {
        category: '顶级鲜鱼',
        items: [
          { name: '鲜活东星斑（或老虎斑）', amount: 650, unit: 'g', note: '宰杀洗净彻底刮净腹内血线' },
          { name: '大葱白、嫩姜、红灯笼椒', amount: 45, unit: 'g', note: '均切头发丝般极细长丝，冰水泡卷' },
          { name: '香菜嫩梗', amount: 10, unit: 'g' },
        ],
      },
      {
        category: '自熬白灼鱼露汁与泼油',
        items: [
          { name: '土榨纯花生油', amount: 45, unit: 'ml' },
          { name: '自炼青葱油', amount: 15, unit: 'ml' },
          { name: '头抽生抽', amount: 30, unit: 'ml' },
          { name: '美极鲜味汁（或鱼露）', amount: 5, unit: 'ml' },
          { name: '纯净水 + 香菜根 + 洋葱丝 + 冰糖6g', amount: 60, unit: 'ml', note: '煮沸滤出蔬菜鲜豉油' },
          { name: '干二荆条细丝（极少许点睛）', amount: 2, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '净鱼起肉不留腥',
        title: '彻底清理贴骨血线，起大片厚柳或蝴蝶开背',
        instruction:
          '用牙刷彻底刷净鱼肚内黑色贴骨血线与腹膜（鱼腥味头号来源）。可选择将鱼身沿脊骨两侧起出完整带皮大鱼排，切成4cm宽厚块（易熟均匀），盘底架两根筷子或垫葱段架空鱼身以利蒸汽循环。',
        heatLevel: '常温精加工',
        durationMinutes: 10,
        visualCue: '鱼皮珊瑚红鲜亮，鱼肉雪白无一丝血污。',
        chefTip: '盘底垫葱段架空鱼身，能避免底部浸在冷凝水里变得湿软腥气。',
      },
      {
        stepNumber: 2,
        phase: '蔬菜鲜豉油提前熬',
        title: '蔬菜香料与头抽微煮3分钟，滤出清甜鲜汁',
        instruction:
          '小锅将60ml清水、香菜根、几片洋葱丝、姜片与6g冰糖小火煮3分钟出香，滤除渣滓后趁热兑入30ml头抽与5ml鱼露拌匀，保温备用。',
        heatLevel: '小火微煮 · 90°C',
        durationMinutes: 4,
        visualCue: '豉油呈透亮茶琥珀色，咸度柔和回甜不死咸。',
        chefTip: '绝不要直接倒超市原瓶蒸鱼豉油！自熬蔬菜甜底能让鲜味立体三倍。',
      },
      {
        stepNumber: 3,
        phase: '极猛大火精准蒸鱼',
        title: '水彻底滚沸大汽上锅，大火猛蒸5分30秒立刻撤离',
        instruction:
          '蒸锅加足宽水开最大火至蒸汽汹涌冲出，放入东星斑鱼排，加盖全程最大火精准蒸5分30秒（若是整鱼650g则蒸7分30秒）。时间一到立刻揭盖取出，迅速倒掉盘中所有腥味蒸鱼水，移入预热好的温热长瓷盘！',
        heatLevel: '猛火足汽 · 100°C',
        durationMinutes: 6,
        visualCue: '鱼肉刚刚泛白离骨、中心骨缝尚带极淡一丝粉润（余温恰达十成熟）。',
        chefTip: '蒸出的盘底水极腥，务必全部倒干净再换温盘装盘！',
      },
      {
        stepNumber: 4,
        phase: '三丝铺顶热油封神',
        title: '堆叠冰镇三丝，210°C花生葱油一勺泼透',
        instruction:
          '将冰水沥干卷曲的葱丝、姜丝、红椒丝与极少许干二荆条丝高高堆在鱼身正中。小锅将45ml花生油与15ml葱油烧至刚冒细青烟（约210°C），均匀缓慢地浇淋在三丝与鱼皮上听见清脆“滋啦”声；最后沿鱼身四周缓缓淋入温热的自制鱼露汁（切忌直接浇在鱼皮上冲掉油香）。',
        heatLevel: '热油泼香 · 210°C',
        durationMinutes: 2,
        visualCue: '鱼皮紧致红亮泛金光，葱丝瞬间激香微卷，肉质弹嫩似蒜瓣。',
        chefTip: '顺序万不可错：先泼热油锁住鱼皮香气，再沿盘边淋温热豉油！',
      },
    ],
    homeAdaptation: {
      equipment: '家用大口径不锈钢蒸锅，确保炉灶开至最大火力蒸汽充足。',
      substitutions: [
        '日常家庭复刻可用1斤左右的鲜活海鲈鱼、多宝鱼或桂鱼完美替代，按重量微调蒸制时间（每多100g增加45秒）。',
      ],
      platingGuide: '选修长优雅的纯白椭圆鱼盘，鱼块错落舒展排列，三丝堆成轻盈云朵状。',
    },
    tags: ['人生料理', '海鲜天花板', '十分钟宴客菜', '闽川融汇'],
  },
  {
    id: 's1-15',
    name: '烧椒酸汤鲈鱼',
    englishName: 'Charred Green-Chili Tangy Broth Sea Bass',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 · 团队「酸味对决」高分代表作（曾怀君 × 黎子安）',
    chefId: 'zeng-huaijun',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '对决胜出',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s1-15-pepper-bass.jpg',
    tagline: '首位米其林川菜女主厨与亚洲50强名厨联手：烟熏烧椒撞出清冽发酵金汤',
    story:
      '团队“酸”味型命题战中，成都宋·川菜主厨曾怀君联手香港名厨黎子安、周欢共同打造出这道高分封神菜：黎子安以法餐手法精准起片嫩滑海鲈鱼，曾怀君则将青二荆条明火烤至虎皮焦香剥皮剁酱，融入四川老坛泡仔姜与青柠檬调出清冽明亮的“复合酸辣金汤”，一扫传统酸菜鱼的厚重油腻。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 5, rich: 3 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '这碗酸汤层次太惊艳了！泡椒发酵的醇酸、青柠果酸的明亮、还有烧椒的烟熏焦香，三层酸香把鲈鱼托举得无比轻盈。',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '鱼片熟度堪称完美，汤头清爽能直接当汤喝，中餐底蕴和国际视野结合得太舒服了。',
      },
    ],
    ingredients: [
      {
        category: '鲈鱼嫩片',
        items: [
          { name: '鲜活海鲈鱼（或加州鲈鱼）', amount: 600, unit: 'g', note: '鱼骨熬汤，鱼肉片0.4cm蝴蝶片' },
          { name: '鸡蛋清 + 红薯淀粉（浆鱼用）', amount: 25, unit: 'g', note: '蛋清18g + 淀粉7g + 盐2g + 料酒10ml' },
        ],
      },
      {
        category: '烟熏烧椒与复合酸金汤',
        items: [
          { name: '鲜青二荆条辣椒（或青杭椒）', amount: 120, unit: 'g', note: '明火/干锅烤出虎皮黑斑' },
          { name: '四川老坛泡仔姜', amount: 35, unit: 'g', note: '切细丝' },
          { name: '泡黄灯笼椒（或海南黄灯笼辣椒酱）', amount: 25, unit: 'g', note: '赋予明亮金汤色泽与酸辣' },
          { name: '泡酸萝卜（切细粒）', amount: 40, unit: 'g', note: '自然发酵底酸' },
          { name: '青柠汁（出锅点酸）', amount: 10, unit: 'ml' },
          { name: '鲜青藤椒油', amount: 12, unit: 'ml' },
          { name: '猪油 / 菜籽油', amount: 25, unit: 'ml' },
          { name: '白胡椒粉、盐与少许白糖', amount: 6, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '烤制虎皮烧椒',
        title: '干锅压烤青椒至焦黑起泡，剥去焦皮手撕剁碎',
        instruction:
          '青二荆条洗净擦干，直接放在烧热的无油铁锅（或燃气灶烤网）上中火按压炙烤约5分钟，至表皮大面积焦黑起皱并散发浓郁烟熏青椒香。盛入碗中覆保鲜膜焖3分钟回软，搓去大半黑皮，去籽切碎成烧椒酱（保留2根切段装盘）。',
        heatLevel: '无油干烤 · 200°C',
        durationMinutes: 8,
        visualCue: '青椒外焦里软碧绿发亮，充满迷人的炭烤烟熏甜香。',
        chefTip: '烤好后覆保鲜膜焖3分钟，利用蒸汽能轻松搓掉黑皮而不破坏嫩滑椒肉。',
      },
      {
        stepNumber: 2,
        phase: '洗净鱼片上浆',
        title: '顺纹斜片鲈鱼，盐水抓洗去黏液再上蛋清浆',
        instruction:
          '鲈鱼去骨后斜刀片成4mm均匀蝴蝶片。加1g盐与半碗清水抓洗30秒至水发白后捞出彻底挤干水分（去腥且鱼片洁白爽脆）；随后加盐2g、白胡椒粉、料酒抓至发黏起胶，再加蛋清与玉米淀粉抓匀，最后封5ml食用油冷藏备用。',
        heatLevel: '常温抓浆',
        durationMinutes: 8,
        visualCue: '鱼片洁白半透明、表面覆一层薄透晶亮蛋浆。',
        chefTip: '鱼片先抓盐水洗净并挤干，下锅绝不脱浆也不浑汤！',
      },
      {
        stepNumber: 3,
        phase: '熬制琥珀金酸汤',
        title: '煎香鱼骨下泡姜酸萝卜，冲开水滚出金亮鱼汤',
        instruction:
          '热锅下25ml油，将鱼头鱼骨煎黄后盛出备用。底油中小火炒香泡仔姜丝、酸萝卜粒与25g黄灯笼椒酱，下入2/3烧椒碎炒出复合烟熏酸香。将鱼骨回锅冲入750ml滚开水，大火滚煮10分钟至汤色金黄醇厚，滤除鱼骨与粗渣（只留澄清浓郁的金酸汤），调味补盐与2g白糖提鲜。',
        heatLevel: '大火熬汤 · 100°C',
        durationMinutes: 14,
        visualCue: '汤色明亮金黄微带翠意，酸香直击味蕾而不呛喉。',
        chefTip: '过滤汤渣能让成品宛若米其林餐厅般干净清透，喝汤体验翻倍。',
      },
      {
        stepNumber: 4,
        phase: '85°C微火浸滑鱼片',
        title: '将沸未沸时逐片滑入鱼片，40秒卷曲即捞',
        instruction:
          '金酸汤烧开后转极小火保持微沸不翻滚，将上好浆的鲈鱼片逐片抖散滑入汤中，静置15秒待蛋浆凝固后再轻推划散，浸煮约40秒至鱼片全部变白微卷立刻连汤倒入预热大碗。',
        heatLevel: '微沸浸煮 · 88°C',
        durationMinutes: 2,
        visualCue: '鱼片如白玉花瓣般舒展弹嫩，汤清不浑浊。',
        chefTip: '水大开时下鱼片会把浆冲散，务必调小火让汤面温柔托住鱼片！',
      },
      {
        stepNumber: 5,
        phase: '青柠藤椒点睛',
        title: '撒余下鲜烧椒，淋青柠汁与青藤椒油即成',
        instruction:
          '在鱼片表面铺上预留的鲜香烧椒碎，关火挤入10ml鲜青柠汁提亮果酸，最后绕圈淋上12ml冷榨青藤椒油，一阵清新麻香与烟熏酸爽瞬间弥漫全桌！',
        heatLevel: '即刻上桌',
        durationMinutes: 1,
        visualCue: '金汤玉鱼缀以翡翠烧椒，清冽开胃，连汤都能喝干。',
        chefTip: '青柠汁和藤椒油都怕久煮变苦，必须在最末离火后点睛加入！',
      },
    ],
    homeAdaptation: {
      equipment: '家用炒锅即可一锅到底，半小时内就能端出米其林联名水准的升级版酸汤鱼。',
      substitutions: [
        '可用空气炸锅200°C烤青椒8分钟轻松做出同款虎皮烧椒，免熏厨房！',
        '鲈鱼也可换成黑鱼片、龙利鱼柳或鲜活黄辣丁。',
      ],
      platingGuide: '选用大口浅底暖白瓷碗或石钵，让金黄汤汁和雪白鱼片形成高级视觉反差。',
    },
    tags: ['米其林双厨联名', '开胃清冽酸汤', '烧椒灵魂', '连汤喝光'],
  },
  {
    id: 's1-16',
    name: '椒麻小龙虾空气脆卷',
    englishName: 'Numbing-Spicy Crayfish Air-Crisp Cigar Rolls',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 · 餐厅经营战爆款（刘嘉玲赞“一口入魂”）',
    chefId: 'qu-yuyu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 35,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s1-16-crayfish-roll.jpg',
    tagline: '总冠军屈雨瑜经营战杀手锏！薄如蝉翼空气脆筒灌入鲜麻弹牙小龙虾',
    story:
      '第一季总冠军屈雨瑜（宴究生）在餐厅经营战中凭这道创意招牌横扫好评，连飞行嘉宾刘嘉玲品尝后都惊呼“一口入魂”！她将街头霸主小龙虾脱壳切丁，以青花椒与柠檬蛋黄酱调出清鲜微麻的虾肉慕斯馅，灌入烤至轻盈酥碎的春卷空气雪茄筒中，一口下去外壳酥化无痕、内馅鲜麻爆香。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '吃小龙虾居然可以这么优雅又过瘾！脆筒薄得像空气一样在嘴里瞬间碎开，紧接着椒麻和虾肉的弹甜爆出来，满分商业爆款！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '温热脆筒配微凉椒麻虾馅的温度反差处理得极好，青柠与藤椒解去了蛋黄酱的油腻，完成度极高。',
      },
    ],
    ingredients: [
      {
        category: '空气脆筒外壳',
        items: [
          { name: '超薄越南米纸 / 港式方形薄春卷皮', amount: 6, unit: '张', note: '选极薄款越透越酥' },
          { name: '融化无盐黄油', amount: 20, unit: 'g', note: '薄刷增香上色' },
          { name: '蛋清液（封口粘合）', amount: 15, unit: 'g' },
        ],
      },
      {
        category: '椒麻小龙虾内馅',
        items: [
          { name: '新鲜熟剥小龙虾尾肉', amount: 220, unit: 'g', note: '去虾线，一半切颗粒、一半留整尾' },
          { name: '鲜马蹄（或西芹嫩芯）', amount: 35, unit: 'g', note: '切极细碎丁增添清脆感' },
          { name: '青花椒椒麻酱 / 鲜藤椒油', amount: 15, unit: 'ml' },
          { name: '日式美乃滋（蛋黄酱）', amount: 35, unit: 'g' },
          { name: '酸奶油（或无糖浓稠酸奶）', amount: 20, unit: 'g', note: '让酱体轻盈不腻' },
          { name: '青柠汁与青柠皮屑', amount: 8, unit: 'ml' },
          { name: '小米辣极细碎', amount: 5, unit: 'g' },
          { name: '白胡椒粉、海盐与极少许糖', amount: 3, unit: 'g' },
        ],
      },
      {
        category: '精致顶饰',
        items: [
          { name: '鱼子酱或飞鱼籽（增爆珠感）', amount: 10, unit: 'g' },
          { name: '香菜嫩芽 / 细香葱末', amount: 5, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '卷制空心空气脆筒',
        title: '春卷皮卷不锈钢圆柱模具，180°C烘烤8分钟定型酥脆',
        instruction:
          '将极薄春卷皮裁成10×12cm长方形，均匀薄刷一层融化黄油。用干净的细圆管模具（家用可用锡纸卷成直径1.8cm的实心圆筒！）紧紧卷上一圈半春卷皮，末端刷少许蛋清粘牢。放入预热180°C烤箱（或空气炸锅175°C）烘烤7-8分钟至通体金黄轻脆，稍凉后轻推脱模。',
        heatLevel: '烤箱/空气炸锅 · 180°C',
        durationMinutes: 8,
        visualCue: '脆筒轻如羽毛、透光呈浅琥珀金色，敲击清脆作响。',
        chefTip: '家中没有金属管？用两张锡纸反复卷紧搓成粗圆棒外刷一点油，脱模丝滑到哭！',
      },
      {
        stepNumber: 2,
        phase: '小龙虾尾快炒增鲜',
        title: '黄油蒜香快煎虾肉30秒逼出虾油，迅速冷却保持弹脆',
        instruction:
          '平底锅下5g黄油烧热，倒入吸干水分的小龙虾尾肉，撒极少许盐与白胡椒，大火快炒30秒至表面微红散发甲壳香气立刻离火摊平冷却（切勿久炒变老）。冷却后取2/3切成5mm小丁，1/3保留饱满虾尾做两端造型。',
        heatLevel: '大火快煎30秒 · 200°C',
        durationMinutes: 3,
        visualCue: '虾肉红白鲜明、弹牙紧实且干爽不出水。',
        chefTip: '虾肉必须彻底冷却后再拌美乃滋，热虾会让蛋黄酱水油分离！',
      },
      {
        stepNumber: 3,
        phase: '调和青麻柑橘酱馅',
        title: '藤椒油、青柠与双酱乳化，拌入虾丁与脆马蹄',
        instruction:
          '碗中将美乃滋、酸奶油、青藤椒油、青柠汁、青柠皮屑与小米辣碎搅打顺滑，尝味微调咸酸麻度（达到鲜麻清香、回味微酸的绝佳平衡）。轻拌入冷却的小龙虾丁与脆马蹄细丁，装入一次性裱花袋中冷藏备用。',
        heatLevel: '冷藏拌制',
        durationMinutes: 5,
        visualCue: '酱馅丰盈顺滑、不稀不滴水，香气清爽直击鼻尖。',
        chefTip: '加入酸奶油与马蹄碎是高明之处，彻底消除纯美乃滋的厚腻，咬下去脆上加脆。',
      },
      {
        stepNumber: 4,
        phase: '临上桌前现灌封神',
        title: '双头挤入虾馅，点缀整只虾尾、鱼籽与微香菜',
        instruction:
          '务必在食客入座前3分钟内操作！剪开裱花袋大口，从空气脆筒两端缓缓挤满椒麻小龙虾馅，在两端开口处各嵌半枚饱满虾尾，顶部轻点一小勺鱼子酱/飞鱼籽与一片嫩绿香菜芽，立码在深色石板上立刻享用！',
        heatLevel: '现灌现食',
        durationMinutes: 3,
        visualCue: '金脆雪茄筒精致如法式甜点，入口一咬咔嚓爆香。',
        chefTip: '脆筒极易吸收馅料水汽，必须在灌馅后5分钟内入口，感受巅峰“空气碎裂感”！',
      },
    ],
    homeAdaptation: {
      equipment: '一台家用空气炸锅 + 锡纸自制圆筒 + 裱花袋即可100%还原米其林派对指尖美食！',
      substitutions: [
        '买不到新鲜小龙虾尾可用鲜活基围虾仁或甜虾仁替代，同样弹牙鲜甜。',
        '鱼子酱可用橙红飞鱼籽（蟹籽）或三文鱼籽平替，爆珠感同样绝妙。',
      ],
      platingGuide: '用深黑色天然石板或长形白瓷盘交错叠放，宛若高级酒吧下酒开胃小点，颜值杀疯朋友圈！',
    },
    tags: ['总冠军名作', '刘嘉玲盛赞', '派对颜值天花板', '空气炸锅可做'],
  },
  {
    id: 's1-17',
    name: '姜汁冰淇淋配热炖蛋（冰火二重奏）',
    englishName: 'Ginger Gelato atop Warm Caramelized Milk-Egg Custard',
    season: 1,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第一季总决赛 · 终极鸡蛋与米饭命题（夺冠封神作！）',
    chefId: 'qu-yuyu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '总决赛封神',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-17-ginger-custard.jpg',
    tagline: '一举击败大厨夺冠的惊天破局之作：粤式姜撞奶记忆化作米其林冰火甜品',
    story:
      '第一季总决赛最终回合以“鸡蛋与米饭”决胜负，在所有人都预期硬菜炒饭对决之时，95后小厨屈雨瑜大胆破局，将广东人最温暖的童年甜品“姜撞奶炖蛋”升维为冰火交融的巅峰甜品：底为柔嫩滚烫的米香姜汁炖蛋，顶置一球绵密微辛的自制老姜冰淇淋，配酥脆焦糖米脆，一勺下去冷热交替、辛甜交融，一锤定音夺得全国总冠军！',
    flavorProfile: { umami: 2, aroma: 5, spicy: 2, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '太离谱、太敢了！在总决赛最后30分钟做出这样一道冰火交融、又带着中国岭南基因的甜品，第一勺入口浑身起鸡皮疙瘩！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '冷的姜冰淇淋慢慢融进温热的蛋羹里形成绝妙酱汁，焦糖米脆完美呼应了米饭命题，创意、温度与味觉平衡全满分！',
      },
    ],
    ingredients: [
      {
        category: '温热米香炖蛋',
        items: [
          { name: '高脂水牛奶（或全脂鲜奶+淡奶油4:1）', amount: 220, unit: 'ml', note: '水牛奶奶脂香最正宗' },
          { name: '土鸡蛋黄', amount: 3, unit: '个', note: '全蛋黄成就丝绒奶冻质感' },
          { name: '细砂糖 / 红糖', amount: 24, unit: 'g' },
          { name: '新鲜现榨老姜汁', amount: 12, unit: 'ml', note: '沉底姜淀粉搅匀使用' },
          { name: '熟米饭粒（浸萃米香用）', amount: 30, unit: 'g', note: '煮奶萃取醇厚米乳香' },
        ],
      },
      {
        category: '老姜鲜奶冰淇淋',
        items: [
          { name: '淡奶油（35%乳脂）', amount: 150, unit: 'ml' },
          { name: '全脂牛奶', amount: 100, unit: 'ml' },
          { name: '鲜老姜片', amount: 25, unit: 'g', note: '切薄片煮奶浸出温润姜香' },
          { name: '炼乳（或蜂蜜+细砂糖）', amount: 40, unit: 'g', note: '防冰渣更丝滑' },
          { name: '海盐', amount: 0.5, unit: 'g', note: '微咸引爆甜香' },
        ],
      },
      {
        category: '焦糖炒米脆片（呼应米饭命题）',
        items: [
          { name: '熟大米饭（烤干或爆米花脆米）', amount: 30, unit: 'g' },
          { name: '白砂糖 + 极少许黄油', amount: 20, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '免冰淇淋机丝滑姜味冰淇淋',
        title: '老姜煮奶萃取辛香，合打发奶油冷冻成绵密 Gelato',
        instruction:
          '小锅将100ml牛奶与25g薄姜片小火煮至微沸关火盖盖焖15分钟萃出辛甜姜香，滤净姜片后拌入炼乳与0.5g海盐彻底冷藏降温。另将150ml冰淡奶油打发至6分发（出现细腻纹路但仍可缓慢流动），与冰姜奶轻柔翻拌均匀，入冷冻室冻4小时（中途每1小时用叉子刮松一次即可无冰渣）。',
        heatLevel: '微沸浸萃 + 冷冻4小时',
        durationMinutes: 20,
        visualCue: '冰体洁白细腻顺滑，入口先是浓醇奶香，尾调泛起温润老姜微辛。',
        chefTip: '家有冰淇淋机或液氮可直接20分钟成型；手工每小时翻松一次同样媲美意式 Gelato！',
      },
      {
        stepNumber: 2,
        phase: '焦糖脆米点睛',
        title: '白糖熬琥珀焦糖裹脆米，压薄冷却掰成金脆片',
        instruction:
          '熟米饭薄铺在油纸上160°C烤15分钟成干脆米粒（或直接用现成炒米/米通）。平底锅小火把20g白糖融化成琥珀焦糖，关火下3g黄油与脆米迅速拌匀，倒在硅胶垫上压薄放凉，掰成不规则金脆薄片。',
        heatLevel: '小火熬焦糖 · 165°C',
        durationMinutes: 6,
        visualCue: '薄脆如琉璃琥珀，咬口米香焦香咔嚓作响。',
        chefTip: '熬焦糖全程不要用勺搅动以免反砂，只需轻轻晃动锅身。',
      },
      {
        stepNumber: 3,
        phase: '水浴慢烤/慢蒸米香热炖蛋',
        title: '煮米萃奶合蛋黄姜汁，低温水浴蒸至颤巍嫩滑',
        instruction:
          '220ml水牛奶加入30g熟米饭小火微煮5分钟萃出米乳香，滤出纯米香奶，趁温热化入24g糖。略降温至60°C以下后缓缓冲入打散的3个蛋黄与12ml老姜汁中搅匀，过两次细筛倒入两只暗色陶碗。封保鲜膜扎小孔，蒸锅水沸后转最小火隔水慢蒸11分钟（或烤箱150°C水浴烤22分钟）。',
        heatLevel: '极小火慢蒸 · 90°C',
        durationMinutes: 16,
        visualCue: '表面镜面微颤，中心刚好凝固如法式焦糖布蕾般温润顺滑。',
        chefTip: '姜汁入蛋液前一定要把底部的白色姜淀粉搅匀，它含有的姜蛋白酶能让炖蛋更嫩滑！',
      },
      {
        stepNumber: 4,
        phase: '冰火合一封神呈献',
        title: '热炖蛋出炉立刻卧上姜味冰淇淋球，插上焦糖米脆',
        instruction:
          '温热的米香炖蛋刚一出炉，立刻用温水烫过的椭圆形汤勺挖出一枚饱满的姜味冰淇淋橄榄球轻卧正中，斜插两片琥珀焦糖米脆（可选点缀一丝食用金箔），30秒内火速端上桌享用！',
        heatLevel: '冰火瞬间交融',
        durationMinutes: 1,
        visualCue: '冰淇淋在热炖蛋表面缓缓融化出奶油流心，焦糖米脆挺立生辉。',
        chefTip: '最佳吃法是一勺同时舀起底层滚烫炖蛋、上层冰凉冰淇淋与焦糖米脆，体验冠军同款冰火暴击！',
      },
    ],
    homeAdaptation: {
      equipment: '蒸锅 + 打蛋器 + 家用冰箱冷冻室即可100%还原冠军同款总决赛封神甜品。',
      substitutions: [
        '赶时间时，可直接买高品质香草冰淇淋稍软化拌入8ml新鲜老姜汁再复冻，10分钟搞定灵魂姜味冰淇淋！',
        '焦糖米脆可用东北炒米或无糖米通淋焦糖酱快速平替。',
      ],
      platingGuide: '强烈推荐用哑光黑陶浅碗盛装浅金色热炖蛋与乳白冰淇淋，色彩与温度反差高级感拉满。',
    },
    tags: ['第一季夺冠封神作', '冰火甜品', '广式姜撞奶升维', '绝美摆盘'],
    duelId: 'duel-s1-finale',
  },
  {
    id: 's1-18',
    name: '鸳鸯蛋炒饭（黄金碎玉）',
    englishName: 'Yin-Yang Golden & Jade Egg Fried Rice',
    season: 1,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第一季总决赛 · 终极鸡蛋与米饭巅峰对决（亚军杨艳彬）',
    chefId: 'yang-yanbin',
    faction: '大厨',
    cuisine: '闽菜',
    verdict: '经典名作',
    difficulty: '进阶功底',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    baseServings: 2,
    image: '/images/dishes/s1-18-yuanyang-rice.jpg',
    tagline: '亚军杨艳彬的基本功巅峰：蛋黄炒金、蛋白炒玉，一盘见乾坤与锅气',
    story:
      '第一季总决赛终极局面对“鸡蛋与米饭”，大厨杨艳彬没有取巧，而是直面中国厨师最难藏拙的终极考题——蛋炒饭。他将鸡蛋一分为二，一半取纯蛋黄炒出颗颗金砂裹米的“黄金炒饭”，一半取纯蛋白配翡翠葱油炒出清雅鲜香的“碎玉炒饭”，阴阳并置一盘，以极致锅气致敬《一饭封神》初心。',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '蛋黄那半浓郁焦香，蛋白那半清鲜爽口，两种完全不同的火候和蛋香在嘴里层层推进，米粒干爽弹牙，这就是大厨的底气！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '敢在总决赛只端出一盘蛋炒饭，本身就是对“一饭封神”四个字最纯粹的致敬。',
      },
    ],
    ingredients: [
      {
        category: '主料（一分为二）',
        items: [
          { name: '冷藏隔夜丝苗米饭', amount: 360, unit: 'g', note: '均分为两份，各180g' },
          { name: '土鸡蛋（严格蛋黄蛋白分离）', amount: 4, unit: '个', note: '4个蛋黄做黄金饭，4个蛋白做碎玉饭' },
        ],
      },
      {
        category: '黄金饭配料（浓香派）',
        items: [
          { name: '熟猪油', amount: 20, unit: 'ml' },
          { name: '红葱头细碎', amount: 15, unit: 'g' },
          { name: '油炸黄金脆米（点缀增脆）', amount: 15, unit: 'g' },
          { name: '生抽（沿锅边炝香）', amount: 6, unit: 'ml' },
          { name: '海盐', amount: 2, unit: 'g' },
        ],
      },
      {
        category: '碎玉饭配料（清鲜派）',
        items: [
          { name: '干瑶柱（提前泡发蒸软撕丝）', amount: 20, unit: 'g', note: '赋予顶级海洋鲜味' },
          { name: '翡翠小葱末（仅取葱绿）', amount: 25, unit: 'g' },
          { name: '食用花生油', amount: 20, unit: 'ml' },
          { name: '白胡椒粉与海盐', amount: 2.5, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '严分蛋黄蛋白',
        title: '一份纯蛋黄拌米锁粒，一份干瑶柱撕丝备鲜',
        instruction:
          '4枚土鸡蛋仔细分离蛋黄与蛋白。将4个蛋黄搅匀后直接拌入第一份180g松散米饭中，加1g盐轻抓至每粒米披上金甲；4个蛋白加1g盐、少许白胡椒粉轻打散（不要打起大泡）；干瑶柱提前用花雕水蒸15分钟撕成细丝。',
        heatLevel: '常温精细预处理',
        durationMinutes: 8,
        visualCue: '黄金饭金灿灿不粘团，蛋白液澄澈微稠，瑶柱丝金黄鲜香。',
        chefTip: '蛋白里滴3滴水淀粉水，炒出来的蛋白丝如白玉般嫩滑不老！',
      },
      {
        stepNumber: 2,
        phase: '先炒清雅碎玉饭',
        title: '热锅滑蛋白成碎玉，合入米饭、瑶柱丝与葱绿快炒',
        instruction:
          '熟铁锅滑净油烧至五成热，下20ml花生油，倒入蛋白液快速用筷子划散成雪白细碎“碎玉”盛出备用。锅内留底油爆香瑶柱丝，下入第二份白米饭大火猛炒2分钟至米粒跳动，倒回蛋白碎玉与25g翡翠葱绿末，加盐与白胡椒大火抛匀15秒出锅保温。',
        heatLevel: '大火猛炒 · 210°C',
        durationMinutes: 4,
        visualCue: '白饭、玉白蛋白、金丝瑶柱与翠绿葱花清新如江南水墨画。',
        chefTip: '一定要先炒清淡的碎玉饭、再炒浓香的黄金饭，避免串色串味！',
      },
      {
        stepNumber: 3,
        phase: '再炒浓香黄金饭',
        title: '猪油爆红葱头，大火把金包银米粒炒到噼啪作响',
        instruction:
          '洗净铁锅烧热下20ml猪油，中小火将红葱头碎煸至微黄出浓香，立刻转最大火倒入裹满蛋黄的黄金米饭。不停推散翻抛约3分钟至每粒米金黄干爽、表层微带蛋香焦气；沿滚烫锅边淋入6ml生抽激出锅气，补少许盐快速颠匀出锅。',
        heatLevel: '大火猛炒 · 220°C',
        durationMinutes: 4,
        visualCue: '通体金黄耀眼、颗粒分明不沾盘，猪油红葱香扑鼻。',
        chefTip: '生抽绝不可多加以免把耀眼的黄金色染黑，6ml仅取其锅边焦香！',
      },
      {
        stepNumber: 4,
        phase: '太极鸳鸯装盘',
        title: '慕斯圈居中对半填压，顶撒酥脆黄金米珠',
        instruction:
          '取一只直径12cm圆形慕斯圈置于纯白大圆盘正中，用小刮板做隔断，左侧填满黄金炒饭、右侧填满翡翠碎玉炒饭，轻压平整后缓缓抽出隔板与圆模。在交界处撒一缕现炸黄金脆米珠增加咔哧口感，即成惊艳餐桌的“鸳鸯蛋炒饭”。',
        heatLevel: '滚烫上桌',
        durationMinutes: 2,
        visualCue: '半边炽热金黄、半边清雅玉白，造型工整如艺术雕塑。',
        chefTip: '先分别品尝两边的纯粹风味，最后将金玉两饭轻轻拌在一起吃第三重境界！',
      },
    ],
    homeAdaptation: {
      equipment: '家用熟铁锅（聚热最易出锅气），用普通圆饭碗对半填压倒扣也能轻松做出鸳鸯造型！',
      substitutions: [
        '没有干瑶柱可用“熟虾皮”或“火腿细丁”替代碎玉饭的鲜味来源。',
        '不吃猪油可用黄油或花生油替代黄金饭用油。',
      ],
      platingGuide: '选宽边纯白瓷盘或深黑磨砂圆盘，凸显金与玉的极致色彩对比。',
    },
    tags: ['第一季总决赛名作', '蛋炒饭天花板', '一饭封神初心', '颜值爆表'],
    duelId: 'duel-s1-finale',
  },
]

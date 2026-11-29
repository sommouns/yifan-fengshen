import { Dish } from '../types/culinary'

export const DISHES_S1_PART1: Dish[] = [
  {
    id: 's1-01',
    name: '永春白鸭汤炖午鱼狮子球',
    englishName: 'Yongchun White Duck Consommé with Threadfin Fish Lion’s Head',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战（全场首位晋级）',
    chefId: 'yang-kang',
    faction: '小厨',
    cuisine: '闽菜',
    verdict: '全场首位晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 45,
    cookTimeMinutes: 150,
    baseServings: 2,
    image: '/images/dishes/s1-01-yongchun-duck.jpg',
    tagline: '山海交融的一口清汤，第一口便征服荣叔拿下全场首张入局券',
    story:
      '作为第一季第1期全场第一个获得晋级的菜品，厦门七尚酒店厦餐厅主厨杨康（厦夜星厨）以福建地标食材“永春白鸭”慢吊清澈如茶的老鸭汤，将肉质细嫩极难成型的午鱼斩茸拍打上劲，揉入少许马蹄碎与五花肉丁制成海陆狮子球，最后点睛一抹微酸泡辣椒，令张勇（荣叔）直呼“一口喝出肉香、海鲜甜与微酸的绝妙三层结构”。',
    flavorProfile: { umami: 5, aroma: 4, spicy: 2, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '第一口汤入口极其清澈却浑厚，白鸭的醇、午鱼的鲜甜、还有那一丝恰到好处的泡椒微酸，三股味道在嘴里完全融合又各自清晰，这就是功底。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '午鱼油脂丰腴但极易散架，他能在不加过量淀粉的前提下让狮子球保持松软多汁，酸度收尾非常高级，Balance 无懈可击。',
      },
    ],
    ingredients: [
      {
        category: '永春白鸭清汤底',
        items: [
          { name: '福建永春白鸭（或散养老番鸭）', amount: 600, unit: 'g', note: '斩大块去多余皮油' },
          { name: '金华火腿精肉', amount: 30, unit: 'g', note: '切片增咸鲜底味' },
          { name: '老姜', amount: 25, unit: 'g', note: '拍裂不去皮' },
          { name: '闽南熟地（或党参）', amount: 6, unit: 'g', note: '极少许提药香不抢味' },
          { name: '农夫山泉 / 矿泉水', amount: 1600, unit: 'ml' },
          { name: '福建老酒（或花雕酒）', amount: 20, unit: 'ml' },
        ],
      },
      {
        category: '午鱼狮子球',
        items: [
          { name: '新鲜午鱼（马友鱼）纯鱼肉', amount: 240, unit: 'g', note: '去皮去刺吸干水分' },
          { name: '猪肥膘肉（背油）', amount: 50, unit: 'g', note: '手工细切成2mm小丁' },
          { name: '新鲜马蹄（荸荠）', amount: 35, unit: 'g', note: '去皮拍碎切细粒' },
          { name: '鸡蛋清', amount: 25, unit: 'g', note: '约半个蛋清' },
          { name: '葱姜花椒水', amount: 30, unit: 'ml', note: '分三次打入去腥增嫩' },
          { name: '玉米淀粉', amount: 8, unit: 'g' },
          { name: '白胡椒粉', amount: 1.5, unit: 'g' },
          { name: '海盐', amount: 3, unit: 'g' },
        ],
      },
      {
        category: '点睛配料',
        items: [
          { name: '闽南泡黄灯笼椒（或野山椒）', amount: 8, unit: 'g', note: '切极细圆圈' },
          { name: '泡椒原汁', amount: 5, unit: 'ml', note: '出锅前点酸提鲜' },
          { name: '白菜心（娃娃菜嫩叶）', amount: 4, unit: '片', note: '盖锅保湿防散' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '吊制白鸭清汤',
        title: '冷水焯鸭去血沫，隔水文火慢炖两小时',
        instruction:
          '鸭块冷水下锅加10ml老酒和半份老姜，中火煮至将沸未沸（约85°C）时撇净所有浮沫后捞出温水洗净。转入陶瓷炖盅，放入鸭块、火腿片、剩余姜块与1600ml矿泉水，封上耐高温保鲜膜或盖紧双盖，隔水小火慢炖2小时，滤出清澈琥珀色清汤，撇去表层鸭油备用。',
        heatLevel: '微沸隔水慢炖 · 92°C',
        durationMinutes: 120,
        visualCue: '汤色清亮见底如浅茶色，无浑浊白沫，表面仅有极细星点金油。',
        chefTip: '千万不要大火滚煮！大火会让脂肪乳化变白，失去闽菜清汤“清而厚”的最高境界。',
      },
      {
        stepNumber: 2,
        phase: '精细制茸',
        title: '细切粗斩午鱼肉，保留颗粒呼吸感',
        instruction:
          '午鱼净肉擦干水分后，先切薄片、再切细条、最后切成石榴籽大小的鱼粒，用刀背轻剁十余下呈半茸半粒状（切忌用料理机打成死泥）。加入肥膘小丁、马蹄碎、盐、白胡椒粉与蛋清，顺同一方向用力搅打至手有黏阻力。',
        heatLevel: '常温手工处理',
        durationMinutes: 12,
        visualCue: '鱼肉起胶拉丝，微微发亮，贴在盆壁不易滑落。',
        chefTip: '肥膘必须手工切丁并提前微冻，这样蒸炖时油脂会缓慢融化在鱼肉纤维里，成就“入口即化”的松润质感。',
      },
      {
        stepNumber: 3,
        phase: '打水摔打上劲',
        title: '分三次打入葱姜水，手掌交替轻摔成丸',
        instruction:
          '将30ml冰镇葱姜水每次10ml分三次加入鱼茸中，每次都要顺时针搅拌至水分完全被吸收后再加下一次，最后撒入8g玉米淀粉拌匀。双手沾清水，将鱼茸分成两枚大狮子球（每枚约170g），左右掌心轻抛摔打15次排出内部空气，整理成圆润光滑的球体。',
        heatLevel: '冷藏静置10分钟',
        durationMinutes: 10,
        visualCue: '球面细腻无裂纹，轻按有微弹感但不僵硬。',
        chefTip: '摔打次数控制在15次左右即可，过度摔打会变成弹牙鱼丸，失去“淮扬狮子头式”绵软松嫩的口感。',
      },
      {
        stepNumber: 4,
        phase: '低温定型',
        title: '75°C清汤滑入狮子球，微火浸煮定型',
        instruction:
          '取一宽口砂锅倒入600ml吊好的白鸭清汤，小火加热至锅底冒细小鱼眼泡（约75°C-80°C）时关至极小火。用大漏勺托着午鱼狮子球缓缓滑入汤中，在狮子球顶部覆盖两片焯软的娃娃菜叶保温防散，保持汤面“似开非开”状态慢浸18分钟。',
        heatLevel: '极小火微浸 · 80°C',
        durationMinutes: 18,
        visualCue: '汤面仅有轻微涟漪，鱼球缓缓浮起且完整饱满不裂口。',
        chefTip: '沸水直接下球必散！80°C蛋白缓慢凝固才能把鲜汁牢牢锁在狮子球内部。',
      },
      {
        stepNumber: 5,
        phase: '点酸封神',
        title: '调入泡椒原汁，清汤浇淋装盘',
        instruction:
          '尝味后在清汤中补极少许海盐与5ml泡椒原汁（酸味仅作提鲜，切忌过酸），撤去表面菜叶。将温热的青瓷汤碗预热，轻托午鱼狮子球置于碗心，缓缓注入滚烫澄清的白鸭汤至八分满，点缀两片极薄泡黄灯笼椒圈与一缕嫩葱丝即可上桌。',
        heatLevel: '熄火保温出餐',
        durationMinutes: 3,
        visualCue: '鱼球洁白如玉半浮金汤之中，一勺舀起汤清香远、微酸回甘。',
        chefTip: '泡椒汁一定要在最后离火前加入，久煮会挥发果酸香气只剩燥辣。',
      },
    ],
    homeAdaptation: {
      equipment: '家用陶瓷炖盅 + 电炖锅（或普通蒸锅隔水炖）即可完美复刻清汤；宽口铸铁锅或砂锅做低温浸煮最稳温。',
      substitutions: [
        '买不到正宗永春白鸭，可用“老番鸭”或“麻鸭”替代，务必多撇油以保证清甜不膻。',
        '午鱼（马友鱼）可用新鲜海鲈鱼或真鲷鱼腹肉替代，搭配猪肥膘比例微调至1:4即可同样嫩滑。',
      ],
      platingGuide: '首选天青色或哑光白瓷深汤碗，碗壁提前用开水烫热；上桌时可配一柄细长瓷勺，引导食客先饮一口清汤，再轻破鱼球。',
    },
    tags: ['第1期首位晋级', '山海融合', '清汤功夫', '荣叔盛赞'],
  },
  {
    id: 's1-02',
    name: '炭火羊脂米（法式炭火炒饭）',
    englishName: 'Binchotan Charcoal Lamb-Fat Artisanal Fried Rice',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'gao-yonghao',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-02-charcoal-rice.jpg',
    tagline: '华尔道夫法餐厨师长的降维打击：备长炭烟熏与炼羊脂唤醒黄金米粒',
    story:
      '北京华尔道夫酒店鸢尾宫1893厨师长高拥昊（光头火夫）把西餐油脂乳化与日法炭火烟熏术，融入最考验中餐灵魂的炒饭里。选用宁夏滩羊尾油低温慢炼出清香无膻的羊脂，包裹粒粒分明的隔夜五常米，最后以炙红备长炭瞬间熏香封盖，入口满腔炭火焦香与乳脂甘醇，一举斩获入局资格。',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '看似只是一碗炒饭，但你把法餐对油脂温度和烟熏层次的理解用在了中国人的米饭上，每一口都充满惊喜的炭烤记忆！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '羊油最怕腻和膻，但你把羊脂炼得极其干净，米饭干爽弹牙不油腻，配着羊油渣的酥脆，非常见功夫。',
      },
    ],
    ingredients: [
      {
        category: '羊脂与主料',
        items: [
          { name: '五常稻花香隔夜米饭（冷藏风干）', amount: 360, unit: 'g', note: '煮饭水米比1:0.95偏干' },
          { name: '宁夏滩羊尾油 / 羊肥腩', amount: 120, unit: 'g', note: '切5mm见方小丁' },
          { name: '滩羊肋排瘦肉粒', amount: 90, unit: 'g', note: '切细丁增嚼感' },
          { name: '土鸡蛋黄', amount: 2, unit: '个', note: '专取蛋黄做“金包银”' },
        ],
      },
      {
        category: '增香配料与调味',
        items: [
          { name: '大葱白', amount: 30, unit: 'g', note: '切细葱花' },
          { name: '鲜嫩青葱叶', amount: 20, unit: 'g', note: '出锅前撒入' },
          { name: '熟烤松子仁', amount: 15, unit: 'g' },
          { name: '新疆孜然粒（干焙碾半碎）', amount: 2, unit: 'g', note: '极少许提羊香不抢戏' },
          { name: '头抽生抽', amount: 10, unit: 'ml', note: '沿锅边呛香' },
          { name: '白胡椒粉', amount: 1.5, unit: 'g' },
          { name: '海盐', amount: 3, unit: 'g' },
          { name: '食用级备长炭（或苹果木烟熏块）', amount: 1, unit: '小块', note: '最后烟熏封香用' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '低温炼脂去膻',
        title: '小火慢煸羊尾油，得金黄羊脂与酥脆油渣',
        instruction:
          '冷锅放入羊尾油丁、20ml清水与两片拍碎的葱姜，小火慢慢熬煮至水分蒸发、油脂清亮析出。持续用最小火将羊油丁煎至金黄焦脆后捞出油渣吸油备用，滤出清澈无杂质的黄金羊油（约得50ml），弃去焦葱姜。',
        heatLevel: '小火慢炼 · 120°C',
        durationMinutes: 12,
        visualCue: '羊油清亮微黄，油渣呈焦糖金脆色且无黑斑。',
        chefTip: '加水起步炼油（水炼法）能带走绝大多数羊膻味，且油温不易飙高产生焦苦。',
      },
      {
        stepNumber: 2,
        phase: '黄金拌饭',
        title: '蛋黄与10ml温羊油预拌米饭，锁住每粒淀粉',
        instruction:
          '将冷藏隔夜的米饭抓散至完全无结块，淋入10ml温热羊油轻抓防粘，再拌入2个打散的土鸡蛋黄与1g盐，使每一粒米均匀裹上一层琥珀金衣，静置3分钟让蛋液略微吸附。',
        heatLevel: '常温拌制',
        durationMinutes: 4,
        visualCue: '米粒粒粒分明、色泽金黄光亮，盆底无多余流淌蛋液。',
        chefTip: '蛋黄先拌米饭能杜绝新手炒饭结坨，下锅瞬间蛋液受热定型，粒粒跳动。',
      },
      {
        stepNumber: 3,
        phase: '猛火爆炒',
        title: '煸香羊肉丁，大火翻炒令米粒在锅中“跳舞”',
        instruction:
          '铸铁锅或熟铁锅烧至微冒青烟，下25ml炼好的羊油，迅速下入羊肉粒大火爆炒30秒至表面微焦断生，加葱白与半碎孜然粒炒出复合脂香。紧接着倒入黄金米饭，全程保持最大火力不断翻抛推散，持续翻炒3分钟至米粒在锅底噼啪作响。',
        heatLevel: '大火猛炒 · 220°C',
        durationMinutes: 4,
        visualCue: '米饭干爽蓬松，边缘略现微焦金边，香气直冲鼻腔。',
        chefTip: '不要用锅铲死命按压米饭！应以铲背轻推结合颠锅，保持米粒完整弹韧。',
      },
      {
        stepNumber: 4,
        phase: '呛锅合味',
        title: '锅边淋头抽激出锅气，合入羊油渣与松子',
        instruction:
          '将米饭拨向锅一侧，把10ml头抽淋在滚烫的空锅壁上瞬间激出焦糖酱香，快速与米饭翻匀。撒入剩余海盐、白胡椒粉、酥脆羊油渣、烤松子仁和青葱花，大火兜匀5秒立即关火盛入预热好的深口砂锅中。',
        heatLevel: '大火收口 · 210°C',
        durationMinutes: 1,
        visualCue: '酱色均匀透亮，葱花翠绿，锅底干爽不留明油。',
        chefTip: '生抽绝不能直接浇在米饭上，必须淋在高温锅边“呛香”，锅气立升一个档次。',
      },
      {
        stepNumber: 5,
        phase: '备长炭封香',
        title: '炙红木炭滴羊油烟熏30秒，复刻餐厅仪式感',
        instruction:
          '在米饭中央放一个小锡纸碟，夹入一块在燃气灶上烧至通红的食用备长炭，向炭面滴入3滴热羊油，瞬间白烟升腾，立刻盖紧砂锅盖焖熏30秒。上桌当面揭盖，炭火羊脂香气扑面而来。',
        heatLevel: '余温焖熏',
        durationMinutes: 1,
        visualCue: '揭盖时青烟袅袅散开，米饭带着高级法餐木炭烤炙的复合烟熏味。',
        chefTip: '切忌焖熏超过45秒，否则烟味发苦；家中若无备长炭，可用火枪轻炙饭面3秒并滴入少许烟熏橄榄油平替。',
      },
    ],
    homeAdaptation: {
      equipment: '家用熟铁锅（聚热出锅气）+ 砂锅/铸铁炖锅（上桌保温与烟熏）。',
      substitutions: [
        '不习惯羊油者可用“和牛牛油”或“黑猪猪油”等量替代，同样香气爆棚。',
        '没有备长炭可在厨房用喷火枪对成品米饭表面快速扫炙5秒，或使用苹果木烟熏枪。',
      ],
      platingGuide: '用深黑色铸铁小锅或粗陶煲直接上桌，表面撒少许额外留出的金脆羊油渣与极细葱丝，仪式感拉满。',
    },
    tags: ['法餐跨界', '极致锅气', '备长炭烟熏', '家庭高人气复刻'],
  },
  {
    id: 's1-03',
    name: '光头香辣蟹',
    englishName: 'Chengdu Wok-Hei Live-Stir-Fried Spicy Mud Crab',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'zaotai-laowantong',
    faction: '小厨',
    cuisine: '川菜',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s1-03-spicy-crab.jpg',
    tagline: '71岁成都老顽童一勺江湖烟火，传统生炒技法让谢霆锋拍案叫绝',
    story:
      '71岁的“灶台老顽童”是全场最高龄选手，面对满场精致分子与法餐摆盘，他只凭一双老茧手和一口黑铁锅，坚持川渝老派“不过宽油久炸、直接滚油生炒逼香”的硬核手法，让鲜活青蟹的肉甜与郫县豆瓣、二荆条、汉源花椒的滚烫麻辣交织，瞬间征服谢霆锋成功入局！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 5, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这就是中国夜宵摊最打动人心的灵魂！蟹肉没有被过油炸老，还锁着爆汁的清甜，香辣直击天灵盖却完全不燥，太爽了！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '老一辈的手感骗不了人，生炒蟹最难控制熟度和入味平衡，他把火候掐得丝毫不差。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活青蟹 / 肉蟹（或梭子蟹）', amount: 700, unit: 'g', note: '约2只，刷洗干净斩件' },
          { name: '玉米淀粉', amount: 25, unit: 'g', note: '仅轻拍切口处封汁' },
        ],
      },
      {
        category: '灵魂川味底料',
        items: [
          { name: '三年郫县红油豆瓣酱', amount: 30, unit: 'g', note: '剁细更易出红油' },
          { name: '四川干二荆条辣椒段', amount: 35, unit: 'g', note: '去籽温水泡2分钟防焦' },
          { name: '干子弹头朝天椒', amount: 12, unit: 'g', note: '增烈度' },
          { name: '红花椒 + 青藤椒', amount: 12, unit: 'g', note: '按7:3比例混合' },
          { name: '整颗独头蒜（或大蒜瓣）', amount: 60, unit: 'g', note: '保留整粒油煸软糯' },
          { name: '老姜厚片', amount: 30, unit: 'g' },
          { name: '大葱段', amount: 40, unit: 'g' },
        ],
      },
      {
        category: '辅菜与复合调味',
        items: [
          { name: '菜籽油（熟菜油更佳）', amount: 90, unit: 'ml' },
          { name: '高度白酒 / 料酒', amount: 20, unit: 'ml' },
          { name: '生抽', amount: 15, unit: 'ml' },
          { name: '白砂糖', amount: 6, unit: 'g', note: '柔和辣度提鲜' },
          { name: '鸡精或高汤', amount: 40, unit: 'ml' },
          { name: '熟白芝麻与香菜段', amount: 15, unit: 'g' },
          { name: '配菜（年糕条或炸土豆条）', amount: 150, unit: 'g', note: '可选，吸饱辣油绝配' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '宰蟹封汁',
        title: '刷净斩件拍裂蟹螯，切口轻蘸干淀粉',
        instruction:
          '青蟹刷净泥沙，揭开蟹壳去除蟹鳃、蟹胃与蟹心，蟹身按关节一斩为四，用刀背将硬蟹钳拍出裂纹方便入味。蟹壳完整保留。用厨房纸吸干水分后，仅在蟹肉裸露的切面薄薄轻拍一层干玉米淀粉。',
        heatLevel: '常温备料',
        durationMinutes: 10,
        visualCue: '切面有一层极薄的白色粉膜，蟹壳内膏黄完整不流失。',
        chefTip: '拍粉不要全身裹厚糊，只需封住切口防止生炒时鲜汁流出变柴。',
      },
      {
        stepNumber: 2,
        phase: '高温快煎锁鲜',
        title: '热锅滑油快速煎定切口，蟹肉七分熟即盛出',
        instruction:
          '铁锅大火烧热倒入60ml菜籽油，油温七成热（约190°C）时将蟹块切口朝下入锅煎30秒定型，随后转大火快速翻炒约1分30秒至蟹壳全部转为亮橘红色、散发甲壳焦香，连蟹盖一起捞出控油备用。',
        heatLevel: '大火快煎 · 190°C',
        durationMinutes: 2,
        visualCue: '蟹壳通红透亮，切口微焦凝固，蟹肉仍呈半透嫩白状。',
        chefTip: '生炒流派的精髓就在这一步：大火短时间锁住壳香与汁水，绝不用满锅宽油炸干。',
      },
      {
        stepNumber: 3,
        phase: '小火慢炒红油',
        title: '煸香整蒜姜片，小火炒透豆瓣与双椒',
        instruction:
          '锅内留底油并补30ml新油，小火先将整颗大蒜与姜片煸至边缘金黄焦香；下剁细的郫县豆瓣酱，保持小火耐心推炒1分半钟直至彻底炒出亮红油与酱香；再下温水沥干的二荆条、朝天椒与红青花椒，小火煸出浓郁椒麻香气（切勿炒黑）。',
        heatLevel: '中小火炒香 · 130°C',
        durationMinutes: 4,
        visualCue: '锅中浮起晶莹红油，辣椒鼓起发亮呈深红而非焦黑，麻香扑鼻。',
        chefTip: '干辣椒提前温水润湿2分钟再沥干下锅，能大幅提高耐热阈值，怎么炒都不会焦苦发黑！',
      },
      {
        stepNumber: 4,
        phase: '回锅大火收香',
        title: '蟹件回锅烹白酒，干煸收汁裹紧红油',
        instruction:
          '将青蟹（及可选的煎年糕）倒回锅中转大火翻炒，沿滚烫锅边淋入20ml白酒去腥增烈香；加入生抽、白糖与40ml清水/高汤，盖锅盖大火焖焗2分钟让麻辣鲜味钻入蟹缝。揭盖后转猛火不停翻炒1分钟把多余水汽收干，使红油紧紧挂在蟹壳上。',
        heatLevel: '大火焖收 · 200°C',
        durationMinutes: 3,
        visualCue: '汤汁完全收尽呈现“干香亮油”状态，每块蟹肉裹满红亮香料。',
        chefTip: '“见油不见汤”是成都香辣蟹的黄金标准，最后必须猛火把水汽逼干。',
      },
      {
        stepNumber: 5,
        phase: '撒籽装盘',
        title: '合入大葱白芝麻与香菜，趁滚烫霸气出锅',
        instruction:
          '临出锅前倒入大葱段、熟白芝麻快速翻炒10秒断生，关火后点缀大把新鲜香菜。装盘时先码蟹身与配菜，再将完整红亮的蟹盖扣在顶端，淋上锅底精华辣油即成。',
        heatLevel: '熄火装盘',
        durationMinutes: 1,
        visualCue: '红艳油亮、蒜香麻香交织，热气腾腾烟火感爆棚。',
        chefTip: '整颗煸软的蒜瓣吸满蟹鲜与麻辣，比蟹肉本身还要上头，记得全部盛出！',
      },
    ],
    homeAdaptation: {
      equipment: '家用燃气灶 + 32cm圆底熟铁锅即可完美还原江湖锅气。',
      substitutions: [
        '青蟹也可用肥美梭子蟹、大闸蟹甚至大头罗氏虾完美套用同一套生炒配方。',
        '吃不了太辣可将朝天椒省去，全部换用香气足、辣度温和的四川二荆条干辣椒。',
      ],
      platingGuide: '选用深色粗陶大圆盘堆叠成山，最顶扣上两只完整蟹盖，旁配冰镇酸梅汤或精酿啤酒最解腻。',
    },
    tags: ['川渝烟火气', '生炒绝技', '零失败下酒硬菜', '谢霆锋点赞'],
  },
  {
    id: 's1-04',
    name: '玫瑰露鹅肝肠法式牛柳威灵顿',
    englishName: 'Rose-Liquor Foie Gras Lap Cheong Beef Wellington',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'huaxuexi-liangchu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 60,
    cookTimeMinutes: 35,
    baseServings: 2,
    image: '/images/dishes/s1-04-wellington.jpg',
    tagline: '化学系港厨的惊艳分子级跨界：港式玫瑰露鹅肝腊肠取代火腿包裹菲力',
    story:
      '毕业于香港城市大学化学系的“化学系靓厨”在首轮入局战大胆革新经典法式威灵顿牛排：舍弃传统帕尔马火腿，改以粤港澳魂宝“玫瑰露鹅肝肠”磨茸混入炒干的蘑菇酱，玫瑰露酒香与腊味脂香在酥皮内高温渗透进五分熟菲力牛柳，令谢霆锋惊叹“文化融合得天衣无缝”！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '用港式玫瑰露鹅肝肠来做威灵顿的内层风味桥，太聪明了！切开瞬间玫瑰酒香和牛油酥皮香一起冲出来，中西合璧得极其高级。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '威灵顿最怕底部酥皮被血水浸湿，她的煎封与蘑菇水分控制得非常科学，切面呈完美粉红色且酥皮全程干爽。',
      },
    ],
    ingredients: [
      {
        category: '核心主料',
        items: [
          { name: '澳洲M5+牛菲力中段（圆柱形）', amount: 320, unit: 'g', note: '修整成均匀圆柱' },
          { name: '广式玫瑰露鹅肝润肠', amount: 65, unit: 'g', note: '去肠衣切极细粒' },
          { name: '法式黄油千层酥皮（冷冻半成品）', amount: 1, unit: '张', note: '约25×25cm提前冷藏解冻' },
          { name: '第戎芥末酱（Dijon Mustard）', amount: 15, unit: 'g' },
          { name: '蛋黄液（刷面用）', amount: 1, unit: '个', note: '加5ml淡奶油搅匀' },
        ],
      },
      {
        category: '玫瑰鹅肝蘑菇酱（Duxelles）',
        items: [
          { name: '棕色口蘑 / 褐菇', amount: 220, unit: 'g', note: '剁成极细碎末' },
          { name: '红葱头（干葱）', amount: 25, unit: 'g', note: '切细末' },
          { name: '大蒜末', amount: 8, unit: 'g' },
          { name: '无盐发酵黄油', amount: 20, unit: 'g' },
          { name: '玫瑰露酒（或白兰地）', amount: 15, unit: 'ml', note: '点睛灵魂酒香' },
          { name: '新鲜百里香叶', amount: 2, unit: 'g' },
          { name: '黑胡椒碎与海盐', amount: 3, unit: 'g' },
        ],
      },
      {
        category: '防潮层与红酒酱汁',
        items: [
          { name: '薄煎法式可丽饼（或帕尔马火腿片）', amount: 2, unit: '张', note: '隔绝水汽保持酥皮酥脆' },
          { name: '牛骨高汤', amount: 150, unit: 'ml' },
          { name: '干红葡萄酒', amount: 80, unit: 'ml' },
          { name: '冰黄油块（收汁乳化）', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '高火美拉德煎封',
        title: '牛菲力高温快煎锁汁，趁热刷第戎芥末冷藏',
        instruction:
          '菲力室温回温30分钟并彻底擦干表面水汽，均匀撒盐与黑胡椒。铸铁锅大火烧至冒烟，下10ml高烟点油，将菲力四面与两端各猛煎35秒至表面呈深焦糖色立即取出，趁温热通体薄刷一层第戎芥末酱，冷藏降温20分钟。',
        heatLevel: '大火快煎 · 230°C',
        durationMinutes: 4,
        visualCue: '牛柳表面均匀焦褐，内部仍完全生嫩无血水外渗。',
        chefTip: '必须在菲力完全冷却后再包裹酥皮，否则热气会融化黄油酥皮导致烤塌。',
      },
      {
        stepNumber: 2,
        phase: '炒干鹅肝蘑菇茸',
        title: '煸出鹅肝肠脂香，彻底炒干蘑菇水分喷玫瑰露',
        instruction:
          '平底锅中小火下鹅肝润肠细粒煸出香气与油脂，加入黄油、红葱头末、蒜末炒软，再倒入细碎蘑菇末与百里香。全程中火不停翻炒约10分钟，直至蘑菇水分95%彻底蒸发、锅底发干黏稠，喷入15ml玫瑰露酒炒干酒精，摊平完全放凉。',
        heatLevel: '中火耐心收干 · 150°C',
        durationMinutes: 12,
        visualCue: '蘑菇酱紧实如泥，按压无水渍渗出，散发浓郁玫瑰露与菌菇脂香。',
        chefTip: '化学系的关键防翻车点：蘑菇水分必须炒到彻底干透，否则烘烤时蒸汽会把酥皮冲裂泡软！',
      },
      {
        stepNumber: 3,
        phase: '精准紧实卷制',
        title: '双层保鲜膜塑形冷藏，再裹黄油千层酥皮',
        instruction:
          '台面铺两层保鲜膜，平铺薄可丽饼（吸潮防漏汁），均匀抹上一层5mm厚的鹅肝蘑菇酱，放上冷却的牛菲力，借助保鲜膜紧紧卷成扎实圆柱，拧紧两端如糖果状，入冰箱冷藏定型25分钟。随后撤去保鲜膜，用千层酥皮紧包一圈，接口刷蛋液捏实朝下放置，再次冷藏15分钟。',
        heatLevel: '冷藏定型',
        durationMinutes: 40,
        visualCue: '圆柱饱满匀称，接缝平整无缝隙，酥皮冰凉挺括。',
        chefTip: '冷藏定型两次是威灵顿绝不露馅、切面呈完美同心圆的秘诀。',
      },
      {
        stepNumber: 4,
        phase: '雕花刷蛋烘烤',
        title: '210°C高火烤至酥皮金黄，中心探针52°C出炉',
        instruction:
          '烤箱提前预热至210°C。在冰凉酥皮表面薄刷两遍蛋黄奶油液，用刀背轻划出经典斜菱格暗纹（切勿划破酥皮），撒少许粗海盐片。放入预热好的中层烤盘（建议垫预热烤盘防底湿），烘烤22-25分钟，若有探针测牛肉中心达52°C（五分熟）即立刻出炉。',
        heatLevel: '烤箱上下火 · 210°C',
        durationMinutes: 24,
        visualCue: '酥皮膨胀酥脆呈深琥珀金色，菱格纹路清晰诱人。',
        chefTip: '若家无探针，320g标准圆柱菲力在210°C下23分钟恰为粉嫩五分熟。',
      },
      {
        stepNumber: 5,
        phase: '静置醒肉与切盘',
        title: '静置醒肉10分钟锁住血水，锯齿刀厚切配红酒汁',
        instruction:
          '出炉后务必在烤架上静置醒肉10分钟让肉汁回流（千万不要趁滚烫立刻下刀！）。同时将干红葡萄酒与牛骨高汤熬缩至1/3，离火拌入15g冰黄油乳化增亮。用锯齿面包刀将威灵顿切成3cm厚片，淋上镜面红酒汁即成。',
        heatLevel: '静置醒肉',
        durationMinutes: 10,
        visualCue: '切开横截面酥皮金脆不掉渣，蘑菇鹅肝层紧贴，牛肉呈玫瑰粉红色且盘面干净无血水。',
        chefTip: '必须使用锯齿刀像切法棍一样轻锯，直刀硬压会把酥皮压碎。',
      },
    ],
    homeAdaptation: {
      equipment: '家用30L以上电烤箱 + 平底铸铁锅；备一支20元食品探针温度计成功率直接拉到99%。',
      substitutions: [
        '买不到玫瑰露鹅肝肠，可用普通广式润肠（鸭肝肠）+ 10ml二锅头或朗姆酒+少许玫瑰酱替代。',
        '市售冷冻法式黄油千层酥皮（如安佳/总统牌）开袋即用，省去4小时开酥烦恼。',
      ],
      platingGuide: '用深色哑光石板或黑釉平盘，横切面朝上展示迷人玫瑰红与金酥层，旁配一抹焦糖红酒汁与嫩烤小胡萝卜。',
    },
    tags: ['港法跨界', '宴客镇桌大菜', '化学精准控温', '第一季十六强'],
  },
  {
    id: 's1-05',
    name: '船家海鱼焗饭',
    englishName: 'Fisherman’s Sea-Fish Claypot Baked Rice',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'yuxianren',
    faction: '小厨',
    cuisine: '粤菜',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-05-fish-claypot-rice.jpg',
    tagline: '渔民智慧升维高端煲仔，鱼汁尽渗金脆锅巴令谢霆锋盛赞入局',
    story:
      '来自徐记海鲜的实力派主厨“鱼鲜人”深谙水产火候之道。他没有选择珍稀大龙虾，而是回归渔船上一锅到底的朴素智慧：用海鱼骨熬出浓白鱼汤代水焖丝苗米，起锅前5分钟才铺入油腌鲜海鱼柳与姜丝，以瓦煲余温焗至鱼肉恰好离骨嫩滑，浇一勺秘制海鲜头抽，锅巴酥脆、满口海风鲜甜。',
    flavorProfile: { umami: 5, aroma: 4, spicy: 1, tangy: 1, rich: 3 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '看似最家常的渔民煲仔饭，但鱼肉嫩得像刚离水，米饭吸饱了鱼骨汤的醇鲜，底下还有恰到好处的薄脆锅巴，吃得人太舒服了！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '做海鲜最怕熟过头，他算准瓦煲余温放鱼的时机，既去腥又保汁，非常见海鲜老手的经验。',
      },
    ],
    ingredients: [
      {
        category: '海鱼与鱼汤',
        items: [
          { name: '新鲜海鲈鱼 / 黄花鱼 / 红衫鱼', amount: 450, unit: 'g', note: '起出无刺鱼柳，鱼骨鱼头留用熬汤' },
          { name: '泰国香米或增城丝苗米', amount: 220, unit: 'g', note: '提前浸泡30分钟沥干' },
          { name: '猪油（或熟花生油）', amount: 15, unit: 'ml', note: '抹煲底起金脆锅巴' },
          { name: '老姜丝', amount: 15, unit: 'g' },
          { name: '香葱花与香菜碎', amount: 20, unit: 'g' },
        ],
      },
      {
        category: '腌鱼与秘制焗饭豉油',
        items: [
          { name: '白胡椒粉（腌鱼用）', amount: 1, unit: 'g' },
          { name: '盐与花生油（腌鱼锁汁）', amount: 10, unit: 'g', note: '盐2g + 花生油8ml' },
          { name: '蒸鱼豉油 / 头抽', amount: 25, unit: 'ml' },
          { name: '蚝油', amount: 8, unit: 'g' },
          { name: '黄冰糖', amount: 5, unit: 'g' },
          { name: '鱼骨汤（调豉油用）', amount: 25, unit: 'ml' },
          { name: '红葱头酥（可选）', amount: 10, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '煎骨熬鲜汤',
        title: '鱼头鱼骨煎黄冲滚水，10分钟得奶白浓鱼汤',
        instruction:
          '鱼柳斜切1.5cm厚片，用盐2g、白胡椒粉、少许姜丝与8ml花生油抓匀腌制10分钟。热锅下少许油，将鱼头鱼骨与姜片煎至两面焦黄，立刻冲入450ml滚开水，大火滚煮10分钟至汤色奶白浓郁，滤出约300ml纯鱼汤（米与汤比例约1:1.3）。',
        heatLevel: '大火滚熬 · 100°C',
        durationMinutes: 12,
        visualCue: '鱼汤呈乳白色泽浓郁鲜香，滤网滤净细刺。',
        chefTip: '用现熬鱼骨汤代替清水焖饭，是让每粒米饭从芯里透出海洋鲜味的核心秘密！',
      },
      {
        stepNumber: 2,
        phase: '瓦煲起饭',
        title: '刷油防粘，大火煮沸后转小火焖出“蟹眼孔”',
        instruction:
          '砂锅内壁均匀涂抹一层猪油，倒入泡好的丝苗米与300ml温热鱼汤（加极少许盐调味）。先开大火煮沸约3分钟至水面出现密集气泡，用筷子轻轻兜底搅散一次防粘，随后盖盖转最小火焖8分钟，直至表面水汽基本收干出现细密米孔。',
        heatLevel: '先大火3分钟，转极小火8分钟',
        durationMinutes: 11,
        visualCue: '米饭表面呈蜂窝状“蟹眼孔”，米粒九成熟微润。',
        chefTip: '大米提前浸泡30分钟能大幅缩短焖煮时间，防止底部焦黑而顶部夹生。',
      },
      {
        stepNumber: 3,
        phase: '铺鱼焗熟与烤锅巴',
        title: '铺上鲜海鱼柳焖焗4分钟，沿煲边淋油转烤金巴',
        instruction:
          '迅速揭盖将腌好的海鱼柳平铺在米饭上，撒上细姜丝，立刻盖严继续极小火焖焗4分钟。最后1分钟沿砂锅锅边缓缓淋入10ml花生油，将砂锅倾斜45度分别在灶火上轮流炙烤四面锅壁各15秒（听见滋滋脆响），关火后再静焖3分钟让鱼肉借余温彻底熟透。',
        heatLevel: '极小火焖焗 + 沿边炙脆',
        durationMinutes: 7,
        visualCue: '锅边传来轻脆的“滋滋”锅巴声，鱼肉呈蒜瓣状雪白透亮。',
        chefTip: '最后“关火焖3分钟”比一直开火更嫩滑，海鱼刚好断生不老不柴！',
      },
      {
        stepNumber: 4,
        phase: '熬制甜鲜豉油',
        title: '小火化糖调和秘制海鲜淋汁',
        instruction:
          '焖饭间隙，小锅将25ml头抽、8g蚝油、5g黄冰糖与25ml鱼汤小火煮至冰糖完全融化关火备用。',
        heatLevel: '小火微沸 · 90°C',
        durationMinutes: 2,
        visualCue: '酱汁清亮琥珀色，咸甜鲜回甘不发苦。',
        chefTip: '直接倒生酱油会有生豆腥味，加冰糖与鱼汤微煮后香味提升一倍。',
      },
      {
        stepNumber: 5,
        phase: '揭盖浇汁',
        title: '撒葱花红葱酥，趁热淋汁拌起金脆锅巴',
        instruction:
          '开盖瞬间撒入葱花、香菜与红葱头酥，绕圈淋入温热的秘制豉油，立刻香气炸裂！上桌后先品一块完整鲜嫩的鱼肉，再将鱼汁、豉油与底部的金黄脆锅巴翻拌均匀大口享用。',
        heatLevel: '滚烫上桌',
        durationMinutes: 1,
        visualCue: '鱼肉雪白、米饭金亮、锅底一整张琥珀薄脆锅巴。',
        chefTip: '如用家用电饭煲复刻，可在“快煮饭”剩余最后8分钟时开盖铺鱼，同样鲜掉眉毛。',
      },
    ],
    homeAdaptation: {
      equipment: '传统广式瓦煲 / 砂锅效果最佳；没有砂锅也可用厚底铸铁锅或电饭煲轻松还原。',
      substitutions: [
        '海鲈鱼、东星斑、马友鱼、黄鱼甚至银鳕鱼排都极适合做海鱼焗饭。',
        '若想更丰富，可在铺鱼时一并放几粒去壳鲜虾仁或蛤蜊肉。',
      ],
      platingGuide: '直接连热气腾腾的砂锅坐木垫上桌，旁配一小壶温热豉油让食客按口味自由淋浇。',
    },
    tags: ['一人食神作', '一锅出鲜掉眉毛', '极高成功率', '广式煲仔'],
  },
  {
    id: 's1-06',
    name: '一鸭十吃 · 精萃三味',
    englishName: 'One Duck Ten Ways: Essence Trio Tasting',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战（荣叔惊叹名场面）',
    chefId: 'xunzhenwei-meishu',
    faction: '小厨',
    cuisine: '本帮菜',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 50,
    cookTimeMinutes: 90,
    baseServings: 2,
    image: '/images/dishes/s1-06-ten-duck.jpg',
    tagline: '两小时全鸭解构封神名场面，浓缩最具代表性的皮、骨、舌三味精萃',
    story:
      '第1期入局战中，“寻真味美叔”在两小时极限倒计时内将一整只普通鸭子解构为十道风格迥异的菜肴，展现出中餐“物尽其用”的最高哲学，令张勇（荣叔）惊叹不已。本食谱为您提炼其中最适合家庭厨房复刻的三道巅峰精华——【脆皮琥珀鸭胸卷】【陈皮老鸭清汤】【椒麻卤鸭舌】，一鸭三吃零浪费！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '把一只鸭子从皮到骨、从肉到内脏吃干抹净，每一种部位给它最匹配的温度和味型，这是中国厨师骨子里的惜物智慧！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '两小时出十道不重样的鸭料理，时间管理与解构能力简直令人难以置信。',
      },
    ],
    ingredients: [
      {
        category: '全鸭拆分部位',
        items: [
          { name: '带皮鲜鸭胸肉', amount: 300, unit: 'g', note: '做脆皮琥珀鸭卷' },
          { name: '鸭架与鸭腿骨', amount: 500, unit: 'g', note: '做陈皮老鸭清汤' },
          { name: '鲜鸭舌（或鸭掌）', amount: 150, unit: 'g', note: '做椒麻卤鸭舌' },
        ],
      },
      {
        category: '一味：脆皮鸭卷配料',
        items: [
          { name: '黄瓜细条与京葱丝', amount: 40, unit: 'g' },
          { name: '薄春饼皮（或生菜脆叶）', amount: 6, unit: '张' },
          { name: '甜面酱 + 蜂蜜 + 桂花酱', amount: 25, unit: 'g', note: '按3:1:0.5调匀蒸热' },
          { name: '五香粉与海盐', amount: 3, unit: 'g' },
        ],
      },
      {
        category: '二味：老鸭清汤 & 三味：椒麻鸭舌',
        items: [
          { name: '十年新会陈皮（泡软去白瓤）', amount: 5, unit: 'g' },
          { name: '老姜片与冬瓜块', amount: 150, unit: 'g' },
          { name: '青花椒（鲜藤椒更佳）', amount: 15, unit: 'g' },
          { name: '卤水酱汁（生抽20ml+花雕15ml+冰糖8g+八角1颗）', amount: 45, unit: 'ml' },
          { name: '小米辣圈', amount: 8, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '一鸭三拆',
        title: '清晰分切皮肉、骨架与鸭舌，三线并进省时高效',
        instruction:
          '鸭胸皮面划出细密菱形格纹（切至脂肪层不伤红肉），肉面抹海盐与五香粉冷藏腌20分钟；鸭架斩块冷水焯去血沫；鸭舌剪去喉管与老皮焯水3分钟后立刻冰水过凉保持脆爽。',
        heatLevel: '分段预处理',
        durationMinutes: 15,
        visualCue: '鸭皮格纹整齐清晰，鸭架净白无血污，鸭舌紧致弹脆。',
        chefTip: '鸭胸提前风干表皮15分钟，煎出的皮能像烤鸭一样咔哧作响。',
      },
      {
        stepNumber: 2,
        phase: '二味先炖：陈皮老鸭汤',
        title: '鸭架与陈皮文火慢煲1小时，出锅前下冬瓜',
        instruction:
          '汤锅放焯好的鸭架、姜片、泡发陈皮与1200ml开水，大火烧开撇油后转最小火加盖慢炖50分钟。最后15分钟下入去皮冬瓜块炖至半透明，加盐调味即可得一盏清甜解腻的老鸭清汤。',
        heatLevel: '小火慢煲 · 95°C',
        durationMinutes: 65,
        visualCue: '汤清味醇，陈皮柑橘香气化解鸭骨厚重感。',
        chefTip: '陈皮务必刮净内侧白色橘络，否则汤头会泛苦。',
      },
      {
        stepNumber: 3,
        phase: '三味同步：椒麻卤鸭舌',
        title: '卤香入味后冷浸青花椒油，脆嫩弹牙',
        instruction:
          '小锅放入卤水酱汁、150ml清水与葱姜煮沸，下鸭舌中小火卤煮12分钟后关火浸泡15分钟入味。捞出鸭舌，另起小勺将20ml热油泼在青花椒与小米辣上激出鲜麻油，淋拌鸭舌静置5分钟。',
        heatLevel: '中小火卤制 + 热油激麻',
        durationMinutes: 15,
        visualCue: '鸭舌琥珀透亮、油润发亮，入口先脆后鲜麻。',
        chefTip: '关火后在原卤中浸泡15分钟比一直猛煮更嫩，绝不缩水发柴。',
      },
      {
        stepNumber: 4,
        phase: '一味压轴：冷锅慢煎脆皮鸭胸',
        title: '冷锅皮朝下逼出鸭油，肉面微煎静置呈粉红五分熟',
        instruction:
          '不放油！平底锅冷锅放入鸭胸（皮朝下），开中小火慢煎7-8分钟逼出大量金黄鸭油（期间不断倒出多余鸭油），直至鸭皮金黄酥脆如琥珀。翻面煎肉面1分30秒至中心60°C，取出静置5分钟后斜切薄片。',
        heatLevel: '冷锅中小火慢煎 · 150°C',
        durationMinutes: 10,
        visualCue: '鸭皮深棕香脆，切开鸭肉呈玫瑰粉色多汁不干柴。',
        chefTip: '逼出的纯正鸭油千万别倒！留着烤土豆或炒青菜香到怀疑人生。',
      },
      {
        stepNumber: 5,
        phase: '三味同呈',
        title: '长盘依次排开三味品鉴顺序：清汤→脆卷→椒麻',
        instruction:
          '薄饼刷桂花甜面酱卷入脆皮鸭胸、黄瓜丝与葱丝斜切露馅；一旁配小瓷盏陈皮老鸭汤与冷盘椒麻鸭舌，从清雅到醇香再到鲜麻收尾，完成仪式感满分的家庭版“一鸭全席”。',
        heatLevel: '即刻呈席',
        durationMinutes: 4,
        visualCue: '一盘三色三味，皮脆肉嫩、汤清舌麻，极具中式私房宴席气度。',
        chefTip: '遵循“先淡后浓”的品鉴节奏：先喝清汤润口，再吃脆皮鸭卷，最后以椒麻鸭舌收尾最妙。',
      },
    ],
    homeAdaptation: {
      equipment: '汤锅 + 平底不粘锅/铸铁锅，三道菜交叉并行，总耗时约75分钟即可端出一桌大菜。',
      substitutions: [
        '超市直接购买冷鲜鸭胸+鸭架+盒装鸭舌，免去在家手拆整鸭的繁琐。',
        '没有薄春饼皮，用清爽的罗马生菜叶或紫苏叶卷鸭胸解腻又清爽。',
      ],
      platingGuide: '用一条长方形深色哑光托盘呈一字排开：左置白瓷小杯清汤、中置立式脆皮鸭卷、右置小碟椒麻鸭舌。',
    },
    tags: ['物尽其用', '一鸭三吃', '宴客品鉴套组', '中餐哲学'],
  },
  {
    id: 's1-07',
    name: '焦糖洋葱杏鲍菇配温泉蛋',
    englishName: 'Caramelized Onion & Seared King Oyster Mushroom with Onsen Egg',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'zhou-huan',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    baseServings: 2,
    image: '/images/dishes/s1-07-mushroom-egg.jpg',
    tagline: '六强女厨周欢的极简降维打击：把最平价的洋葱与菌菇做出米其林灵魂',
    story:
      'Ortensia 主厨周欢（小花儿）用最寻常的三种食材——洋葱、杏鲍菇与鸡蛋，演绎了法式精致料理的魔法：黄洋葱花35分钟慢火焦糖化出天然焦甜，杏鲍菇刻交叉花刀煎出宛若北海道干贝的炙烤焦香，顶端卧一颗63°C低温温泉蛋，一刀划破蛋黄裹满菌菇，瞬间征服评审团挺进六强。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '洋葱焦糖化的自然甘甜、杏鲍菇的炙烤鲜香、再加上蛋黄的丝滑乳化感，极简组合却达到了非常完整的口感与味觉闭环。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '不需要鲍参翅肚，能把几块钱的食材做出让人一口惊艳的精致感，这就是优秀主厨的创造力。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '粗壮新鲜杏鲍菇', amount: 260, unit: 'g', note: '选菌柄粗直者，切3cm厚圆墩' },
          { name: '黄皮洋葱', amount: 300, unit: 'g', note: '顺纹切3mm均匀细丝' },
          { name: '可生食无菌大鸡蛋', amount: 2, unit: '个', note: '制作63°C流心温泉蛋' },
        ],
      },
      {
        category: '法式焦糖化与炙煎调味',
        items: [
          { name: '无盐发酵黄油', amount: 30, unit: 'g', note: '分两次使用' },
          { name: '初榨橄榄油', amount: 15, unit: 'ml' },
          { name: '苹果醋或雪莉酒醋', amount: 8, unit: 'ml', note: '收尾提亮解甜腻' },
          { name: '日式淡口酱油（或生抽）', amount: 10, unit: 'ml', note: '赋予菌菇鲜味深度' },
          { name: '新鲜百里香与大蒜瓣', amount: 10, unit: 'g' },
          { name: '现磨黑胡椒与海盐片', amount: 3, unit: 'g' },
          { name: '欧芹/小葱香草油（点缀）', amount: 10, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '耐心焦糖化洋葱',
        title: '小火30分钟慢炒洋葱至深琥珀色，点醋提亮',
        instruction:
          '厚底锅放15g黄油与5ml橄榄油，倒入全部洋葱丝与1.5g海盐（促其快速出水），全程中小火慢炒约25-30分钟，隔2分钟翻拌一次；当锅底出现棕色焦糖层时，淋入1勺清水刮起融回洋葱中。炒至呈深琥珀酱状后，淋入8ml雪莉酒醋/苹果醋炒匀离火保温。',
        heatLevel: '中小火慢炒 · 125°C',
        durationMinutes: 30,
        visualCue: '洋葱缩至原体积1/4，色泽如太妃糖般浓稠油亮，入口甜润毫无辛辣感。',
        chefTip: '千万别心急加糖或开大火！真焦糖洋葱的深邃甘甜全靠时间把天然果糖逼出来。',
      },
      {
        stepNumber: 2,
        phase: '家庭零失败温泉蛋',
        title: '精确比例焖泡法，无低温慢煮机也能做出63°C温泉蛋',
        instruction:
          '若有低温慢煮机则63.5°C煮45分钟。若无机器：小奶锅烧开800ml沸水后立即离火，兑入200ml室温凉水（此时水温精准落在72°C左右），用勺子轻轻放入室温鸡蛋，立刻加盖静置焖泡16分钟后捞出过10秒冷水。',
        heatLevel: '离火焖泡 · 72°C自然降至63°C',
        durationMinutes: 16,
        visualCue: '磕开时蛋白如嫩豆花般半透明柔滑，蛋黄呈温润溏心膏状。',
        chefTip: '鸡蛋必须提前拿出冰箱回温至室温，否则蛋壳温差大容易裂开且内部偏生。',
      },
      {
        stepNumber: 3,
        phase: '杏鲍菇仿干贝雕煎',
        title: '双面刻细密菱格花刀，高温无油干煎逼水再淋黄油',
        instruction:
          '将3cm厚杏鲍菇圆墩两面分别划出3mm深度的细密交叉菱格刀纹。平底锅先不放油干煎杏鲍菇两面各2分钟逼出菌菇水汽，待表面出现干爽微焦纹后，加入10ml橄榄油与15g黄油、拍蒜、百里香，转中火不停用勺子将起泡的榛果黄油反复浇淋菇面（Basting），淋10ml淡口酱油收亮关火。',
        heatLevel: '先干煎后中火淋油 · 175°C',
        durationMinutes: 7,
        visualCue: '杏鲍菇纹路焦褐舒展如北海道带子，通体油亮紧弹、充满榛果黄油香。',
        chefTip: '“先干煎逼水再下油”是把蘑菇煎出肉感的核心技巧——带水下油只会把蘑菇煮软吸油。',
      },
      {
        stepNumber: 4,
        phase: '法式叠盘',
        title: '洋葱泥垫底、立码杏鲍菇，顶端轻卧流心温泉蛋',
        instruction:
          '温热浅口陶盘中央铺一圈温热的焦糖洋葱打底，错落码放3-4块焦香杏鲍菇墩，在中央留出小小凹槽，轻柔磕入温泉蛋。淋上几滴鲜翠香草油，撒上现磨黑胡椒与片状海盐，点缀嫩芽微蔬即刻上桌。',
        heatLevel: '趁温热即刻品尝',
        durationMinutes: 2,
        visualCue: '琥珀洋葱、金褐菌菇、嫩白蛋衣与翡翠绿油构成高级油画质感。',
        chefTip: '食用时请一刀划破温泉蛋黄，让温热蛋液裹挟洋葱甜与菌菇鲜一同入口！',
      },
    ],
    homeAdaptation: {
      equipment: '一口平底锅 + 一只小奶锅，全程不到45分钟即可在家端出人均500元 Bistro 招牌前菜。',
      substitutions: [
        '没有香草油，可将小葱绿+少许橄榄油微温浸泡5分钟滤出即得简易翡翠葱油。',
        '想做成主食，只需铺在一片烤脆的法棍酸面包上，就是满分早午餐！',
      ],
      platingGuide: '选用米白色带窑变黑点手工浅盘，留白40%最显法式轻奢质感。',
    },
    tags: ['平价食材米其林化', 'Bistro爆款', '零失败温泉蛋', '素食友好'],
  },
  {
    id: 's1-08',
    name: '刺葱油封东星斑配梅干菜鲍鱼汁',
    englishName: 'Prickly-Ash Confit Leopard Grouper with Preserved Mustard Abalone Jus',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'baodao-yizhimei',
    faction: '小厨',
    cuisine: '闽菜',
    verdict: '入局晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 35,
    cookTimeMinutes: 45,
    baseServings: 2,
    image: '/images/dishes/s1-08-grouper-abalone.jpg',
    tagline: '宝岛原住民刺葱辛香邂逅客家陈年梅干菜，低温油封锁住东星斑如玉嫩度',
    story:
      '来自中国台湾的实力小厨“宝岛一枝梅”在首期亮出极具辨识度的风土名片：将法式“油封（Confit）”低温技法引入顶级东星斑，用台湾山林野生刺葱炼制翠绿香料油，以60°C慢浸鱼排至晶莹透亮；盘底铺陈绍兴/客家风味梅干菜慢熬的浓稠鲍鱼汁，山林清香与深海鲜醇碰撞出惊人层次。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '刺葱带着柑橘和山胡椒的独特清香，瞬间把浓郁的梅干菜鲍鱼汁提亮了，鱼肉熟度精准到近乎苛刻，非常优雅的一道海鲜菜。',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '油封最怕油腻，但她用梅干菜的陈香和刺葱的辛芳把油脂感化解得干干净净，东星斑弹嫩无比。',
      },
    ],
    ingredients: [
      {
        category: '油封东星斑',
        items: [
          { name: '鲜活东星斑带皮净鱼排', amount: 300, unit: 'g', note: '分切2块厚排，彻底刮净鱼鳞' },
          { name: '台湾新鲜刺葱叶（或木姜子/青花椒叶替代）', amount: 20, unit: 'g' },
          { name: '精炼葡萄籽油或淡味橄榄油', amount: 250, unit: 'ml', note: '需没过鱼肉，用后可滤出再利用' },
          { name: '海盐（干腌鱼肉）', amount: 4, unit: 'g' },
          { name: '柠檬皮屑', amount: 2, unit: 'g' },
        ],
      },
      {
        category: '梅干菜鲍鱼浓汁',
        items: [
          { name: '优质陈年客家梅干菜', amount: 30, unit: 'g', note: '温水洗净泡15分钟切碎' },
          { name: '鲜鲍鱼（或干鲍边角/优质鲍鱼汁）', amount: 80, unit: 'g', note: '切片增鲜' },
          { name: '老鸡高汤', amount: 250, unit: 'ml' },
          { name: '花雕酒', amount: 15, unit: 'ml' },
          { name: '老抽与冰糖', amount: 8, unit: 'g', note: '老抽3ml + 冰糖5g 提亮上色' },
          { name: '冰黄油（或水淀粉）', amount: 10, unit: 'g', note: '收汁增亮挂釉' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '盐渍紧肉',
        title: '东星斑海盐薄腌15分钟，洗净吸干水分',
        instruction:
          '将东星斑鱼排均匀抹上4g海盐静置15分钟（渗透压使鱼肉蛋白紧致、油封时不易散碎且自带底味），随后用清水快速冲去表面多余盐分，用厨房纸彻底吸干水分。',
        heatLevel: '常温盐渍',
        durationMinutes: 15,
        visualCue: '鱼肉表面略呈紧实光泽，按压有弹性。',
        chefTip: '鱼皮保留红色鳞下胶质，低温油封后色泽会如珊瑚般绝美。',
      },
      {
        stepNumber: 2,
        phase: '炼制刺葱翠油',
        title: '温油浸萃刺葱与柠檬皮，保留清新柑橘山野香',
        instruction:
          '将刺葱叶焯水5秒立刻过冰水挤干，与250ml油一同小火升温至70°C后熄火浸泡15分钟（或取50ml油加刺葱叶用料理机高速打碎滤出翡翠色点缀油）。剩余香料油中加入柠檬皮屑维持在62°C-65°C。',
        heatLevel: '微温浸萃 · 65°C',
        durationMinutes: 15,
        visualCue: '油脂透出淡雅清新的柑橘与木质辛香，不冒烟不发焦。',
        chefTip: '油温绝不可超过75°C，否则刺葱娇嫩的芳香烃会瞬间挥发发苦。',
      },
      {
        stepNumber: 3,
        phase: '慢熬梅干菜鲍鱼汁',
        title: '干煸梅干菜逼出陈香，与鲍鱼高汤收浓成镜面酱',
        instruction:
          '小锅下少许底油，小火将泡发切碎的梅干菜煸炒3分钟至彻底散发浓郁酱香，下鲍鱼片微煎，烹入花雕酒，注入250ml老鸡高汤加冰糖和极少许老抽，中小火慢熬25分钟至汤汁浓缩剩约1/3。滤出浓汁（保留少许梅干菜碎炸脆做脆片），回锅离火搅入10g冰黄油乳化成光亮琥珀汁。',
        heatLevel: '中小火收浓 · 95°C',
        durationMinutes: 28,
        visualCue: '酱汁如丝绸般能均匀挂住勺背，咸鲜回甘带醇厚陈菜香。',
        chefTip: '滤出的梅干菜渣千万别扔，用气炸锅150°C烤5分钟就是神级风味脆粒！',
      },
      {
        stepNumber: 4,
        phase: '62°C低温油封东星斑',
        title: '将鱼排完全浸入62°C香料油，慢浸12分钟至半透玉质',
        instruction:
          '将控干的东星斑鱼排轻柔放入维持在62°C-65°C的刺葱香料油中（油面须完全没过鱼排），用极小火间歇加热控制油温恒定，慢封12-14分钟，直至用牙签轻插鱼肉最厚处毫无阻力、鱼肉呈现半透明珠光感，立刻用漏勺轻轻托起置于吸油纸上沥去浮油。',
        heatLevel: '恒温油封 · 62°C-65°C',
        durationMinutes: 13,
        visualCue: '鱼肉像凝脂玉石般洁白润泽，轻轻一拨即可呈蒜瓣状散开，零白蛋白析出。',
        chefTip: '如果看见鱼肉表面渗出大量白色蛋白泡沫，说明油温偏高了，应立即离火降温。',
      },
      {
        stepNumber: 5,
        phase: '山海合璧装盘',
        title: '琥珀鲍鱼汁铺底，点翠刺葱油与梅干菜脆',
        instruction:
          '预热深盘底部先舀入两勺温热的梅干菜鲍鱼浓汁，居中轻放油封东星斑（红皮朝上），撒上烤脆的梅干菜酥粒，在鲍鱼汁边缘环绕点缀5-6滴翡翠色刺葱油即成。',
        heatLevel: '温热上桌',
        durationMinutes: 2,
        visualCue: '珊瑚红鱼皮、琥珀浓汁与翡翠绿油交相辉映，宛若海岛艺术品。',
        chefTip: '剩下的刺葱油过滤装瓶冷藏，拿来拌面、淋蒸蛋或煎海鲜都香绝！',
      },
    ],
    homeAdaptation: {
      equipment: '小深奶锅（省油）+ 一支厨房探针温度计即可精准油封；用过一次的低温鱼油滤净后还可炒海鲜绝不浪费。',
      substitutions: [
        '内地不易买到新鲜台湾刺葱，可用“新鲜青花椒叶 + 少许青柠檬皮”或“云南木姜子油2滴”完美模拟柑橘木质辛香！',
        '东星斑可用厚切银鳕鱼、龙胆石斑鱼排替代。',
      ],
      platingGuide: '用带微深弧度的暖白或哑光黑釉盘盛装，让琥珀酱汁自然聚成明镜托起鱼排。',
    },
    tags: ['宝岛山海风味', '低温油封技法', '客味创新', '精细海鲜'],
  },
  {
    id: 's1-09',
    name: '伦敦手工油泼面',
    englishName: 'London Hand-Pulled Biangbiang Oil-Splashed Noodles',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 84进16 小厨入局战',
    chefId: 'wei-guirong',
    faction: '小厨',
    cuisine: '面点小吃',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 40,
    cookTimeMinutes: 10,
    baseServings: 2,
    image: '/images/dishes/s1-09-youpo-noodles.jpg',
    tagline: '把陕西手扯面卖进伦敦米其林推荐！一声滚油“滋啦”香彻演播厅',
    story:
      '“伦敦面条女王”魏桂荣凭一根正宗陕西手工宽面让挑剔的伦敦食客排起长队。在《一饭封神》第1期现场，她不靠炫技分子，只用醒透的筋道面团摔扯出如玉带般的裤带面，铺上关中秦椒面、独头蒜蓉与葱花，一勺200°C熟菜籽油泼下瞬间香气炸裂，诠释了中国人刻进DNA里的碳水浪漫。',
    flavorProfile: { umami: 4, aroma: 5, spicy: 4, tangy: 4, rich: 3 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '热油泼下去那一声响，整个演播厅的食欲全被点燃了！把中国传统面食文化原汁原味带到世界舞台，这份底气非常动人。',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '面条入口爽滑又有韧劲，辣子香而不呛、酸度开胃，简单的东西做到极致就是功夫。',
      },
    ],
    ingredients: [
      {
        category: '手工扯面团',
        items: [
          { name: '高筋面粉（蛋白含量12%以上）', amount: 300, unit: 'g' },
          { name: '常温清水', amount: 150, unit: 'ml', note: '精确50%含水量，筋道好扯不断' },
          { name: '细盐', amount: 3, unit: 'g', note: '大幅增强面筋延展性' },
          { name: '植物油（抹面剂子防粘）', amount: 20, unit: 'ml' },
        ],
      },
      {
        category: '灵魂油泼浇头',
        items: [
          { name: '陕西秦椒粗辣椒面（香辣）', amount: 16, unit: 'g' },
          { name: '细辣椒面（上色提亮）', amount: 6, unit: 'g' },
          { name: '新鲜大蒜泥', amount: 20, unit: 'g', note: '捣成蒜泥比切末更香' },
          { name: '大葱葱花 + 小香葱', amount: 25, unit: 'g' },
          { name: '熟白芝麻', amount: 8, unit: 'g' },
          { name: '十三香（或花椒粉）', amount: 2, unit: 'g' },
          { name: '纯正菜籽油（泼面专用）', amount: 55, unit: 'ml' },
        ],
      },
      {
        category: '酸鲜碗底与配菜',
        items: [
          { name: '酿造生抽', amount: 25, unit: 'ml' },
          { name: '陕西岐山香醋（或山西老陈醋）', amount: 30, unit: 'ml' },
          { name: '盐与极少许白糖', amount: 3, unit: 'g' },
          { name: '小油菜与绿豆芽', amount: 120, unit: 'g', note: '垫底爽脆解腻' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '三揉三醒出强筋',
        title: '盐水揉成偏硬光面团，分段搓条刷油深醒',
        instruction:
          '3g盐化入150ml清水，分次倒入面粉搅成絮状揉成团，盖湿布醒15分钟后再揉至表面光滑如玉（约3分钟）。将面团分成6个约75g的小剂子，搓成手指粗细的长条，拍扁成牛舌状，两面均匀刷足植物油码入盘中，密封室温深醒至少40分钟（天热需冷藏醒1小时）。',
        heatLevel: '室温深醒',
        durationMinutes: 40,
        visualCue: '轻拉面剂能轻松延展不回缩、不发硬断裂。',
        chefTip: '扯面不断的核心秘诀只有两个：加1%盐 + 刷足油醒够40分钟！',
      },
      {
        stepNumber: 2,
        phase: '调香醋汁与配菜',
        title: '碗底预调醋香酱油汁，宽水烧开准备烫菜',
        instruction:
          '大碗底提前倒入生抽、岐山香醋、少许盐和1g白糖拌匀备用（醋要热面蒸腾激香，绝不要最后才倒凉醋）。另取一大锅宽水大火烧沸。',
        heatLevel: '大火烧沸宽水',
        durationMinutes: 5,
        visualCue: '锅水翻滚起大泡，蒜泥、双椒面与葱花备齐于手边。',
        chefTip: '关中吃法讲究“碗底打醋，面顶泼辣”，拌开后每根面条酸辣均匀裹附。',
      },
      {
        stepNumber: 3,
        phase: '双手摔扯裤带面',
        title: '按压中缝两头抻拉摔打，下锅滚煮90秒',
        instruction:
          '取一根醒透的面片，用擀面杖在正中央横向压出一道凹痕（方便撕开变双根），双手捏住两端轻轻向两侧拉长，同时上下轻甩拍打案板发出“啪啪”声，拉至约70cm长、3cm宽薄片后沿中缝撕开，立刻下入滚水中，同时下豆芽与小油菜，煮沸点一次冷水再煮约1分30秒即可捞出。',
        heatLevel: '大火宽水滚煮 · 100°C',
        durationMinutes: 3,
        visualCue: '面带半透明微卷边，咬口中心无白芯，弹滑劲道。',
        chefTip: '手扯面非常薄，入锅90秒即熟，切勿久煮发软失去嚼劲。',
      },
      {
        stepNumber: 4,
        phase: '二段温油封神一泼',
        title: '码齐辣子蒜泥塔，200°C菜籽油分两次“滋啦”泼香',
        instruction:
          '面条与青菜控水铺入调好醋汁的大老碗，在面顶从下到上堆叠：蒜泥 → 葱花 → 十三香 → 粗细秦椒面 → 白芝麻。小锅将55ml菜籽油烧至刚冒微烟（约200°C），先泼一半在辣椒面与蒜泥正中央激出暴烈焦香，待油温稍降10秒至170°C再泼另一半出红亮辣油！立刻趁热从碗底翻拌均匀。',
        heatLevel: '热油二段泼香 · 200°C → 170°C',
        durationMinutes: 2,
        visualCue: '“滋啦”声响彻厨房，红油亮泽裹满雪白宽面，蒜香醋香椒香三位一体。',
        chefTip: '辣椒面一定要压在最上面、蒜泥压在下面！热油先烫香辣椒面再温柔逼出蒜香，蒜绝不发苦！',
      },
    ],
    homeAdaptation: {
      equipment: '家用案板 + 煮面大锅 + 小油勺，零门槛百分百复刻西安与伦敦同款神仙面。',
      substitutions: [
        '没时间揉面时，超市买“宽刀削面”或“鲜拉面”直接套用同一套碗底汁与二段泼油法，同样秒杀外卖！',
        '想吃豪华版，可顺手加一勺肉臊子或煎一颗流心荷包蛋。',
      ],
      platingGuide: '必须用粗犷厚重的深口大老碗盛装，油泼瞬间端上桌趁热拌匀，大口嗦面最过瘾！',
    },
    tags: ['碳水封神', '零难度复刻', '伦敦米其林推荐同款', '十分钟快手'],
  },
]

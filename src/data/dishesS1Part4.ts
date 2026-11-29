import { Dish } from '../types/culinary'

export const DISHES_S1_PART4: Dish[] = [
  {
    id: 's1-30',
    name: '山河宁夏滩羊排',
    englishName: '“Mountains & Rivers” Char-Grilled Ningxia Lamb Rack',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「宁夏滩羊」对决（九强自然派「山野里的哼哼」）',
    chefId: 'shanye-hengheng',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '对决胜出',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-30-mountain-lamb.jpg',
    tagline: '食野山桌的诗意山水画卷：炭烤焦香滩羊排配翠绿野葱薄荷酱、烤焦珍珠洋葱与菌菇',
    story:
      '自然派艺术家“山野里的哼哼”以中国山水画的意境迎战盐池滩羊：不用厚重孜然覆盖滩羊独有的乳脂甘甜，而是用野生薄荷、沙葱、烤核桃打成青翠“山峦香草酱”，以焦糖烤小洋葱与炭烤野生牛肝菌作“奇石”，衬托炭火焦香粉嫩的滩羊肋排，既有草原粗犷气息又有东方山水诗意！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '一端上来我就看到了宁夏的贺兰山和草原！沙葱薄荷酱的清冽把羊排的奶香衬得无比高级，这是一位真正有美食世界观的艺术家！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '炭烤火候精准，野菌和烤洋葱的焦甜为羊排带来了美妙的大地气息，视觉和味觉高度统一。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '宁夏盐池带骨羊肋排', amount: 420, unit: 'g', note: '表面干抹海盐、黑胡椒与少许干焙孜然粒' },
          { name: '鲜牛肝菌（或杏鲍菇+褐菇切片）', amount: 100, unit: 'g' },
          { name: '迷你珍珠红葱头（对半切保留根部）', amount: 6, unit: '颗' },
        ],
      },
      {
        category: '青翠山野香草酱',
        items: [
          { name: '鲜薄荷叶 20g + 香葱叶/沙葱 30g + 香菜叶 15g', amount: 65, unit: 'g' },
          { name: '烤香核桃仁（增坚果浓香与质感）', amount: 20, unit: 'g' },
          { name: '特级初榨橄榄油 50ml + 鲜青柠汁 12ml + 蒜瓣半颗 + 海盐 2g', amount: 65, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '破壁翡翠山野香草酱',
        title: '薄荷沙葱核桃与橄榄油青柠打碎，得清冽浓郁草原绿酱',
        instruction:
          '将洗净擦干的薄荷叶、沙葱/香葱、香菜叶、烤香核桃仁、半瓣蒜、50ml橄榄油、12ml青柠汁与2g海盐放入料理机，点动搅打至细腻又略带核桃微颗粒的翠绿香草酱备用。',
        heatLevel: '常温冷打',
        durationMinutes: 5,
        visualCue: '酱色翠绿如春山嫩草，香气清冽直透鼻尖。',
        chefTip: '用“点动模式”短时搅打避免刀片发热氧化把青绿香草打黑！',
      },
      {
        stepNumber: 2,
        phase: '焦香炙烤山珍配菜',
        title: '羊油边煎焦珍珠红葱与鲜牛肝菌，释放大地焦糖香',
        instruction:
          '厚铁锅大火烧热，先将羊排肥边立煎1分钟逼出清甜羊油，顺势将对半切的珍珠红葱头切面朝下煎至焦黑微甜、鲜牛肝菌片两面煎至金黄焦脆，撒极少许海盐盛出保温。',
        heatLevel: '中大火煎炙 · 190°C',
        durationMinutes: 6,
        visualCue: '红葱头切面呈深焦糖色内芯绵甜，菌菇焦香四溢。',
        chefTip: '用羊排自身逼出的羊油煎山野菌菇，两者风味天然融为一体！',
      },
      {
        stepNumber: 3,
        phase: '炭香煎烤五分熟羊排',
        title: '双面高温煎出焦壳入200°C烤6分钟，静置5分钟切块',
        instruction:
          '羊排两面抹薄盐、黑胡椒与极少许碾碎孜然粒，热锅猛火每面煎90秒至焦脆，入200°C烤箱烤6分钟（中心56°C）取出醒肉5分钟。若家有厨房喷枪，出盘前用火焰快扫表皮3秒赋予迷人明火炭烤气息！',
        heatLevel: '猛火煎 + 200°C烤6分钟',
        durationMinutes: 12,
        visualCue: '表层焦脆炭香、切面玫瑰粉嫩多汁。',
        chefTip: '盐池滩羊本身奶香极足，孜然只需“若有若无”的极少许，切忌厚撒盖住本味！',
      },
      {
        stepNumber: 4,
        phase: '山河画卷艺术摆盘',
        title: '翡翠香草酱绘山脉曲线，错落叠放羊排、烤菌与焦糖葱',
        instruction:
          '深色火山岩长盘上用勺背将翠绿香草酱画出一道蜿蜒山河曲线，错落摆入粉嫩羊排、焦糖珍珠葱与金黄野生菌菇，点缀几颗酸甜石榴籽或干蔓越莓碎即成一幅可食用的塞上山河图！',
        heatLevel: '温热上桌',
        durationMinutes: 2,
        visualCue: '黑岩、翠酱、粉肉、焦菌、红果，高级自然美学跃然盘上。',
        chefTip: '薄荷青柠香草酱配烤羊排简直天造地设，吃再多也不腻！',
      },
    ],
    homeAdaptation: {
      equipment: '厚底平底锅 + 家用烤箱/空气炸锅，无需明火炭炉也能轻松复刻山野高级感！',
      substitutions: [
        '买不到宁夏沙葱用“普通小葱绿+嫩蒜苗”替代，搭配薄荷叶照样清香逼人！',
      ],
      platingGuide: '强烈推荐用深黑色天然火山岩板或暗灰粗陶盘，瞬间撑起“山河”意境。',
    },
    tags: ['自然派山水摆盘', '清冽薄荷香草酱', '谢霆锋高度评价', '第2期1V1'],
    duelId: 'duel-s1-lamb',
  },
  {
    id: 's1-31',
    name: '脆皮香草伊犁奶皮子烧酿羊柳配奶皮子焗土豆',
    englishName: 'Herb-Crusted Yili Milk-Skin Stuffed Lamb Loin & Gratin',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「新疆伊犁奶皮子」对决（香港传奇大厨梁伟浩）',
    chefId: 'liang-weihao',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '经典名作',
    difficulty: '大师挑战',
    prepTimeMinutes: 40,
    cookTimeMinutes: 45,
    baseServings: 2,
    image: '/images/dishes/s1-31-milkskin-lamb.jpg',
    tagline: '香港私房菜鼻祖的法式新疆恋歌：醇厚伊犁奶皮子化作奶油芝士，酿羊柳更焗出金丝千层土豆',
    story:
      '从业逾三十年的“用心梁厨”梁伟浩面对新疆伊犁奶皮子，一针见血地看穿它与顶级法式浓奶油、陈年芝士的共通基因：一半奶皮子切碎与香草面包糠酿烤羊柳，一半层层夹入薄切千层土豆中慢焗出拉丝焦脆金壳，既有西北草原的浓郁乳香，又有法兰西殿堂料理的优雅工整！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '用新疆伊犁奶皮子替代格鲁耶尔芝士去做经典法式焗千层土豆（Potato Gratin），香气比传统版还要醇厚十倍，老前辈功力深厚！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '羊柳嫩滑多汁，香草酥皮咔嚓脆香，千层土豆入口即化，非常成熟高级的大师作品。',
      },
    ],
    ingredients: [
      {
        category: '伊犁奶皮子千层焗土豆（绝对王炸配菜！）',
        items: [
          { name: '黄心土豆（削皮刨1.5mm极薄均匀片，切忌过水洗淀粉！）', amount: 300, unit: 'g' },
          { name: '新疆原味伊犁奶皮子（切细丝）', amount: 60, unit: 'g', note: '融化后奶香碾压普通芝士' },
          { name: '淡奶油 100ml + 鲜牛奶 60ml + 蒜泥 5g + 肉豆蔻粉极少许 + 盐 2.5g', amount: 170, unit: 'g' },
        ],
      },
      {
        category: '香草奶皮子脆皮羊柳',
        items: [
          { name: '去筋纯羊里脊肉（羊柳）', amount: 280, unit: 'g' },
          { name: '伊犁奶皮子碎 25g + 法式面包糠 35g + 欧芹迷迭香末 15g + 软化黄油 20g', amount: 95, unit: 'g' },
          { name: '第戎芥末酱（粘合酥衣）', amount: 12, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '烘焙拉丝奶皮子千层土豆',
        title: '土豆薄片与奶皮子层层叠满烤盅，淋淡奶油180°C焗40分钟',
        instruction:
          '小烤皿抹黄油，铺两层1.5mm土豆薄片，撒少许伊犁奶皮子丝、盐与黑胡椒，浇一勺混合了蒜泥与肉豆蔻粉的牛奶淡奶油液；如此反复叠满6-8层，最顶层厚铺一层奶皮子丝！盖锡纸180°C烤30分钟至竹签轻松穿透，揭锡纸升温210°C再烤10分钟至顶层奶皮子起焦金脆壳。',
        heatLevel: '烤箱 180°C 30分 → 210°C 10分',
        durationMinutes: 40,
        visualCue: '顶层奶皮子焦金起泡香彻厨房，切开千层软糯拉丝。',
        chefTip: '土豆片千万不要泡水洗掉表面淀粉！天然土豆淀粉正是让千层紧实成糕的粘合剂！',
      },
      {
        stepNumber: 2,
        phase: '调香草奶皮子脆衣 + 封煎羊柳',
        title: '香草面包糠拌奶皮子黄油成翠绿酥衣，猛火快煎羊柳锁汁',
        instruction:
          '将面包糠、欧芹迷迭香末、25g奶皮子碎与20g软化黄油搓成翠绿颗粒状酥衣。羊柳抹盐黑胡椒，大火热锅四面快煎共90秒至表面焦褐即刻取出（中心仍生），稍凉刷一层薄薄的第戎芥末酱，顶面厚厚压满翠绿香草奶皮子酥衣。',
        heatLevel: '大火快煎 90秒',
        durationMinutes: 6,
        visualCue: '羊柳表面铺满翠绿酥粒，色泽清新诱人。',
        chefTip: '羊柳极嫩易老，前期封煎绝不能超过2分钟！',
      },
      {
        stepNumber: 3,
        phase: '高温快烤成脆皮五分熟',
        title: '210°C高温烘烤7分钟至脆皮金香，醒肉5分钟斜切合盘',
        instruction:
          '将铺好酥衣的羊柳送入210°C烤箱烤7分钟至顶层酥衣金黄酥脆、羊柳中心精准达55°C（玫瑰粉嫩五分熟），取出静置醒肉5分钟。斜切厚片，与滚烫切方的伊犁奶皮子千层焗土豆并排装盘，淋一勺红酒羊肉原汁即成！',
        heatLevel: '烤箱 210°C · 7分钟',
        durationMinutes: 12,
        visualCue: '翠绿酥脆外衣、粉红流汁羊柳、焦金千层奶皮子土豆三重奢华交响。',
        chefTip: '单单把步骤1的“伊犁奶皮子千层焗土豆”拿出来做配菜，就能秒杀99%西餐厅！',
      },
    ],
    homeAdaptation: {
      equipment: '家用电烤箱 + 平底锅即可完美复刻香港私房菜传奇名肴！',
      substitutions: [
        '买不到鲜新疆伊犁奶皮子时，网购真空袋装“内蒙古/新疆原味纯奶皮子”或用“帕玛森芝士+重奶油”平替。',
        '不吃羊肉可将羊柳无缝替换为“猪里脊”或“牛菲力”！',
      ],
      platingGuide: '温热暗灰西餐大圆盘，方正千层土豆立于左侧，斜切羊柳叠放右侧，简洁大气。',
    },
    tags: ['香港私房菜传奇', '新疆奶皮子神用法', '神级千层焗土豆', '第2期1V1'],
    duelId: 'duel-s1-milkskin',
  },
  {
    id: 's1-32',
    name: '奶皮子酸菜鲛鱼烩饭',
    englishName: 'Yili Milk-Skin & Pickled Mustard Mackerel Fish-Soup Risotto',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「新疆奶皮子」对决（狮城黑马 叶健楷）',
    chefId: 'ye-jiankai',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '对决胜出',
    difficulty: '进阶功底',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s1-32-milkskin-risotto.jpg',
    tagline: '马来西亚“鱼头米粉”的星厨华丽变身：新疆奶皮子代淡奶入鱼汤烩饭，老坛酸菜脆粒绝妙破腻',
    story:
      '新加坡米其林二星主厨叶健楷将马来西亚街头国民美食“淡奶鱼头米粉”与意大利 Risotto 结合：以新疆伊犁奶皮子化入浓白鱼骨汤替代传统淡奶，小火分次烩出浓郁丝绒鱼汤饭；顶卧皮脆肉弹的香煎马鲛鱼排，再以干煸脆香的潮汕/四川酸菜碎破去奶腻，一举赢下对决！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '用奶皮子复刻南洋鱼头米粉的奶汤基因，再用酸菜和姜丝提鲜解腻，意大利烩饭的米芯口感极佳，文化融汇堪称天才！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '第一口满嘴鱼汤与奶皮子的醇厚，紧接着酸菜的酸脆跳出来让你想马上吃第二口，非常抓人的味道！',
      },
    ],
    ingredients: [
      {
        category: '主料与浓鱼汤',
        items: [
          { name: '鲜马鲛鱼（鲅鱼）厚鱼排（带皮，鱼骨熬汤）', amount: 260, unit: 'g' },
          { name: '意大利烩饭米（Arborio / Carnaroli，或东北珍珠生米）', amount: 160, unit: 'g', note: '切忌淘洗保留表面淀粉出浓汁' },
          { name: '新疆伊犁奶皮子（撕碎入汤融化）', amount: 50, unit: 'g' },
          { name: '奶白鱼骨浓汤（鱼骨煎黄加姜片滚水熬15分钟滤出）', amount: 650, unit: 'ml' },
        ],
      },
      {
        category: '解腻酸菜脆与增香配料',
        items: [
          { name: '潮汕酸咸菜 / 四川老坛酸菜（洗净切极细丁）', amount: 45, unit: 'g', note: '干煸至微脆去多余酸水' },
          { name: '红葱头碎 20g + 姜末 10g + 干白葡萄酒/花雕 35ml', amount: 65, unit: 'g' },
          { name: '熟葱油与细香葱花', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '熬奶白鱼汤 + 煸脆酸菜',
        title: '鱼骨煎黄滚水熬出650ml奶白鱼汤，干煸酸菜碎成风味脆粒',
        instruction:
          '鱼骨姜片煎至金黄冲入800ml滚开水大火滚熬15分钟滤得650ml奶白鲜鱼汤保温；小锅放极少许油把切极细的酸菜碎与少许白糖小火慢煸4分钟至干爽微脆盛出备用。',
        heatLevel: '大火熬鱼汤 + 小火煸酸菜',
        durationMinutes: 16,
        visualCue: '鱼汤浓白醇鲜，酸菜粒金黄干香不水塌。',
        chefTip: '酸菜碎必须煸干水分加一点点糖吊鲜，入口酸香清脆不死咸！',
      },
      {
        stepNumber: 2,
        phase: '分次加汤烩出奶皮子浓饭',
        title: '生米炒透烹酒，分五次兑入滚烫鱼汤并融化伊犁奶皮子',
        instruction:
          '厚底锅少油炒软红葱头与姜末，倒入160g生烩饭米中火翻炒2分钟至米边呈半透明状，烹入35ml白葡萄酒/花雕炒干。随后每次舀入120ml滚烫鱼汤，中火不断轻柔搅拌至快吸收时再加下一勺，约16分钟至米粒软糯中心略带一丝弹牙筋道（Al Dente）；关火立刻拌入50g撕碎的伊犁奶皮子与一半脆酸菜疯狂搅匀乳化！',
        heatLevel: '中火分次搅拌烩煮 · 98°C',
        durationMinutes: 18,
        visualCue: '烩饭如丝绒波浪般缓缓流动，充满浓醇鱼鲜与奶皮子焦乳香。',
        chefTip: '关火再拌奶皮子能完美利用余温融化乳脂，绝不会油水分离！',
      },
      {
        stepNumber: 3,
        phase: '高火脆皮香煎马鲛鱼',
        title: '吸干马鲛鱼皮煎至金脆，肉面快煎保持雪白多汁',
        instruction:
          '烩饭最后5分钟时，平底锅高火少油将抹盐的马鲛鱼排皮朝下煎2分30秒至鱼皮焦脆金黄，翻面煎1分钟至刚好熟透不柴即起锅。',
        heatLevel: '中高火脆煎 · 190°C',
        durationMinutes: 4,
        visualCue: '鱼皮金脆紧实，鱼肉嫩白带蒜瓣纹。',
        chefTip: '马鲛鱼最怕煎老发干，两面总计3分半钟恰到好处！',
      },
      {
        stepNumber: 4,
        phase: '酸菜脆与葱油画龙点睛',
        title: '深盘盛入丝绒奶皮子烩饭，卧脆皮鲛鱼撒酸菜脆粒',
        instruction:
          '深口温盘舀入浓郁流淌的奶皮子鱼汤烩饭，轻震盘底使其平整如镜，居中稳放脆皮马鲛鱼排，顶撒剩余香脆酸菜粒与翡翠葱花，绕淋数滴醇香葱油即成！',
        heatLevel: '趁热上桌',
        durationMinutes: 2,
        visualCue: '奶白烩饭、金脆鱼排、琥珀酸菜脆与翡翠葱油相映成趣。',
        chefTip: '这一碗既像南洋鱼头米粉，又像顶级意大利海鲜 Risotto，吃一口直接上瘾！',
      },
    ],
    homeAdaptation: {
      equipment: '汤锅 + 平底厚炒锅即可复刻，家庭日常用东北五常生米同样能烩出浓郁奶香！',
      substitutions: [
        '没有马鲛鱼排可用“鲜鲈鱼排”或“银鳕鱼块”完美替代。',
      ],
      platingGuide: '选复古浅口深色手工陶盘，凸显乳白丝绒烩饭与金脆鱼皮质感。',
    },
    tags: ['南洋移民风味', '鱼头米粉升维', '丝绒奶皮子烩饭', '第2期1V1'],
    duelId: 'duel-s1-milkskin',
  },
  {
    id: 's1-33',
    name: '长白山刺老芽五香腊肉鱼肚脆卷',
    englishName: 'Changbai Mountain Aralia Shoot Five-Spice Crispy Roll & Tempura',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「东北刺老芽」宝藏野菜对决（杨康 × 杨艳彬）',
    chefId: 'yang-kang',
    faction: '小厨',
    cuisine: '闽菜',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s1-33-aralia-roll.jpg',
    tagline: '山海双绝的闽南五香卷革新：长白山“树头菜之王”根叶分离，一半酿入腊肉鱼肚、一半轻炸成天妇罗',
    story:
      '东北长白山名贵山珍“刺老芽”素有“天下第一山珍”美誉，嫩叶清香、嫩茎爽脆。闽菜两大实力派在1V1对决中默契采用了“根叶分离”的高级结构法：将爽脆刺老芽茎与闽南五香腊肉、软糯花胶鱼肚卷入极薄豆腐皮炸成酥脆五香卷；娇嫩芽尖裹冰水天妇罗轻炸如翠羽，一山一海相得益彰！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '把刺老芽的茎和叶分开处理太懂食材了！嫩芽炸完入口化渣带着独特松木野菜清香，五香卷里鱼肚的糯和腊肉的咸香衬得极妙。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '把东北山珍自然融入闽南经典的五香卷结构里，油温控制极其干爽不油腻，完成度极高。',
      },
    ],
    ingredients: [
      {
        category: '主料：根叶分离处理',
        items: [
          { name: '鲜长白山刺老芽（或鲜香椿芽/嫩芦笋尖替代）', amount: 180, unit: 'g', note: '嫩叶尖留6枝炸天妇罗，脆茎切细段入五香卷' },
          { name: '广式/湘式烟熏腊肉（蒸软切细丁）', amount: 60, unit: 'g' },
          { name: '发好软糯鱼肚（花胶或鲜虾仁丁替代）', amount: 80, unit: 'g', note: '切细条增海味胶质' },
          { name: '鲜马蹄碎 35g + 猪瘦肉末 60g + 闽南薄油豆皮（腐皮） 2张', amount: 110, unit: 'g' },
        ],
      },
      {
        category: '闽南五香调料 & 冰脆天妇罗浆',
        items: [
          { name: '闽南五香粉 2g + 红薯淀粉 15g + 蛋液 20g + 盐 2g + 白胡椒 1g', amount: 40, unit: 'g' },
          { name: '冰低筋粉 40g + 冰苏打水 65ml（炸刺老芽嫩尖用）', amount: 105, unit: 'g' },
          { name: '闽南甜辣酱（或桔油酸辣蘸酱）', amount: 25, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '根叶分离 + 调五香山海馅',
        title: '刺老芽脆茎焯水去涩，拌入腊肉、鱼肚、马蹄与五香粉',
        instruction:
          '刺老芽洗净去根部硬刺，分出6枚完整漂亮嫩芽尖擦干备用；其余脆茎沸水加几滴油焯烫40秒过冰水去微涩沥干切小段。将刺老芽茎、蒸软腊肉丁、鱼肚条、马蹄碎、猪瘦肉末、五香粉、盐、蛋液与红薯淀粉顺方向抓匀成有黏性的山海五香馅。',
        heatLevel: '快焯 + 拌馅',
        durationMinutes: 15,
        visualCue: '馅料翠绿红白相间，散发浓郁闽南五香与烟熏腊味。',
        chefTip: '刺老芽含少量单宁略微发涩，沸水40秒快焯过冰水后瞬间清甜爽脆！',
      },
      {
        stepNumber: 2,
        phase: '腐皮紧卷蒸定型',
        title: '薄油豆皮铺馅紧卷成细长条，封口刷蛋液微蒸5分钟',
        instruction:
          '薄油豆皮剪成15×20cm长方形，在底端铺一条直径2.5cm的山海馅，紧实卷成圆柱，边缘涂蛋液粘紧。入蒸锅中火微蒸5分钟定型熟透后取出晾凉至表皮干爽（先蒸后炸绝不夹生且省油！）。',
        heatLevel: '中火微蒸 5分钟',
        durationMinutes: 8,
        visualCue: '五香卷笔直紧实不露馅。',
        chefTip: '腐皮如果太干易碎，用微湿的干净毛巾轻拍一下立刻柔韧好卷！',
      },
      {
        stepNumber: 3,
        phase: '二段炸五香卷 + 冰浆快炸芽尖',
        title: '175°C炸五香卷至琥珀咔哧脆；嫩芽尖挂极薄冰浆快炸35秒',
        instruction:
          '油锅烧至175°C，下蒸好的五香卷中火炸3分钟至通体金黄极脆捞出吸油斜切厚段。接着把留出的6枚刺老芽嫩尖轻挂冰苏打水低筋粉薄糊，投入180°C油中快炸35秒至面衣蓬松起雪花脆衣、内部依然碧绿立刻捞出，撒少许海盐片！',
        heatLevel: '油炸 · 175°C-180°C',
        durationMinutes: 5,
        visualCue: '斜切五香卷外脆如蝉翼内馅丰盈，刺老芽天妇罗轻盈透翠如羽翼。',
        chefTip: '刺老芽天妇罗绝对不能炸老！35秒出锅才能保住“咬破雪衣满口山林嫩香”！',
      },
      {
        stepNumber: 4,
        phase: '山海双态装盘',
        title: '黑石板错落立码五香脆卷与翠羽天妇罗，佐闽南甜辣酱',
        instruction:
          '黑色石板上依次斜立码放4段五香脆卷露出精致剖面，一侧轻盈搭放2枚翡翠刺老芽天妇罗，旁配一小碟酸甜微辣的闽南桔油甜辣酱即成！',
        heatLevel: '趁酥脆滚烫即刻享用',
        durationMinutes: 2,
        visualCue: '金褐五香卷与雪衣翠芽对比鲜明，一山一海一口尽享。',
        chefTip: '春天用鲜香椿芽或鲜芦笋尖复刻这套“五香卷+天妇罗双吃”，全家赞不绝口！',
      },
    ],
    homeAdaptation: {
      equipment: '家用蒸锅 + 小奶锅（或空气炸锅190°C喷油烤五香卷8分钟免宽油）！',
      substitutions: [
        '非春季买不到刺老芽，强烈推荐用“新鲜芦笋”或“春季香椿芽”完美平替！',
      ],
      platingGuide: '黑色长板配白瓷小酱碟，兼具闽南茶席雅韵与日料天妇罗轻盈感。',
    },
    tags: ['东北山珍入闽菜', '根叶分离绝技', '五香卷升维', '第2期1V1'],
  },
  {
    id: 's1-34',
    name: '香辣气泡虾（小厨辣味战队名作）',
    englishName: 'Crispy Chili-Oil Bubble Prawns with Roasted Shell Bisque',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 第3期 · 「酸、辣、鲜」团队战（燃少 × 光头火夫 × 鱼鲜人）',
    chefId: 'ran-shao',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 25,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s1-34-bubble-shrimp.jpg',
    tagline: '小厨辣味天团的惊艳分子物理创意：红油融气泡脆浆裹大虾，膨出透明琥珀辣气泡球！',
    story:
      '第一季第3期“酸辣鲜”团队战中，燃少、光头火夫、鱼鲜人、厦夜星厨四位顶流小厨强强联手，迎战大厨队的烧椒鲈鱼。他们打破常规炸虾做法，把特制川味红油与苏打水融入淀粉气泡浆，将整只弹牙大虾炸出蓬松空心、透着火红微辣的“气泡脆壳”，蘸浓郁辣味虾头浓汁，一咬酥爆！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 4, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这个气泡外壳太炫酷了！不像传统厚面糊那么死沉，咬下去轻得像膨化虾片一样爆开，里面大虾还脆弹带汁，年轻团队的创意满分！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '虾头熬出的香辣浓汁非常有深度，和空心红油脆壳形成完美的干湿对比。',
      },
    ],
    ingredients: [
      {
        category: '大虾主料',
        items: [
          { name: '鲜活大黑虎虾 / 明虾（去头去壳留尾扇，虾头留用）', amount: 10, unit: '只', note: '腹部轻划3小刀拉直防炸卷' },
          { name: '海盐 2g + 白胡椒 1g + 料酒 10ml（微腌底味）', amount: 13, unit: 'g' },
        ],
      },
      {
        category: '红油空心气泡脆浆（核心物理配方）',
        items: [
          { name: '玉米淀粉 45g + 低筋面粉 35g + 糯米粉 15g', amount: 95, unit: 'g', note: '糯米粉赋予空心鼓泡延展性！' },
          { name: '无铝泡打粉', amount: 3, unit: 'g' },
          { name: '冰镇苏打水（强气泡水）', amount: 105, unit: 'ml' },
          { name: '川式香辣红油（清亮无渣）', amount: 18, unit: 'ml', note: '既给脆衣赋红亮色又带椒香！' },
        ],
      },
      {
        category: '香辣虾头浓汁与辣粉',
        items: [
          { name: '虾头 10个 + 蒜末 15g + 豆瓣酱 10g + 淡奶油 30ml + 高汤 120ml', amount: 220, unit: 'g' },
          { name: '川味辣椒花椒干粉 + 青柠皮屑', amount: 8, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '榨熬辣味虾头丝绒蘸汁',
        title: '虾头小火煸出红虾油，合豆瓣高汤熬浓加淡奶油收成挂勺蘸酱',
        instruction:
          '小锅20ml油中火压炒10个虾头至红香焦脆，加蒜末与10g剁细豆瓣酱炒香，冲入120ml高汤滚熬8分钟用力压滤出浓缩虾汤；回锅加入30ml淡奶油小火收至浓稠丝滑，关火挤入几滴柠檬汁保温备用。',
        heatLevel: '中火压炒 + 收浓',
        durationMinutes: 12,
        visualCue: '酱汁呈诱人橘红丝绒质感，鲜辣醇厚。',
        chefTip: '加入少许淡奶油能让辣味虾头汤瞬间化作高级法式 Bisque 质感，蘸脆虾绝杀！',
      },
      {
        stepNumber: 2,
        phase: '调制冰红油气泡浆',
        title: '三粉加泡打粉拌入冰苏打水，最后淋入清红油轻搅',
        instruction:
          '玉米淀粉、低筋粉、糯米粉与泡打粉拌匀，缓缓倒入105ml冰镇强气泡苏打水轻拌至酸奶般浓稠，最后淋入18ml清亮香辣红油轻拌3圈（可见细密橘红气泡悬浮）。',
        heatLevel: '低温调浆',
        durationMinutes: 3,
        visualCue: '面浆呈淡橘红色、挂勺流畅、气泡绵密。',
        chefTip: '加15g糯米粉+泡打粉+冰苏打水，遇180°C高温瞬间膨胀出空心大脆泡！',
      },
      {
        stepNumber: 3,
        phase: '180°C高油温炸出红亮气泡壳',
        title: '大虾捏尾裹满红油气泡浆，高油温炸2分钟膨松金脆',
        instruction:
          '大虾彻底吸干水分轻扑一层薄干淀粉防脱浆。油锅烧至180°C，捏住虾尾将虾身浸入红油气泡浆挂匀，逐只投入热油中炸约2分钟，看见外壳迅速鼓胀成玲珑透亮的红金气泡脆衣即捞出控油；趁滚烫筛上一层极细川味麻辣粉与青柠皮屑！',
        heatLevel: '高油温快炸 · 180°C',
        durationMinutes: 4,
        visualCue: '外壳轻盈蓬松满布脆泡，泛红油微光，内虾雪白Q弹爆汁！',
        chefTip: '切忌一次全倒进锅里粘连！分批每次炸3-4只才能个个圆润气泡饱满。',
      },
      {
        stepNumber: 4,
        phase: '双味呈现',
        title: '黑盘铺浓郁虾头辣酱，错落架立香辣气泡大虾',
        instruction:
          '深色哑光盘一侧抹上一大勺温热浓郁的香辣虾头浓汁，另一侧错落堆叠脆响诱人的香辣气泡虾，趁滚烫酥脆上桌，沾酱入口直接香迷糊！',
        heatLevel: '趁脆即食',
        durationMinutes: 1,
        visualCue: '橘红脆泡大虾视觉震撼，派对宴客秒光盘！',
        chefTip: '这道气泡脆浆配方拿来炸莲藕、炸杏鲍菇或炸鸡柳一样酥到掉渣！',
      },
    ],
    homeAdaptation: {
      equipment: '小深奶锅仅需350ml油即可炸出满盘高级餐厅级香辣气泡大虾！',
      substitutions: [
        '不能吃太辣可将红油换为“甜椒红油”，微辣鲜香小朋友也超爱吃！',
      ],
      platingGuide: '哑光黑石盘配一小盏橘红虾头浓汁，点缀微型香菜芽。',
    },
    tags: ['小厨辣味天团', '空心气泡脆壳秘籍', '虾头浓汁一虾两用', '派对王炸'],
  },
  {
    id: 's1-35',
    name: '百香果柠檬酸汁拌生腌虾',
    englishName: 'Modern Cantonese Passionfruit & Yuzu Raw-Marinated Prawns',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 第3期 · 「酸、辣、鲜」团队战大厨酸味组代表作（陈晓东）',
    chefId: 'chen-xiaodong',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 30,
    cookTimeMinutes: 5,
    baseServings: 2,
    image: '/images/dishes/s1-35-passionfruit-shrimp.jpg',
    tagline: '黑珍珠二钻“跃·Yue”现代粤菜绝活：潮汕生腌“毒药”遇见热带百香果与青柠，清爽酸辣入魂',
    story:
      '第一季团队“酸味组”对决中，广州现象级餐厅“跃·Yue”总厨陈晓东为潮汕生腌注入先锋热带灵魂：用秘鲁酸橘汁腌鱼（Ceviche）思路重构传统酱油生腌，将新鲜百香果、青柠、柚子醋与潮汕鱼露小米辣调成明亮酸甜鲜汁，把晶莹如琉璃的刺身级大虾腌成入口即化、酸辣冰爽的“高级果酸毒药”！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 5, rich: 3 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '传统潮汕生腌往往偏咸，加入百香果和青柠果酸后瞬间轻盈了十倍，不仅去腥提鲜，还把虾肉激发出微脆果冻质感，Balance 极佳！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '现代粤菜就该是这样——既有岭南生腌的魂，又有南美和东南亚的明亮酸香，一口清醒！',
      },
    ],
    ingredients: [
      {
        category: '刺身级生腌主料',
        items: [
          { name: '刺身级生食甜虾 / 牡丹虾 / 超新鲜去壳冰镇黑虎虾仁', amount: 240, unit: 'g', note: '务必选购可生食级别！（怕生者可80°C微烫25秒冰镇做熟醉版）' },
          { name: '高浓度冰镇饮用水 + 20ml高度白酒（杀菌紧肉用）', amount: 300, unit: 'ml' },
        ],
      },
      {
        category: '热带百香果潮汕酸辣汁',
        items: [
          { name: '成熟紫皮百香果（挖出原汁果肉，一半滤籽一半留籽）', amount: 2, unit: '颗' },
          { name: '鲜青柠汁 20ml + 日式柚子醋/白米醋 15ml', amount: 35, unit: 'ml' },
          { name: '潮汕头道鱼露 15ml + 白酱油/生抽 15ml', amount: 30, unit: 'ml' },
          { name: '蜂蜜或白砂糖（柔和果酸）', amount: 12, unit: 'g' },
          { name: '小米辣细圈 10g + 蒜蓉 10g + 香菜梗碎 12g + 紫洋葱细丝 20g', amount: 52, unit: 'g' },
          { name: '冷榨香草橄榄油（点缀增香滑）', amount: 10, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '高度白酒冰洗紧肉',
        title: '虾仁挑净泥线，冰水加高度白酒轻泡3分钟杀菌增脆',
        instruction:
          '可生食大虾仁去壳挑净背腹虾线，放入300ml冰水与20ml高度白酒中冰泡3分钟（彻底去腥杀菌并令虾肉瞬间收紧如冰脆果冻），捞出用厨房纸彻底吸干表面水分。（如给老人孩子或肠胃敏感者食用，可将虾仁入80°C葱姜水微烫25秒立刻投入冰水镇脆，口感同样惊艳！）',
        heatLevel: '冰镇冷浸 · 2°C',
        durationMinutes: 8,
        visualCue: '虾仁晶莹剔透如羊脂玉，手感极其紧实弹牙。',
        chefTip: '一定要彻底吸干虾身水分再淋酸汁，避免水分稀释果酸鲜味！',
      },
      {
        stepNumber: 2,
        phase: '调和热带果酸潮汕汁',
        title: '百香果、青柠、鱼露、蒜辣蜂蜜充分融合冷藏',
        instruction:
          '将1颗百香果过筛取纯金汁、另1颗留脆籽增视觉与咬感；与青柠汁、柚子醋、潮汕鱼露、白酱油、蜂蜜彻底搅至糖融，拌入小米辣圈、蒜蓉、香菜梗与冰浸紫洋葱丝，尝味调整至“明亮果酸→鲜甜→微辣”的黄金比例，冷藏10分钟激香。',
        heatLevel: '冷藏调汁 · 4°C',
        durationMinutes: 10,
        visualCue: '酱汁金红璀璨、散发浓郁百香果与青柠香草芬芳。',
        chefTip: '用白酱油（或蒸鱼豉油）代替黑酱油，成品色泽才如琥珀宝石般明亮不发黑！',
      },
      {
        stepNumber: 3,
        phase: '黄金15分钟轻腌（Ceviche 法则）',
        title: '鲜虾浸入冰爽果酸汁中轻腌15分钟，表层微熟内芯糯甜',
        instruction:
          '将吸干的冰镇虾仁拌入百香果酸辣汁中，冷藏轻腌12-15分钟（柠檬酸与百香果酸会使虾肉表层蛋白自然发生轻微“冷熟化”，呈现出外微脆、内绵密如冰淇淋的梦幻质感！）。',
        heatLevel: '冷藏轻腌 · 15分钟',
        durationMinutes: 15,
        visualCue: '虾肉边缘微泛珠光奶白、内芯半透明粉润诱人。',
        chefTip: '千万不要像传统潮汕生腌那样泡过夜！果酸腌超过1小时会把虾肉腌老发粉，15分钟是巅峰！',
      },
      {
        stepNumber: 4,
        phase: '冰盘翡翠油点睛',
        title: '碎冰托冷盘码虾，淋百香果酸汁与冷榨香草油',
        instruction:
          '浅玻璃盘提前放冰箱冰镇5分钟，优雅码入腌好的晶莹虾仁，浇上两大勺金黄百香果酸辣汁与紫洋葱丝，表面点缀数滴翠绿香草橄榄油与新鲜薄荷芽，瞬间开启米其林夏日序曲！',
        heatLevel: '冰爽上桌',
        durationMinutes: 2,
        visualCue: '红白粉虾、金黄百香果籽、翡翠油珠，宛若高级热带画卷。',
        chefTip: '吃剩的百香果酸辣汁千万别浪费，拿来拌黄瓜丝或煮好的冰凉米粉一样封神！',
      },
    ],
    homeAdaptation: {
      equipment: '全程免开火！15分钟零油烟端出广州黑珍珠二钻同款高端冷头盘！',
      substitutions: [
        '不敢吃全生虾的朋友，将鲜基围虾沸水焯25秒立刻过冰水再按此配方拌15分钟，就是全家人都能炫光盘的“百香果冰爽捞汁虾”！',
      ],
      platingGuide: '强烈推荐用透明磨砂玻璃浅碗，下方垫一小碗碎冰保冷，仪式感拉满。',
    },
    tags: ['黑珍珠二钻名作', '免开火零油烟', '15分钟夏日毒药', '现代粤菜'],
  },
  {
    id: 's1-36',
    name: '豆豉鲮鱼罐头情怀拌面',
    englishName: 'Greater Bay Area Nostalgia Dace & Black Bean Instant Noodles',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 · 「小超市复活战」陈晓东催泪高分创意作',
    chefId: 'chen-xiaodong',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 8,
    cookTimeMinutes: 10,
    baseServings: 2,
    image: '/images/dishes/s1-36-dace-noodles.jpg',
    tagline: '全网最易复刻的米其林深夜食堂！一盒豆豉鲮鱼罐头 + 方便面，爆出大湾区顶级锅气',
    story:
      '第一季最接地气也最见功力的“小超市复活战”中，大厨们只能用便利店货架食材极限作战。黑珍珠二钻总厨陈晓东拿起陪伴无数大湾区学子度过熬夜时光的“甘竹牌豆豉鲮鱼罐头”与普通泡面，巧用罐头里自带醇厚鱼香的底油爆香蒜葱、手撕酥脆鲮鱼肉配油麦菜，化平凡速食为令人眼眶发热的神仙拌面！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这味道一进嘴直接把我拉回香港深夜拍完戏吃宵夜的记忆！能把超市最普通的豆豉鲮鱼和泡面炒出黑珍珠餐厅的锅气和口感层次，太厉害了！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '面条弹牙不烂、豆豉香而不死咸、鲮鱼酥松油麦菜脆甜，这就是厨师把寻常食材点石成金的本事。',
      },
    ],
    ingredients: [
      {
        category: '便利店灵魂主料',
        items: [
          { name: '广式豆豉鲮鱼罐头（如甘竹牌，鱼肉、豆豉与罐头油全用！）', amount: 1, unit: '罐', note: '约184g，一滴香油都不浪费' },
          { name: '港式出前一丁 / 优质劲道方便面饼（或全蛋竹升面）', amount: 2, unit: '块' },
          { name: '新鲜油麦菜（或菜心，切5cm脆段）', amount: 150, unit: 'g', note: '广式豆豉鲮鱼永恒灵魂CP！' },
        ],
      },
      {
        category: '星厨升维点睛料',
        items: [
          { name: '大蒜片 20g + 红葱头丝 20g + 鲜小米辣 1根（可选）', amount: 45, unit: 'g' },
          { name: '可生食土鸡蛋（煎焦边流心太阳蛋）', amount: 2, unit: '个' },
          { name: '头抽生抽 10ml + 蚝油 8g + 白糖 3g + 白胡椒粉 1g', amount: 22, unit: 'g' },
          { name: '香葱花与熟白芝麻', amount: 10, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '拆罐三分法（鱼油/豆豉/鱼酥）',
        title: '沥出罐头鱼香油炒料，鲮鱼撕成大丝复煎回脆',
        instruction:
          '打开豆豉鲮鱼罐头，将油、豆豉、鲮鱼块分别沥出。把罐头内带香的鲮鱼手撕成大块鱼丝（保留酥软鱼骨更香）；豆豉稍微切碎释放更浓酱鲜。',
        heatLevel: '常温拆解',
        durationMinutes: 3,
        visualCue: '红亮香油、乌黑豆豉与金棕鲮鱼丝分明有序。',
        chefTip: '千万别把罐头里的油倒掉！那里面浸满整条煎炸鲮鱼和发酵豆豉的浓缩鲜味！',
      },
      {
        stepNumber: 2,
        phase: '煮“八分硬弹”不坨泡面',
        title: '宽水煮面至刚散开尚带微硬芯立刻捞出过凉抖油',
        instruction:
          '沸水下方便面饼仅煮1分15秒（比包装建议少一半时间！），筷子刚能拨散且中心略硬立刻捞出过一下凉白开迅速控干，拌入1勺罐头鲮鱼油防粘结坨。',
        heatLevel: '沸水快烫 75秒',
        durationMinutes: 2,
        visualCue: '面条根根劲道弹牙、亮泽不粘连。',
        chefTip: '炒/拌泡面零翻车核心：只煮七八成熟！留足在热锅里吸收鱼油豆豉香的空间！',
      },
      {
        stepNumber: 3,
        phase: '高火鱼油爆香 + 煎流心太阳蛋',
        title: '罐头油煎出蕾丝焦边流心蛋，再猛火爆蒜葱、豆豉与油麦菜',
        instruction:
          '先用15ml罐头油大火煎出两颗蛋白边缘焦脆起蕾丝、蛋黄滚烫流心的太阳蛋盛出。原锅补余下罐头油，中火把红葱丝、蒜片、豆豉碎与一半鲮鱼丝煸炒40秒至鲮鱼回脆焦香；立刻转大火倒入油麦菜段翻炒15秒断生。',
        heatLevel: '大火猛炒 · 210°C',
        durationMinutes: 4,
        visualCue: '豆豉鲮鱼锅气直冲天灵盖，油麦菜油润碧绿依然咔哧爽脆。',
        chefTip: '把一部分鲮鱼丝先下锅煎酥脆、另一部分后放保持油润软糯，一口吃出两种鱼肉口感！',
      },
      {
        stepNumber: 4,
        phase: '15秒猛火合面封神',
        title: '面条回锅沿锅边淋生抽蚝油糖颠匀，盖流心蛋戳破拌食',
        instruction:
          '倒入七分熟面条与剩余鲮鱼丝，沿锅边淋入提前调匀的生抽、蚝油、白糖与白胡椒粉，猛火用筷子与锅铲齐抖翻炒20秒至每根面条挂满琥珀豆豉鱼油！装碗盖上焦边流心太阳蛋，撒葱花芝麻，戳破蛋黄拌开暴风吸入！',
        heatLevel: '猛火快抖 20秒',
        durationMinutes: 1,
        visualCue: '琥珀油亮、鱼酥菜脆、蛋黄流心裹面，深夜幸福感直接溢出屏幕！',
        chefTip: '哪怕凌晨两点回家，只要橱柜里有一盒豆豉鲮鱼和一包泡面，10分钟复刻黑珍珠宵夜！',
      },
    ],
    homeAdaptation: {
      equipment: '宿舍小煮锅或家用炒锅10分钟零失败，堪称全馆性价比与幸福感之王！',
      substitutions: [
        '没有油麦菜可用“生菜”、“菜心”或“空心菜梗”替代，只要脆绿解腻都绝配！',
      ],
      platingGuide: '复古港式鸡公碗盛面，顶卧流心焦边蛋与金酥鲮鱼丝，港味烟火瞬间拉满。',
    },
    tags: ['小超市复活战神作', '10分钟深夜食堂', '黑珍珠同款宵夜', '零失败复刻'],
  },
  {
    id: 's1-37',
    name: '远山 · 素蟹粉（土豆胡萝卜化蟹鲜）',
    englishName: '“Distant Mountains” Vegetarian Crab Roe (Potato & Carrot Alchemy)',
    season: 1,
    episode: '半决赛 · 人生料理',
    episodeDetail: '第一季 半决赛 · 「美味人生之战」帅晓剑震撼评审代表作',
    chefId: 'shuai-xiaojian',
    faction: '大厨',
    cuisine: '本帮菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s1-37-veg-crabroe.jpg',
    tagline: '上海名厨帅晓剑的人生料理：不见一只螃蟹，仅靠土豆、胡萝卜、咸蛋黄与姜醋做出“以假乱真”蟹膏鲜！',
    story:
      '第一季半决赛“美味人生之战”中，帅晓剑没有堆砌鲍参翅肚，而是以一道禅意素斋「远山·素蟹粉」令全场叹服：把黄心土豆泥模拟柔滑蟹肉纤维、细炒胡萝卜蓉释放胡萝卜素红油模拟琥珀蟹油、沙润咸蛋黄与菌菇模拟丰腴蟹膏，再用镇江香醋与姜末精准点睛“大闸蟹的味觉记忆锚点”，一口下去竟真有秋风蟹黄之妙！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '闭上眼睛吃真的像在吃一勺热腾腾的大闸蟹粉！用最平价的土豆和胡萝卜做出这种高级鲜味和层次感，这就是真正的大师格局。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '从最简单的食材里见天地、见自己，这道“远山素蟹粉”既有江南文人雅趣，又温暖得让人感动。',
      },
    ],
    ingredients: [
      {
        category: '四大拟态核心素料',
        items: [
          { name: '黄心沙土豆（去皮蒸熟，一半压泥、一半切极细小粒）', amount: 220, unit: 'g', note: '模拟细腻雪白蟹肉！' },
          { name: '新鲜胡萝卜（擦最细茸丝，炒出琥珀“蟹黄红油”）', amount: 140, unit: 'g' },
          { name: '熟起沙咸鸭蛋黄（蒸透压成细泥，或全素用嫩豆腐+姜黄替）', amount: 3, unit: '个', note: '赋予起沙绵密蟹黄魂！' },
          { name: '新鲜冬笋（或杏鲍菇）+ 水发香菇（切2mm极细丁）', amount: 90, unit: 'g', note: '模拟蟹脚肉爽脆弹感与鲜味！' },
        ],
      },
      {
        category: '唤醒“吃蟹记忆”的灵魂姜醋',
        items: [
          { name: '老姜末（极细如米粒，必不可少！）', amount: 25, unit: 'g', note: '姜末+镇江醋=大脑瞬间识别大闸蟹！' },
          { name: '镇江香醋（分两次淋入）', amount: 22, unit: 'ml' },
          { name: '鲜榨菜籽油 / 植物油（炒胡萝卜出红油用）', amount: 45, unit: 'ml' },
          { name: '素高汤（香菇泡发水+昆布水）', amount: 180, unit: 'ml' },
          { name: '生抽 8ml + 白糖 8g + 白胡椒 1g + 盐 2g + 水淀粉 15ml', amount: 34, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '炒出“金黄蟹油”',
        title: '胡萝卜细茸冷油小火慢煸5分钟，逼出天然橘红琥珀油',
        instruction:
          '热锅入45ml植物油，转中小火倒入擦成极细茸的140g胡萝卜，耐心慢煸约5分钟。亲眼见证胡萝卜素彻底溶入油脂中，整锅油化作如同顶级秃黄油般璀璨金红的“素蟹油”，且彻底去除生胡萝卜味！',
        heatLevel: '中小火慢煸 · 130°C',
        durationMinutes: 6,
        visualCue: '锅中浮起明艳橘红蟹黄油色，香气甘甜诱人。',
        chefTip: '胡萝卜素是脂溶性的，必须小火耐心在油里煸透，颜色和香气才能以假乱真！',
      },
      {
        stepNumber: 2,
        phase: '姜末咸蛋黄起金沙泡',
        title: '下25g极细老姜末与咸蛋黄泥炒出细腻金沙泡',
        instruction:
          '向金红胡萝卜油中投入25g极细姜末、香菇丁与冬笋丁煸香，接着放入压细的3个熟咸鸭蛋黄泥，小火不停推炒至蛋黄彻底融化起满锅绵密金沙泡沫，瞬间弥漫浓郁醉人的“蟹黄香气”！',
        heatLevel: '小火炒起沙 · 125°C',
        durationMinutes: 3,
        visualCue: '满锅金沙细泡咕嘟翻滚，宛若真蟹膏在锅中沸腾！',
        chefTip: '姜末切得越细越好，让姜香完全融进油里却吃不到扎嘴姜渣。',
      },
      {
        stepNumber: 3,
        phase: '融土豆蟹肉 + 镇江香醋点魂',
        title: '下土豆泥粒与菌菇素高汤炖融，分两次淋入镇江香醋激出蟹味',
        instruction:
          '倒入蒸熟压散的土豆泥与极细土豆粒，冲入180ml菌菇素高汤，调入生抽、8g白糖、盐、白胡椒与一半镇江香醋（12ml），中小火不停轻推炖煮4分钟至所有食材交融成浓稠金黄的蟹粉质感；淋少许水淀粉收亮，关火前再沿锅边淋入剩余10ml镇江香醋（回头醋！）轻拌两下立刻出锅！',
        heatLevel: '中小火推煮 · 98°C',
        durationMinutes: 5,
        visualCue: '色泽金红油润、沙润绵密，热气腾腾间姜醋蟹鲜直扑脑门！',
        chefTip: '配一碗白米饭、一碗细阳春面、或舀在烤脆吐司片上吃，三秒光盘！',
      },
    ],
    homeAdaptation: {
      equipment: '一口普通不粘炒锅，成本不到15元、20分钟在家复刻上海名厨半决赛人生料理！',
      substitutions: [
        '纯素食者（不吃蛋）可省去咸鸭蛋黄，用“捏碎的嫩内酯豆腐80g + 2g姜黄粉 + 1勺素蚝油”替代，依然金黄鲜美以假乱真！',
      ],
      platingGuide: '素白仿古瓷碗盛放金黄素蟹粉，旁配一小碟镇江香醋姜丝与烤脆面包片或清汤细面。',
    },
    tags: ['半决赛人生料理', '15元复刻秃黄油', '以素仿荤巅峰', '捞饭拌面绝杀'],
  },
  {
    id: 's1-38',
    name: '甜卤罗氏虾配烧椒牛肉Taco（流水席招牌）',
    englishName: 'Sweet-Spiced River Prawns & Charred-Chili Beef Tacos',
    season: 1,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第一季 · 餐厅经营战 四号餐厅「流水席」高人气招牌双绝（游牧小厨 × 曾怀君）',
    chefId: 'youmu-xiaochu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '经典名作',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 30,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s1-38-prawn-taco.jpg',
    tagline: '四号“流水席”爆款双拼：满膏爆头冰镇甜卤罗氏虾 + 烟熏四川烧椒嫩牛柳塔可！',
    story:
      '第一季餐厅经营战中，游牧小厨领衔曾怀君、董嘉琪、燃少组建的四号餐厅“流水席”以超高复购率引爆话题！其镇店双宝正是将川菜与街头烟火玩出新高度的【冰镇甜卤罗氏虾】（秘制微甜香料卤水浸透满膏大头虾）以及【川味烧椒牛肉Taco】（墨西哥玉米脆饼裹烟熏虎皮青椒与鲜嫩炙烤牛柳），派对聚餐零差评！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '甜卤罗氏虾剥开一咬满嘴流沙虾膏，带着微妙的甜辣草本香太让人上瘾了；烧椒牛肉Taco中西混血得极其自然，是真正卖得动的好菜单！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '罗氏虾熟度脆弹不散，牛肉嫩滑多汁，两道菜组合在一起节奏明快、烟火气十足。',
      },
    ],
    ingredients: [
      {
        category: '招牌一：冰镇甜卤爆膏罗氏虾',
        items: [
          { name: '鲜活大头母罗氏虾（头满橘红硬膏）', amount: 450, unit: 'g', note: '剪须去胃囊，开背更易入味' },
          { name: '甜卤汁底（生抽45ml+蚝油15g+冰糖35g+花雕35ml+清水350ml）', amount: 480, unit: 'ml' },
          { name: '卤香料（八角1+桂皮2g+香叶2+小茴香3g+干辣椒3根+青花椒3g+陈皮3g）', amount: 15, unit: 'g' },
        ],
      },
      {
        category: '招牌二：川味烧椒嫩牛柳 Taco',
        items: [
          { name: '软玉米饼 / 迷你墨西哥 Taco 饼皮', amount: 4, unit: '张' },
          { name: '牛里脊/雪花牛肉（切条用盐胡椒油抓腌）', amount: 180, unit: 'g' },
          { name: '烤虎皮青二荆条烧椒酱（烤焦剥皮切碎拌蒜泥生抽香醋藤椒油）', amount: 80, unit: 'g' },
          { name: '紫洋葱碎 + 香菜叶 + 青柠角 + 酸奶油（可选）', amount: 50, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '熬甜卤冷浸爆膏罗氏虾',
        title: '熬香甜微辣卤汁放凉，罗氏虾85°C浸熟后立刻投入冰卤汁',
        instruction:
          '甜卤汁与香料小火煮15分钟出香滤净渣滓，彻底冰镇降温至10°C以下备用。另起锅加姜片料酒烧沸后转中小火，放入罗氏虾煮约2分30秒至通体转红弯曲（虾膏刚好凝润不老）立刻捞出投入冰凉的甜卤汁中，冷藏浸泡至少2小时（入味越久越惊艳！）。',
        heatLevel: '微煮2.5分钟 + 冰卤冷浸',
        durationMinutes: 25,
        visualCue: '罗氏虾壳色红亮透香，剥开满头橘红流沙虾膏、虾肉冰脆弹甜！',
        chefTip: '“热虾直接投冰卤”是让虾肉紧缩脆弹、瞬间吸满甜卤鲜汁的最高机密！',
      },
      {
        stepNumber: 2,
        phase: '猛火快炙牛肉 + 烘香玉米饼',
        title: '铸铁锅大火45秒炙煎嫩牛柳条，干锅烘热玉米饼起微焦香',
        instruction:
          '玉米饼平铺干铁锅小火两面各烙20秒至柔软散发焦香玉米味保温。铸铁锅大火烧至冒烟放10ml油，下腌好的牛柳条猛火快炒45秒至表层焦香内芯微粉即刻出锅（切忌炒老），拌入一半醇香虎皮烧椒酱裹匀！',
        heatLevel: '大火快炙 45秒 · 220°C',
        durationMinutes: 4,
        visualCue: '牛肉多汁嫩弹、裹满烟熏烧椒蒜辣香。',
        chefTip: '烧椒酱的焦香烟熏味完美复刻墨西哥炭烤辣椒（Salsa Verde）的风味基因，天生绝配！',
      },
      {
        stepNumber: 3,
        phase: '“流水席”派对霸气拼盘',
        title: '玉米饼满满堆入烧椒牛肉与洋葱香菜，挤青柠配冰镇甜卤大虾',
        instruction:
          '温热软玉米饼依次铺酸奶油、多汁烧椒牛肉、紫洋葱碎与香菜叶，摆上鲜青柠角；一旁用深盘盛出冰凉红亮、淋满甘甜卤汁的爆膏罗氏虾。一手剥甜卤大虾，一手炫烧椒牛肉Taco，朋友聚会直接封神！',
        heatLevel: '冰热双拼呈席',
        durationMinutes: 2,
        visualCue: '冷热交错、鲜甜与烟熏微辣齐飞，满桌欢声笑语。',
        chefTip: '甜卤罗氏虾提前一晚做好冷藏，第二天做朋友聚会大餐轻松优雅！',
      },
    ],
    homeAdaptation: {
      equipment: '汤锅 + 平底锅即可轻松做出四号餐厅爆款派对菜单！',
      substitutions: [
        '买不到墨西哥玉米饼，用超市“手抓饼/墨西哥卷饼/薄春饼”烙香卷烧椒牛肉同样惊艳！',
      ],
      platingGuide: '大木盘一边排开4只饱满色彩斑斓的川味 Taco，一边置黑陶碗盛满红亮冰镇甜卤罗氏虾。',
    },
    tags: ['餐厅经营战爆款', '甜卤爆膏罗氏虾', '川味烧椒Taco', '派对聚会王炸'],
  },
  {
    id: 's1-39',
    name: '不是普通的番茄炒蛋（高定编织包 & 蛋清面）',
    englishName: 'Champion’s Couture Woven-Egg Tomato & Hand-Cut Egg-White Noodles',
    season: 1,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第一季总决赛 · 屈雨瑜30分钟五轮极限鸡蛋车轮战巅峰创意作',
    chefId: 'qu-yuyu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '总决赛封神',
    difficulty: '大师挑战',
    prepTimeMinutes: 30,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s1-39-couture-tomato-egg.jpg',
    tagline: '全网疯传的冠军“时尚高定番茄炒蛋”！蛋白蛋黄双色编织成奢侈品格纹包，裹藏爆汁番茄浓酱',
    story:
      '第一季总冠军屈雨瑜（宴究生）在总决赛五轮30分钟极限鸡蛋车轮战中疯狂爆发想象力：其中最出圈的便是这道颠覆国民家常菜的「不是普通的番茄炒蛋」——把蛋白与蛋黄分别摊成薄如丝绸的玉白与金黄蛋皮，切细条精巧手工编织成宛若奢侈品格纹包的外衣，内里包裹浓郁酸甜番茄浓汁与手工蛋清面，美得让人不忍下筷！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 4, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '居然能在30分钟压力下把番茄炒蛋织成一个高定编织包！一刀切开里面浓郁酸甜的番茄酱汁流出来，这脑洞和手速简直太离谱了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '不只是漂亮，她的番茄酱底浓缩得极其干净酸甜，蛋皮嫩滑零焦边，把国民菜做出了世界级 Fine Dining 的幽默感。',
      },
    ],
    ingredients: [
      {
        category: '双色高定编织蛋皮',
        items: [
          { name: '土鸡蛋（严格分离蛋清与蛋黄）', amount: 4, unit: '个', note: '蛋清加1g盐+3g水淀粉；蛋黄加1g盐+2g水淀粉（增韧不断！）' },
          { name: '极少许植物油（刷锅用）', amount: 5, unit: 'ml' },
        ],
      },
      {
        category: '浓缩爆汁番茄内馅 & 蛋清面',
        items: [
          { name: '熟透沙瓤大红番茄（去皮去籽切细丁）', amount: 300, unit: 'g' },
          { name: '小圣女果（烤甜增浓）', amount: 80, unit: 'g' },
          { name: '红葱头末 15g + 蒜末 8g + 番茄膏 10g + 冰糖 10g + 盐 2g', amount: 45, unit: 'g' },
          { name: '白米醋 / 柠檬汁（提亮酸香）', amount: 5, unit: 'ml' },
          { name: '现榨清澈番茄高汤（点缀盘底用，可选）', amount: 60, unit: 'ml' },
          { name: '嫩罗勒叶或翡翠葱油', amount: 8, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '慢熬浓郁爆汁番茄馅',
        title: '红葱炒透番茄丁与番茄膏，收浓至挂勺酸甜红宝石酱',
        instruction:
          '平底锅10ml油小火炒香红葱头与蒜末，下大红番茄丁、烤甜圣女果与10g番茄膏中火耐心翻炒8分钟，加冰糖、盐与5ml白米醋提亮，收至浓稠醇厚、酸甜明亮且绝不稀汤的番茄内馅，稍微放温备用。',
        heatLevel: '中火慢炒浓缩 · 130°C',
        durationMinutes: 10,
        visualCue: '酱馅宝石红浓润发亮、散发纯粹自然熟番茄焦甜香。',
        chefTip: '番茄馅一定要收干多余水汽，包裹在编织蛋皮里才不会浸破蛋衣！',
      },
      {
        stepNumber: 2,
        phase: '摊制柔韧丝绸双色蛋皮',
        title: '蛋白蛋黄分别加少许水淀粉过筛，小火摊出零气孔金白双皮',
        instruction:
          '将4个蛋黄搅匀加入1g盐与2g水淀粉过细筛；4个蛋白加1g盐与3g水淀粉轻轻划散（绝不打泡！）过细筛。不粘平底锅极小火薄刷一层几乎看不见的油，分别摊出两张光滑无焦斑、柔韧如丝绸的金黄蛋皮与雪白蛋白皮（各约40秒刚凝固即滑出晾凉）。多余的蛋白皮切极细丝即成冠军同款“手工蛋清面”！',
        heatLevel: '极小火慢摊 · 110°C',
        durationMinutes: 6,
        visualCue: '蛋皮柔韧不断、色泽金黄与雪白纯净如绸缎。',
        chefTip: '蛋液中加2-3g水淀粉是蛋白皮韧性飙升300%、编织绝不撕裂的核心秘诀！',
      },
      {
        stepNumber: 3,
        phase: '手工高定编织成枕包',
        title: '金白双色蛋皮切1.2cm长条，经纬交错编出棋盘格纹裹入番茄馅',
        instruction:
          '将金黄蛋皮与雪白蛋白皮均切为宽1.2cm、长14cm的规整长条。在保鲜膜上横向排齐6条金黄蛋条，再用6条雪白蛋白条像织竹篮一样“一上一下”纵向穿插编织成完美金白双色棋盘格纹正方形！在格纹中心舀入两大勺温热浓郁番茄馅（可卧一团蛋清细面），借助保鲜膜把四角向内收拢折成圆润精致的“高定编织蛋包”，倒扣在盘中！',
        heatLevel: '手工艺术编织',
        durationMinutes: 8,
        visualCue: '金白格纹工整宛如奢侈品手工编织手袋，表面光洁柔润。',
        chefTip: '编织时铺在保鲜膜上操作，收口倒扣时丝滑完整一气呵成！',
      },
      {
        stepNumber: 4,
        phase: '浇番茄清汤与翠绿葱油',
        title: '温热浅盘轻置高定编织蛋包，绕淋清澈番茄汁与翡翠葱油',
        instruction:
          '将编织蛋包稳稳倒扣在预热纯白浅盘中央，四周缓缓淋入一圈温热番茄清汁与几滴翡翠葱油/罗勒油，点缀一片嫩绿小葱尖。上桌一刀切开，浓郁红艳的番茄馅倾泻而出，瞬间惊艳全场！',
        heatLevel: '温热呈现',
        durationMinutes: 2,
        visualCue: '高定格纹视觉冲击力拉满，入口却是刻进DNA里最温暖高级的番茄炒蛋！',
        chefTip: '情人节、生日或周末给伴侣做这道“高定版番茄炒蛋”，直接收获满屏尖叫！',
      },
    ],
    homeAdaptation: {
      equipment: '只需一口平底不粘锅 + 保鲜膜，食材成本不到10元，却能做出第一季总冠军同款米其林高定视觉奇迹！',
      substitutions: [
        '没有额外番茄清汤，直接在盘底画一抹浓郁番茄泥+翡翠葱油一样高级！',
      ],
      platingGuide: '强烈推荐纯白宽边浅汤盘，让金白高定编织格纹成为绝对视觉焦点。',
    },
    tags: ['第一季冠军出圈作', '10元高定艺术菜', '国民菜天花板', '总决赛五轮'],
  },
  {
    id: 's1-40',
    name: '酸辣蟹肉鸡蛋酿蟹盖 & 西班牙流心煎蛋',
    englishName: 'David Lai’s Spicy-Tangy Crab-Egg Stuffed Shell & Spanish Huevos Rotos',
    season: 1,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第一季总决赛 · 亚洲50强季军黎子安（David Lai）鸡蛋车轮战双绝',
    chefId: 'li-zian',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s1-40-crab-egg-shell.jpg',
    tagline: '“微醺哲学家”黎子安的极致松弛感：丰腴酸辣蟹肉滑蛋酿满蟹盖，配焦边西班牙土豆流心煎蛋',
    story:
      '香港传奇餐厅 Neighborhood 主理人黎子安在总决赛高压鸡蛋车轮战中，依然保持着令全网着迷的“微醺松弛感”：一轮以东南亚酸辣与法式滑蛋融合出丰腴鲜美的「酸辣蟹肉鸡蛋酿蟹盖」，一轮以欧洲酒馆经典「西班牙流心煎蛋配脆土豆（Huevos Rotos）」直击味蕾本能，最终潇洒摘得第一季全国季军！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          'David 做菜永远透着一种让人极度放松的享受感！蟹肉滑蛋嫩得像奶油一样，微酸微辣超级开胃，配着焦脆土豆戳破流心蛋简直想立刻开瓶酒！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '看似随性其实每一处火候都极老道——焦边脆蛋白配溏心蛋黄、软嫩法式炒蛋裹清甜蟹肉，经典永不过时。',
      },
    ],
    ingredients: [
      {
        category: '一绝：酸辣蟹肉滑蛋酿蟹盖',
        items: [
          { name: '鲜拆清甜海蟹肉 / 蓝蟹肉（留2只洗净完整蟹盖）', amount: 140, unit: 'g' },
          { name: '土鸡蛋（打散加15ml淡奶油）', amount: 3, unit: '个' },
          { name: '红葱头碎 15g + 小米辣细丁 5g + 鲜青柠汁 8ml + 鱼露 6ml', amount: 35, unit: 'g' },
          { name: '无盐黄油 20g + 细香葱末 10g', amount: 30, unit: 'g' },
        ],
      },
      {
        category: '二绝：西班牙酒馆流心脆边煎蛋（Huevos Rotos）',
        items: [
          { name: '黄心土豆（切极薄圆片）', amount: 220, unit: 'g' },
          { name: '可生食大土鸡蛋', amount: 2, unit: '个' },
          { name: '西班牙伊比利亚火腿片 / 腊肠薄片', amount: 40, unit: 'g' },
          { name: '橄榄油 40ml + 烟熏红椒粉 2g + 海盐片', amount: 45, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '制作西班牙焦脆薄土豆片',
        title: '土豆薄片入橄榄油半煎半炸至金黄微脆，撒海盐与烟熏红椒粉',
        instruction:
          '平底锅倒入40ml橄榄油中火烧热，铺入吸干水分的薄土豆片慢煎约6分钟至两面金黄边缘酥脆、中心绵软，盛入温热铸铁小盘，趁热撒片状海盐与西班牙烟熏红椒粉（Smoked Paprika）。',
        heatLevel: '中火橄榄油煎脆 · 165°C',
        durationMinutes: 6,
        visualCue: '土豆片焦边酥香、散发温暖橄榄油与烟熏甜椒香。',
        chefTip: '用西班牙烟熏红椒粉是瞬间复刻马德里酒馆灵魂的秘密武器！',
      },
      {
        stepNumber: 2,
        phase: '煎焦边流心“蕾丝太阳蛋”',
        title: '高油温35秒激出蕾丝脆边蛋白，盖在热土豆与火腿上',
        instruction:
          '锅内留滚烫橄榄油烧至微烟（约195°C），轻轻磕入2个土鸡蛋，立刻用勺子把边缘热油轻轻淋在蛋白上，仅煎35-40秒直至蛋白四周鼓起金黄焦脆蕾丝花边、蛋黄依然圆润饱满全流心！立刻滑盖在热土豆片上，趁热铺几片油脂微融的西班牙火腿！',
        heatLevel: '高油温快煎 · 195°C',
        durationMinutes: 1,
        visualCue: '金边咔嚓脆蛋白托着颤巍巍橙红流心蛋黄，一戳即破裹满薯片！',
        chefTip: '吃法精髓：拿叉子把流心蛋黄与脆薯片、火腿大刀阔斧拌碎同吃！',
      },
      {
        stepNumber: 3,
        phase: '低温嫩炒酸辣蟹肉奶油滑蛋',
        title: '小火黄油慢推法式软炒蛋至半凝固，拌入蟹肉、鱼露与青柠',
        instruction:
          '另起不粘锅最小火融化20g黄油，炒软红葱头与小米辣碎，下鲜蟹肉略温热；倒入打散的鸡蛋奶油液，全程极小火用硅胶铲慢推并频繁离火降温，炒至蛋液呈现湿润丝滑的“半流心炒蛋慕斯状”（约八成熟立刻离火！），淋入6ml鱼露、8ml鲜青柠汁与香葱末轻拌匀。',
        heatLevel: '极小火慢推离火炒 · 85°C',
        durationMinutes: 4,
        visualCue: '滑蛋如法式炒蛋般细腻润泽，满口蟹鲜、酸辣明亮不腻口。',
        chefTip: '炒蛋一定要在还有20%液态蛋液时就离火！利用余温恰达极致云朵嫩度。',
      },
      {
        stepNumber: 4,
        phase: '酿入蟹盖双绝同呈',
        title: '酸辣蟹肉滑蛋饱满酿入烤热蟹盖，双蛋料理松弛上桌',
        instruction:
          '将滚烫鲜嫩的酸辣蟹肉滑蛋满满舀入洗净烤干的红亮蟹盖中，顶缀一丝鲜蟹腿肉与脆炸葱丝，与西班牙流心脆薯煎蛋同席呈现——配一杯冰镇白葡萄酒，体验亚洲50强名厨最惬意的微醺食光！',
        heatLevel: '即刻享用',
        durationMinutes: 2,
        visualCue: '一中一西两款极致蛋料理，松弛感与高级鲜度双双封神！',
        chefTip: '周末早午餐（Brunch）做这套双蛋组合，20分钟秒杀网红排队餐厅！',
      },
    ],
    homeAdaptation: {
      equipment: '一口平底不粘锅 20 分钟就能复刻季军大厨总决赛两道高分蛋料理！',
      substitutions: [
        '买不到新鲜拆蟹肉可用“罐装蓝蟹肉/高品质模拟雪蟹腿肉”替代，一样鲜甜嫩滑！',
        '西班牙火腿可用“煎脆培根”或“广式薄切腊肠”平替。',
      ],
      platingGuide: '粗陶盘置满溢滑蛋的红亮蟹盖，小铁盘盛西班牙流心脆薯煎蛋，酒馆松弛美学满分。',
    },
    tags: ['季军黎子安双绝', '20分钟满分Brunch', '蕾丝流心煎蛋', '总决赛五轮'],
  },
]

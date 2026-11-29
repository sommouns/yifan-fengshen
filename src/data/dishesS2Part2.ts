import { Dish } from '../types/culinary'

export const DISHES_S2_PART2: Dish[] = [
  {
    id: 's2-10',
    name: '卤水鹅肝配焦糖无花果',
    englishName: 'Chiu Chow Spiced-Braised Foie Gras with Caramelized Figs',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 封神三强欧浩然（后厨熊猫）代表作',
    chefId: 'ou-haoran',
    faction: '小厨',
    cuisine: '粤菜',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 35,
    cookTimeMinutes: 40,
    baseServings: 2,
    image: '/images/dishes/s2-10-marinated-foiegras.jpg',
    tagline: '“后厨熊猫”欧浩然惊艳破圈之作：潮汕卤香遇上法式冰激凌鹅肝，焦糖无花果一剑破腻',
    story:
      '香港 Ébauche 主厨欧浩然以“法餐骨架+中餐魂”在第二季一路杀进全国三强。他将潮汕名菜卤水鹅肝以法式冷头盘的严谨温控重新定义：清冽潮汕卤水68°C极低温慢浸去筋鹅肝至入口如丝滑冰激凌，绝不油泄发苦；搭配明火炙出玻璃脆糖壳的新鲜紫无花果与烤脆布里欧修，甜酸果香完美中和鹅肝醇脂。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '鹅肝熟度精准到像丝绒慕斯，卤水香料克制清爽没有压死鹅肝本身的奶甜，焦糖无花果的果酸和微苦焦糖让整道菜轻盈得像在飞！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '传统潮汕卤鹅肝常常偏咸或偏老，他用法餐低温控温的思路把这个经典直接提升了一个境界。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜冷冻法式肥鹅肝（完整大块或厚片）', amount: 220, unit: 'g', note: '提前冷藏解冻并用鲜奶浸泡去血' },
          { name: '新鲜熟透紫皮无花果', amount: 3, unit: '颗', note: '洗净对半或四瓣切开' },
          { name: '黄油布里欧修面包（或法棍薄片）', amount: 4, unit: '片', note: '烤至金黄酥脆佐食' },
        ],
      },
      {
        category: '清雅潮汕白卤汁',
        items: [
          { name: '南姜（潮汕卤水灵魂！切片）', amount: 25, unit: 'g' },
          { name: '卤水香料包（八角1+桂皮3g+草果半颗+丁香2粒+小茴香3g+陈皮3g+香叶2）', amount: 1, unit: '份' },
          { name: '头抽生抽 35ml + 鱼露 10ml + 老抽 4ml', amount: 50, unit: 'ml' },
          { name: '花雕酒 + 玫瑰露酒', amount: 35, unit: 'ml', note: '花雕25ml + 玫瑰露10ml' },
          { name: '黄冰糖', amount: 20, unit: 'g' },
          { name: '清鸡汤（或清水）', amount: 450, unit: 'ml' },
        ],
      },
      {
        category: '焦糖与酸香收汁',
        items: [
          { name: '细红糖 / 白砂糖（撒无花果炙焦糖）', amount: 15, unit: 'g' },
          { name: '意大利黑醋膏（或陈醋加糖熬稠）', amount: 10, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '鲜奶泡肝去筋',
        title: '冷藏牛奶浸泡鹅肝30分钟去血腥，顺纹轻挑主血管',
        instruction:
          '解冻后的鹅肝浸入没过表面的冰牛奶中冷藏30分钟吸净残血，取出用厨房纸拍干，用小刀背轻轻拨开表面粗大血管与筋膜（不必过度捣碎，保持完整厚实块状）。',
        heatLevel: '冷藏浸奶 · 4°C',
        durationMinutes: 30,
        visualCue: '鹅肝色泽转为柔和象牙粉白，无暗红血点。',
        chefTip: '牛奶浸泡不仅彻底去腥，还能赋予鹅肝更加纯净迷人的乳脂香！',
      },
      {
        stepNumber: 2,
        phase: '熬制潮汕老香卤水',
        title: '煸香南姜与香料，熬出清亮甘醇的黄金潮汕卤底',
        instruction:
          '锅中少许油小火煸香南姜片与干香料包1分钟，冲入450ml清汤、生抽、鱼露、老抽、黄冰糖与双酒，加盖小火慢熬25分钟至卤香四溢，滤净所有渣滓得一锅干净透亮的黄金潮汕卤水。',
        heatLevel: '小火慢熬 · 95°C',
        durationMinutes: 25,
        visualCue: '卤汁色泽琥珀清亮不浑黑，咸中回甘、南姜香气悠远。',
        chefTip: '一定要滤干净香料碎再浸鹅肝，成品表面才光滑如玉！',
      },
      {
        stepNumber: 3,
        phase: '68°C低温慢浸冰镇',
        title: '卤水降温至72°C离火浸熟鹅肝，连卤汁冷藏浸泡8小时',
        instruction:
          '将卤水控温在70°C-72°C（关极小火绝不冒大泡），轻柔放入完整鹅肝块，保持68°C-70°C恒温慢浸15分钟（若是2cm厚片则浸9分钟）至鹅肝中心温度达58°C刚好熟透定型。连卤汁一起自然放凉后，密封转入冰箱冷藏继续冷浸入味至少4-8小时。',
        heatLevel: '恒温慢浸 · 68°C + 冷藏入味',
        durationMinutes: 20,
        visualCue: '鹅肝完整饱满不化油，冰镇后质地如丝滑法式生巧克力。',
        chefTip: '沸腾卤水下鹅肝会在30秒内把珍贵的鹅油全煮化！严格控温70°C以下是冰激凌口感的绝对秘密。',
      },
      {
        stepNumber: 4,
        phase: '焦糖炙无花果配热刀切片',
        title: '热刀利落切出丝绒鹅肝片，无花果撒糖炙脆摆盘',
        instruction:
          '切开的鲜无花果切面均匀薄撒细糖，用厨房喷枪大火扫炙至冒泡焦化（或平底锅小火煎切面40秒起琥珀焦糖层）。菜刀在滚水中烫热擦干，一刀利落将冷藏的卤水鹅肝切成1.2cm厚片，码放盘中，旁衬焦糖无花果、烤脆布里欧修面包与少许黑醋膏，撒海盐片即成！',
        heatLevel: '喷枪焦糖炙 / 热刀切片',
        durationMinutes: 5,
        visualCue: '象牙琥珀鹅肝切面丝滑如脂，无花果琥珀脆糖闪闪发亮。',
        chefTip: '每切一片鹅肝就把刀放热水中烫一下再擦干，切面平整得像五星酒店一样！',
      },
    ],
    homeAdaptation: {
      equipment: '小汤锅 + 探针温度计即可完美控温，提前一晚做好冷藏，第二天宴客5分钟摆盘直接惊呆全场！',
      substitutions: [
        '买不到大块鹅肝，超市冷鲜盒装“鸭肝 / 清远鸡肝”用同样低温奶浸+潮汕卤浸法，成本1/5却拥有90%的惊艳冰激凌口感！',
        '非无花果季可用“焦糖红酒梨”或“焦糖苹果角”完美替代。',
      ],
      platingGuide: '用深色哑光扁平盘，两片厚切卤鹅肝微斜叠放，焦糖无花果红紫点睛，配微烤金脆面包片。',
    },
    tags: ['三强黑马名作', '冰激凌口感秘诀', '提前备菜宴客神作', '潮法融合'],
  },
  {
    id: 's2-11',
    name: '焦糖无花果香煎脆腊肠',
    englishName: 'Pan-Seared Crispy Lap Cheong with Brulee Purple Figs',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 全网爆火复刻女王姜宛伶人气爆款',
    chefId: 'jiang-wanling',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    baseServings: 2,
    image: '/images/dishes/s2-11-fig-sausage.jpg',
    tagline: '全网复刻率第一的10分钟神仙下酒菜！咸香爆油广式脆腊肠撞上爆汁焦糖无花果',
    story:
      'TABLE 主厨姜宛伶在第二季贡献了全网小红书、下厨房争相复刻的“懒人米其林神菜”：谁能想到超市随手可买的广式二八腊肠，斜切薄片干煎至边缘焦卷出油，再借锅内残余的醇香腊肉油脂把裹了少许红糖与百里香的紫无花果煎至表皮焦脆流蜜，一口咸香酥脆、一口果酸甜蜜，10分钟封神！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '把广式腊肠和无花果放在一起竟然像西班牙火腿配蜜瓜一样绝配！而且煎过之后油脂香气与焦糖果香双倍升级，在家人人都能做！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '腊肠自带玫瑰酒香、咸度和脂肪，无花果带来柔软果肉与清雅甜酸，再撒一点现磨黑胡椒与柠檬皮，平衡感极其讨喜。',
      },
    ],
    ingredients: [
      {
        category: '极简神仙主料',
        items: [
          { name: '优质广式二八/三七肥瘦腊肠（带玫瑰酒香）', amount: 180, unit: 'g', note: '约3根，提前冷水煮3分钟去表层浮盐更易煎脆' },
          { name: '新鲜成熟紫皮无花果（切四瓣）', amount: 4, unit: '颗', note: '选果肉饱满偏软但未烂者' },
        ],
      },
      {
        category: '焦糖与香草提味',
        items: [
          { name: '二砂糖 / 黄红糖', amount: 12, unit: 'g', note: '赋予深邃焦糖风味' },
          { name: '无盐黄油', amount: 10, unit: 'g' },
          { name: '新鲜百里香（或迷迭香嫩尖）', amount: 3, unit: '枝' },
          { name: '意大利黑醋（Balsamic）或香醋', amount: 6, unit: 'ml', note: '收口提酸解腻关键！' },
          { name: '现磨粗粒黑胡椒与海盐片', amount: 2, unit: 'g' },
          { name: '鲜柠檬皮屑（可选提亮）', amount: 1, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '焯润斜切薄片',
        title: '腊肠温水轻煮3分钟回软去涩，45°大斜刀切3mm薄片',
        instruction:
          '将整根广式腊肠放入小锅冷水煮沸后转小火煮3分钟捞出吸干（既洗去风干浮尘、让肠衣软化不裂，又能防止煎的时候外焦里硬）。以45度角大斜刀切成3mm均匀大椭圆薄片；无花果轻擦干净纵切四瓣，切面均匀轻蘸一层薄薄黄糖。',
        heatLevel: '微煮回软 + 备料',
        durationMinutes: 5,
        visualCue: '腊肠片红白晶莹如玛瑙，无花果切面铺满细亮糖粒。',
        chefTip: '斜切3mm薄片受热面积最大，极易煎出宛若“培根脆片”的咔哧焦边！',
      },
      {
        stepNumber: 2,
        phase: '无油干煎出腊味脂香',
        title: '冷锅平铺腊肠片中小火慢煎，逼出晶亮红油至边缘焦脆',
        instruction:
          '不粘平底锅一滴油都不用放！直接平铺全部腊肠片，开中小火慢煎约3分钟，待一面析出大量透明香气腊油、肥肉变透明且边缘微微焦卷翘起时，逐片翻面再煎1分半钟，将金脆腊肠片先盛出置于厨房纸上微吸浮油，锅底留约1大勺滚烫精华腊肠油！',
        heatLevel: '无油中小火干煎 · 150°C',
        durationMinutes: 5,
        visualCue: '腊肠片卷边金脆、酒肉香扑鼻，锅底留下一层极其诱人的琥珀腊油。',
        chefTip: '千万不要开大火！腊肠含糖极高，大火10秒就会发黑发苦。',
      },
      {
        stepNumber: 3,
        phase: '腊油黄油双煎焦糖无花果',
        title: '下黄油百里香，切面朝下煎出琥珀焦糖脆壳淋黑醋',
        instruction:
          '向留有腊肠油的锅中加入10g黄油与百里香枝，中小火融化起泡后，将蘸糖的无花果切面朝下轻放入锅，静止不动煎1分30秒至糖层融化并与腊油交融成琥珀焦糖脆面；顺手淋入6ml意大利黑醋瞬间“滋”出微酸焦香即刻关火！',
        heatLevel: '中小火焦糖煎 · 155°C',
        durationMinutes: 2,
        visualCue: '无花果切面泛着深邃琥珀焦糖亮光，果肉温热微爆汁却不散烂。',
        chefTip: '无花果下锅后千万不要翻炒搅烂，安静煎1分半钟让焦糖定型即可！',
      },
      {
        stepNumber: 4,
        phase: '交错叠盘现磨黑椒',
        title: '脆腊肠与焦糖无花果交错叠放，撒黑胡椒与柠檬皮屑',
        instruction:
          '温热粗陶盘中将酥脆卷边的腊肠片与温热焦糖无花果交错堆叠，把锅底那两勺混合了腊油、黄油、焦糖与黑醋的灵魂浓汁绕圈淋上，现磨大量粗粒黑胡椒、撒少许片状海盐与新鲜柠檬皮屑，插上煎香的百里香即刻开吃！',
        heatLevel: '趁热即刻享用',
        durationMinutes: 1,
        visualCue: '琥珀焦糖红紫与脆红玛瑙腊肠相互映衬，配白葡萄酒或苏打水绝杀！',
        chefTip: '切记一定要把一片脆腊肠和一瓣焦糖无花果叠在一起一口送进嘴里，味觉直接炸裂！',
      },
    ],
    homeAdaptation: {
      equipment: '全宇宙最友好的米其林下酒菜：只需一口普通平底锅+10分钟，厨房零基础也能一次惊艳朋友！',
      substitutions: [
        '没有意大利黑醋可用“5ml镇江香醋 + 2g蜂蜜”替代；买不到鲜无花果时用“去皮鲜甜柿子/熟香梨瓣”同样神仙好吃！',
        '底部垫一层芝麻菜或布拉塔奶酪（Burrata），瞬间升级为网红西餐厅主菜沙拉！',
      ],
      platingGuide: '选复古手绘陶盘或粗陶深盘，随意错落感最有松弛高级的上海 Bistro 氛围。',
    },
    tags: ['全网复刻率No.1', '10分钟零失败', '神仙下酒菜', '咸甜永动机'],
  },
  {
    id: 's2-12',
    name: '黑鸡精汤灼象拔蚌',
    englishName: 'Fujian Black-Silkie Chicken Essence Poached Geoduck',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 金砖国宴主厨杜国金闽菜至鲜代表作',
    chefId: 'du-guojin',
    faction: '大厨',
    cuisine: '闽菜',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 30,
    cookTimeMinutes: 210,
    baseServings: 2,
    image: '/images/dishes/s2-12-geoduck-soup.jpg',
    tagline: '金砖国宴闽厨对“鲜”的最高礼赞：滴水不加隔水慢滴乌鸡精，三秒堂灼脆甜象拔蚌',
    story:
      '曾任厦门金砖五国峰会接待主厨、米其林一星鲜承总厨的杜国金，将闽菜“汤为百味之宗”做到极致。不加一滴水、不加一粒味精，采用古法“干蒸滴鸡精”把整只散养黑羽乌鸡的精华在3.5小时蒸汽中浓缩成一小壶深琥珀琼浆；上桌当面将98°C滚烫鸡精浇淋在薄如蝉翼的鲜活象拔蚌片上，三秒微微卷曲，鲜掉眉毛！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '这口汤一进嘴，浑身毛孔都舒展开了！黑鸡精醇厚得发甜，把象拔蚌的海洋爽脆衬托得毫无腥气，这就是中国高端国宴汤的巅峰水准。',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '堂灼三秒的温度控制极准，象拔蚌一点没老依然喀嚓脆甜，清芹嫩叶那一丝草本清香画龙点睛。',
      },
    ],
    ingredients: [
      {
        category: '古法纯滴黑鸡精',
        items: [
          { name: '散养老黑羽乌骨鸡（约1200g）', amount: 1200, unit: 'g', note: '去皮去内脏及肥油，肉骨拍裂斩大块' },
          { name: '老姜厚片', amount: 20, unit: 'g' },
          { name: '福建老酒（极少许去腥）', amount: 10, unit: 'ml' },
          { name: '细海盐（最后按汤量极克制调味）', amount: 2, unit: 'g' },
        ],
      },
      {
        category: '堂灼脆蚌与点缀',
        items: [
          { name: '鲜活加拿大象拔蚌（取嫩白管肉）', amount: 160, unit: 'g', note: '90°C烫5秒剥去外膜，片1.5mm极薄片' },
          { name: '极嫩水芹叶 / 葱芯细丝', amount: 8, unit: 'g', note: '点缀清冽草本香气' },
          { name: '云南松茸薄片（可选升维）', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '古法“无水滴鸡精”',
        title: '碗底倒扣小碗架空乌鸡块，密封隔水文火干蒸3.5小时',
        instruction:
          '【家庭免专用锅古法】取一只大陶瓷深盆，在盆正中倒扣一只耐热小瓷碗（利用虹吸原理汇集全部原汁！）。将斩碎拍裂去净皮油的乌鸡块码放在倒扣小碗周围，铺上老姜片、淋10ml福建老酒，不加一滴水！大盆严密覆上双层耐高温保鲜膜或锡纸防锅盖水滴入，入宽水大蒸锅中小火持续干蒸3.5小时（中途需添滚开水防烧干锅）。',
        heatLevel: '隔水密封干蒸 · 100°C',
        durationMinutes: 210,
        visualCue: '揭膜后移开干瘪的鸡渣，掀起倒扣小碗瞬间涌出约280ml清亮如威士忌般的琥珀纯鸡精！',
        chefTip: '倒扣小碗是祖传神技：所有精华鸡汁会因气压自动吸进倒扣碗底，完全零杂质零油腻！',
      },
      {
        stepNumber: 2,
        phase: '滤油提纯琥珀琼浆',
        title: '吸油纸撇净表面微油，加极少许海盐煮沸装入玻璃茶壶',
        instruction:
          '将珍贵的纯黑鸡精通过细密纱布过滤一次，用吸油纸彻底吸净表层星点鸡油，只调入极少许海盐（鸡精本身鲜度极高，盐宁少勿多！），倒入耐热玻璃公道杯/玻璃茶壶中加热至98°C滚沸保温。',
        heatLevel: '小火加热至滚沸 · 98°C',
        durationMinutes: 3,
        visualCue: '汤色如顶级红茶般澄澈透亮、毫无油脂，抿一口鲜甜粘唇。',
        chefTip: '也可以兑入1:1澄清老鸡清汤增加汤量，供4人分享同样极其鲜醇！',
      },
      {
        stepNumber: 3,
        phase: '快刀薄片冰镇象拔蚌',
        title: '象拔蚌飞水5秒去粗膜，冰镇顺切1.5mm透明蝉翼片',
        instruction:
          '活象拔蚌取管部，放入90°C热水中极速烫5秒立刻浸入冰水，轻松撕净表层灰黑老皮。剖开洗净内管后，擦干水分放碎冰盘上冷藏10分钟使肉质挺括，再用极锋利刺身刀斜切出1.5mm厚薄均匀的半透明薄片。',
        heatLevel: '5秒去皮 + 冰镇切薄片',
        durationMinutes: 10,
        visualCue: '象拔蚌片雪白晶莹透光，厚度均匀如纸。',
        chefTip: '切越薄越易被滚汤3秒灼熟！太厚会咬不动且受热不均。',
      },
      {
        stepNumber: 4,
        phase: '国宴级三秒堂灼',
        title: '温热深碗码象拔蚌与嫩芹叶，当面倾注98°C黑鸡精',
        instruction:
          '深瓷汤碗提前用开水彻底烫热擦干（冷碗会瞬间拉低汤温导致灼不熟！），碗底优雅铺入象拔蚌薄片（与可选鲜松茸片）及两片嫩水芹叶。端上餐桌当着食客的面，从玻璃茶壶中缓缓将滚烫的98°C黑鸡精画圈冲入碗中，象拔蚌3秒内微微卷曲泛白，立刻趁热品尝！',
        heatLevel: '98°C滚汤堂灼3秒',
        durationMinutes: 1,
        visualCue: '琥珀琼浆滑过雪白蚌片，微卷脆甜、清芹暗香浮动。',
        chefTip: '象拔蚌超过15秒就会变韧，冲入滚汤后请第一时间夹起第一片享受巅峰脆爽！',
      },
    ],
    homeAdaptation: {
      equipment: '家用大蒸锅 + 陶瓷大盆 + 倒扣小碗即可100%还原古法滴鸡精！',
      substitutions: [
        '日常家庭复刻可用“鲜活北极贝”、“鲜切东星斑薄片”或“响螺薄片”替代象拔蚌，一样鲜绝！',
        '蒸完滴出鸡精的乌鸡肉虽然精华已尽，可撕丝拌芝麻辣酱做手撕鸡丝零浪费。',
      ],
      platingGuide: '强烈建议配一只晶莹剔透的玻璃茶壶堂灼上菜，国宴仪式感瞬间拉满！',
    },
    tags: ['金砖国宴技法', '无水古法滴鸡精', '三秒极致脆鲜', '闽菜天花板'],
  },
  {
    id: 's2-13',
    name: '新自然淮扬功夫松鼠鱼',
    englishName: 'New-Natural Huaiyang Master-Cut Squirrel Mandarin Fish',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 新厨家宴战 淮扬名宿苏华刀工绝唱',
    chefId: 'su-hua',
    faction: '大厨',
    cuisine: '淮扬菜',
    verdict: '经典名作',
    difficulty: '大师挑战',
    prepTimeMinutes: 40,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-13-squirrel-fish.jpg',
    tagline: '三十年淮扬刀客的“新自然主义”：百刀牡丹菊花不破鱼皮，鲜番茄山楂熬天然红宝石糖醋汁',
    story:
      '淮扬名府龙吟山房行政总厨苏华在“新厨家宴”中重塑百年名菜松鼠鳜鱼。摒弃传统餐馆高糖高色素的劣质番茄沙司，践行“新自然主义淮扬菜”理念：以精湛牡丹花刀把鲜活鳜鱼片至皮连肉断、入锅如金菊绽放；灵魂糖醋汁纯用新鲜熟番茄、鲜山楂与少量话梅天然慢熬，酸甜轻盈果香清雅，令谢霆锋盛赞不已！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 5, rich: 3 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '苏师傅的刀工简直像艺术雕塑！而且这个糖醋汁完全没有廉价香精甜腻感，全靠鲜番茄和山楂的天然果酸，吃起来太高级清爽了！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '外酥里嫩、鱼肉刺净形美，浇汁那一瞬间的“吱吱”声和松子仁香气，就是江南宴席最顶级的仪式感。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活桂鱼（鳜鱼，约750g）', amount: 750, unit: 'g', note: '肉厚刺少，松鼠鱼唯一真神' },
          { name: '烤熟黄金松子仁', amount: 25, unit: 'g' },
          { name: '鲜嫩甜豌豆（焯熟点翠）', amount: 20, unit: 'g' },
          { name: '玉米淀粉（拍粉定型用）', amount: 80, unit: 'g' },
          { name: '鸡蛋黄（码底味增金脆）', amount: 1, unit: '个' },
        ],
      },
      {
        category: '新自然天然果酸糖醋汁（零色素零香精）',
        items: [
          { name: '成熟红番茄（去皮打成极细鲜果泥）', amount: 220, unit: 'g' },
          { name: '鲜山楂（去核切碎，或干山楂片15g）', amount: 50, unit: 'g', note: '赋予清雅果酸与宝石红天然色泽' },
          { name: '广式九制话梅（提韵解腻）', amount: 2, unit: '颗' },
          { name: '白米醋', amount: 25, unit: 'ml' },
          { name: '白砂糖 / 冰糖', amount: 55, unit: 'g' },
          { name: '清鸡汤 / 清水', amount: 120, unit: 'ml' },
          { name: '水淀粉（玉米淀粉10g+水20ml）', amount: 30, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '淮扬绝技：三去三不破花刀',
        title: '斩头留尾剔净中骨，顺切直刀、斜切45°麦穗花刀至皮不断',
        instruction:
          '桂鱼去鳞鳃内脏洗净，齐胸鳍斜斩下鱼头（鱼头从下巴劈开压平留用造型），沿脊骨两侧紧贴鱼骨片下两片完整大鱼肉，仅保留尾部相连不切断，彻底片净胸刺与脊骨。鱼皮朝下放案板：先用直刀每隔1cm切深至鱼皮（切忌切断鱼皮！），再旋转鱼肉斜45°角每隔1cm斜片深至鱼皮，形成整齐菱形“松鼠毛粒”。',
        heatLevel: '精细刀工',
        durationMinutes: 18,
        visualCue: '提起鱼尾抖动，两扇鱼肉自然向四周垂散如饱满麦穗颗粒，鱼皮完整连贯。',
        chefTip: '新手防切断鱼皮秘诀：在鱼肉两侧各放一根一次性竹筷垫着下刀，刀刃碰到筷子自然停住，100%不破皮！',
      },
      {
        stepNumber: 2,
        phase: '码味拍粉抖透隙缝',
        title: '葱姜盐酒蛋黄轻抓，干淀粉塞满每一道刀缝抖净余粉',
        instruction:
          '鱼身与鱼头用3g盐、10ml花雕、少许白胡椒粉与1个蛋黄抹匀腌制8分钟。将鱼肉充分埋入干玉米淀粉中，用手轻掰开每一道刀纹确保每粒鱼肉都均匀裹上薄淀粉，然后提起鱼尾轻轻抖落多余浮粉。',
        heatLevel: '干粉挂衣',
        durationMinutes: 8,
        visualCue: '每颗菱形鱼粒粒粒分明干爽不粘连。',
        chefTip: '刀缝里务必抹进干淀粉，下油锅才能像烟花一样颗颗独立绽放不粘成一大坨！',
      },
      {
        stepNumber: 3,
        phase: '熬制新自然鲜果糖醋汁',
        title: '山楂话梅熬红汁合鲜番茄泥，调出通透琥珀宝石釉',
        instruction:
          '小锅将山楂、话梅与120ml清水小火熬煮10分钟滤出宝石红山楂水；另锅少油炒香鲜番茄泥2分钟去生味，冲入山楂水、55g白糖、25ml白米醋与1g盐煮沸，淋入30ml水淀粉收成晶莹红亮的琉璃糖醋浓汁，最后泼入15ml滚热明油搅匀增亮保温。',
        heatLevel: '中小火熬汁 · 100°C',
        durationMinutes: 12,
        visualCue: '色泽自然红亮如红宝石，散发清新果酸甜香，绝无厚重工业番茄酱味。',
        chefTip: '最后冲入15ml滚油叫“明油亮芡”，能让糖醋汁挂在鱼身上闪闪发光且久不泄水！',
      },
      {
        stepNumber: 4,
        phase: '二段油温定型复炸 + 当面浇汁吱吱作响',
        title: '175°C拎尾浇油定型炸4分钟，200°C复炸30秒逼至极脆',
        instruction:
          '宽油烧至175°C，一手拎鱼尾、一手用筷子展开两片鱼肉使花刀朝外，先用大勺舀热油浇淋肉面定型30秒，待鱼粒绽放挺立后再整条轻放油中炸3分半钟（鱼头同时下锅炸脆）捞出；油温升至200°C复炸30秒至通体金黄极酥，迅速摆入长鱼盘（接上鱼头呈松鼠昂首状）。端上桌趁极滚烫浇淋天然宝石糖醋汁，听见“吱吱”脆响，撒上金黄烤松子仁与翡翠豌豆即成！',
        heatLevel: '初炸 175°C + 复炸 200°C',
        durationMinutes: 6,
        visualCue: '金菊盛放昂首如松鼠，外酥咔嚓、内肉雪白细嫩，酸甜果香满席。',
        chefTip: '务必先摆盘再淋热汁！上桌即刻浇汁既能发出标志性“松鼠叫声”，又能保住长达15分钟的酥脆！',
      },
    ],
    homeAdaptation: {
      equipment: '家用大口径炒锅 + 筷子垫刀法，过年家宴端出这一道直接封神全家族！',
      substitutions: [
        '如果实在不敢手拆整条桂鱼，可直接买“大块去刺巴沙鱼柳 / 龙利鱼柳”划花刀炸成单人位“松鼠鱼排”，零刺零难度！',
      ],
      platingGuide: '用大气纯白长椭圆鱼盘，鱼头昂首向右、鱼尾微翘向左，宝石红汁绕身流淌，点缀金松子与碧豌豆。',
    },
    tags: ['淮扬百年名菜', '零色素天然果汁', '筷子垫刀秘籍', '年夜饭C位大菜'],
  },
  {
    id: 's2-14',
    name: '米其林解构爆改红烧肉',
    englishName: 'Michelin Reimagined Pressed Crispy-Top Red-Braised Pork',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 杭州米其林一星主厨赵勇创意爆改代表作',
    chefId: 'zhao-yong',
    faction: '大厨',
    cuisine: '本帮菜',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 60,
    cookTimeMinutes: 120,
    baseServings: 2,
    image: '/images/dishes/s2-14-deconstructed-pork.jpg',
    tagline: '杭州安和隐世星厨的颠覆结构：低温慢炖重压定方砖，顶炙琥珀脆皮配清冽冬瓜泥',
    story:
      '杭州米其林一星 SENSE 主理人赵勇在第二季大胆“爆改”国民红烧肉，精准直击传统红烧肉放凉易腻、形态松散的痛点：先以绍兴女儿红慢烧脱脂，趁热以法餐压肉砖（Terrine）手法重压冷藏定型为棱角锋利的几何肉块，出餐前皮面高压煎脆如烧肉、浇镜面花雕焦糖釉，盘底铺一抹冰爽清甜的江南冬瓜绒泥彻底化腻！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '这才是高明的中餐现代化改造！切下去先是脆皮的“咔嚓”声，紧接着是软糯化渣的红烧肉层，再蘸一口清甜的冬瓜泥，油脂感瞬间归零！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '保留了最正宗的江南东坡红烧魂，却给了它全新的酥脆口感和建筑美学般的精致形态，非常惊艳！',
      },
    ],
    ingredients: [
      {
        category: '精品五花肉砖',
        items: [
          { name: '整块带皮方正精品下五花肉（约15×15cm）', amount: 650, unit: 'g', note: '肥瘦分层极均匀者最佳' },
          { name: '绍兴十年女儿红 / 花雕酒', amount: 220, unit: 'ml' },
          { name: '生抽 35ml + 老抽 12ml + 冰糖 35g', amount: 80, unit: 'g' },
          { name: '葱结 + 姜片 + 八角1颗 + 桂皮1小段 + 鲜山楂干2片', amount: 1, unit: '份' },
        ],
      },
      {
        category: '解腻清甜冬瓜泥与点缀',
        items: [
          { name: '去皮去籽老冬瓜块', amount: 220, unit: 'g' },
          { name: '清鸡汤（或淡味高汤）', amount: 100, unit: 'ml' },
          { name: '无盐黄油（增丝滑）', amount: 12, unit: 'g' },
          { name: '腌渍桂花萝卜丁 / 酸芥菜花（微酸点睛）', amount: 20, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '整块慢烧彻底酥透',
        title: '整块五花肉焯水微煎，花雕慢焖100分钟至入口即化',
        instruction:
          '整块带皮五花肉不切小块！冷水焯水洗净后，锅内不放油中小火煎封四面微黄。移入炖锅加入葱姜香料、220ml花雕酒、生抽、老抽、冰糖与没过肉面2/3的开水，大火烧开撇净浮油，加盖转极小火慢炖100分钟至竹签轻松穿透，捞出整块酥肉，原汤滤渣彻底撇去全部表层浮油，大火熬缩成50ml镜面浓稠红烧糖釉备用。',
        heatLevel: '极小火慢煨 · 95°C',
        durationMinutes: 100,
        visualCue: '整块肉软颤欲散、红亮透香，原汤收成乌亮挂勺的法式 Jus 质感。',
        chefTip: '整块炖能最大程度保留肉纤维完整度，便于下一步重压出凌厉的几何切面！',
      },
      {
        stepNumber: 2,
        phase: '法式重压定型（Terrine）',
        title: '垫油纸压重物冷藏定型4小时，精准裁出米其林立方体',
        instruction:
          '在方形保鲜盒内铺上烘焙油纸，趁热将整块酥软的五花肉平整放入，表面再盖一张油纸，压上一块平底重物（如2瓶矿泉水或铸铁小锅），自然放凉后入冰箱冷藏重压至少4小时（隔夜最佳）。取出后肉质紧密如糕，用锋利长刀切除不规则边角，精准裁成5×5cm的完美几何大方块！',
        heatLevel: '冷藏重压定型 · 4°C',
        durationMinutes: 240,
        visualCue: '切面肥瘦层次如精密建筑线条般笔直清晰，绝不松散掉肉。',
        chefTip: '边角余料别浪费，切碎夹进热烧饼里就是米其林级肉夹馍！',
      },
      {
        stepNumber: 3,
        phase: '清甜丝绒冬瓜泥',
        title: '冬瓜鸡汤煮软破壁打绒，拌黄油成就丝滑解腻底酱',
        instruction:
          '冬瓜块加100ml鸡汤与1g盐小火焖煮12分钟至彻底透明软烂，沥去多余水分后连少许原汤与12g黄油一起放入料理机高速打成极细嫩的丝绒白玉泥，过细筛保温备用。',
        heatLevel: '小火焖烂 + 高速破壁',
        durationMinutes: 15,
        visualCue: '色泽如洁白奶油土豆泥，入口却是清雅甘甜的江南冬瓜幽香。',
        chefTip: '冬瓜本身微寒清甜，做成丝绒热泥搭红烧肉，是比土豆泥轻盈十倍的江南绝配！',
      },
      {
        stepNumber: 4,
        phase: '煎炙玻璃脆皮 + 镜面淋釉',
        title: '肉砖吸干皮面水分煎出咔哧脆壳，浇花雕浓釉精致摆盘',
        instruction:
          '将裁好的冷肉砖放烤箱170°C复热8分钟使中心温暖化脂（皮面刷极少许白醋撒几粒盐）。最后用平底锅加薄油中高火将肉砖带皮面朝下猛煎2分钟至猪皮起满金黄酥脆小泡（类似脆皮烧肉质感！）。深盘一侧画一抹洁白冬瓜泥，稳稳立放脆皮红烧肉方砖，仅在肉侧面绕淋温热镜面花雕浓釉（切忌浇湿脆皮！），点缀几粒酸爽腌萝卜丁即成！',
        heatLevel: '复热 170°C + 高火脆煎皮面',
        durationMinutes: 10,
        visualCue: '建筑般利落方砖、顶层金脆如烧肉、中层肥脂晶莹、盘底白玉冬瓜泥。',
        chefTip: '淋浓釉时千万避开最顶层的酥脆猪皮，让第一刀切下去清脆悦耳！',
      },
    ],
    homeAdaptation: {
      equipment: '炖锅 + 方形玻璃保鲜盒重压 + 平底锅，提前一天做好重压，宴客当天12分钟极速出餐！',
      substitutions: [
        '冬瓜泥也可用“清甜白萝卜泥”或“青豆薄荷泥”替代，同样拥有高级解腻体验。',
      ],
      platingGuide: '强烈推荐用暗黑色手工哑光平盘，凸显白玉冬瓜泥与琥珀肉砖的禅意高级反差。',
    },
    tags: ['米其林一星解构', '脆皮糯芯双口感', '提前备菜宴客王', '杭州创意中餐'],
  },
  {
    id: 's2-15',
    name: '「五行」南乳梅菜现代解构',
    englishName: '“Five Elements” Modern French-Chinese Fermented Red-Curd & Mustard',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 回归主题战 欧浩然征服谢霆锋封神代表作',
    chefId: 'ou-haoran',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 50,
    cookTimeMinutes: 90,
    baseServings: 2,
    image: '/images/dishes/s2-15-five-elements.jpg',
    tagline: '褪去炫技、直击本心！以金木水火土五色元素，重构粤港人刻进血脉的南乳梅菜扣肉',
    story:
      '回归主题战中，曾被谢霆锋提醒“勿过度技术流”的青年主厨欧浩然（后厨熊猫）静心打磨出自己的成名作升级版「五行」。他将最质朴的广东南乳梅菜扣肉化作五重和谐元素：琥珀南乳釉梅头肉（火）、黑金陈年梅菜浓缩汁（水）、白萝卜千层清甜薄片（金）、翡翠香草葱油（木）与黄金酥炸红葱头脆冠（土），彻底征服谢霆锋直通三强！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这一次我彻底服了！你把所有高级技法都藏进了味道背后，闭上眼睛吃就是最地道温暖的粤式南乳梅菜，睁开眼又是世界顶级的艺术品！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '五种元素各司其职没有一丝多余：白萝卜千层提供了清脆多汁的水分感，酥葱头给了口感对比，梅菜汁深沉不死咸，太成熟了。',
      },
    ],
    ingredients: [
      {
        category: '【火】南乳慢烩精品梅头肉',
        items: [
          { name: '精品猪梅花肉（颈背雪花肉，厚排）', amount: 360, unit: 'g', note: '比五花肉更清爽弹嫩' },
          { name: '广式红南乳（腐乳）+ 南乳汁', amount: 30, unit: 'g', note: '压碎搅成细腻红泥' },
          { name: '玫瑰露酒 + 生抽 + 蜂蜜', amount: 35, unit: 'ml', note: '酒15ml + 生抽10ml + 蜂蜜10g' },
        ],
      },
      {
        category: '【水】黑金陈年梅菜浓缩汁',
        items: [
          { name: '优质甜梅干菜（惠州梅菜芯）', amount: 50, unit: 'g', note: '洗净泡发切极细碎' },
          { name: '清猪骨/老鸡高汤', amount: 280, unit: 'ml' },
          { name: '黄冰糖 12g + 冰黄油 15g', amount: 27, unit: 'g' },
        ],
      },
      {
        category: '【金】白萝卜千层 + 【木】翡翠葱油 + 【土】黄金干葱酥',
        items: [
          { name: '清甜白萝卜（刨1mm极薄圆片）', amount: 150, unit: 'g', note: '高汤微煨叠成千层塔' },
          { name: '鲜香葱绿 + 欧芹叶 + 葡萄籽油', amount: 60, unit: 'g', note: '打碎过滤得翡翠绿油' },
          { name: '红葱头（切极薄圆环）', amount: 60, unit: 'g', note: '低温慢炸至金黄酥脆' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '【火】南乳低慢烩梅头肉',
        title: '梅头肉裹南乳腌渍入味，低温慢烤后刷蜂蜜上琥珀光釉',
        instruction:
          '梅头肉修整成两块厚约3cm的精致圆排，用压细的南乳、玫瑰露酒、生抽与5g蜂蜜抓匀腌制1小时。先用平底锅两面煎微焦定型，加少许清水包锡纸入150°C烤箱慢焗55分钟至柔嫩多汁；取出拆锡纸刷剩余蜂蜜与南乳汁，210°C高火上釉5分钟呈迷人红琥珀光泽。',
        heatLevel: '慢焗 150°C → 上釉 210°C',
        durationMinutes: 60,
        visualCue: '梅头肉柔嫩饱满如顶级猪排，表面泛红玉般诱人南乳糖釉。',
        chefTip: '用梅花肉代替肥五花，既保有油脂润感又彻底告别肥腻，更契合现代轻盈审美！',
      },
      {
        stepNumber: 2,
        phase: '【水】萃取黑金梅菜浓汁',
        title: '小火炒香梅菜碎，高汤慢熬滤出丝绒黑金酱汁',
        instruction:
          '锅中下10ml油小火将梅菜碎慢慢煸香3分钟，加280ml高汤与12g黄冰糖中小火熬煮25分钟至浓缩至约90ml。用细筛用力压榨滤出浓郁乌亮的梅菜原汁（梅菜渣另留少许垫肉），回锅离火搅入15g冰黄油乳化增亮成高级法式酱质感。',
        heatLevel: '中小火慢熬 · 95°C',
        durationMinutes: 28,
        visualCue: '酱汁如黑曜石般油亮浓稠，散发陈年梅菜的甘醇馥郁。',
        chefTip: '过滤并乳化后的梅菜汁彻底告别塞牙粗糙感，只留下100%纯净的高级梅菜灵魂！',
      },
      {
        stepNumber: 3,
        phase: '【金】白萝卜千层与【木】【土】备齐',
        title: '高汤煨透白萝卜薄片叠千层，同步炸金酥葱环与滤翠油',
        instruction:
          '① 白萝卜切1mm极薄圆片，入加少许盐与白胡椒的清高汤中小火微煮8分钟至半透明柔韧，捞出12片层层重叠轻压成3cm高洁白千层塔，表面微炙焦边。② 红葱头薄片冷油小火慢炸至金黄酥脆捞出控油成【土】脆冠。③ 小葱绿焯水5秒挤干与50ml油打匀滤出【木】翡翠香草油。',
        heatLevel: '三线同步精制',
        durationMinutes: 15,
        visualCue: '玉白千层萝卜、翠绿香草油与金黄脆葱环色彩如画。',
        chefTip: '炸红葱头一旦转浅金立刻离火捞出！余温会继续加深色泽，晚捞5秒就苦了。',
      },
      {
        stepNumber: 4,
        phase: '五行归位艺术装盘',
        title: '五色元素错落排阵，重现谢霆锋拍案叫绝的东方美学',
        instruction:
          '选哑光手工粗陶盘：底部以黑金梅菜浓汁【水】绘出沉稳圆镜；左侧稳放南乳琥珀梅头肉排【火】，顶冠堆叠酥脆黄金干葱环【土】；右侧立置洁白透亮的白萝卜千层塔【金】；最后在梅菜黑金汁边缘精准点入数滴翡翠香草油【木】即告大成！',
        heatLevel: '温热呈盘',
        durationMinutes: 3,
        visualCue: '红、黑、白、绿、金五色和谐相生，兼具中餐温度与米其林构图。',
        chefTip: '建议每一口同时叉起梅头肉、蘸梅菜汁、配一片多汁萝卜千层与酥葱，感受五味共振！',
      },
    ],
    homeAdaptation: {
      equipment: '家用烤箱 + 汤锅 + 料理机，虽步骤精致但每一环都清晰可控，最适合纪念日晚餐大显身手！',
      substitutions: [
        '没有料理机滤翠油，可将极细葱绿末用热油浇香过滤取清亮葱油，一样香气动人。',
      ],
      platingGuide: '强烈推荐用米灰或深岩色宽边手工瓷盘，大面积留白让“五行”五色如国画留白般高级。',
    },
    tags: ['征服谢霆锋封神作', '五行东方哲学', '粤菜法式解构', '纪念日王炸菜'],
  },
  {
    id: 's2-16',
    name: '反转豆泡配鲜番茄莎莎',
    englishName: 'Inverted Crispy Tofu Puffs Stuffed with Heirloom Tomato Salsa',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季总决赛 · 豆制品主题战 六强黑马李飞跃创意作',
    chefId: 'li-feiyue',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 10,
    baseServings: 2,
    image: '/images/dishes/s2-16-inverted-tofu.jpg',
    tagline: '六强小厨“年少有味”的绝妙脑洞：把油豆腐泡里外翻面炸成极脆空心杯，塞满冰爽酸辣鲜番茄莎莎',
    story:
      '第二季总决赛以20种豆制品展开极限车轮战，民间黑马李飞跃（年少有味）以极简巧思脱颖而出：他把最平价的空心油豆腐泡轻轻剪开、将内部蜂窝状白嫩豆芯“里外翻转”朝外，入锅炸/烤至蜂窝化作极致酥脆的立体脆衣，再填入冰镇清爽的酸甜鲜番茄罗勒莎莎与川味芝麻辣椒乳液，热脆配冰爽，一口惊艳！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 2, tangy: 4, rich: 3 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '把豆腐泡翻过来炸这个想法太绝了！里面的蜂窝绒毛炸完以后脆得像薯片一样，里面再咬到冰凉爆汁的番茄莎莎，口感对比拉满！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '非常聪明的小点心，既解去了油炸豆腐泡的油腻，又保留了浓郁豆香，一吃就停不下来。',
      },
    ],
    ingredients: [
      {
        category: '反转脆豆泡壳',
        items: [
          { name: '鲜嫩方形或圆形空心油豆腐泡（豆泡）', amount: 12, unit: '颗', note: '选个头稍大、内部松软空心者易翻面' },
          { name: '五香海盐粉（出锅轻撒）', amount: 2, unit: 'g' },
        ],
      },
      {
        category: '冰爽鲜番茄莎莎（Salsa）',
        items: [
          { name: '熟透红黄圣女果 / 普罗旺斯番茄（去籽切4mm极细丁）', amount: 180, unit: 'g', note: '务必去囊去籽防出水泡软脆壳！' },
          { name: '紫洋葱（切极细碎末并冰水泡5分钟去辛）', amount: 25, unit: 'g' },
          { name: '新鲜香菜叶 + 鲜罗勒叶（切细碎）', amount: 15, unit: 'g' },
          { name: '鲜青柠汁 + 青柠皮屑', amount: 15, unit: 'ml' },
          { name: '初榨橄榄油', amount: 15, unit: 'ml' },
          { name: '小米辣碎 4g + 蜂蜜 5g + 海盐 2g + 黑胡椒', amount: 12, unit: 'g' },
        ],
      },
      {
        category: '中式芝麻辣椒乳液（垫底增香）',
        items: [
          { name: '纯白芝麻酱 + 温水化开', amount: 20, unit: 'g' },
          { name: '川味红油 + 陈醋 + 少许蒜泥', amount: 12, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '神来之笔：豆腐泡温柔翻面',
        title: '顶部剪小十字口，用指腹把油豆泡里外彻底翻转',
        instruction:
          '用小剪刀在每颗油豆腐泡顶部剪开一个小圆口（或一侧剪开成开口口袋），轻轻用拇指从底部往上顶，像翻袜子一样将整颗油豆泡温柔地“里外翻转”过来——让原本光滑的外皮朝内，原本松软的白色蜂窝状豆绒朝外！',
        heatLevel: '手工巧思预处理',
        durationMinutes: 6,
        visualCue: '每颗豆泡像毛茸茸的小白花托，内部形成规整防漏口袋。',
        chefTip: '如果豆泡稍干不好翻，可先在热蒸汽上熏10秒变软，翻起来丝滑绝不撕裂！',
      },
      {
        stepNumber: 2,
        phase: '制作零出水冰爽莎莎',
        title: '番茄去籽切细丁，拌入冰浸紫洋葱、青柠与香草冷藏',
        instruction:
          '将番茄彻底挖去汁液和籽，只取厚实果肉切成4mm均匀小丁；与沥干的冰浸紫洋葱末、小米辣碎、香菜罗勒碎、青柠汁、青柠皮屑、初榨橄榄油、蜂蜜与海盐轻拌均匀，入冰箱冰镇10分钟（让风味融合并制造绝妙冰火温差）。同时把芝麻酱化开拌入红油与香醋调成顺滑酱汁。',
        heatLevel: '冰镇腌拌 · 4°C',
        durationMinutes: 10,
        visualCue: '红黄翠绿宝石般闪亮，酸辣鲜甜清新开胃，碗底无多余积水。',
        chefTip: '一定要把番茄汁籽挖干净！否则水分渗入脆豆泡会迅速失去咔哧脆度。',
      },
      {
        stepNumber: 3,
        phase: '空气炸锅/高温油炸至极致蜂窝脆',
        title: '190°C烤炸6分钟，使外翻蜂窝豆绒化作超立体黄金脆衣',
        instruction:
          '【无油健康首选】将翻转好的豆泡薄喷一层食用油，放入预热190°C空气炸锅（或200°C烤箱）烤6-7分钟至通体金黄酥脆、表面蜂窝彻底炸成坚挺脆绒（或180°C油锅快炸60秒吸油）。趁滚烫轻撒极少许五香海盐。',
        heatLevel: '空气炸锅 190°C / 油炸 180°C',
        durationMinutes: 7,
        visualCue: '豆泡外壳挺括金黄、轻碰发出干脆咔哧声，豆香四溢。',
        chefTip: '翻转后的蜂窝结构表面积扩大三倍，空气炸锅都能轻松炸出超越油炸的极致酥脆！',
      },
      {
        stepNumber: 4,
        phase: '冰热碰撞现填即食',
        title: '脆豆泡内底点一滴芝麻辣酱，满满堆入冰爽番茄莎莎',
        instruction:
          '趁反转脆豆泡尚带温热，先向每个空心脆杯内挤入半茶匙醇厚芝麻辣椒酱打底，再满满舀入冰凉透爽的鲜番茄莎莎直至微微冒尖，顶饰一片微型香菜芽，5分钟内趁极致冰火酥脆一口一个送进嘴里！',
        heatLevel: '热壳配冰馅 · 现填现食',
        durationMinutes: 2,
        visualCue: '金黄毛绒脆杯托着红艳翡翠莎莎，颜值炸裂、咬口爆汁酥脆。',
        chefTip: '这款神仙前菜成本不到10块钱，却能让来家做客的朋友追着你要配方！',
      },
    ],
    homeAdaptation: {
      equipment: '家用空气炸锅6分钟搞定零油烟，素食友好、低卡高蛋白，深夜解馋也毫无负罪感！',
      substitutions: [
        '馅料可以随季节自由变化：牛油果鲜虾莎莎、芒果蟹柳莎莎、甚至皮蛋擂椒碎，统统完美适配反转脆豆泡！',
      ],
      platingGuide: '用深黑长方板整齐排成两列，底部抹两道芝麻辣酱条纹，宛若精致西班牙 Tapas！',
    },
    tags: ['总决赛创意巧思', '空气炸锅6分钟', '10元米其林前菜', '素食友好'],
  },
  {
    id: 's2-17',
    name: '脆米臭豆腐虾汤泡饭烩鸡蛋豆腐',
    englishName: 'Crispy Puffed Rice & Hunan Stinky Tofu in Prawn-Bisque Egg-Tofu Rice Soup',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季总决赛 · 豆腐与米饭巅峰对决（全国亚军张雯雯压轴作）',
    chefId: 'zhang-wenwen',
    faction: '大厨',
    cuisine: '湘菜',
    verdict: '经典名作',
    difficulty: '进阶功底',
    prepTimeMinutes: 30,
    cookTimeMinutes: 45,
    baseServings: 2,
    image: '/images/dishes/s2-17-stinky-tofu-rice.jpg',
    tagline: '女总厨张雯雯总决赛封神亚军之作：长沙外脆内空臭豆腐跃入法式琥珀龙虾浓汤泡饭',
    story:
      '第二季总决赛终极局面对“豆腐+米饭”，长沙柏悦酒店女总厨张雯雯端出这碗惊艳全场的湖湘现代解构神作：底层是软糯米饭与柔嫩金黄鸡蛋豆腐在法式浓虾汤中慢烩出的极鲜泡饭，顶层铺上湖南本地黑臭豆腐炸至外脆内空不存油、以及遇汤“滋啦”爆响的金黄脆米，一碗吃出“鲜、臭、嫩、糯、脆”五重境界！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '把发酵臭豆腐的独特咸鲜醇香融入法式海鲜浓汤里，竟然产生了一种类似顶级发酵鱼露和陈年芝士的高级鲜味，脆米和嫩鸡蛋豆腐的质感对比太美妙了！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '长沙臭豆腐也能吃得这么优雅、这么有国际化深度，炸得外脆内空一滴油都不留，真的是了不起的女性主厨！',
      },
    ],
    ingredients: [
      {
        category: '法式琥珀鲜虾浓汤',
        items: [
          { name: '鲜活大基围虾 / 罗氏虾（虾头虾壳熬汤、虾仁切丁入饭）', amount: 450, unit: 'g' },
          { name: '洋葱丁 + 胡萝卜丁 + 西芹丁 + 蒜瓣', amount: 120, unit: 'g', note: '法式蔬菜底香' },
          { name: '成熟红番茄（切块提亮橘红汤色）', amount: 100, unit: 'g' },
          { name: '白兰地 / 花雕酒', amount: 25, unit: 'ml' },
          { name: '清鸡汤或清水', amount: 750, unit: 'ml' },
        ],
      },
      {
        category: '双豆腐与双口感米饭',
        items: [
          { name: '正宗长沙黑色发酵臭豆腐胚（切2cm小丁）', amount: 120, unit: 'g', note: '小块更易炸出外脆内空' },
          { name: '嫩滑玉子鸡蛋豆腐（切1.5cm方丁）', amount: 150, unit: 'g' },
          { name: '熟泰国香米饭', amount: 200, unit: 'g', note: '150g入虾汤烩软糯 + 50g做金脆炸米' },
          { name: '湖南剁辣椒（极少许提鲜）', amount: 10, unit: 'g' },
          { name: '香葱花与香菜碎', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '榨取琥珀鲜虾浓汤',
        title: '虾头重压炒透红虾油，配番茄蔬菜慢熬压滤出珊瑚浓汤',
        instruction:
          '大虾去头剥壳，虾仁去线切丁微腌备用。厚锅下25ml油，中火将全部虾头虾壳炒至深红焦脆，用木铲反复用力压碎虾头逼出全部橙红虾膏！下洋葱、胡萝卜、西芹、番茄块同炒3分钟，烹25ml白兰地/花雕激香，冲入750ml滚开水大火滚熬20分钟。用细网漏勺边压榨边过滤出约550ml浓稠鲜亮的珊瑚红虾汤，补盐与白胡椒粉调味。',
        heatLevel: '中火榨油 + 大火熬浓 · 100°C',
        durationMinutes: 25,
        visualCue: '汤色如深珊瑚琥珀，入口满腔浓厚虾脑醇鲜。',
        chefTip: '必须用重勺把虾头彻底压扁炒干水汽再加水，汤色才会浓郁橙红如龙虾汤！',
      },
      {
        stepNumber: 2,
        phase: '双重酥脆：金脆米 + 外脆内空臭豆腐',
        title: '干米饭高温爆成金脆珠；臭豆腐二段油温炸出空心薄脆壳',
        instruction:
          '① 取50g松散隔夜干米饭（先放烤箱150°C烤10分钟彻底脱水防爆油），投入190°C热油中炸约30秒至瞬间膨松浮起呈金黄脆米珠捞出吸油。② 油温调至165°C下长沙臭豆腐小丁初炸2分30秒至内部鼓起膨胀，再升温至195°C复炸40秒逼出全部油脂，捞出立在吸油纸上保持外脆内空毫无余油！',
        heatLevel: '脆米 190°C / 臭豆腐 165°C → 195°C',
        durationMinutes: 8,
        visualCue: '臭豆腐丁漆黑发亮、轻咬咔嚓爆香中空不油腻，脆米金黄酥松。',
        chefTip: '臭豆腐切2cm小丁并195°C高温复炸40秒，是张雯雯做到“外脆内空、滴油不存”的绝招！',
      },
      {
        stepNumber: 3,
        phase: '虾汤烩饭与嫩鸡蛋豆腐',
        title: '浓虾汤微烩米饭、鸡蛋豆腐与鲜虾仁丁至柔润胶稠',
        instruction:
          '将550ml浓虾汤烧沸，倒入150g熟米饭、一丁点湖南剁辣椒增底香，中小火烩煮3分钟让米饭吸饱鲜美虾汁微带稠感；随后轻柔滑入嫩滑鸡蛋豆腐丁与鲜虾仁丁，小火微滚1分30秒至虾仁转红弹嫩即关火。',
        heatLevel: '中小火微烩 · 95°C',
        durationMinutes: 5,
        visualCue: '汤饭浓醇融合、鸡蛋豆腐完整嫩黄颤巍，鲜香扑面。',
        chefTip: '下鸡蛋豆腐后只用勺背轻推，切忌大力搅拌把嫩滑豆腐搅碎！',
      },
      {
        stepNumber: 4,
        phase: '上桌听响：脆米与臭豆腐点睛',
        title: '热泡饭盛入预热土陶碗，顶撒空心脆臭豆腐与现泼脆米',
        instruction:
          '将滚烫的虾汤鸡蛋豆腐泡饭盛入深口保温陶碗，表面错落摆上刚出锅的空心脆臭豆腐丁，撒葱花香菜；最后当面撒上一大把金黄脆米，瞬间发出悦耳“滋滋噼啪”脆响，趁酥脆与滚烫鲜汤交织立刻大口享用！',
        heatLevel: '滚烫堂撒脆米',
        durationMinutes: 1,
        visualCue: '深橙浓汤、金黄蛋豆腐、黑金脆臭豆腐与跳跃脆米构成绝佳五重奏。',
        chefTip: '哪怕平时不敢吃臭豆腐的人，配着浓郁鲜甜虾汤吃一口都会彻底真香沦陷！',
      },
    ],
    homeAdaptation: {
      equipment: '家用汤锅 + 小奶锅（或空气炸锅200°C喷油烤臭豆腐10分钟免油炸），轻松在家复刻总决赛亚军大作！',
      substitutions: [
        '没有长沙臭豆腐或完全不吃臭豆腐者，换成“脆炸老豆腐丁”或“酥炸腐竹脆片”，一样鲜掉眉毛！',
        '脆米可用网购现成“原味炒米/锅巴碎”直接替代，省去炸米步骤。',
      ],
      platingGuide: '用厚重保温的深色粗陶大碗，旁边可单配一小碟脆米让食客边吃边续保持全程酥脆。',
    },
    tags: ['第二季总决赛亚军作', '湖湘神级解构', '滋滋脆米泡饭', '鲜臭合一'],
    duelId: 'duel-s2-finale',
  },
  {
    id: 's2-18',
    name: '封神四次勾芡 · 拌饭版麻婆豆腐',
    englishName: 'Grand Champion’s Four-Stage Thickened Sichuan Mapo Tofu with Pearl Rice',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季总决赛 · 终极豆腐与米饭对决（七旬泰斗邓华东夺冠封神作！）',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '总决赛封神',
    difficulty: '进阶功底',
    prepTimeMinutes: 20,
    cookTimeMinutes: 18,
    baseServings: 2,
    image: '/images/dishes/s2-18-mapo-tofu.jpg',
    tagline: '让谢霆锋全场光盘的殿堂级终极一饭！精准四次勾芡铸就“麻、辣、烫、鲜、酥、捆、嫩”七字真经',
    story:
      '《一饭封神》第二季最催泪、最封神的巅峰时刻！面对总决赛现场缺新鲜青蒜苗、缺汉源花椒面的突发窘境，年近七旬的荣派川菜泰斗邓华东临危不乱，以葱蒜补香、精选花椒油保底，将嫩石膏豆腐改刀小丁专配位上拌饭，严苛执行百年川菜“四次分步勾芡”绝技，让酥脆牛肉哨子与火红豆瓣浓油紧裹每一粒滚烫颤抖的嫩豆腐，令谢霆锋感叹“仿佛重新认识了麻婆豆腐”，全场光盘加冕第二季总厨神！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 5, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '我把整碗连一粒米都没剩全部吃光了！邓大师在最普通的麻婆豆腐里让我重新认识了中餐的最高境界——烫、嫩、酥、麻、香，每一勺拌饭都是极致幸福！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '四次勾芡让汤汁和红油牢牢“捆”在豆腐上，吃到碗底既不泄水也不坨浆，老大师临场应变的大智慧和五十年基本功，实至名归的总冠军！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '牛肉末煸得像酥脆肉松一样颗粒分明，豆腐切小丁完美契合拌饭尺度，在极端缺料条件下仍做到如此完美 Balance，令人肃然起敬。',
      },
    ],
    ingredients: [
      {
        category: '主料（专配拌饭黄金小丁）',
        items: [
          { name: '传统南豆腐 / 嫩卤水豆腐（切1.2cm精致小方丁）', amount: 400, unit: 'g', note: '绝不用易碎内酯豆腐，选嫩而有骨的石膏南豆腐' },
          { name: '鲜黄牛肉（肥瘦2:8，手工细剁成米粒酥末）', amount: 90, unit: 'g', note: '酥香肉哨灵魂，绝不加淀粉腌！' },
          { name: '刚蒸好的热腾腾五常珍珠米饭', amount: 360, unit: 'g', note: '拌饭灵魂绝配' },
        ],
      },
      {
        category: '荣派正宗麻辣酱料',
        items: [
          { name: '三年陈酿郫县红油豆瓣酱（剁极细）', amount: 28, unit: 'g', note: '剁细才不留粗皮、出油最亮' },
          { name: '阳江永川豆豉（切细碎）', amount: 10, unit: 'g', note: '赋予深邃发酵酱鲜' },
          { name: '四川二荆条细辣椒面', amount: 10, unit: 'g', note: '提色亮红增温润辣香' },
          { name: '蒜末 + 姜末 + 葱白末', amount: 25, unit: 'g' },
          { name: '新鲜青蒜苗（蒜叶切小马耳粒，缺蒜苗时用大葱青叶+葱花补香）', amount: 30, unit: 'g' },
          { name: '汉源红花椒粉（或顶级红花椒油10ml）', amount: 4, unit: 'g', note: '出锅分两次撒入激出绝顶麻香' },
        ],
      },
      {
        category: '四次勾芡秘制汤与水淀粉',
        items: [
          { name: '熟菜籽油（或牛油+菜油混合）', amount: 55, unit: 'ml' },
          { name: '清鸡汤（或清水）', amount: 240, unit: 'ml' },
          { name: '生抽 10ml + 料酒 10ml + 白糖 2g', amount: 22, unit: 'g' },
          { name: '红薯淀粉（或土豆淀粉）+ 清水按1:3调匀', amount: 80, unit: 'ml', note: '严格分为四次勾芡！每次约20ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '淡盐焯豆腐去涩定骨（“嫩”与“捆”）',
        title: '1.2cm小丁入淡盐微沸水慢浸2分钟，去豆腥且久煮不碎',
        instruction:
          '南豆腐切成专配拌饭的1.2cm精致小方丁。宽水锅加4g盐与少许老抽（极微去白生色）烧开后转小火微沸，轻柔滑入豆腐丁慢浸2分钟，待豆腐变得紧致微弹、去除生豆涩味后用密漏勺轻轻捞出泡在温水中保温备用。',
        heatLevel: '微沸淡盐水浸 · 92°C',
        durationMinutes: 3,
        visualCue: '豆腐丁棱角分明、手捏有柔韧弹性，绝不烂边。',
        chefTip: '盐水微沸焯豆腐是川菜馆豆腐“千推万晃绝不碎”的核心物理技巧！',
      },
      {
        stepNumber: 2,
        phase: '煸炒极酥牛肉哨子（“酥”）',
        title: '冷油中火耐心煸干牛肉水汽，直至颗粒酥香如干肉松',
        instruction:
          '熟铁锅放25ml菜籽油，下不加任何淀粉腌制的纯牛肉末，中小火不停划散翻炒约3分钟，直至牛肉水分彻底炒干、油脂重新变得清亮、每粒肉末呈深棕酥脆状，烹入10ml料酒与5ml生抽炒干香气后盛出备用（留锅底香油）。',
        heatLevel: '中小火煸酥 · 150°C',
        durationMinutes: 4,
        visualCue: '锅中听见牛肉末沙沙作响，干香焦酥、一颗颗分明不粘连。',
        chefTip: '牛肉末千万别加淀粉抓浆！邓大师的“酥”字诀全靠把牛肉炒干水分成金酥肉哨！',
      },
      {
        stepNumber: 3,
        phase: '慢炒红油下汤焖入味（“辣”与“鲜”）',
        title: '小火炒透剁细豆瓣与豆豉辣椒面，冲清汤烧入豆腐芯',
        instruction:
          '锅内补30ml油，小火先下剁细的郫县豆瓣酱耐心推炒90秒至满锅晶亮红油；下永川豆豉碎、姜蒜葱白末炒香，再下二荆条辣椒面小火轻搅10秒出艳红辣色（切忌糊锅）。立刻冲入240ml热鸡汤、剩余生抽与2g白糖，大火烧沸后轻柔滑入沥干水的嫩豆腐丁与2/3酥牛肉末，中火咕嘟烧制3分钟让滚烫麻辣汤汁完全渗透豆腐内部！',
        heatLevel: '小火出红油 → 中火焖透 · 100°C',
        durationMinutes: 5,
        visualCue: '汤汁红亮翻滚，豆腐在麻辣浓汤中饱满颤动、彻底吃透咸鲜底味。',
        chefTip: '烧豆腐期间绝不要用锅铲胡乱搅动！只用锅铲背面顺锅边轻推，保持豆腐颗颗完整如玉！',
      },
      {
        stepNumber: 4,
        phase: '封神绝技：四次精准勾芡（“烫”与“捆”）',
        title: '分四次淋水淀粉推匀，让红油与豆腐彻底抱团发光不泄水',
        instruction:
          '调中火，将搅匀的80ml水淀粉严格分四次完成勾芡（每次间隔20秒）：【第一芡】淋20ml，铲背轻推令汤微稠开始附着；【第二芡】撒入一半青蒜苗/葱粒，淋20ml推匀让汁渐浓；【第三芡】再淋20ml并中大火轻晃锅身，此时红油开始重新逼出浮面、酱汁牢牢包裹豆腐；【第四芡】淋入最后20ml与10ml花椒油，撒剩余青蒜苗与剩余1/3酥脆牛肉哨子，大火猛推10秒至红油翻花、汁紧油亮、豆腐滚烫欲飞！',
        heatLevel: '中大火四段推芡 · 108°C',
        durationMinutes: 3,
        visualCue: '每一粒豆腐都像涂了红亮漆面般晶莹滚烫，油芡交融绝不水油分离，吃到最后一口都不泄汤！',
        chefTip: '为什么必须勾四次而不是一次倒完？一次倒完必结死疙瘩且迅速泄水！分四次层层糊化，才能做到邓大师“捆”字最高境界！',
      },
      {
        stepNumber: 5,
        phase: '炙烫石碗双撒花椒粉（“麻”与“烫”）',
        title: '盛入滚烫预热黑石碗，表面细撒汉源花椒粉配珍珠热米饭',
        instruction:
          '将黑石碗提前在灶火或开水中彻底烫热擦干，将四次勾芡完成的滚烫麻婆豆腐凌厉盛入，瞬间发出滋滋热响。趁热在表面均匀细筛现磨汉源红花椒粉，立刻配上一碗热气腾腾的五常珍珠米饭——挖两大勺红亮麻婆豆腐浇在雪白米饭上，感受第二季总冠军“一饭封神”的终极幸福！',
        heatLevel: '滚烫上桌 · 95°C+',
        durationMinutes: 1,
        visualCue: '红油如宝石翻滚、豆腐颤巍滚烫、花椒麻香随热气直冲脑门！',
        chefTip: '“烫”是麻婆豆腐七字真经的灵魂！提前把盛菜的碗用开水烫热，吃到最后一勺依然热辣过瘾！',
      },
    ],
    homeAdaptation: {
      equipment: '家用铁锅 + 普通瓷碗（提前用开水烫热），18分钟完美复刻第二季总冠军让谢霆锋光盘的终极一饭！',
      substitutions: [
        '现场若无新鲜青蒜苗，完全可以效仿邓大师总决赛临场绝招：用“大葱嫩绿叶+小香葱+蒜末”组合补足翠绿蒜香！',
        '吃不了太麻可减半花椒粉，保留花椒油提清香即可；素食者可将牛肉末替换为“干香菇极细碎粒”煸干至酥。',
      ],
      platingGuide: '强烈推荐深黑色磨砂石碗盛放红艳麻婆豆腐，旁配一碗洁白冒尖的晶莹热米饭，黑、红、白极致视觉暴击！',
    },
    tags: ['第二季夺冠封神作', '四次勾芡绝技', '谢霆锋光盘认证', '终极拌饭之王'],
    duelId: 'duel-s2-finale',
  },
]

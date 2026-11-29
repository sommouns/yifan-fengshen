import { Dish } from '../types/culinary'

export const DISHES_S2_PART4: Dish[] = [
  {
    id: 's2-30',
    name: '胶东鲜脆海肠捞饭',
    englishName: 'Jiaodong Crispy Urechis Sea-Intestine Gravy over Pearl Rice',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 第5-6期 · 「餐厅生存战」全网刷屏爆款硬菜',
    chefId: 'su-hua',
    faction: '大厨',
    cuisine: '淮扬菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 10,
    baseServings: 2,
    image: '/images/dishes/s2-30-sea-intestine-rice.jpg',
    tagline: '第二季餐厅生存战疯狂圈粉的胶东鲜味核弹：8秒滑烫海肠脆如响螺，韭菜肉末浓芡盖浇热饭！',
    story:
      '第二季第5-6期“餐厅生存战”面向樊振东、瞿颖、蒋敦豪及百位真实食客营业，“海肠捞饭”以极高翻台率与零差评鲜度杀出重围！鲜活胶东厚皮海肠富含天然鲜味氨基酸，关键在于8秒飞水锁脆、严控最后3秒才入浓稠肉末韭菜酱汁裹芡，一勺盖满粒粒分明的热炒饭，鲜脆到头皮发麻！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '海肠捞饭最怕炒老成橡皮筋！这碗海肠咬下去嘎吱脆甜，浓郁肉末高汤汁和新鲜韭菜香把海洋鲜度衬得淋漓尽致，难怪食客疯狂加单！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '鲜、脆、糯、滚烫，一口下去所有味蕾都被唤醒，这就是中国人最无法抗拒的顶配盖浇饭！',
      },
    ],
    ingredients: [
      {
        category: '胶东海肠与脆韭菜',
        items: [
          { name: '鲜活厚皮胶东海肠（去两头洗净内脏切3cm段，极脆！）', amount: 220, unit: 'g', note: '选肉厚粉红鲜活货或急冻鲜脆海肠' },
          { name: '鲜嫩小叶头刀韭菜（切1cm小粒，出锅前5秒放保脆绿）', amount: 60, unit: 'g' },
          { name: '精品五花肉末（切细粒煸出猪脂肉香）', amount: 80, unit: 'g' },
        ],
      },
      {
        category: '琥珀浓鲜卤汁 & 热米饭',
        items: [
          { name: '刚煮好的热腾腾五常珍珠白米饭（或蛋炒饭打底）', amount: 360, unit: 'g' },
          { name: '浓鲜高汤 / 清水', amount: 220, unit: 'ml' },
          { name: '味极鲜生抽 20ml + 蚝油 15g + 老抽 5ml + 料酒 15ml + 白胡椒粉 1.5g + 糖 3g', amount: 60, unit: 'g' },
          { name: '水淀粉（玉米淀粉15g + 清水35ml，调出透亮挂饭浓芡）', amount: 50, unit: 'ml' },
          { name: '葱姜末 20g + 葱油 10ml', amount: 30, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '8秒微沸急烫锁海肠极脆',
        title: '85°C微沸葱姜水仅烫海肠8秒立刻捞出控干',
        instruction:
          '海肠段洗净吸干。锅中烧宽水加姜片料酒，水沸后转小火呈85°C微沸状，倒入海肠段精准计时8秒（看见海肠刚微微鼓胀卷边！）立刻用密漏勺火速捞出控干备用（多烫5秒直接变橡皮！）。',
        heatLevel: '微沸急烫 · 85°C · 8秒',
        durationMinutes: 1,
        visualCue: '海肠粉白饱满、轻捏极度爽脆有弹性。',
        chefTip: '胶东海肠捞饭的唯一铁律：海肠绝对不能进锅久煮！先8秒烫断生，最后关火前3秒才回锅裹汁！',
      },
      {
        stepNumber: 2,
        phase: '熬制浓郁肉末海鲜浓芡',
        title: '煸香五花肉末爆葱姜，冲高汤调味先勾浓亮琥珀芡汁',
        instruction:
          '热锅少油中小火把五花肉末耐心煸至焦香吐油，下葱姜末炒香，沿锅边烹料酒、生抽、老抽与蚝油炒出复合酱香；冲入220ml热高汤加白胡椒粉与3g白糖大火烧沸2分钟。分两次淋入50ml水淀粉，大火推匀熬成浓稠红亮、能稳稳挂住米粒的琥珀浓卤！',
        heatLevel: '大火熬卤勾芡 · 105°C',
        durationMinutes: 5,
        visualCue: '浓卤泛着红亮镜面光泽，香气浓郁咸鲜回甜。',
        chefTip: '一定要先把卤汁勾芡到理想浓稠度，再下海肠和韭菜！顺序反了海肠必老！',
      },
      {
        stepNumber: 3,
        phase: '最后5秒闪电合体浇盖热饭',
        title: '关小火滑入脆海肠与鲜韭菜粒，淋葱油快速兜匀3秒浇饭封神',
        instruction:
          '卤汁沸腾浓亮后立刻关至极小火，火速倒入8秒烫好的鲜脆海肠段与翠绿韭菜粒，淋入10ml熟葱油快速兜拌3-4秒使每段海肠裹满滚烫浓卤立刻关火！大方浇盖在预热大碗盛好的热白米饭（或蛋炒饭）上，趁热拌匀暴风炫饭！',
        heatLevel: '余温兜匀 4秒',
        durationMinutes: 1,
        visualCue: '红亮浓卤、粉白脆海肠、翡翠韭菜粒覆满雪白珍珠米，每一勺都在口腔咔嚓爆鲜！',
        chefTip: '用粒粒分明的黄金蛋炒饭打底再浇海肠浓卤，就是人均300元胶东名店顶配吃法！',
      },
    ],
    homeAdaptation: {
      equipment: '家用炒锅10分钟零失败，顺丰冷链买处理好的“烟台威海鲜冻海肠”随时在家封神！',
      substitutions: [
        '买不到海肠时，用“鲜脆鱿鱼须/切条鲜鲍鱼/鲜活花蛤肉”完美套用同一套肉末韭菜浓卤捞饭，鲜到舔碗！',
      ],
      platingGuide: '大口深黑釉拉面碗或保温砂钵盛饭，浓亮海肠卤从正中缓缓瀑布式浇下，食欲炸裂。',
    },
    tags: ['餐厅生存战爆款', '8秒锁脆秘籍', '胶东鲜味核弹', '10分钟顶配捞饭'],
  },
  {
    id: 's2-31',
    name: '湖南茶油猛火爆炒土鸡',
    englishName: 'Hunan Camellia-Oil Wok-Blistered Free-Range Chicken',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 第5-6期 · 「餐厅生存战」樊振东狂赞下饭硬菜（湘厨战队）',
    chefId: 'zhang-wenwen',
    faction: '大厨',
    cuisine: '湘菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-31-tea-oil-chicken.jpg',
    tagline: '不焯水不加水！纯正湖南山茶油直接生炒走地小土鸡，鲜辣焦香配紫苏与老姜，炫饭停不下来',
    story:
      '第二季餐厅生存战中面对大胃口飞行嘉宾樊振东与挑剔大众食客，湘厨阵营祭出最具江湖统治力的「茶油炒土鸡」：严选现杀两斤以内走地嫩土鸡斩2cm小丁，坚持正宗湖南农家“不焯水直接生炒”法则，用山茶油高温逼出鸡油与焦脆鸡骨香，猛烹农家米酒与双色鲜椒，出锅油亮干香、辣爽飙汁！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 4, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这股山茶油的独特清香一进嘴太迷人了！鸡块表皮焦香酥脆、咬开里面嫩滑紧实，连骨头缝里都是鲜辣香气，绝对的下饭第一名！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '嫩土鸡生炒最怕出水变炖鸡，他们火候控制得极干爽，茶油清香完全没有盖住土鸡本身的鲜味！',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活走地小土鸡 / 清远三黄嫩鸡（约750g，斩2cm极小麻将丁！）', amount: 750, unit: 'g', note: '切越小越易生炒焦香入味！洗净彻底挤干水分' },
          { name: '纯正湖南头道压榨山茶油', amount: 65, unit: 'ml', note: '赋予独特青果清香与零腻感！' },
        ],
      },
      {
        category: '湖湘农家爆炒料',
        items: [
          { name: '拍裂嫩老姜片 45g + 整颗大蒜瓣 40g', amount: 85, unit: 'g' },
          { name: '湖南螺丝青椒圈 90g + 鲜红小米辣圈 35g', amount: 125, unit: 'g' },
          { name: '新鲜湖南紫苏叶（撕大片，或大蒜叶段）', amount: 20, unit: 'g' },
          { name: '湖南农家糯米米酒 / 高度白酒 35ml', amount: 35, unit: 'ml' },
          { name: '味极鲜生抽 20ml + 蚝油 10g + 老抽 3ml + 盐 3g + 白胡椒 1.5g', amount: 38, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '斩极小丁彻底吸干（绝不焯水！）',
        title: '嫩土鸡斩2cm小丁洗净血水，厨房纸彻底拍干水分',
        instruction:
          '嫩土鸡彻底洗去贴骨血块，斩成约2cm见方的小鸡丁（含骨最香！），反复用干布或厨房纸按压至表面绝对干爽无滴水（不焯水、不上淀粉浆，才能生炒出极致鸡脂焦香！）。',
        heatLevel: '常温干爽备料',
        durationMinutes: 10,
        visualCue: '鸡丁鲜红紧致干爽，无积水血水。',
        chefTip: '湖南生炒土鸡绝不焯水！一焯水鸡肉鲜味全丢、表皮发白再也炒不出焦香金边！',
      },
      {
        stepNumber: 2,
        phase: '山茶油大火生爆逼干水汽',
        title: '热锅滑纯山茶油，下姜片爆香后大火耐心煸炒鸡丁5分钟至焦金',
        instruction:
          '铁锅大火烧至微冒青烟，倒入65ml纯正山茶油与少许细盐防粘，先下45g拍姜片煸香，紧接着倒入干爽土鸡丁全程保持中大火不停翻炒约5分钟！期间会先渗出少量水汽，继续耐心猛炒直至水汽彻底收干、锅底清亮油滋滋爆响、鸡皮边缘焦黄卷脆！',
        heatLevel: '中大火生爆逼油 · 210°C',
        durationMinutes: 6,
        visualCue: '锅中听见清脆噼啪声，鸡丁呈诱人焦金褐色，满屋山茶油与烤鸡香！',
        chefTip: '一定要炒到“水汽全干、见清油不见白水”再放调味，否则就会腥气水塌！',
      },
      {
        stepNumber: 3,
        phase: '猛烹米酒焖香 + 下双椒大蒜紫苏',
        title: '沿锅边呛入农家米酒与生抽老抽，合双色鲜椒与紫苏大火收香',
        instruction:
          '投入40g整蒜瓣与少许老抽翻炒上浅琥珀色，沿滚烫锅边淋入35ml糯米米酒与20ml生抽、10g蚝油激出暴烈酒香锅气，盖盖中火仅焖2分钟让鸡骨芯彻底熟透入味！揭盖转最大火倒入青螺丝椒、红小米辣与紫苏叶大火猛翻45秒断生收亮油，撒白胡椒粉瞬间出锅！',
        heatLevel: '焖2分钟 → 最大猛火收香 · 220°C',
        durationMinutes: 3,
        visualCue: '金褐焦脆鸡块、翠绿青椒、艳红小米辣与紫苏交错，干香亮油直咽口水！',
        chefTip: '整颗煸软的大蒜瓣和焦香生姜片吸饱茶油鸡鲜，下饭一绝千万别挑掉！',
      },
    ],
    homeAdaptation: {
      equipment: '家用圆底铁锅 + 燃气灶15分钟封神，湖南茶油网购轻松到手！',
      substitutions: [
        '家中若一时没有山茶油，可用“45ml熟菜籽油 + 20ml熟猪油”组合，同样锅气爆炸！',
        '吃不了太辣将小米辣减半换用红甜椒增色即可。',
      ],
      platingGuide: '用粗犷复古大土陶碗或铸铁带木垫热锅端上桌，滚烫茶油香让人直接连干两碗饭！',
    },
    tags: ['餐厅生存战爆款', '樊振东好评下饭王', '不焯水生炒绝技', '山茶油清香'],
  },
  {
    id: 's2-32',
    name: '堂灼土鲫鱼浓汤鲜元贝',
    englishName: 'Tableside Wild-Crucian Milky Fish-Broth Poached Hokkaido Scallops',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 第5-6期 · 「餐厅生存战」粤闽战队高好评堂灼鲜汤',
    chefId: 'du-guojin',
    faction: '大厨',
    cuisine: '闽菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-32-scallop-soup.jpg',
    tagline: '河鲜与海鲜的巅峰拥抱：野生土鲫鱼煎透熬出如牛乳般雪白浓鱼汤，当面10秒堂灼北海道厚元贝！',
    story:
      '餐厅生存战中令所有食客喝到见底的招牌鲜汤！粤闽大厨巧借江河“土鲫鱼”的极醇鲜味，以猪油煎透碾碎冲入滚水熬成奶白如牛乳、零腥零刺的浓鱼汤，再在上桌瞬间直接浇淋在斜切薄片的鲜甜北海道大元贝（带子）与翠绿丝瓜芯上，10秒恰好七分半熟溏心弹甜，鲜味直击天灵盖！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '这锅土鲫鱼汤熬得极其浓醇却毫无土腥，元贝切得厚薄精准，滚汤浇下去刚刚好外微熟内溏心，河鲜托海鲜鲜上加鲜！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '胡椒香气极暖胃，当面堂灼既有高端餐饮的视觉体验，又完美锁住了元贝的黄金熟度。',
      },
    ],
    ingredients: [
      {
        category: '牛乳般浓白土鲫鱼汤底',
        items: [
          { name: '鲜活小土鲫鱼（约400g，刮净腹内黑膜，去腥铁律！）', amount: 400, unit: 'g' },
          { name: '熟猪油 25ml + 老姜厚片 20g + 葱结 20g', amount: 65, unit: 'g' },
          { name: '滚开水（务必100°C沸水瞬间冲锅，汤才奶白！）', amount: 1100, unit: 'ml' },
          { name: '现磨白胡椒碎 2g + 花雕酒 15ml + 海盐 4g', amount: 21, unit: 'g' },
        ],
      },
      {
        category: '堂灼鲜元贝与点翠',
        items: [
          { name: '刺身级北海道厚鲜元贝（大带子，4枚横剖为8片4mm厚片）', amount: 160, unit: 'g' },
          { name: '翠绿丝瓜嫩条 / 嫩豆苗（垫底清甜解腻）', amount: 80, unit: 'g' },
          { name: '炸金黄生姜丝（点缀增脆香）', amount: 8, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '猪油煎透鲫鱼 + 沸水冲出牛乳浓汤',
        title: '鲫鱼两面煎焦金黄后捣碎，冲入1100ml滚开水大火翻滚20分钟',
        instruction:
          '土鲫鱼彻底刮净腹黑膜吸干水分。热锅下25ml猪油与姜片，将鲫鱼两面煎至深金黄焦香，用锅铲直接将鱼身压碎充分释放鱼骨髓脂，烹15ml花雕酒去腥！立刻一次性冲入1100ml剧烈滚沸的开水（绝不加冷水！），全程保持最大火无盖滚煮20分钟，看见鱼汤瞬间乳化为浓稠雪白的牛乳汤！',
        heatLevel: '大火猛滚乳化 · 100°C',
        durationMinutes: 25,
        visualCue: '汤色雪白浓稠似新鲜牛奶，香气鲜醇毫无腥味。',
        chefTip: '“猪油煎透 + 捣碎鱼身 + 100°C沸水 + 大火猛滚”四步齐下，100%熬出堪比牛奶的雪白浓鱼汤！',
      },
      {
        stepNumber: 2,
        phase: '双重细滤去刺成琼浆',
        title: '密网筛重压滤净所有细鱼刺鱼渣，调盐与现磨白胡椒碎煮沸',
        instruction:
          '将滚烫奶白鱼汤通过双层细密网筛用力按压过滤，确保零鱼刺零鱼渣（得约650ml极致醇厚浓鱼汤）。回锅加4g海盐与2g现磨白胡椒碎煮沸，装入预热的保温汤壶中待用。',
        heatLevel: '细滤 + 煮沸保温 · 98°C',
        durationMinutes: 4,
        visualCue: '汤液洁白无瑕丝绒挂勺，白胡椒暖香幽幽浮起。',
        chefTip: '用现磨粗颗粒白胡椒碎而非细胡椒粉，香气清爽高级十倍且汤色洁白不发灰！',
      },
      {
        stepNumber: 3,
        phase: '10秒堂灼溏心元贝',
        title: '烫热瓷碗铺焯翠丝瓜与4mm厚元贝片，当面冲入98°C奶白鱼汤',
        instruction:
          '深口瓷汤碗提前用滚水彻底烫热擦干！碗底垫上沸水焯烫15秒的嫩丝瓜条/豆苗，上面优雅平铺8片刺身级鲜元贝片与一撮酥炸姜丝。上桌当面高冲浇入滚烫98°C的土鲫鱼浓汤，仅需10秒元贝边缘微微泛白收紧、中心尚保持嫩滑溏心甜度，立刻趁热大口品鲜！',
        heatLevel: '98°C滚汤堂灼 10秒',
        durationMinutes: 1,
        visualCue: '玉白元贝半隐牛乳浓汤之中，翠绿丝瓜与金黄姜丝点睛，鲜甜震撼！',
        chefTip: '若给老人小孩吃想全熟，可将元贝片切薄至2mm，98°C滚汤一冲瞬间全熟且依然极嫩！',
      },
    ],
    homeAdaptation: {
      equipment: '家用铁锅 + 细密滤网 + 保温汤壶，30分钟零门槛复刻高端粤闽餐厅人均158元位上堂灼汤！',
      substitutions: [
        '元贝也可用“新鲜大虾仁片”、“脆嫩海鲈鱼片”或“响螺片”平替，一锅万能浓鱼汤百搭一切海鲜！',
      ],
      platingGuide: '强烈推荐用哑光黑陶深碗盛放雪白浓鱼汤，黑白极简东方美感炸裂！',
    },
    tags: ['餐厅生存战招牌汤', '100%奶白鱼汤秘籍', '河鲜托海鲜', '10秒堂灼溏心'],
  },
  {
    id: 's2-33',
    name: '茅台花雕熟醉罗氏虾与大闸蟹',
    englishName: 'Aged Huadiao & Baijiu Drunken River Prawns & Hairy Crab',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 第5-6期 · 「餐厅生存战」撑起全场流水的爆单醉味神作',
    chefId: 'chen-mingmei',
    faction: '大厨',
    cuisine: '本帮菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s2-33-drunken-crab.jpg',
    tagline: '第二季餐厅生存战疯狂爆单的江南顶流醉味！十年花雕叠陈皮话梅，满壳溏心流沙蟹膏微醺封神',
    story:
      '第二季餐厅生存战中，女大厨以一手出神入化的“江南熟醉虾蟹”撑起全场点单流水，令挑剔食客与明星嘉宾齐呼过瘾！秘诀在于“先熬醇厚香料甘甜底汁放至彻底冰凉，再兑入十年花雕与一抹酱香高度白酒提骨香”，将蒸至刚好凝脂的大闸蟹与爆膏罗氏虾低温冰醉12小时，蟹膏化作琥珀咸甜冰淇淋，一口微醺上头！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '熟醉最讲究酒香、甜度和咸度的三角平衡，这锅醉卤清透不发苦，蟹黄像冰冻蛋黄酱一样绵密回甘，一滴高粱酱香酒点睛绝妙！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '剥开蟹壳那一瞬间酒香直冲天灵盖，蟹肉又甜又润，完全是那种吃了一只就忍不住连点三盘的爆款！',
      },
    ],
    ingredients: [
      {
        category: '主料（爆膏双鲜）',
        items: [
          { name: '鲜活饱满母大闸蟹（约150g/只，刷净绑绳蒸防断脚流黄）', amount: 2, unit: '只' },
          { name: '鲜活大头母罗氏虾（剪须开背）', amount: 300, unit: 'g' },
        ],
      },
      {
        category: '江南殿堂熟醉卤（万能黄金比例！）',
        items: [
          { name: '十年陈酿花雕黄酒（冷兑不煮！）', amount: 350, unit: 'ml' },
          { name: '酱香型高度白酒 / 茅台（点睛增厚重酒骨！）', amount: 25, unit: 'ml' },
          { name: '头抽生抽 140ml + 广式蒸鱼豉油 50ml + 蚝油 20g', amount: 210, unit: 'ml' },
          { name: '黄冰糖 90g + 清水 300ml', amount: 390, unit: 'g' },
          { name: '九制话梅 8颗 + 十年陈皮 6g + 桂皮 4g + 八角 2颗 + 香叶 3片 + 干红椒 3根 + 干桂花 2g', amount: 35, unit: 'g' },
          { name: '鲜橙片 3片 + 鲜柠檬片 2片（去籽防苦，赋清新果香！）', amount: 45, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '先煮香料甜汁，冷透再兑双酒',
        title: '冰糖香料酱油煮12分钟放至彻底冰凉，兑入350ml花雕与25ml酱香白酒',
        instruction:
          '将300ml清水、90g黄冰糖、全部生抽豉油蚝油、话梅、陈皮、八角桂皮香叶干辣椒大火煮开转小火熬12分钟至冰糖完全融化、香料出香，彻底关火并放凉至室温以下（可坐冰水速冷！）。过滤或保留完整话梅，再缓缓兑入350ml十年花雕酒、25ml酱香高度白酒、去籽鲜橙片、柠檬片与干桂花搅匀！',
        heatLevel: '小火熬汁 12分钟 + 冰凉兑酒',
        durationMinutes: 20,
        visualCue: '醉卤呈深琥珀透亮色，花雕甜香、陈皮果香与一丝酱酒醇韵交织醉人！',
        chefTip: '记住两条铁律：① 花雕白酒必须等底汤完全凉透再倒，绝不加热！② 橙片柠檬片必须挑净籽否则泡一夜发苦！',
      },
      {
        stepNumber: 2,
        phase: '精准蒸蟹 + 微火浸虾保爆膏',
        title: '大闸蟹腹朝上大火蒸13分钟锁流黄；罗氏虾微煮2分半冰镇',
        instruction:
          '大闸蟹肚皮朝上（锁住全部蟹膏不外流！）放姜片紫苏，水开后大火精准蒸13分钟立刻关火取出自然晾凉（彻底冷却再入醉卤防变质！）。罗氏虾加葱姜花雕水微煮2分30秒立刻投冰水激脆沥干。',
        heatLevel: '大火蒸蟹13分钟 / 微煮虾2.5分钟',
        durationMinutes: 16,
        visualCue: '大闸蟹通体橘红蟹膏凝脂饱满，罗氏虾弹脆鲜红。',
        chefTip: '虾蟹务必完全放凉再泡进冰醉卤，且全程保持无生水无油，绝不发酸！',
      },
      {
        stepNumber: 3,
        phase: '冷藏冰醉12-24小时成琥珀冰淇淋',
        title: '虾蟹彻底浸没入冰醉卤，密封冷藏静候时间魔法',
        instruction:
          '将冷却的罗氏虾与剪开绳子的大闸蟹放入洁净密封玻璃盒，倒入黄金醉卤彻底没过食材（蟹可盖一张厨房纸吸满卤汁保湿），入4°C冰箱冷藏浸泡：罗氏虾6小时即达巅峰弹脆，大闸蟹18-24小时蟹膏完全转化如冰镇咸蛋黄冰淇淋！',
        heatLevel: '4°C冷藏静醉 · 12-24小时',
        durationMinutes: 10,
        visualCue: '对半斩开大闸蟹瞬间涌出晶莹红亮、香甜微醺的琉璃溏心蟹膏！',
        chefTip: '吃剩的珍贵醉卤煮沸放凉再补少许花雕，还能接着泡一次溏心蛋或毛豆，绝不浪费！',
      },
    ],
    homeAdaptation: {
      equipment: '蒸锅 + 玻璃密封保鲜盒，提前一天零压力做好，宴客直接从冰箱端出秒杀全场！',
      substitutions: [
        '没有茅台，用任何一款优质53度酱香型白酒（如习酒/郎酒/珍酒）25ml提酒骨，同样高级醉人！',
      ],
      platingGuide: '冰镇深黑粗陶盘垫碎冰，对半斩开露出饱满橘红蟹膏的大闸蟹配绕圈红亮罗氏虾，撒金黄干桂花！',
    },
    tags: ['餐厅生存战爆单王', '万能黄金熟醉配方', '提前1天备菜神作', '溏心冰淇淋蟹膏'],
  },
  {
    id: 's2-34',
    name: '南洋海鲜冬阴功汤（新厨家宴招牌）',
    englishName: 'Four-Master Collaboration Artisanal Seafood Tom Yum Soup',
    season: 2,
    episode: '进阶 · 主题/经营战',
    episodeDetail: '第二季 · 「新厨家宴」赵勇 × 苏华 × 刘永康 × Eric Räty 梦幻联手',
    chefId: 'zhao-yong',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s2-34-tom-yum.jpg',
    tagline: '四位米其林/淮扬殿堂大厨联手打造的顶配冬阴功：现榨虾脑浓汤打底，酸辣清冽鲜到直击灵魂',
    story:
      '第二季“新厨家宴”中，赵勇率领苏华、刘永康、Eric Räty 四大顶级星厨合力打造「意享家味」盛宴，其中这道南洋海鲜冬阴功汤彻底革新了大众对酸辣汤的认知：摒弃浓重工业冬阴功膏，纯用大量现炒鲜虾头压榨出璀璨红虾脑浓汤，配鲜拍香茅、南姜、疯柑叶与草菇，最后以鲜青柠汁和淡椰浆调出通透立体的顶级酸辣鲜！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 4, tangy: 5, rich: 4 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '这碗冬阴功的酸、辣、甜、鲜四条线极其干净清晰！完全没有香精厚重感，海鲜每一样都是刚断生的完美弹嫩火候，顶配星厨合作！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '喝一口浑身发汗通透，虾脑的醇鲜和青柠疯柑叶的清香把东南亚热浪瞬间拉到眼前，太爽了！',
      },
    ],
    ingredients: [
      {
        category: '顶级海鲜主料',
        items: [
          { name: '鲜活大罗氏虾 / 黑虎虾（去壳留尾，虾头务必留熬汤！）', amount: 260, unit: 'g' },
          { name: '鲜活花蛤 / 青口贝（吐沙洗净）', amount: 180, unit: 'g' },
          { name: '鲜嫩鱿鱼卷（或鲜元贝）', amount: 120, unit: 'g' },
          { name: '新鲜草菇（对半切，冬阴功灵魂菇！）', amount: 100, unit: 'g' },
        ],
      },
      {
        category: '纯天然泰式四大鲜香料与调味',
        items: [
          { name: '鲜香茅 2根（拍裂切斜段）+ 鲜南姜 25g（切片）+ 泰国柠檬叶（疯柑叶）6片（撕裂去梗）', amount: 85, unit: 'g' },
          { name: '鲜红小米辣 4根（拍裂出辣香）+ 圣女果 6颗（对半切）', amount: 75, unit: 'g' },
          { name: '正宗泰式辣虾膏（Nam Prik Pao）', amount: 25, unit: 'g', note: '赋予琥珀红油与微甜虾香' },
          { name: '泰国头道鱼露 25ml + 鲜青柠汁 35ml（务必关火后挤！）+ 椰糖 10g', amount: 70, unit: 'g' },
          { name: '醇厚椰浆（可选，做浓汤版加50ml；清汤版不加）', amount: 50, unit: 'ml' },
          { name: '清鸡汤或开水', amount: 750, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '重压煸透虾头炼出璀璨红虾油',
        title: '虾头入锅中火重压炒出满锅红亮虾脑油，冲入沸水熬底汤',
        instruction:
          '热锅下20ml油，倒入全部虾头中火炒至干香通红，用重勺反复压榨虾头逼出全部橙红虾膏！加入拍裂的香茅、南姜片同炒30秒激出浓郁精油香，冲入750ml滚烫高汤大火滚煮8分钟，滤净所有虾头碎壳（保留香茅南姜更美观或全滤净），得一锅香气炸裂的琥珀红虾汤！',
        heatLevel: '中火榨油 + 大火滚煮 · 100°C',
        durationMinutes: 10,
        visualCue: '汤面浮起迷人珊瑚红虾油，空气充满香茅柠檬草芬芳。',
        chefTip: '用新鲜虾头现炒出的纯天然红虾汤，比买十包冬阴功调料包鲜甜一百倍！',
      },
      {
        stepNumber: 2,
        phase: '化辣虾膏煮草菇番茄，分段下海鲜',
        title: '下泰式辣虾膏、疯柑叶、草菇番茄煮3分钟，最后90秒快烫海鲜',
        instruction:
          '向红虾汤中化开25g泰式辣虾膏、投入撕裂的疯柑叶、拍裂小米辣、草菇与对半圣女果，中小火煮3分钟释放果酸与菌鲜；调入25ml鱼露与10g椰糖。随后按熟度顺序下海鲜：先下青口/花蛤煮40秒刚开口，再滑入鲜虾仁与鱿鱼卷煮约50秒至刚好弹嫩断生立刻熄火！',
        heatLevel: '中小火分段浸煮 · 95°C',
        durationMinutes: 5,
        visualCue: '贝壳微张、大虾红白饱满弹牙、草菇吸满红亮酸辣汤。',
        chefTip: '千万别一股脑把虾和鱿鱼煮5分钟！最后50秒入锅恰达米其林脆嫩水准！',
      },
      {
        stepNumber: 3,
        phase: '关火后挤鲜青柠汁 + 淋椰浆封神',
        title: '离火后挤入35ml鲜青柠汁保清冽果酸，绕淋椰浆撒香菜即成',
        instruction:
          '彻底关火离灶后，缓缓拌入50ml厚椰浆（浓汤派）并立刻挤入35ml现榨鲜青柠汁（青柠汁久煮必发苦，必须离火后放！），轻搅两下让橙红浓汤泛起丝绒乳光，顶撒大把鲜嫩香菜叶即刻上桌！',
        heatLevel: '离火点酸呈盘',
        durationMinutes: 1,
        visualCue: '珊瑚橙红汤色浓郁诱人，酸、辣、鲜、甜、椰香五重浪潮席卷味蕾！',
        chefTip: '配一碗泰国茉莉香米饭泡汤吃，能瞬间治好一切没胃口！',
      },
    ],
    homeAdaptation: {
      equipment: '一口深汤锅20分钟零失败，超市网购一套10元“新鲜冬阴功三件套（香茅+南姜+柠檬叶）”直接复刻！',
      substitutions: [
        '没有泰式辣虾膏可用“15g红油豆瓣/冬阴功酱 + 5g蜂蜜”平替。',
      ],
      platingGuide: '用温暖陶煲或深白瓷汤盆上桌，飘荡着翠绿疯柑叶与红艳大虾，宛若清迈奢华酒店晚宴。',
    },
    tags: ['四大星厨联手', '20分钟开胃神汤', '现榨红虾脑汤底', '新厨家宴'],
  },
  {
    id: 's2-35',
    name: '雪花豆腐淖（总决赛第一轮 · 至清至雅）',
    englishName: 'Grand Finale R1: Snow-Flake Velvet Tofu Cloud (Xuehua Doufunao)',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季 总决赛豆腐五轮战 · 第1轮（总冠军邓华东五连冠首章）',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '总决赛封神',
    difficulty: '进阶功底',
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    baseServings: 2,
    image: '/images/dishes/s2-35-snow-tofu.jpg',
    tagline: '七旬冠军邓华东五轮封神布局第一击：至清至淡、雪白如云朵，不见豆腐形却满口极致鸡汤豆香！',
    story:
      '第二季总决赛五轮30分钟豆腐车轮战中，川菜泰斗邓华东展现出大师级的全局章法——五道菜严格遵循“由淡至浓”的国宴味觉曲线！第一轮便以一道失传级川菜细工名肴「雪花豆腐淖」惊艳开场：嫩豆腐细研过筛融于雪白蛋清与顶汤鸡茸中，极低油温如推细雪般轻滑成云朵状，入口即化、清雅绝尘！',
    flavorProfile: { umami: 5, aroma: 4, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '这第一轮起手太高明了！洁白无瑕、连一丝油星都没有，入口不用嚼就化成了最纯粹的豆香和鸡鲜，宛如江南落雪！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '“淖”是极难掌控的老派中餐技法，温控精准到近乎苛刻，质感比法式慕斯还要轻盈空灵！',
      },
    ],
    ingredients: [
      {
        category: '雪花云朵核心浆',
        items: [
          { name: '极嫩内酯豆腐 / 嫩石膏豆腐（去老皮用细网压成丝绒泥）', amount: 220, unit: 'g' },
          { name: '鲜鸡脯肉（剔净白筋用刀背砸成雪白细茸，川菜“鸡豆花”同源！）', amount: 60, unit: 'g', note: '赋予顶级肉鲜，素食版可省去改加鲜牛奶' },
          { name: '新鲜鸡蛋清（约3个，微打散呈云雾泡沫状）', amount: 95, unit: 'g' },
          { name: '澄清老鸡高汤（冷透）', amount: 110, unit: 'ml' },
          { name: '玉米淀粉 12g + 细海盐 3g + 白胡椒粉 0.5g', amount: 15, unit: 'g' },
        ],
      },
      {
        category: '温油滑推与点睛',
        items: [
          { name: '雪白炼化熟猪油（或无色精炼植物油，低温推雪保洁白！）', amount: 35, unit: 'ml' },
          { name: '宣威火腿极细碎末（点缀一抹胭脂红，极少许！）', amount: 5, unit: 'g' },
          { name: '极嫩青豆泥或翡翠葱花 3g', amount: 3, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '细筛研泥 + 鸡茸调匀成雪浆',
        title: '嫩豆腐过细筛压成无颗粒乳浆，融合鸡茸、冷鸡汤、蛋清与淀粉',
        instruction:
          '将220g嫩豆腐焯微盐水1分钟去生豆腥沥干，用勺背压过极细密筛网成细腻豆腐泥。将砸细的60g鸡脯茸先用110ml冷高汤分次澥开至无颗粒，倒入豆腐泥、玉米淀粉、盐与极少许白胡椒顺一方向拌匀；最后将3个蛋清轻轻搅打至略微起泡松软（无需硬性打发！），轻柔翻拌进豆腐浆中！',
        heatLevel: '常温精细调浆',
        durationMinutes: 12,
        visualCue: '浆液洁白如浓稠酸奶、顺滑无结块且自带轻盈空气感。',
        chefTip: '豆腐先焯水1分钟再压泥，既去净豆涩味又能排出多余水分防滑炒泄汤！',
      },
      {
        stepNumber: 2,
        phase: '95°C温油顺底“慢推雪花”',
        title: '不粘锅冷油微温至95°C倒入雪浆，极小火画圈轻推成蓬松云絮',
        instruction:
          '洁净不粘平底锅倒入35ml雪白猪油（或无色玉米油），极小火加热至微温（约95°C，手放锅上方仅感柔和暖意，绝不冒烟！）。缓缓倒入全部雪花豆腐浆，全程极小火用硅胶刮刀紧贴锅底极其温柔地向前推翻（每推一下暂停3秒让底层刚凝结成柔软雪瓣再轻推！），约3分半钟至整体化作洁白蓬松、如刚落细雪般颤巍巍的丝绒软淖立刻关火！',
        heatLevel: '极小火慢推 · 90°C-95°C',
        durationMinutes: 4,
        visualCue: '通体羊脂玉般洁白无一丝焦黄，形如云朵堆雪、盘底零积水零浮油！',
        chefTip: '切忌心急开中火或大力翻炒！锅稍过热就端起离火靠余温推，嫩得像吃云朵！',
      },
      {
        stepNumber: 3,
        phase: '一抹火腿胭脂点雪装盘',
        title: '温热素白瓷碗轻盛雪花豆腐淖，顶撒火腿细末与嫩青豆翠点',
        instruction:
          '用温热的纯白浅瓷盏或青瓷碗盛起如云似雪的豆腐淖，只在顶峰轻轻捻撒一点点胭脂红宣威火腿极细末与三两粒翠绿嫩豌豆，趁温热用白瓷勺轻轻舀起送入口中——如雪融舌尖，鲜雅封神！',
        heatLevel: '温热呈席',
        durationMinutes: 1,
        visualCue: '白如初雪、点红如梅，国宴级老川菜最高雅致风骨！',
        chefTip: '家里有老人或幼童时做这道“雪花豆腐淖”，高蛋白零辣零硬刺，全家都会爱到哭！',
      },
    ],
    homeAdaptation: {
      equipment: '一口不粘平底锅 + 硅胶刮刀，15分钟轻松在家复刻第二季总冠军第一轮国宴神作！',
      substitutions: [
        '纯素版可省去鸡茸与火腿，用“110ml纯牛奶 + 菌菇清汤”替代，出锅淋几滴松露油同样绝顶高级！',
      ],
      platingGuide: '强烈推荐深黑或天青色浅碗映衬雪白豆腐云朵，点红点绿宛若宋代小品画。',
    },
    tags: ['邓华东夺冠第1轮', '川菜失传细工', '嫩过双皮奶', '老人小孩挚爱'],
  },
  {
    id: 's2-36',
    name: '怪味酥皮豆腐（总决赛第二轮 · 素菜荤做）',
    englishName: 'Grand Finale R2: Crispy-Skin Sichuan “Weird-Flavor” (Guaiwei) Tofu',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季 总决赛豆腐五轮战 · 第2轮（总冠军邓华东五连冠次章）',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '总决赛封神',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-36-guaiwei-tofu.jpg',
    tagline: '川菜二十四味型最难的“怪味”封神演示！外皮金脆如锅巴、内芯滚烫爆浆，咸甜麻辣酸鲜香七味奇绝平衡！',
    story:
      '总决赛第二轮，邓华东大师由清雅转向川菜二十四味型中公认最难调和的“怪味”（咸、甜、麻、辣、酸、鲜、香七味并存却互不打架）！将卤水老豆腐改刀厚块外滚脆衣炸至如琉璃酥壳、内里依然滚烫嫩滑，现调现浇红亮浓香的芝麻红油怪味汁，咬破金脆外壳的瞬间七味齐爆，直接晋级下一轮！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 4, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '把咸、甜、酸、麻、辣、芝麻香七种味觉放进同一勺酱汁里，却没有任何一种味道突兀抢戏，这就是世界顶级的 Balance 教科书！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '豆腐外壳咔哧酥脆，里面嫩得像热豆花，沾满怪味汁一口吃出吃烤肉一样的满足感，太惊艳了！',
      },
    ],
    ingredients: [
      {
        category: '外脆内熔酥皮豆腐',
        items: [
          { name: '优质卤水老豆腐 / 韧豆腐（切2.5×4cm厚骨牌块）', amount: 360, unit: 'g', note: '先淡盐水焯1分钟去涩吸干' },
          { name: '玉米淀粉 35g + 脆炸粉/低筋粉 15g（干裹薄脆衣）', amount: 50, unit: 'g' },
          { name: '熟白芝麻 + 烤香花生碎（顶饰增香脆）', amount: 20, unit: 'g' },
        ],
      },
      {
        category: '荣派正宗七味“怪味汁”（精准黄金比例！）',
        items: [
          { name: '纯白芝麻酱（用15ml温水先泄开顺滑）', amount: 22, unit: 'g', note: '怪味醇香粘稠根基！' },
          { name: '四川红油辣椒（带少许细椒渣最香）', amount: 25, unit: 'ml' },
          { name: '酿造生抽 18ml + 保宁香醋 15ml + 白砂糖 16g', amount: 49, unit: 'g', note: '咸甜酸三足鼎立！' },
          { name: '汉源红花椒粉 2g + 熟花椒油 6ml', amount: 8, unit: 'g' },
          { name: '细蒜泥 10g + 老姜末 5g + 熟香油 8ml + 小葱花 15g', amount: 38, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '淡盐焯豆腐 + 干拍薄脆粉衣',
        title: '厚切骨牌豆腐微焯吸干，薄裹双粉静置2分钟防脱衣',
        instruction:
          '卤水豆腐切2.5×4cm厚实骨牌块，淡盐沸水微焯1分钟去掉豆腥并使表面收紧，捞出用厨房纸彻底吸干表面水分。均匀滚上一层薄薄的玉米淀粉+低筋粉混合干粉，静置2分钟让粉微回潮紧紧贴合豆腐（绝不挂厚湿糊！）。',
        heatLevel: '干粉贴衣',
        durationMinutes: 6,
        visualCue: '豆腐块干爽整齐，裹着一层极薄隐形粉霜。',
        chefTip: '薄干粉比厚湿面糊炸出来更薄脆、不吸油且更能凸显豆腐自身豆香！',
      },
      {
        stepNumber: 2,
        phase: '精准调和荣派“七味怪味汁”',
        title: '芝麻酱先泄开，依次融糖、醋、生抽、蒜姜与双椒红油',
        instruction:
          '小碗先将22g白芝麻酱加15ml温水顺同一方向澥成顺滑乳状；接着加入16g白糖、18ml生抽、15ml保宁香醋搅至糖完全融化；再依次拌入蒜泥、姜末、25ml红油辣椒、6ml花椒油、8ml香油与2g花椒粉，尝一口确认“初尝咸鲜酸甜、回味麻香浓郁、毫无单一味觉刺喉”！',
        heatLevel: '常温精准对汁',
        durationMinutes: 4,
        visualCue: '酱汁呈红棕丝绒光泽、浓郁挂勺，香味层次极其迷人！',
        chefTip: '这碗万能“荣派怪味汁”拿来拌口水鸡、拌凉面、拌皮蛋甚至蘸炸鸡都直接封神！',
      },
      {
        stepNumber: 3,
        phase: '二段油温炸出玻璃脆皮豆腐',
        title: '170°C初炸3分钟定壳，195°C复炸30秒逼干油脂极速起酥',
        instruction:
          '油锅烧至170°C，逐块下入拍粉豆腐中火炸3分钟至表皮定型微黄捞出控油；迅速把油温升至195°C，将豆腐复炸30秒至通体金黄酥脆鼓起立刻捞出（空气炸锅则通体喷油200°C烤14分钟中途翻面！）。',
        heatLevel: '170°C初炸 → 195°C复炸30秒',
        durationMinutes: 5,
        visualCue: '每块豆腐外披金黄酥脆玻璃衣、敲击作响，内芯滚烫嫩白！',
        chefTip: '高油温复炸30秒不仅极度酥脆，还能把初炸吸入的表层油高温吐出来！',
      },
      {
        stepNumber: 4,
        phase: '淋汁撒花生芝麻即刻开吃',
        title: '酥皮豆腐错落叠盘，临上桌浇半份怪味汁（另半份蘸食保脆）',
        instruction:
          '温热哑光盘整齐架叠金黄酥皮豆腐，顶部潇洒淋上红亮醇厚的荣派怪味汁（留一半在精致蘸碟里供每口现蘸），撒满熟白芝麻、烤碎花生与翠绿葱花，趁热咬破脆壳，七味齐放瞬间封神！',
        heatLevel: '趁热即食',
        durationMinutes: 1,
        visualCue: '金脆、红亮、翠葱、花生碎，宛若顶级江湖菜遇上米其林灵魂！',
        chefTip: '酱汁半淋半蘸，吃到最后一块依然咔嚓脆响！',
      },
    ],
    homeAdaptation: {
      equipment: '家用空气炸锅200°C烤14分钟或小锅半煎半炸，10元豆腐轻松复刻总冠军第二轮名肴！',
      substitutions: [
        '没有保宁醋可用“镇江香醋”完美替代。',
      ],
      platingGuide: '深灰哑光长盘叠成双排桥状，红亮怪味汁沿顶垂流，旁边配小碟额外怪味汁。',
    },
    tags: ['邓华东夺冠第2轮', '川菜最难怪味配方', '10元素菜荤做', '空气炸锅可做'],
  },
  {
    id: 's2-37',
    name: '酿烧家常鱼香豆腐（总决赛第三轮 · 川味核心）',
    englishName: 'Grand Finale R3: Pork-Stuffed Braised Yu-Xiang Sichuan Tofu',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季 总决赛豆腐五轮战 · 第3轮（总冠军邓华东五连冠中章）',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '总决赛封神',
    difficulty: '进阶功底',
    prepTimeMinutes: 25,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-37-yuxiang-tofu.jpg',
    tagline: '第三轮承上启下绝妙一笔！金脆豆腐盒内酿入弹牙肉馅马蹄，小火焖透红亮鱼香浓汁一咬爆汁',
    story:
      '总决赛五轮进入白热化第三轮，邓华东将传统“酿豆腐”与川菜灵魂“鱼香味型”合二为一：将老嫩适中的石膏豆腐改刀挖浅槽，精巧酿入肥瘦三七猪肉与脆马蹄馅，煎至双面金黄锁住肉鲜，再以四川泡二荆条、泡仔姜、保宁醋熬出浓亮酸甜微辣的鱼香汁慢烧入骨，外韧内嫩、肉汁与鱼香汁双重爆浆！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 4, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '挖豆腐酿肉馅最考验手稳，30分钟内酿得这么工整饱满一点没脱馅，鱼香汁收得红亮透彻、酸甜比例精准得像量出来的一样！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '第一轮清雪花、第二轮酥怪味、第三轮热酿鱼香，邓大师的味觉节奏掌控得简直像一场交响音乐会！',
      },
    ],
    ingredients: [
      {
        category: '酿豆腐主料',
        items: [
          { name: '韧老豆腐 / 客家山水豆腐（切4×4×2cm厚大方块，约8块）', amount: 360, unit: 'g' },
          { name: '三肥七瘦猪前腿肉末（手工细剁）', amount: 120, unit: 'g' },
          { name: '鲜马蹄碎 25g + 泡发香菇碎 20g + 葱姜水 15ml + 盐 1.5g + 淀粉 6g', amount: 68, unit: 'g' },
        ],
      },
      {
        category: '荣派红亮鱼香烧汁',
        items: [
          { name: '四川泡二荆条辣椒（去籽剁极细红蓉！）', amount: 30, unit: 'g', note: '正宗鱼香不放豆瓣酱，全靠泡椒出红油！' },
          { name: '四川泡仔姜末 15g + 蒜末 15g + 大葱葱花 25g', amount: 55, unit: 'g' },
          { name: '白砂糖 22g + 保宁醋 22ml + 生抽 15ml + 料酒 10ml', amount: 69, unit: 'g' },
          { name: '清鸡汤/清水 180ml + 水淀粉 25ml', amount: 205, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '雕槽酿鲜肉馅（绝不脱馅秘诀）',
        title: '豆腐中心小勺挖浅圆槽，薄扑干淀粉再压满马蹄香菇肉馅',
        instruction:
          '将肉末加马蹄碎、香菇碎、葱姜水、盐、白胡椒与淀粉顺方向搅打上劲成弹牙酿馅。8块厚豆腐正中央用小钢勺轻挖一个1cm深的圆凹槽（挖出的豆腐碎揉进肉馅里零浪费还更嫩！），在凹槽内薄抹一层极细干淀粉作“胶水”，饱满酿入鲜肉馅微微拱起呈小山丘状。',
        heatLevel: '精细手工酿馅',
        durationMinutes: 12,
        visualCue: '每块豆腐如白玉宝盒嵌着粉嫩肉丸，边壁完整不裂。',
        chefTip: '凹槽里抹极薄干淀粉再填肉，煎烧翻面100%牢牢粘合绝不掉馅！',
      },
      {
        stepNumber: 2,
        phase: '先煎肉面定型、再煎豆腐金脆',
        title: '肉馅朝下中火煎焦锁肉香，翻面将豆腐底煎出金黄虎皮',
        instruction:
          '不粘平底锅下25ml油烧热，将酿豆腐“肉馅朝下”轻放入锅，中小火煎2分钟至肉馅表面焦香定型封汁；轻轻翻面再煎豆腐底面与侧面约3分钟至呈金黄微皱虎皮状，盛出备用。',
        heatLevel: '中小火慢煎 · 160°C',
        durationMinutes: 6,
        visualCue: '肉顶焦香、豆腐金黄紧致，香气扑鼻。',
        chefTip: '先煎肉面能瞬间把肉馅和豆腐烤成一体，彻底杜绝脱馅！',
      },
      {
        stepNumber: 3,
        phase: '小火炒出泡椒红油 + 鱼香浓汁慢烧入芯',
        title: '小火耐心炒香泡椒泡姜蒜，放豆腐煨透收出红亮酸甜鱼香釉',
        instruction:
          '锅留底油，小火先将剁极细的30g泡二荆条辣椒蓉慢炒90秒至析出明亮红油，下泡姜末、蒜末与一半葱花炒香；倒入提前调匀的糖、醋、生抽、料酒与180ml热清汤大火烧沸。放入煎好的酿豆腐（肉面朝上）加盖转中小火慢烧5分钟让鱼香鲜汁钻透每丝豆腐孔洞；最后淋水淀粉收成红亮透彻的浓釉，撒剩余鲜葱花出锅！',
        heatLevel: '中小火慢烧 5分钟 → 收釉',
        durationMinutes: 8,
        visualCue: '红油如玛瑙般裹满金黄酿豆腐，一筷咬破豆腐壳、肉汁与酸甜鱼香汁双重爆发！',
        chefTip: '正宗老川菜鱼香汁只用“四川泡辣椒”不用郫县豆瓣酱，味道才清亮甘甜酸爽不发浊！',
      },
    ],
    homeAdaptation: {
      equipment: '一口平底不粘锅即可完美复刻，堪称家宴零差评“下饭王中王”！',
      substitutions: [
        '没有四川泡二荆条，可用市售袋装“四川泡红椒/剁椒”洗去多余咸盐后剁极细替代！',
      ],
      platingGuide: '温热深瓷圆盘呈花环状整齐码放8枚红亮酿豆腐，盘心缀翠绿葱花，满席生辉。',
    },
    tags: ['邓华东夺冠第3轮', '正宗无豆瓣鱼香汁', '零脱馅酿豆腐', '双重爆汁'],
  },
  {
    id: 's2-38',
    name: '芝士稀奶油冰糖豆花（总决赛第四轮 · 中西清甜）',
    englishName: 'Grand Finale R4: Mascarpone Cream & Rock-Sugar Silken Tofu Pudding',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季 总决赛豆腐五轮战 · 第4轮（总冠军邓华东五连冠绝妙转折）',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '总决赛封神',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    baseServings: 2,
    image: '/images/dishes/s2-38-cheese-tofu.jpg',
    tagline: '七旬川菜泰斗的温柔神转折！在终极麻婆豆腐前献上一碗中西融合芝士奶油嫩豆花，清甜润喉直击少女心',
    story:
      '所有人都以为老派川菜宗师只会做麻辣大菜，邓华东大师却在总决赛倒数第二轮祭出令人瞠目的温柔杀招「芝士稀奶油冰糖豆花」！他巧妙把老成都冰糖甜豆花与意式马斯卡彭芝士奶盖结合，丝滑豆花在舌尖轻轻化开，包裹着微咸浓郁的芝士稀奶油与桂花焦糖脆，完美承前启后、清洗味蕾迎接第五轮终极麻婆豆腐！',
    flavorProfile: { umami: 2, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '近七十岁的川菜大师居然把法式芝士稀奶油和传统四川甜豆花玩得这么浪漫洋气！吃完前面两道重口川菜来这么一碗清甜丝滑豆花，节奏感绝了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '豆香和奶酪香原来是如此绝配的姊妹风味！微咸的芝士奶油彻底消解了甜糖水的单调，非常高雅的甜品表达！',
      },
    ],
    ingredients: [
      {
        category: '手工嫩滑现冲豆花（或顶级嫩内酯豆花）',
        items: [
          { name: '极浓现磨无糖纯豆浆（蛋白含量≥3.8%，或优质嫩山水豆花350g）', amount: 400, unit: 'ml' },
          { name: '食用葡萄糖酸内酯（若自冲现做豆花用）', amount: 1.2, unit: 'g', note: '精准千分之三比例嫩到发颤！' },
        ],
      },
      {
        category: '微咸芝士稀奶油奶盖',
        items: [
          { name: '马斯卡彭芝士（Mascarpone，或奶油奶酪软化）', amount: 50, unit: 'g' },
          { name: '35%动物淡奶油（冰镇）', amount: 90, unit: 'ml' },
          { name: '炼乳 15g + 细砂糖 10g + 细海盐 0.8g（微咸提甜灵魂！）', amount: 26, unit: 'g' },
        ],
      },
      {
        category: '琥珀桂花冰糖露与点缀',
        items: [
          { name: '黄冰糖 35g + 清水 60ml + 干金桂花 2g（熬桂花糖浆）', amount: 97, unit: 'g' },
          { name: '熟烤黄豆粉 / 焦糖杏仁脆片（增东方坚果香）', amount: 12, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '85°C精准点制颤巍嫩豆花',
        title: '浓豆浆煮沸降至85°C冲入内酯水，加盖静置12分钟即成白玉嫩豆花',
        instruction:
          '【自制100%成功法】400ml极浓纯豆浆煮沸后关火撇去浮沫，静置晾至精准85°C。将1.2g内酯用10ml温水在保温碗底化开，将85°C热豆浆高冲倒入碗中，迅速撇去表面气泡，盖紧盖子静置12分钟绝不晃动，掀盖即得比布丁还嫩滑的白玉豆花！（省时快手版直接将市售顶级嫩豆花微热或冰镇使用！）',
        heatLevel: '85°C冲点静置 · 12分钟',
        durationMinutes: 15,
        visualCue: '表面如白玉明镜，轻碰碗沿波纹颤动、豆香扑鼻！',
        chefTip: '豆浆一定要选配料表只有“水+非转基因大豆”的浓豆浆，冲完绝不失败！',
      },
      {
        stepNumber: 2,
        phase: '搅打轻盈海盐芝士稀奶油',
        title: '马斯卡彭打顺滑合冰淡奶油与海盐，打发至6分发丝滑流动状',
        instruction:
          '50g室温马斯卡彭芝士先用打蛋器搅打顺滑无颗粒，加入炼乳、细砂糖、0.8g细海盐与90ml冰镇淡奶油，中低速搅打至表面出现浅纹路、提起打蛋头能如稠酸奶般缓缓顺滑流淌的“6分发奶盖状态”即可停止（切勿打老成硬奶油！）。',
        heatLevel: '冷藏微打发',
        durationMinutes: 4,
        visualCue: '奶盖洁白柔润有镜面光泽，微咸带浓郁马斯卡彭乳脂香。',
        chefTip: '0.8g海盐是让这层奶盖媲美顶配甜品店、喝光一整碗绝不甜腻的点睛魔法！',
      },
      {
        stepNumber: 3,
        phase: '琥珀桂花冰糖露浇顶封神',
        title: '热豆花覆微凉海盐芝士奶盖，淋琥珀桂花冰糖露撒烤黄豆脆',
        instruction:
          '黄冰糖加水小火熬成微稠清亮糖浆，离火撒入干金桂花焖出花香。宽口浅瓷碗用平勺片出薄薄几层颤巍嫩豆花，温柔覆盖两大勺微凉丝滑的芝士稀奶油，淋上一缕琥珀桂花冰糖露，轻撒烤黄豆粉与焦糖杏仁脆片即成！',
        heatLevel: '冷热交融甜品',
        durationMinutes: 3,
        visualCue: '玉白豆花、象牙芝士奶盖、金琥珀桂花露与脆杏仁，颜值与口感双杀！',
        chefTip: '冬日做温热豆花配冰芝士奶盖，夏日全冰镇享用，四季皆封神！',
      },
    ],
    homeAdaptation: {
      equipment: '家用小锅 + 打蛋器，15分钟零厨艺门槛在家复刻七旬大师的中西浪漫甜品！',
      substitutions: [
        '没有马斯卡彭芝士可用“菲力奶油奶酪（Cream Cheese）”软化替代，风味更浓郁微酸！',
      ],
      platingGuide: '强烈推荐用手工深色陶钵或高脚透明水晶甜品杯呈现，层层分明美若艺术品。',
    },
    tags: ['邓华东夺冠第4轮', '15分钟顶配甜品', '中西浪漫融合', '零失败嫩豆花'],
  },
  {
    id: 's2-39',
    name: '米其林葱油千丝豆腐面',
    englishName: 'ÉPURE Michelin Scallion-Oil Silken Tofu-Skin Noodles',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季 总决赛豆腐战 · 香港米其林一星 ÉPURE 主厨刘永康创意作',
    chefId: 'liu-yongkang',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    baseServings: 2,
    image: '/images/dishes/s2-39-tofu-noodles.jpg',
    tagline: '无麸质低碳水封神拌面！千张豆皮切极细如龙须银丝，煨浓鲜鸡汤后淋三葱熬制琥珀葱油！',
    story:
      '总决赛豆制品命题战中，香港米其林一星 ÉPURE 主厨刘永康打破淀粉限制，将寻常千张（干豆腐皮）以精湛刀工片成发丝般纤细柔韧的“银丝豆腐面”，先入浓鸡汤加微量食用碱煨软如手工细面，再拌入用红葱头、大葱白、小香葱三葱慢火熬透的米其林级琥珀葱油与酥炸虾干，一嗦入魂！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '豆腐皮居然能做出真拉面般的爽滑吸汁感！三葱慢熬出来的葱油香而不焦、醇厚回甜，这碗葱油豆腐面简直让人拍案叫绝！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '用微碱高汤软化干豆皮纤维非常专业，再配上一丝金钩虾干的酥脆海洋咸鲜，结构完整得像星级餐厅招牌主食！',
      },
    ],
    ingredients: [
      {
        category: '千丝豆腐面主料',
        items: [
          { name: '极薄东北干豆腐 / 江苏千张（叠卷切1.5mm极细长丝！）', amount: 260, unit: 'g', note: '切越细越像手工龙须面！' },
          { name: '澄清老鸡高汤 350ml + 食用小苏打 1g（软化豆皮变爽滑核心！）', amount: 350, unit: 'ml' },
        ],
      },
      {
        category: '米其林三葱琥珀葱油与海味浇头',
        items: [
          { name: '小香葱（葱白葱绿分开切段）80g + 红葱头薄片 40g + 大葱白丝 40g', amount: 160, unit: 'g' },
          { name: '优质开洋（海米/金钩虾干，温水泡软沥干）', amount: 25, unit: 'g' },
          { name: '花生油 / 菜籽油 90ml', amount: 90, unit: 'ml' },
          { name: '头抽生抽 28ml + 老抽 8ml + 蚝油 8g + 黄冰糖 12g', amount: 56, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '三葱慢熬琥珀极品葱油',
        title: '冷油小火分段熬透大葱、红葱与香葱至焦金，再煎香开洋合酱汁',
        instruction:
          '冷锅入90ml油，先下最耐炸的大葱白丝与红葱头片小火慢熬5分钟至浅黄；再下小香葱白与葱绿继续最小火慢熬约6分钟至全部葱段转为深焦褐酥脆（绝不发黑发苦！），捞出焦香酥葱沥油留作顶饰！锅内滚烫葱油转最小火下开洋虾干爆香30秒，关火降温10秒后沿锅边倒入生抽、老抽、蚝油与12g冰糖，开小火熬至冒细密金泡、酱油与葱油完全融合！',
        heatLevel: '全程最小火慢熬 · 125°C',
        durationMinutes: 13,
        visualCue: '深琥珀色泽透亮，三葱复合焦香与海米咸鲜香飘十里！',
        chefTip: '大葱给厚香、红葱头给甜焦香、小香葱给清芳，三葱分段慢熬是星级餐厅葱油的终极密码！',
      },
      {
        stepNumber: 2,
        phase: '微碱高汤烫出“爽滑龙须豆腐面”',
        title: '切1.5mm极细千张丝，入加1g小苏打的滚烫鸡汤微煮2分钟',
        instruction:
          '干豆腐皮紧密卷成筒，用锋利薄刀切成宽仅1.5mm的细长银丝。锅中350ml清鸡汤加1g食用小苏打煮沸，下豆腐面丝中小火煮2分30秒——神奇的变化发生了：原本偏韧发涩的干豆腐丝瞬间变得像手工碱水银丝面一样柔软弹滑、毫无豆腥！捞出控干高汤放入温热碗中！',
        heatLevel: '微碱高汤煮 · 100°C · 2.5分钟',
        durationMinutes: 4,
        visualCue: '千丝豆腐面柔韧晶莹、根根滑溜如真细面！',
        chefTip: '1g食用小苏打是让干豆腐秒变“真拉面口感”的化学魔法，绝对不能省略（也别多放发涩）！',
      },
      {
        stepNumber: 3,
        phase: '趁热拌入三葱海米油封神',
        title: '浇两大勺滚烫琥珀三葱酱油，顶堆金酥葱丝与海米虾干',
        instruction:
          '趁滚烫将两大勺三葱海米酱油浇在银丝豆腐面上迅速抖匀，使每根豆腐丝披上诱人酱色油光！用筷子挑高卷成精致高塔置入深瓷碗中央，顶缀酥脆焦葱、香酥开洋与一撮新鲜翡翠葱绿丝，低碳高蛋白却比任何真葱油拌面还要销魂！',
        heatLevel: '趁热拌食',
        durationMinutes: 2,
        visualCue: '琥珀亮泽银丝高塔配焦脆酥葱，减脂期也能肆意狂炫的米其林主食！',
        chefTip: '多余的三葱油装进干净玻璃罐冷藏可存一个月，拌面、拌豆腐、炒青菜百搭封神！',
      },
    ],
    homeAdaptation: {
      equipment: '家用炒锅 + 煮锅15分钟零难度，减脂控糖人士的绝对救星主食！',
      substitutions: [
        '超市直接买现成的“细切干豆腐丝”也能秒省刀工，直接用1g小苏打高汤煮软即成！',
      ],
      platingGuide: '哑光深色粗陶面碗，用长筷卷起精致锥形面塔，顶插脆葱丝，高级日法拉面质感！',
    },
    tags: ['香港米其林一星创意', '低碳水高蛋白拌面', '三葱黄金葱油秘方', '总决赛六强'],
  },
  {
    id: 's2-40',
    name: '厚百叶白松露意面 & 番茄鸡蛋舒芙蕾',
    englishName: 'Antonio Au’s Tofu-Skin Truffle Pasta & Tomato-Egg Soufflé',
    season: 2,
    episode: '总决赛 · 封神之夜',
    episodeDetail: '第二季 · 封神三强欧浩然（后厨熊猫）全网热议先锋双绝',
    chefId: 'ou-haoran',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s2-40-tofu-pasta.jpg',
    tagline: '“后厨熊猫”三强封神巧思双拼：宽厚百叶化作弹牙意大利宽面拌帕玛森白松露，配云朵般番茄鸡蛋舒芙蕾！',
    story:
      '第二季最大黑马、全国三强欧浩然（香港 Ébauche 主厨）凭极致脑洞与扎实法餐功底圈粉无数：他在节目中大胆把中国菜市场厚百叶切成宽丝带替代意大利宽面（Tagliatelle），借帕玛森芝士与黄油乳化成浓郁松露白酱宽面；又把国民“番茄炒蛋”解构为轻盈蓬松、入口即化的咸味番茄鸡蛋舒芙蕾，中西合璧得趣味十足！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 3, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '用厚百叶做白松露奶油意面竟然比真意面更有咬劲还吸汁！旁边那个番茄鸡蛋舒芙蕾蓬得像云朵一样，挖一勺全是温暖的番茄蛋香，太会玩了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '法餐蛋白打发舒芙蕾和意面乳化酱汁的功底非常稳，既有技术含金量又充满让人会心一笑的幽默感。',
      },
    ],
    ingredients: [
      {
        category: '一绝：厚百叶白松露奶油宽面',
        items: [
          { name: '鲜嫩厚百叶 / 厚千张（切1cm宽带状仿意大利宽面 Tagliatelle）', amount: 220, unit: 'g' },
          { name: '现刨帕玛森干酪（Parmigiano-Reggiano）', amount: 35, unit: 'g' },
          { name: '无盐黄油 25g + 淡奶油 60ml + 煮百叶高汤 60ml', amount: 145, unit: 'g' },
          { name: '白松露油（或黑松露酱12g）+ 现磨黑胡椒', amount: 10, unit: 'ml' },
        ],
      },
      {
        category: '二绝：云朵番茄鸡蛋咸味舒芙蕾',
        items: [
          { name: '土鸡蛋（蛋白蛋黄分离，蛋白打发至中性发泡！）', amount: 3, unit: '个' },
          { name: '浓缩炒香番茄红酱（鲜番茄去皮炒干水分加少许盐糖）', amount: 80, unit: 'g' },
          { name: '极少许帕玛森芝士碎 + 细香葱末 + 黄油 10g（煎/烤用）', amount: 25, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '一绝：微碱煮百叶 + 帕玛森松露乳化',
        title: '厚百叶宽带微煮变柔韧，与黄油、帕玛森芝士、热汤剧烈乳化挂浆',
        instruction:
          '厚百叶切1cm宽长带，入加0.5g小苏打的微沸鸡汤煮2分钟至柔韧弹牙捞出（留60ml热汤！）。平底锅小火融化25g黄油，倒入热百叶面、60ml热汤与60ml淡奶油轻轻晃锅煮1分钟，关火撒入35g现刨帕玛森芝士粉疯狂翻拌乳化成浓稠丝滑的白酱挂满每条百叶宽面，最后滴入白松露油与大量现磨黑胡椒装盘！',
        heatLevel: '小火煮润 → 关火乳化芝士',
        durationMinutes: 8,
        visualCue: '厚百叶宽面裹满乳白丝绒芝士松露酱，香气高雅逼人！',
        chefTip: '帕玛森芝士务必关火后撒入快速拌匀，高温滚煮会让芝士结块拉丝失顺滑！',
      },
      {
        stepNumber: 2,
        phase: '二绝：打发云朵蛋白做平底锅番茄鸡蛋舒芙蕾',
        title: '3个蛋白打发至提钩云朵状，轻柔翻拌进蛋黄糊煎出蓬松云朵欧姆蛋',
        instruction:
          '【免烤箱零失败平底锅舒芙蕾法！】3个蛋黄加1g盐、10ml淡奶油打匀；3个蛋白滴2滴柠檬汁用电动打蛋器高速打发至洁白细腻、提起打蛋头呈弯钩状（约8分发）。分两次将蛋黄糊与蓬松蛋白云朵以切拌手法轻柔翻匀（保留全部气泡！）。',
        heatLevel: '打发充气',
        durationMinutes: 5,
        visualCue: '蛋糊蓬松如轻盈舒芙蕾云朵，体积暴涨四倍！',
        chefTip: '装蛋白的盆必须绝对无油无水，3分钟就能打成完美雪白云朵！',
      },
      {
        stepNumber: 3,
        phase: '小火焖煎云朵舒芙蕾夹入热番茄酱',
        title: '黄油小火焖煎云朵蛋3分钟至厚弹发颤，包入浓郁热番茄红酱对折出锅',
        instruction:
          '不粘平底锅极小火融化10g黄油，轻轻倒入全部云朵蛋糊抹平，加盖极小火慢焖3分钟至底部金黄、表面蓬松高耸晃动如舒芙蕾蛋糕！在半边温柔铺上80g滚烫浓稠的鲜番茄红酱与少许芝士葱花，借锅铲轻轻对折成饱满圆润的“云朵番茄鸡蛋舒芙蕾”滑入温热瓷盘，立刻趁蓬松震颤享用！',
        heatLevel: '极小火加盖焖煎 · 110°C · 3分钟',
        durationMinutes: 4,
        visualCue: '金黄圆胖如法式云朵舒芙蕾，轻切瞬间番茄红酱涌出、蛋云入口即化！',
        chefTip: '这两道碳水减半又高蛋白的米其林创意菜，绝对是周末刷爆朋友圈的终极神仙双拼！',
      },
    ],
    homeAdaptation: {
      equipment: '电动打蛋器 + 一口不粘平底锅，无需烤箱20分钟复刻第二季三强黑马全网爆火双绝！',
      substitutions: [
        '没有白松露油，直接用“黑松露菌菇酱 12g”或“炒香口蘑片+帕玛森芝士”一样浓香上头！',
      ],
      platingGuide: '一盘卷成高雅意面巢的松露厚百叶，一盘圆润震颤的金黄云朵番茄鸡蛋舒芙蕾，双绝齐发！',
    },
    tags: ['第二季全国三强作', '平底锅云朵舒芙蕾', '低碳水松露百叶意面', '颜值爆棚'],
  },
]

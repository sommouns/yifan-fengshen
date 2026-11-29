import { Dish } from '../types/culinary'

export const DISHES_S2_PART1: Dish[] = [
  {
    id: 's2-01',
    name: '荣派一虾三吃（冷鱼香/雪花虾酪/古法酸辣羹）',
    englishName: 'Rong-School Sichuan Prawn Tasting Trio',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 殿堂大厨零豁免首轮入局战',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 45,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-01-shrimp-trio.jpg',
    tagline: '七旬荣派泰斗开局破除偏见：不用一滴辣椒油，以虾壳、虾脑、虾尾演绎川菜三绝',
    story:
      '第二季取消大厨豁免权，年近七旬的川菜荣字派传人邓华东首轮亲自下场，用几只大明虾做出震撼全场的“一虾三吃”：虾尾低温浸熟配琥珀冷鱼香汁，虾仁手剁成茸滑炒出似云朵般入口即化的“雪花虾酪”，虾头虾壳熬汤配白胡椒与老姜做成古法无红油酸辣虾羹，让观众彻底见识“川菜绝非只有麻辣”。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 4, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '这才是真正的南堂老川菜！酸辣汤不靠一滴红油，纯靠白胡椒和老姜提味，喝完额头微微冒汗却无比清透，雪花虾酪嫩得像云朵！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '从冷鱼香的开胃甜酸辣，到雪花虾酪的柔滑清雅，再到酸辣羹的暖胃收口，一套完整米其林 Tasting Menu 的起承转合全在一只虾里完成了。',
      },
    ],
    ingredients: [
      {
        category: '主料拆解',
        items: [
          { name: '鲜活大黑虎虾 / 明虾（约35g/只）', amount: 10, unit: '只', note: '4只留整尾、6只取虾仁剁茸、全部虾头虾壳留熬汤' },
        ],
      },
      {
        category: '一吃：冷鱼香虾尾',
        items: [
          { name: '四川泡二荆条辣椒（剁极细）', amount: 18, unit: 'g' },
          { name: '泡姜末 + 蒜末 + 葱白末', amount: 25, unit: 'g' },
          { name: '保宁醋（或镇江香醋）', amount: 15, unit: 'ml' },
          { name: '白砂糖 + 酿造生抽', amount: 24, unit: 'g', note: '糖14g + 生抽10ml 调出标志酸甜咸鲜' },
        ],
      },
      {
        category: '二吃：雪花虾酪',
        items: [
          { name: '新鲜鸡蛋清', amount: 65, unit: 'g', note: '约2个蛋清' },
          { name: '全脂纯牛奶', amount: 50, unit: 'ml' },
          { name: '水淀粉（玉米淀粉5g+水15ml）', amount: 20, unit: 'ml' },
          { name: '化猪油（低温滑炒用）', amount: 30, unit: 'ml' },
        ],
      },
      {
        category: '三吃：古法无红油酸辣虾羹',
        items: [
          { name: '清鸡汤（或清水）', amount: 450, unit: 'ml' },
          { name: '现磨海南白胡椒粉', amount: 4, unit: 'g', note: '古法辣味核心来源！' },
          { name: '老姜鲜榨姜汁', amount: 12, unit: 'ml' },
          { name: '四川保宁陈醋', amount: 22, unit: 'ml' },
          { name: '极细嫩豆腐丝与木耳丝', amount: 60, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '全虾精细三拆',
        title: '虾头留油、虾尾冰浸、虾仁细斩成泥',
        instruction:
          '大虾去头留完整虾头与虾壳备用。取4只大虾仁开背去线保留尾扇，用葱姜花雕水85°C微沸浸煮90秒至刚好卷曲熟透，立刻投入冰水镇凉保持脆甜；另6只虾仁吸干水分后用刀背砸成细腻无颗粒的雪白虾茸。',
        heatLevel: '微沸浸煮 + 冰镇',
        durationMinutes: 15,
        visualCue: '虾尾红白鲜亮紧脆，虾茸洁白黏润。',
        chefTip: '刀背砸出的虾茸保留弹性纤维，比绞肉机更嫩滑不泄水。',
      },
      {
        stepNumber: 2,
        phase: '一吃：制红亮冷鱼香汁',
        title: '小火炒出泡椒红油，熬稠放凉裹虾尾',
        instruction:
          '小锅下15ml油，小火慢炒泡椒碎至油色红亮，下泡姜蒜末炒香，烹入生抽、14g白糖、15ml保宁醋与20ml清水小火熬1分钟，淋极少许水淀粉收成亮红微稠酱汁，彻底冷却后淋在冰镇脆嫩的大虾尾上，撒极细葱花。',
        heatLevel: '小火慢炒 · 130°C',
        durationMinutes: 6,
        visualCue: '酱汁如琥珀红玉般清亮，酸、甜、咸、微辣、葱姜蒜香五味俱全。',
        chefTip: '冷鱼香的精髓是“彻底放凉再浇虾”，热酱会把冰脆虾肉捂老！',
      },
      {
        stepNumber: 3,
        phase: '二吃：低温“推雪”炒雪花虾酪',
        title: '虾茸、牛奶与蛋白调匀，极低油温顺锅底轻推成云朵',
        instruction:
          '将虾茸加1.5g盐、50ml纯牛奶、65g蛋清与20ml水淀粉顺同一方向搅匀至如丝滑酸奶状。不粘锅冷锅入30ml猪油烧至微温（约95°C，手放上方略感温热），倒入虾酪浆，全程极小火用硅胶铲不停沿锅底画圈轻推，待凝结成雪白蓬松、如刚落细雪般的柔滑软酪立刻盛出。',
        heatLevel: '极小火温油轻推 · 95°C',
        durationMinutes: 4,
        visualCue: '色白如雪、形如云絮，入口无需咀嚼瞬间化作鲜甜奶虾香。',
        chefTip: '油温绝不能高于105°C！锅稍热就离火余温推炒，才能嫩过双皮奶。',
      },
      {
        stepNumber: 4,
        phase: '三吃：古法白胡椒酸辣虾羹',
        title: '焙香虾头熬金汤，白胡椒姜汁冲碗呈现老派酸辣',
        instruction:
          '热锅少油小火将全部虾头虾壳压扁煸炒出浓郁金红虾油，冲入450ml滚烫清汤大火滚熬8分钟滤出澄清鲜虾金汤。回锅下嫩豆腐丝与木耳丝煮沸，调少许盐与水淀粉勾成清亮薄芡；大碗底提前放4g现磨白胡椒粉、12ml鲜姜汁与22ml保宁醋，直接冲入滚烫虾羹搅匀即成！',
        heatLevel: '大火熬汤 + 滚汤冲香',
        durationMinutes: 12,
        visualCue: '汤清色琥珀不见一丝辣油，胡椒辛香与陈醋酸香直冲肺腑暖身。',
        chefTip: '白胡椒粉和陈醋必须放碗底靠滚汤冲激，直接下锅久煮香味全跑光！',
      },
    ],
    homeAdaptation: {
      equipment: '一口不粘平底锅（炒雪花虾酪零粘锅）+ 一口汤锅即可一次复刻三道国宴级川味。',
      substitutions: [
        '家中可任选其中一道单独复刻（尤其推荐“雪花虾酪”给老人孩子，及“古法酸辣虾羹”冬日暖胃）。',
      ],
      platingGuide: '三只同款纯白景德镇小瓷盏置于深黑长盘上，从左至右按冷鱼香→雪花虾酪→热酸辣羹顺序享用。',
    },
    tags: ['第二季冠军首秀', '一虾三吃', '颠覆川菜认知', '南堂荣派绝学'],
    duelId: 'duel-s2-open',
  },
  {
    id: 's2-02',
    name: '香茅脆皮叉烧',
    englishName: 'Cantonese Lemongrass Glass-Crackling Char Siu',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 粤菜宗师曹嗣全招牌升级入局作',
    chefId: 'cao-siquan',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '入局晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 180,
    cookTimeMinutes: 45,
    baseServings: 2,
    image: '/images/dishes/s2-02-lemongrass-charsiu.jpg',
    tagline: '炳胜创始人镇店绝技升级版：冷风定脆+香茅破腻，咬出琉璃糖壳咔哧脆响',
    story:
      '炳胜脆皮叉烧早已威震岭南，第二季开局曹嗣全大师将其进一步升级：在经典厚切去皮五花肉腌料中融入鲜拍南洋香茅与青柠叶，烤制焦糖化后迅速送入强冷风中骤冷令糖衣化作薄如琉璃的冰脆外壳，外脆内丰腴、香茅清芬瞬间化解肥肉油腻，堪称教科书级粤式烧腊巅峰。',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '咬下去那一声“咔嚓”脆得不可思议！香茅的清香跟传统蜜汁叉烧的油脂焦香简直是绝配，吃完三厚片竟然完全不觉得腻！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '曹总对火候和风冷时机的掌控炉火纯青，焦糖壳薄而匀，里面肉汁依然充盈滚烫，这就是粤菜天花板。',
      },
    ],
    ingredients: [
      {
        category: '精品肉材',
        items: [
          { name: '精品去皮肥瘦相间五花肉（长条）', amount: 550, unit: 'g', note: '选肥瘦4:6连贯长条，厚度约3.5cm' },
          { name: '新鲜香茅草（仅取嫩白茎部）', amount: 40, unit: 'g', note: '拍扁切碎释出浓郁柠檬草精油' },
        ],
      },
      {
        category: '炳胜风味叉烧腌料',
        items: [
          { name: '广式海鲜酱 + 叉烧酱', amount: 35, unit: 'g', note: '海鲜酱20g + 叉烧酱15g' },
          { name: '玫瑰露酒', amount: 15, unit: 'ml' },
          { name: '头抽生抽', amount: 18, unit: 'ml' },
          { name: '红葱头碎 + 蒜末', amount: 25, unit: 'g' },
          { name: '白砂糖', amount: 35, unit: 'g' },
          { name: '五香粉与红曲粉（天然上色）', amount: 2, unit: 'g' },
        ],
      },
      {
        category: '琉璃脆皮糖浆',
        items: [
          { name: '麦芽糖（水饴）', amount: 45, unit: 'g', note: '隔热水化软，成就琉璃脆壳关键！' },
          { name: '蜂蜜 + 温水', amount: 25, unit: 'g', note: '蜂蜜15g + 温水10ml调匀' },
          { name: '极细白砂糖（最后喷炙用）', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '香茅深度腌制',
        title: '五花肉去皮修长条，与拍裂香茅及叉烧酱冷藏腌3小时',
        instruction:
          '五花肉去皮，用竹签在肉表面均匀扎数十个细孔助入味。将拍裂切碎的香茅白茎用力抓揉出汁，混合海鲜酱、叉烧酱、生抽、白糖、玫瑰露酒、红葱蒜末按摩五花肉5分钟，密封入冰箱冷藏腌制3小时（隔夜更佳）。',
        heatLevel: '冷藏深腌 · 4°C',
        durationMinutes: 180,
        visualCue: '肉条充分吸收深红酱色，散发清新香茅与玫瑰露复合甜香。',
        chefTip: '烤前务必把表面沾附的香茅碎与红葱末彻底拨净，否则高温烘烤会发黑发苦！',
      },
      {
        stepNumber: 2,
        phase: '架空双面烤熟逼油',
        title: '烤架悬空200°C烤25分钟，底部垫水盘接油防烟',
        instruction:
          '烤箱预热200°C，烤盘垫锡纸加少许清水防滴油起烟，架上烤网摆好肉条。先以200°C烤15分钟，取出翻面刷一遍剩余腌汁再烤10分钟，让五花肉内部完全熟透且表面油脂滋滋冒香。',
        heatLevel: '烤箱上下火 · 200°C',
        durationMinutes: 25,
        visualCue: '肉条收紧边缘微焦，滴下清亮油脂，肉香四溢。',
        chefTip: '一定要架在烤网上悬空烤！直接平放烤盘底部会泡在猪油里永远烤不脆。',
      },
      {
        stepNumber: 3,
        phase: '三遍麦芽糖上釉焦化',
        title: '刷麦芽糖蜜汁220°C高温逼出焦糖光泽，撒细糖微炙',
        instruction:
          '将温热麦芽糖蜂蜜汁均匀刷满叉烧四面，烤箱升温至220°C（有热风开热风）烤5分钟；取出再刷第二遍糖浆翻面烤5分钟至通体呈深红琥珀光泽。取出后趁热在肥脂一面薄撒一层极细白糖，用厨房喷枪快速扫炙至细糖融化起金泡（或230°C上火直炙2分钟）。',
        heatLevel: '高温上釉焦化 · 220°C-230°C',
        durationMinutes: 12,
        visualCue: '叉烧披上如红宝石般透亮的焦糖糖衣，边缘泛起性感微焦虎斑。',
        chefTip: '麦芽糖的玻璃化转变温度高，比纯蜂蜜更易结晶成“咔哧脆皮”！',
      },
      {
        stepNumber: 4,
        phase: '曹大师独门：风冷骤脆',
        title: '出炉立刻置强冷风口冷却3分钟，热胀冷缩锁成琉璃脆壳',
        instruction:
          '刚炙好的滚烫叉烧切忌直接下刀！立刻移至干净烤架，送入冰箱冷冻室吹冷风2-3分钟（或用桌面强力小风扇直吹表层3分钟），让表面融化的麦芽糖与焦糖瞬间凝固成透明脆玻璃壳，同时内部依然温热多汁！最后用锋利薄刀一刀到底厚切1.2cm装盘。',
        heatLevel: '冷风骤冷定脆',
        durationMinutes: 3,
        visualCue: '下刀清脆作响，切面肥瘦分层油光晶莹，外脆内爆汁。',
        chefTip: '“热炙后立刻风冷3分钟”正是曹嗣全在节目中亲授的炳胜最高机密！',
      },
    ],
    homeAdaptation: {
      equipment: '家用烤箱或空气炸锅（190°C烤18分钟+刷麦芽糖200°C烤6分钟）+ 电风扇/冷冻室骤冷，居家轻松还原炳胜名菜！',
      substitutions: [
        '怕肥腻者可用“带雪花纹的猪梅花肉（颈背肉）”替代五花肉，脆壳同样惊艳。',
        '没有麦芽糖可用浓稠蜂蜜+细冰糖粉1:1替代，一样能炙出脆糖衣。',
      ],
      platingGuide: '黑色长条石板垫两根翠绿鲜香茅嫩茎，厚切叉烧叠瓦排开，旁配一碟广式酸姜解腻。',
    },
    tags: ['炳胜宗师绝学', '冷风骤脆神技', '空气炸锅可复刻', '粤菜天花板'],
    duelId: 'duel-s2-open',
  },
  {
    id: 's2-03',
    name: '云南十种番茄炖牛蹄筋配黑松露炒饭',
    englishName: 'Yunnan Ten-Heirloom Tomato Braised Beef Tendon with Black Truffle Fried Rice',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 第1期 · 山野小背篓惊艳入局作',
    chefId: 'shanye-xiaobeilou',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 30,
    cookTimeMinutes: 110,
    baseServings: 2,
    image: '/images/dishes/s2-03-tomato-tendon.jpg',
    tagline: '背着竹背篓进赛场的云南黑马：十重番茄果酸炖透胶质蹄筋，黑松露炒饭香翻全场',
    story:
      '来自彩云之南的民间小厨“山野小背篓”用一整筐云南老品种番茄（树番茄、酸甜小番茄、大红沙瓤番茄、绿番茄、黄圣女果等）与当季野生黑松露征服了第二季首轮评审。不同成熟度与酸甜比的番茄慢熬出极其立体的天然果酸浓汤，将软糯弹牙的牛蹄筋裹满浓郁茄红，配一碗香气暴击的黑松露炒饭，满口阳光与山野！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 5, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '光靠不同品种番茄的自然酸度叠加，一滴番茄酱都没加就做出这么深邃的酸甜层次，配上黑松露炒饭简直让人停不下勺子！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '牛蹄筋炖得糯而不烂、满口胶原蛋白，云南在地食材的纯粹生命力在这道菜里闪闪发光。',
      },
    ],
    ingredients: [
      {
        category: '牛蹄筋与多元番茄组合（家庭精选4-5种复刻十重风味）',
        items: [
          { name: '鲜牛蹄筋（切3.5cm滚刀段）', amount: 450, unit: 'g', note: '提前焯水去腥' },
          { name: '自然熟沙瓤大红番茄', amount: 300, unit: 'g', note: '去皮切块做浓稠底汤' },
          { name: '云南树番茄（酸度核心，或百香果半个+酸番茄替）', amount: 100, unit: 'g', note: '赋予独特热带果酸' },
          { name: '红黄圣女果 / 千禧果（烤甜增鲜）', amount: 150, unit: 'g', note: '对半切烤出焦甜' },
          { name: '晒干油浸番茄干', amount: 25, unit: 'g', note: '浓缩鲜味核弹' },
          { name: '红洋葱丁 + 蒜末 + 姜片', amount: 80, unit: 'g' },
          { name: '云南小米辣（微提鲜）', amount: 5, unit: 'g' },
        ],
      },
      {
        category: '黑松露黄金炒饭',
        items: [
          { name: '隔夜冷米饭', amount: 300, unit: 'g' },
          { name: '新鲜云南黑松露（或黑松露酱18g）', amount: 15, unit: 'g', note: '一半入锅、一半现刨顶饰' },
          { name: '无盐黄油 + 橄榄油', amount: 20, unit: 'g' },
          { name: '土鸡蛋', amount: 2, unit: '个' },
          { name: '松茸鲜 / 海盐与黑胡椒', amount: 4, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '蹄筋预炖脱硬',
        title: '牛蹄筋焯水后慢压35分钟至半透明软弹',
        instruction:
          '牛蹄筋冷水下锅加葱姜料酒煮沸5分钟撇沫洗净。放入高压锅加姜片、2颗草果（去膻绝配）与800ml清水，上汽压35分钟至蹄筋八分软糯弹牙，捞出沥干，保留350ml原汤备用（若用明火砂锅需小火炖约90分钟）。',
        heatLevel: '高压35分钟 / 砂锅90分钟',
        durationMinutes: 35,
        visualCue: '牛蹄筋饱满晶莹半透明，筷子轻戳略有弹性不发硬。',
        chefTip: '先单独把蹄筋压至八成熟再入番茄汁收炖，比一开始和番茄同炖更易软烂（酸性环境会延缓胶原蛋白软化）！',
      },
      {
        stepNumber: 2,
        phase: '多重番茄复合浓汁',
        title: '干番茄提鲜、大番茄出沙、树番茄给果酸、圣女果烤甜',
        instruction:
          '先将红黄圣女果拌少许橄榄油与海盐200°C烤12分钟浓缩甜度备用。铸铁锅下油炒软洋葱蒜末，下番茄干和大红番茄块加3g盐中火耐心炒7分钟彻底出沙呈红酱，再加入去皮切碎的树番茄与小米辣炒出明亮果酸。倒入压好的牛蹄筋与350ml牛筋原汤，小火盖盖慢煨30分钟至胶质完全融入番茄汤中变得浓稠挂勺。',
        heatLevel: '中小火慢煨收浓 · 95°C',
        durationMinutes: 35,
        visualCue: '汤汁红艳浓稠如丝绒，牛蹄筋吸饱果酸软糯粘嘴，最后放入烤甜的圣女果增层次。',
        chefTip: '用“鲜大番茄+树番茄+烤圣女果+油浸番茄干”四种形态叠加，居家不用买十种也能完美复刻云南十种番茄的复合酸甜鲜！',
      },
      {
        stepNumber: 3,
        phase: '猛火炒黑松露饭',
        title: '黄油炒蛋松散米饭，关火余温拌入黑松露保香',
        instruction:
          '另起热铁锅化开黄油，炒散土鸡蛋后迅速倒入松散隔夜米饭，大火翻炒3分钟至干爽粒粒跳动，加海盐、黑胡椒调味。关火离灶后，利用锅内余温拌入黑松露酱或切碎的新鲜黑松露与极细葱花（高温久炒会毁掉黑松露挥发性香气！）。',
        heatLevel: '大火快炒 + 离火拌松露',
        durationMinutes: 5,
        visualCue: '米饭干松喷香，黑松露独特菌菇泥土芬芳扑鼻而来。',
        chefTip: '黑松露极度娇气怕高温！务必在关火后靠余温拌入并趁热现刨薄片。',
      },
      {
        stepNumber: 4,
        phase: '山野双碗呈献',
        title: '浓郁胶质番茄蹄筋佐现刨黑松露炒饭，浇汁拌食封神',
        instruction:
          '深陶钵盛入滚烫红亮、点缀着烤圣女果与木姜子嫩芽/香菜叶的番茄炖牛蹄筋；旁配一碗堆成小山的黑松露炒饭，顶面大方现刨几片薄如蝉翼的黑松露。强烈推荐舀一大勺胶质番茄蹄筋直接浇在黑松露炒饭上拌匀同食！',
        heatLevel: '滚烫上桌',
        durationMinutes: 2,
        visualCue: '宝石红浓汁遇上黑松露金米，视觉与味觉双重山野震撼。',
        chefTip: '如果你手边有云南木姜子油，出锅前在番茄蹄筋里滴1滴，云南灵魂直接升天！',
      },
    ],
    homeAdaptation: {
      equipment: '高压锅（极速软化蹄筋）+ 铸铁锅/炒锅，零技巧难点，厨房新手也能炖出惊艳酸甜胶质！',
      substitutions: [
        '买不到云南树番茄，可用“半颗百香果果肉 + 2颗微青番茄”替代其浓郁热带果酸！',
        '黑松露可用市售高品质意大利/云南“黑松露菌菇酱”平替，性价比极高。',
      ],
      platingGuide: '选粗犷质朴的手工陶钵配深灰石碗，一红一黑并列，充满彩云之南的自然粗粝美学。',
    },
    tags: ['云南山野风物', '胶质拌饭神作', '零番茄酱纯果酸', '家庭高复刻'],
  },
  {
    id: 's2-04',
    name: '姜油焗奄仔蟹',
    englishName: 'Fujian Golden-Ginger Oil Claypot Baked Mud Crab',
    season: 2,
    episode: '第1期 · 入局战',
    episodeDetail: '第二季 · 米其林一星女厨陈明媚代表作',
    chefId: 'chen-mingmei',
    faction: '大厨',
    cuisine: '闽菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 18,
    baseServings: 2,
    image: '/images/dishes/s2-04-ginger-crab.jpg',
    tagline: '油画系米其林女主厨的闽海绝技：老姜慢炸如金箔，以醇香姜油封锁满壳蟹膏',
    story:
      '油画系毕业的广州米其林一星“屿·闽菜公馆”主理人陈明媚，将福建海边最温柔奢华的吃蟹古法带进赛场：不用一滴水，纯以大量老姜薄片在麻油与花生油中慢火煸成金黄酥脆的“姜芯片”，借滚烫姜油与十年福建老酒在砂煲中将肉甜膏软的奄仔蟹瞬间焗熟，姜辣暖胃、蟹膏如流心咸蛋黄般绵密！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '姜油焗蟹最考验老姜的火候，炸过一秒发苦、少一秒不够香。她把姜片炸得像薯片一样酥甜，蟹膏刚好呈溏心流沙状，鲜美至极！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '看似简单的油焗，其实用老姜温辛与黄酒醇香完美中和了海蟹的寒凉，整道菜色彩构图如油画般温暖诱人。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活奄仔蟹 / 膏蟹（约250g/只）', amount: 500, unit: 'g', note: '选母蟹膏满肉细，刷净斩对半' },
          { name: '福建老黄姜（去皮切1.5mm极薄硬币片）', amount: 150, unit: 'g', note: '切越薄越均匀越酥脆' },
        ],
      },
      {
        category: '闽南醇香姜油与酒汁',
        items: [
          { name: '福建古法黑芝麻油（胡麻油）', amount: 50, unit: 'ml', note: '赋予闽台月子油般醇厚焦香' },
          { name: '纯正花生油', amount: 60, unit: 'ml', note: '与麻油调和耐高温不易发苦' },
          { name: '十年福建老酒（或花雕黄酒）', amount: 40, unit: 'ml' },
          { name: '细海盐 + 白胡椒粉', amount: 4, unit: 'g' },
          { name: '黄冰糖碎', amount: 4, unit: 'g', note: '微甜吊出蟹鲜' },
          { name: '红葱头整粒与香葱段', amount: 45, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '冷油慢炸黄金姜片',
        title: '1.5mm极薄老姜片冷油小火慢煸10分钟至边缘卷曲酥脆',
        instruction:
          '铁锅冷锅倒入60ml花生油与50ml黑芝麻油，立刻放入切得极薄均匀的老姜片与整粒红葱头，全程开中小火耐心慢煸约10分钟，不时轻翻避免局部受热不均。待姜片水分彻底析出、通体转为轻盈琥珀金黄色且微微卷曲（像薯片一样轻脆）时，迅速捞出一半金姜片控油留作顶饰，锅中留一半姜片与滚烫黄金姜油。',
        heatLevel: '冷油中小火慢煸 · 135°C',
        durationMinutes: 10,
        visualCue: '姜片金黄薄脆不发黑，满屋飘散醉人的黑麻油与老姜辛香。',
        chefTip: '一定要用“花生油+黑麻油1:1”混合！纯黑麻油直接高温久炸极易发苦！',
      },
      {
        stepNumber: 2,
        phase: '高火快封蟹切面',
        title: '蟹块切口沾极薄淀粉，入姜油中火煎封锁住流心膏黄',
        instruction:
          '奄仔蟹刷净后揭盖去鳃，蟹身对半切开，切面轻拍极薄干淀粉防止蟹膏外流。砂煲提前大火烧热，倒入滚烫的黄金姜油与锅内半份姜片，立刻将蟹块切口朝下放入砂煲中煎45秒定型，再把蟹盖扣在一旁。',
        heatLevel: '中大火煎封 · 180°C',
        durationMinutes: 2,
        visualCue: '切口处金黄凝固，丰腴橘红蟹膏牢牢锁在壳内。',
        chefTip: '奄仔蟹肉质娇嫩，绝不要切得太碎，一分为二最能保住爆膏快感！',
      },
      {
        stepNumber: 3,
        phase: '无水老酒猛焗5分钟',
        title: '调盐糖胡椒，沿滚烫煲盖淋福建老酒激香焖焗',
        instruction:
          '在蟹身上均匀撒海盐、白胡椒粉与4g碎冰糖，淋入20ml福建老酒，立刻盖严砂煲盖，转中火无水猛焗4分30秒。最后30秒将剩余20ml老酒直接浇在滚烫的砂煲盖沿上瞬间化作酒雾渗入缝隙！',
        heatLevel: '中火无水焖焗 · 160°C',
        durationMinutes: 5,
        visualCue: '煲盖缝隙冒出浓郁酒香与海蟹鲜甜蒸汽，蟹壳彻底转亮橙红。',
        chefTip: '“盖沿淋酒”是粤闽高端砂锅焗海鲜的不传之秘——只留醇酒花香，毫不抢夺蟹肉清甜！',
      },
      {
        stepNumber: 4,
        phase: '金姜盖顶霸气揭煲',
        title: '撒葱段与提前留出的金脆姜片，趁滚烫端煲上桌',
        instruction:
          '熄火开盖撒入香葱段与预留的另一半酥脆黄金姜片，迅速加盖焖15秒即可整煲上桌。连姜片带蟹肉一起吃，姜片酥香如零嘴，蟹膏绵密如流心奶黄！',
        heatLevel: '滚烫上桌',
        durationMinutes: 1,
        visualCue: '橘红海蟹卧于金箔般脆姜片之上，麻油亮泽、香气扑鼻。',
        chefTip: '剩下的底油精华千万别倒！下把手工面线拌一拌，就是顶级闽南蟹膏姜油面线！',
      },
    ],
    homeAdaptation: {
      equipment: '一口厚底砂锅即可轻松搞定，零油烟、无复杂调味，新手成功率高达100%！',
      substitutions: [
        '买不到奄仔蟹时，用“肥美大闸蟹”、“青蟹（锯缘青蟹）”或“鲜活罗氏沼虾”完全按同一配方焗制，同样鲜到舔手指！',
      ],
      platingGuide: '直接端深色老陶砂煲坐竹垫上桌，揭盖一瞬间的酒香与金姜视觉最动人。',
    },
    tags: ['油画女主厨代表作', '无水砂煲焗', '零失败海鲜宴客菜', '蟹油拌面绝配'],
  },
  {
    id: 's2-05',
    name: '三十五年东甲老陈皮吊烧琵琶鸽',
    englishName: '35-Year Aged Xinhui Chenpi Crispy-Roasted Pipa Squab',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 香港唐人馆主厨张嘉裕精细粤菜名作',
    chefId: 'zhang-jiayu',
    faction: '大厨',
    cuisine: '粤菜',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 240,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-05-chenpi-pigeon.jpg',
    tagline: '时间赋予的药香与玻璃脆皮碰撞：老陈皮入骨，琵琶展翼酥香流汁',
    story:
      '香港米其林一星唐人馆掌舵人张嘉裕在第二季展现顶级广府烧腊功夫：将21天妙龄乳鸽由胸骨对剖压平成琵琶状（受热更均匀、每一寸皮皆可极致酥脆），以珍贵新会东甲老陈皮配南乳五香渗入骨髓，再经挂皮水、风干吹皮与滚油淋炸，咬破琥珀玻璃脆皮瞬间陈皮果香与滚烫鸽汁迸发。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '老陈皮的药香没有一丝苦涩，完全化进乳鸽皮肉之间，鸽皮脆得像玻璃纸，扯开鸽腿居然还在飙汁，太老辣了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '琵琶开背让整只乳鸽的脆皮面积最大化且熟度高度一致，配上微带柑橘香的陈皮椒盐，完成度堪称完美。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '21天鲜嫩妙龄乳鸽（约350g/只）', amount: 2, unit: '只', note: '请摊主宰净保留完整鸽皮' },
          { name: '年份新会老陈皮（10年以上为佳）', amount: 12, unit: 'g', note: '8g泡软切丝入腌料，4g烘脆磨极细陈皮粉' },
        ],
      },
      {
        category: '陈皮五香腌料',
        items: [
          { name: '沙姜粉 + 十三香 / 五香粉', amount: 5, unit: 'g', note: '沙姜粉3g + 五香粉2g' },
          { name: '玫瑰露酒', amount: 15, unit: 'ml' },
          { name: '生抽 + 细盐 + 细白糖', amount: 22, unit: 'g', note: '生抽12ml + 盐6g + 糖4g' },
          { name: '拍碎红葱头与姜片', amount: 30, unit: 'g' },
        ],
      },
      {
        category: '玻璃脆皮水',
        items: [
          { name: '大红浙醋', amount: 45, unit: 'ml', note: '软化鸽皮蛋白并赋予琥珀红亮色' },
          { name: '白米醋', amount: 25, unit: 'ml' },
          { name: '麦芽糖', amount: 20, unit: 'g', note: '加热彻底融于双醋中' },
          { name: '花雕酒', amount: 15, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '开背展平呈琵琶',
        title: '从胸口剪开压平鸽身，陈皮细丝涂抹内腔深腌2小时',
        instruction:
          '将乳鸽洗净吸干，用厨房剪沿胸骨正中剪开，双手按压背部使其彻底展平呈扁平琵琶状（用两根长竹签横向穿插定型防卷曲）。把8g泡软刮瓤的陈皮细丝与全部腌料混合，重点涂抹在乳鸽内侧肉面（皮面尽量少沾酱油防烤黑），密封冷藏腌制2小时。',
        heatLevel: '冷藏入味 · 4°C',
        durationMinutes: 120,
        visualCue: '乳鸽舒展平直如古琵琶，内腔覆满陈皮沙姜幽香。',
        chefTip: '腌料尽量抹在内侧肉面、保持外皮洁白干净，成品才会通体琥珀金红无黑斑！',
      },
      {
        stepNumber: 2,
        phase: '飞水紧皮 + 上脆皮水',
        title: '滚水淋烫令毛孔收缩，反复浇淋温热麦芽糖浙醋水',
        instruction:
          '烧一锅滚开水，提住鸽颈向鸽皮表面快速淋烫3遍（约10秒），鸽皮瞬间紧绷光滑。随后把煮沸化开麦芽糖的温热脆皮水反复均匀浇淋鸽皮4-5遍，确保每一寸皮肤挂满糖醋膜。',
        heatLevel: '滚水紧皮 + 温热挂釉',
        durationMinutes: 6,
        visualCue: '鸽皮紧致微鼓、泛着均匀淡红醋光。',
        chefTip: '飞水淋烫只需10秒让表皮收紧即可，绝不可把乳鸽扔进水里煮！',
      },
      {
        stepNumber: 3,
        phase: '充分风干成皮纸',
        title: '悬空挂置通风处吹风3-4小时至表皮干爽如羊皮纸',
        instruction:
          '将挂好脆皮水的琵琶鸽架在烤网上，放冰箱冷藏无遮盖风干（或室温电风扇直吹3小时），直至用手指轻触鸽皮完全干燥、不粘手且略呈半透明羊皮纸质感。',
        heatLevel: '风干表皮',
        durationMinutes: 180,
        visualCue: '鸽皮干爽发亮、轻弹发出清脆纸张声。',
        chefTip: '表皮越干，入炉后脆度越逼近玻璃！这是广式玻璃乳鸽无法跳过的核心秘密。',
      },
      {
        stepNumber: 4,
        phase: '高火吊烧 / 家庭热风脆烤',
        title: '215°C高温脆烤16分钟，出炉刷薄油撒35年老陈皮椒盐',
        instruction:
          '【家庭烤箱完美方案】烤箱预热215°C开热风，琵琶鸽皮朝上放烤网，表面极薄喷一层花生油，先烤12分钟至皮起金泡，再升温230°C上火直烤4分钟至枣红酥脆（若用传统油淋法则以150°C温油浸炸5分钟再以190°C热油不停淋皮30秒逼脆）。取出静置2分钟，在表面轻撒现磨陈皮粉与淮盐即可斩件！',
        heatLevel: '烤箱热风脆烤 · 215°C → 230°C',
        durationMinutes: 18,
        visualCue: '鸽皮呈枣红琥珀镜面，轻敲脆响，手撕瞬间汁水丰盈伴随高级陈皮药香。',
        chefTip: '剩余4g干陈皮120°C烘3分钟碾成极细粉与海盐混合做成“陈皮淮盐”，蘸一口香到灵魂出窍！',
      },
    ],
    homeAdaptation: {
      equipment: '家用热风烤箱或空气炸锅（200°C烤16分钟）完全免去大锅宽油，油烟少、一样皮脆流汁！',
      substitutions: [
        '35年天价陈皮在家庭厨房用“10年或15年正规新会陈皮”替代，柑橘醇香已经极其迷人。',
        '同样工艺完美适用于“嫩童子鸡（600g左右）”，就是顶配版陈皮脆皮烧春鸡！',
      ],
      platingGuide: '选深釉大圆盘整只琵琶呈上先供拍照震撼全场，再配剪刀或提前改刀成四大件，旁配一小碟陈皮淮盐。',
    },
    tags: ['香港米其林招牌', '玻璃脆皮神技', '空气炸锅免油炸', '年份陈皮入馔'],
  },
  {
    id: 's2-06',
    name: '非遗酸辣东安鸡',
    englishName: 'Intangible Heritage Hunan Vinegar-Ginger Dong’an Chicken',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 国务院津贴湘菜泰斗黄惠明非遗绝技',
    chefId: 'huang-huiming',
    faction: '大厨',
    cuisine: '湘菜',
    verdict: '评审盛赞',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s2-06-dongan-chicken.jpg',
    tagline: '湘菜第一名菜非遗正宗版：不用一滴酱油，白嫩爽脆、清酸微麻颠覆湘菜印象',
    story:
      '享受国务院津贴的湘菜泰斗黄惠明大师，用“湘菜之首”东安鸡正本清源：正宗非遗东安鸡绝不放一滴酱油与豆瓣酱，只选未下蛋的嫩母仔鸡，先微火煮至七分熟断血拆条，再用优质熟猪油猛火爆香米醋、花椒、嫩子姜丝与鲜红小米辣，起锅色泽白中透金红、嫩滑酸辣清脆，堪称夏日与宴客开胃第一神菜！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 4, tangy: 5, rich: 3 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '好多年没吃到这么地道干净的东安鸡了！鸡肉皮爽肉嫩、带着骨香，酸味是从米醋里自然透出来的清冽酸，绝不刺鼻，功力太深厚。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '以前总觉得湘菜是重油深色，黄大师这道洁白透亮的东安鸡直接刷新了我对湘菜审美的认知，一口气能配两碗白饭！',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜嫩三黄仔鸡 / 童子母鸡（约750g）', amount: 750, unit: 'g', note: '选皮薄肉嫩1.5斤左右小母鸡最正宗' },
        ],
      },
      {
        category: '非遗清酸辣核心配料',
        items: [
          { name: '新鲜嫩子姜（切5cm火柴细丝）', amount: 75, unit: 'g', note: '脆嫩不辣喉，东安鸡灵魂！' },
          { name: '鲜红长红尖椒 / 小米辣（去籽切斜丝）', amount: 30, unit: 'g' },
          { name: '湖南优质白米醋（东安米醋或纯粮米醋）', amount: 45, unit: 'ml', note: '必须用无色清米醋保色！' },
          { name: '四川红花椒（整粒）', amount: 5, unit: 'g', note: '切忌用花椒粉，整粒出幽麻香' },
          { name: '纯正熟猪油', amount: 40, unit: 'ml', note: '油亮嫩滑关键，不发暗' },
          { name: '湖南甜酒酿汁 / 糯米米酒', amount: 25, unit: 'ml', note: '赋予独特湖湘柔和回甜' },
          { name: '细香葱（切3cm段）', amount: 30, unit: 'g' },
          { name: '原煮鸡汤', amount: 180, unit: 'ml' },
          { name: '海盐 6g + 水淀粉 25ml', amount: 30, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '微沸浸鸡至七分熟',
        title: '整鸡冷水微沸煮10分钟，过冰水皮脆再斩细长条',
        instruction:
          '嫩仔鸡洗净，入冷水锅加两片姜与少许米酒，大火煮开后立刻转小火微沸煮约10分钟，用筷子扎鸡腿最厚处略有一点点微粉血水即捞出（七成熟！保留足够二次焖炒空间），原鸡汤滤净留180ml备用。鸡身稍凉后剔去大骨（保留小嫩骨更香），斩成宽1.5cm、长5cm的整齐鸡条。',
        heatLevel: '小火微沸 · 92°C',
        durationMinutes: 12,
        visualCue: '鸡皮微黄紧致弹脆，鸡肉刚断生尚含丰沛汁水。',
        chefTip: '千万不要把鸡煮到十全熟！七分熟下锅二次炒焖，鸡肉才能又吸满醋香又嫩滑不柴。',
      },
      {
        stepNumber: 2,
        phase: '猪油爆香花椒鸡条',
        title: '猪油大火快煸鸡条激香，烹入东安米醋与甜米酒',
        instruction:
          '洁净铁锅烧热下40ml熟猪油，先中小火把整粒红花椒煸出清香（切忌炸黑），立刻转大火倒入鸡条快速翻炒1分钟至鸡皮微卷紧香。沿滚烫锅边淋入45ml纯粮白米醋与25ml糯米米酒，瞬间激出扑鼻酸香米韵！',
        heatLevel: '大火猛炒 · 210°C',
        durationMinutes: 2,
        visualCue: '锅气升腾，醋香与猪油鸡香交织，鸡条洁白发亮。',
        chefTip: '米醋一定要顺着滚烫锅边呛进去，挥发掉尖锐生醋气，只留下醇厚柔和果酸！',
      },
      {
        stepNumber: 3,
        phase: '原汤入味下子姜红椒',
        title: '冲入180ml原鸡汤焖收2分钟，最后下子姜丝保爽脆',
        instruction:
          '倒入180ml热鸡汤与6g盐，中大火烧沸收汁约2分钟让酸辣鲜味渗透进每一条鸡肉纤维中。紧接着下入全部嫩子姜丝与鲜红椒丝快速翻炒30秒断生（子姜万不可久煮，必须保留咔哧爽脆口感！）。',
        heatLevel: '中大火收味 · 105°C',
        durationMinutes: 3,
        visualCue: '子姜白嫩透红尖、红椒艳丽，汤汁剩约1/3浓鲜。',
        chefTip: '全程绝不加一滴生抽老抽，这是非遗东安鸡色如羊脂白玉的铁律！',
      },
      {
        stepNumber: 4,
        phase: '明油薄芡爽利出锅',
        title: '淋薄水淀粉包裹酸辣鲜汁，撒青葱段滴麻油收口',
        instruction:
          '分两次淋入25ml清稀水淀粉，猛火快速颠锅使酸辣米醋汁化作晶莹透明的“玻璃薄芡”紧紧裹住鸡条与姜丝；撒入30g翠绿葱段、淋3滴熟香油颠匀瞬间出锅装盘！',
        heatLevel: '大火勾薄芡 · 200°C',
        durationMinutes: 1,
        visualCue: '洁白鸡条、雪白子姜、鲜红椒丝与翠绿葱段交错，酸辣开胃、鲜嫩爆汁。',
        chefTip: '如果喜欢更烈一点的酸爽，关火前再沿锅边补5ml米醋（叫“回头醋”），酸香直击灵魂！',
      },
    ],
    homeAdaptation: {
      equipment: '一口普通家用炒锅，20分钟零门槛复刻百年湘菜非遗第一菜！',
      substitutions: [
        '买不到整只嫩童子鸡，直接买“鲜鸡琵琶腿（去骨切条）”替代，肉质同样嫩滑多汁、还省去拆骨功夫！',
        '秋冬买不到鲜嫩子姜时，可用超市袋装“甜醋泡嫩姜”洗净切丝替代，微调减少10ml米醋即可。',
      ],
      platingGuide: '强烈建议用素雅青花瓷或纯白瓷深盘盛装，凸显白、红、绿、金四色清丽配色。',
    },
    tags: ['湘菜非遗第一菜', '零酱油清亮酸辣', '极速下饭神菜', '泰斗正宗配方'],
  },
  {
    id: 's2-07',
    name: '川菜泰斗古法宫保鸡丁（糊辣荔枝口）',
    englishName: 'Grandmaster Heritage Kung Pao Chicken (Scorched-Chili Lychee Glaze)',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 2V2 对决战原地封神教科书之作',
    chefId: 'deng-huadong',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '对决胜出',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 8,
    baseServings: 2,
    image: '/images/dishes/s2-07-kungpao-chicken.jpg',
    tagline: '不放黄瓜胡萝卜！见油不见汁、紧汁亮油、小荔枝糊辣味的川菜最高教科书',
    story:
      '第二季第2期高光名场面！近七旬荣派泰斗邓华东凭一道人人皆知的国民家常菜“宫保鸡丁”直接全场封神。他严格回归清代古法正宗标准：只选带皮鸡腿肉切1.5cm方块、不加任何黄瓜胡萝卜充数；以棕红糊辣壳与大葱马耳段打底，靠一碗精准的“酸甜微辣小荔枝汁”在15秒猛火内一气呵成，做到“鸡丁滑嫩、花生酥脆、糊辣飘香、盘底不见多余汤汁”！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 3, tangy: 4, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这才是真正的宫保鸡丁！第一口是微微的焦糖糊辣香，紧接着荔枝酸甜在嘴里化开，鸡肉嫩得弹牙，盘子干干净净一滴多余芡汁都没有，直接封神！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '从下鸡丁到出锅不到一分钟的“急火短炒”，这是五十年火候肌肉记忆的巅峰展现。',
      },
    ],
    ingredients: [
      {
        category: '主料（严守古法不放黄瓜胡萝卜）',
        items: [
          { name: '带皮鲜鸡琵琶腿净肉', amount: 350, unit: 'g', note: '切1.5cm见方均匀丁，带皮更香润' },
          { name: '山东大葱葱白（仅取粗葱白）', amount: 80, unit: 'g', note: '切1.5cm与鸡丁等大马耳段' },
          { name: '去皮油酥花生米（最后下锅）', amount: 65, unit: 'g', note: '冷油小火炸至浅金冷却才脆' },
        ],
      },
      {
        category: '鸡丁嫩滑码味浆',
        items: [
          { name: '细盐 2g + 白胡椒粉 1g + 花雕料酒 10ml', amount: 13, unit: 'g' },
          { name: '老抽（极少许给鸡丁上底色）', amount: 2, unit: 'ml' },
          { name: '红薯淀粉（或玉米淀粉）+ 清水15ml', amount: 12, unit: 'g', note: '调湿淀粉抓匀封10ml油' },
        ],
      },
      {
        category: '精准“小荔枝味”黄金碗汁（必须提前调好！）',
        items: [
          { name: '白砂糖', amount: 24, unit: 'g', note: '糖略大于醋，呈现柔和荔枝酸甜' },
          { name: '四川保宁醋（或镇江香醋）', amount: 20, unit: 'ml' },
          { name: '酿造生抽', amount: 15, unit: 'ml' },
          { name: '料酒', amount: 8, unit: 'ml' },
          { name: '盐 1.5g + 清水 20ml + 玉米淀粉 6g', amount: 28, unit: 'g', note: '务必彻底搅化无沉淀' },
        ],
      },
      {
        category: '糊辣壳底料',
        items: [
          { name: '四川干二荆条辣椒（剪1.5cm节去籽）', amount: 18, unit: 'g' },
          { name: '汉源红花椒粒', amount: 4, unit: 'g' },
          { name: '姜片与蒜片（切细菱形片）', amount: 18, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '古法刀工与提前对碗汁',
        title: '刀背轻拍鸡腿肉切方丁，湿淀粉抓浆并提前调齐碗汁',
        instruction:
          '鸡腿肉用刀背交叉轻拍松弛肉筋后切成1.5cm规整方丁；加盐、白胡椒、料酒、2ml老抽抓至黏手吸收水分，再加入湿淀粉抓匀，最后淋10ml食用油封浆防粘。同时把“小荔枝碗汁”所有调料在一个小碗里提前彻底搅匀备用（急火短炒全程只有45秒，绝不能临场现加调料！）。',
        heatLevel: '备料与对汁',
        durationMinutes: 10,
        visualCue: '鸡丁微带浅琥珀色、晶莹油润不滴浆；花生米提前冷油炸酥放凉。',
        chefTip: '用鸡腿肉绝不用鸡胸肉！鸡腿肉带天然微脂与鸡皮，炒出来嫩滑爆汁绝不发柴。',
      },
      {
        stepNumber: 2,
        phase: '低温煸出“棕红糊辣壳”',
        title: '冷锅小火慢煸干辣椒至棕红色（非焦黑），下花椒激香',
        instruction:
          '铁锅烧热倒45ml油滑锅，调至中小火（约135°C）放入干辣椒节与红花椒粒，耐心翻炒约25秒，直至干辣椒由鲜红转为迷人的“深棕红枣色”且散发醇厚糊辣香气（注意：一转棕红立刻进下一步，再多5秒就会发黑发苦！）。',
        heatLevel: '中小火煸糊辣 · 135°C',
        durationMinutes: 1,
        visualCue: '辣椒鼓胀发亮呈深红枣棕，扑面而来温暖焦香糊辣味。',
        chefTip: '“棕红色糊辣”正是正宗川菜宫保鸡丁与外地改良版最大的灵魂分水岭！',
      },
      {
        stepNumber: 3,
        phase: '猛火滑炒鸡丁与葱白',
        title: '转最大火下鸡丁迅速划散，下姜蒜片与大葱马耳段',
        instruction:
          '瞬间拧至最大火力，倒入浆好的鸡丁用锅铲飞快推散划炒约35秒至表面全部变白紧致（八成熟）；紧接着投入姜蒜片与大葱白段，大火猛颠15秒炒出浓郁葱香（葱白务必保持微脆甜嫩）。',
        heatLevel: '最大猛火 · 220°C',
        durationMinutes: 1,
        visualCue: '鸡丁颗颗分离油润饱满，葱白微带焦边碧白诱人。',
        chefTip: '大葱一定要切得和鸡丁一般大小，吃起来“一丁一葱一花生”口感才极致和谐。',
      },
      {
        stepNumber: 4,
        phase: '烹入荔枝碗汁，10秒收成“紧汁亮油”',
        title: '搅匀碗汁沿滚烫锅边淋入，关火前3秒下酥花生颠匀即出',
        instruction:
          '快速搅匀碗底淀粉，沿滚烫锅边一圈淋入“小荔枝碗汁”，保持最大火力疯狂翻抛约10秒，看见琥珀酱汁瞬间沸腾糊化、紧紧裹住每一粒鸡丁呈亮油状态（锅底无流淌明汤！）；立刻撒入酥脆去皮花生米，迅速颠锅两下即刻出锅装盘！',
        heatLevel: '猛火收芡 · 215°C',
        durationMinutes: 1,
        visualCue: '红棕辣椒、琥珀鸡丁、白绿葱段、金黄花生，亮泽干爽盘底无积汁！',
        chefTip: '花生米必须在出锅前最后3秒才下锅，早下10秒就会吸潮变软毁掉全场！',
      },
    ],
    homeAdaptation: {
      equipment: '家用铁锅或深炒锅，只要提前把碗汁、葱段、花生一字排开备齐，下锅后仅需2分钟封神！',
      substitutions: [
        '嫌自己炸花生麻烦，超市买原味酒鬼花生/黄飞红去皮酥花生直接最后3秒倒入，零失败省心绝了！',
      ],
      platingGuide: '纯白中式浅盘居中堆成小丘，红亮油润、颗颗分明，趁热配一碗粒粒分明的白米饭封神！',
    },
    tags: ['第2期原地封神', '川菜最高教科书', '2分钟快手下饭王', '家庭必藏菜谱'],
    duelId: 'duel-s2-duel',
  },
  {
    id: 's2-08',
    name: '立鳞烧金鲷配港式小炒王风味汁',
    englishName: 'Crispy-Scale Golden Tilefish with HK Stir-Fry King Essence',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 香港米其林一星 ÉPURE 主厨刘永康代表作',
    chefId: 'liu-yongkang',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 30,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s2-08-crispy-scale-bream.jpg',
    tagline: '法日极致立鳞绝技邂逅香港大排档小炒王锅气，每片鱼鳞金脆如羽翼',
    story:
      '香港米其林一星法餐厅 ÉPURE 主厨刘永康把法餐殿堂技法“立鳞烧（Amadai）”注入满满香港烟火气：严选带完整银鳞的甘鲷（马头鱼），以精准185°C热油反覆浇淋令每一片鱼鳞绽放竖立如黄金薄片；盘底大胆解构香港大排档招牌“小炒王”，将韭菜花打成翡翠酱泥，虾干、瑶柱与鱿鱼干熬成焦香泡沫海鲜汁，惊艳全场！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 4 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '鱼鳞竖得像工笔画一样整齐酥脆，下面鱼肉还保持着半透明果冻嫩度；最绝的是那个小炒王风味汁，一入口满脑子都是香港深夜大排档的镬气！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '能把法餐最精致的技法和香港最接地气的街边小炒王无缝嫁接，这种文化自信和幽默感太高级了！',
      },
    ],
    ingredients: [
      {
        category: '带鳞金鲷主料',
        items: [
          { name: '鲜活带鳞马头鱼 / 甘鲷 / 金鲷鱼排（务必保留鱼鳞！）', amount: 280, unit: 'g', note: '切2块厚排，彻底吸干鳞片水分' },
          { name: '海盐（仅抹鱼肉面）', amount: 3, unit: 'g' },
          { name: '花生油（淋炸立鳞用）', amount: 350, unit: 'ml' },
        ],
      },
      {
        category: '港式“小炒王”翡翠韭菜花泥',
        items: [
          { name: '嫩韭菜花（仅取花茎脆嫩段）', amount: 120, unit: 'g' },
          { name: '熟腰果（赋予小炒王经典坚果香与顺滑度）', amount: 30, unit: 'g' },
          { name: '冰水 + 橄榄油 + 少许盐', amount: 50, unit: 'ml' },
        ],
      },
      {
        category: '小炒王海味焦香泡沫汁',
        items: [
          { name: '优质金钩虾干 + 干瑶柱 + 干鱿鱼丝', amount: 45, unit: 'g', note: '各15g，温水略洗切碎' },
          { name: '红葱头末 + 蒜片', amount: 20, unit: 'g' },
          { name: '清鸡汤（或鱼骨高汤）', amount: 220, unit: 'ml' },
          { name: '淡奶油 / 冰黄油', amount: 35, unit: 'g', note: '乳化打出轻盈海味泡沫' },
          { name: '花雕酒 + 鱼露', amount: 15, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '极致风干鱼鳞',
        title: '保留完整鱼鳞切厚排，厨房纸压干并冷藏吹干鳞片',
        instruction:
          '向鱼贩特别叮嘱“绝对不要刮鱼鳞”！将马头鱼去内脏取双侧厚鱼排，拔净细刺，肉面轻撒海盐。用厨房纸顺着鱼鳞方向彻底按干水分，鱼鳞朝上放盘中入冰箱冷藏无遮盖静置30分钟使鳞片干爽微翘（这是立鳞100%成功的头号铁律）。',
        heatLevel: '冷藏风干鳞片',
        durationMinutes: 30,
        visualCue: '鳞片干爽毫无积水，鱼肉紧实微弹。',
        chefTip: '鱼鳞上只要沾水，淋热油不仅立不起来还会疯狂溅油！必须彻底吸干吹透。',
      },
      {
        stepNumber: 2,
        phase: '解构小炒王双酱',
        title: '焯翠韭菜花与腰果打成翡翠泥；炒焦三干熬海鲜焦香汁',
        instruction:
          '① 韭菜花沸水加少许盐焯45秒立刻过冰水保翠绿，与30g熟腰果、30ml冰水、15ml橄榄油高速破壁打成细腻丝滑的翡翠韭菜花泥过筛保温。② 小锅下少许油，中火将虾干、瑶柱碎、鱿鱼丝煸炒至焦香微脆，下红葱蒜爆香烹花雕酒，冲220ml高汤中火熬12分钟浓缩至一半，滤出清亮琥珀海味汁，离火加淡奶油/冰黄油用手持搅拌棒打出绵密海味泡沫。',
        heatLevel: '中火熬萃 · 100°C',
        durationMinutes: 15,
        visualCue: '一边是鲜亮翡翠泥、一边是散发浓郁大排档海味锅气的琥珀泡沫。',
        chefTip: '腰果加入韭菜花泥里，既还原了港式小炒王标志性的炸腰果香气，又让蔬泥无比丝滑不水油分离！',
      },
      {
        stepNumber: 3,
        phase: '185°C精准热油淋出“黄金立鳞”',
        title: '漏勺托鱼鳞朝上，用铁勺舀185°C滚油反复倾淋35秒',
        instruction:
          '小深锅烧热350ml油至185°C-190°C（插入干木筷立刻剧烈冒密集细泡）。用大平底漏勺托住马头鱼排（带鳞面朝上），半浸入油面下方让底肉受温热，同时右手用汤勺不停舀起滚烫热油从高处精准浇淋在鱼鳞表面！约20秒后即可惊奇看见每一片鱼鳞“啪啪”绽放竖立成金脆花瓣，持续淋至全部鳞片金黄蓬松酥脆（总计约40秒），翻面轻煎肉面15秒即捞出吸油。',
        heatLevel: '滚油淋鳞 · 185°C-190°C',
        durationMinutes: 2,
        visualCue: '鱼鳞如金色松果般片片直立酥松，下面鱼肉仅八分半熟宛若果冻般嫩滑。',
        chefTip: '油温低于170°C鳞片立不起来会吸油变软；高于200°C瞬间焦黑，185°C是黄金生死线！',
      },
      {
        stepNumber: 4,
        phase: '米其林极简装盘',
        title: '翡翠韭菜花泥画弧铺底，立放金鲷绕淋小炒王泡沫',
        instruction:
          '温热哑光盘中央先抹一轮翡翠韭菜花腰果泥，居中稳放金鳞璀璨的马头鱼排，四周轻舀数勺滚烫醇香的小炒王海味焦香泡沫，点缀两颗烤脆腰果碎与嫩韭菜花蕾即成米其林星级主菜！',
        heatLevel: '趁酥脆滚烫即刻享用',
        durationMinutes: 2,
        visualCue: '金脆立鳞、翡翠绿泥、海味泡沫，港风烟火与法餐美学完美合体。',
        chefTip: '鱼鳞切忌淋汁在上面！酱汁只铺盘底，保留一口咬下咔嚓碎裂的巅峰听觉享受！',
      },
    ],
    homeAdaptation: {
      equipment: '小深锅 + 大漏勺 + 家用破壁机即可复刻！若买不到马头鱼（甘鲷），带细鳞的“红衫鱼”或“金线鱼”同样能轻松淋出完美立鳞！',
      substitutions: [
        '家里没有手持均质棒打泡沫，直接将海味浓汁加一小块冰黄油晃匀淋于鱼旁，风味丝毫不减。',
      ],
      platingGuide: '强烈推荐用大留白浅凹法式白瓷盘，让金色鱼排宛若珍宝浮于翡翠与云雾之上。',
    },
    tags: ['香港米其林一星绝技', '立鳞烧教程', '港式小炒王解构', '宴客视觉核弹'],
    duelId: 'duel-s2-duel',
  },
  {
    id: 's2-09',
    name: '炭烤大葱配北欧发酵海鲜汁',
    englishName: 'Nordic Charred Leek with Fermented Shellfish Beurre Blanc',
    season: 2,
    episode: '第2期 · 对决战',
    episodeDetail: '第二季 第2期 · 芬兰二星名厨 Eric Räty 极致平衡代表作',
    chefId: 'eric-raty',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s2-09-nordic-leek.jpg',
    tagline: '香港米其林二星 Arbor 主厨的化腐朽为神奇：把一根大葱烤出奶油焦甜，配发酵海鲜白黄油汁',
    story:
      '来自芬兰的香港米其林二星餐厅 Arbor 主厨 Eric Räty 在第二季震撼全场：他选取中国家庭最寻常的山东大葱，用北欧传统直火炙烤法将外皮烤至炭黑锁住全部甜汁，剥去黑壳取出如融化黄油般甘甜滑嫩的葱心，浇上用北欧乳酸发酵汁与亚洲蛤蜊高汤乳化的丝绒白黄油海鲜汁，诠释何为最高级的 Balance！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '单吃一口炭烤大葱心，那股烟熏清甜竟然堪比顶级白芦笋！再配上酸鲜交融的发酵海鲜乳化汁，Balance 堪称教科书级别。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '谁能想到一根几块钱的中国大葱，经过北欧技法处理后能成为米其林二星级的主角？大开眼界！',
      },
    ],
    ingredients: [
      {
        category: '炭烤焦糖大葱心',
        items: [
          { name: '粗壮鲜嫩山东大葱（或法式韭葱 Leek）', amount: 2, unit: '根', note: '专取肥厚嫩白段，每根约20cm' },
          { name: '无盐榛果黄油（焦化黄油）', amount: 20, unit: 'g', note: '后期煎香葱心赋予坚果香' },
          { name: '片状海盐（Maldon 海盐）', amount: 2, unit: 'g' },
        ],
      },
      {
        category: '北欧发酵海鲜白黄油汁',
        items: [
          { name: '鲜活花蛤 / 白贝', amount: 300, unit: 'g', note: '吐沙洗净煮出极致海鲜鲜汤' },
          { name: '白葡萄酒（或干清酒）', amount: 60, unit: 'ml' },
          { name: '发酵酸味引子（德国酸菜汁 / 白味噌5g + 苹果醋8ml）', amount: 25, unit: 'ml', note: '家庭速成北欧乳酸发酵复合鲜酸' },
          { name: '红葱头细碎', amount: 20, unit: 'g' },
          { name: '冷冻无盐黄油（切小块保持冰硬）', amount: 65, unit: 'g', note: '法式白黄油汁乳化丝绒灵魂' },
          { name: '淡奶油', amount: 30, unit: 'ml', note: '稳定乳化防止新手油水分离' },
        ],
      },
      {
        category: '北欧林间点睛',
        items: [
          { name: '鲜莳萝（Dill）或小葱翡翠油', amount: 12, unit: 'ml' },
          { name: '三文鱼籽 / 橘子果肉粒（代替沙棘果酸爆珠）', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '高温炙黑锁甜',
        title: '整根大葱不剥外衣230°C猛烤至外壳炭黑，逼出蜜甜葱心',
        instruction:
          '大葱保留外层老衣洗净擦干，直接放在烤箱烤架（或燃气灶烤网）上，以230°C猛烤22-25分钟（中途翻面一次），直至最外两层葱皮完全焦黑炭化、用竹签插入中心毫无阻力。取出静置5分钟后，顺着纵切一刀轻松剥去炭黑外壳，露出里面如凝脂玉柱般水润甘甜、带着迷人木炭烟熏香的软糯葱心！切成6cm精致圆柱段。',
        heatLevel: '烤箱高温炙烤 · 230°C',
        durationMinutes: 25,
        visualCue: '外皮炭黑如炭，剥开瞬间蒸汽腾起，内芯淡黄碧绿、晶莹流蜜。',
        chefTip: '千万别心疼把外皮烤黑！那层焦黑葱衣正是天然的“蒸汽密封高压锅”，把全部糖分和烟熏味牢牢蒸进葱心里！',
      },
      {
        stepNumber: 2,
        phase: '萃煮蛤蜊发酵底汤',
        title: '白酒呛开蛤蜊取鲜汤，融入发酵酸汁浓缩出深邃鲜度',
        instruction:
          '小锅少许油炒软红葱头，倒入洗净的蛤蜊与60ml白葡萄酒加盖中大火焖2分钟至蛤蜊全部开口，立刻过滤取澄清鲜蛤蜊汤（约120ml，蛤蜊肉挑出留作摆盘）。将蛤蜊汤与发酵酸味引子（或酸菜原汁/苹果醋+白味噌）倒回锅中中火熬缩至约60ml浓郁底液。',
        heatLevel: '中火浓缩 · 100°C',
        durationMinutes: 8,
        visualCue: '汤液微浓呈淡金白，鲜甜中带着迷人的发酵微酸，闻起来像北欧海岸的风。',
        chefTip: '蛤蜊一开口就立刻离火滤汤，久煮蛤蜊肉会变橡皮且汤会发苦。',
      },
      {
        stepNumber: 3,
        phase: '丝绒白黄油乳化（Beurre Blanc）',
        title: '加少许奶油稳态，离火分批搅入冰黄油成丝绸奶汁',
        instruction:
          '浓缩底汤中加入30ml淡奶油微沸后立刻调至极小火（甚至离火控温在65°C左右）。将65g冰硬黄油分4次加入，每放两块就用手动打蛋器快速画圈搅打至完全乳化融合再放下一批，直至形成雪白微黄、泛着缎面光泽的浓稠白黄油海鲜汁，尝味微调盐与柠檬汁。',
        heatLevel: '极低温乳化 · 60°C-68°C',
        durationMinutes: 5,
        visualCue: '酱汁如融化的丝绸白巧克力般厚润顺滑，毫不油腻且绝不水油分离。',
        chefTip: '加入30ml淡奶油是米其林后厨防“断乳（油水分离）”的作弊神器，温度切忌再次煮沸！',
      },
      {
        stepNumber: 4,
        phase: '榛果黄油炙面与北欧装盘',
        title: '焦化黄油微煎葱心两面起焦边，倾注丝绒海鲜汁与翡翠油',
        instruction:
          '平底锅小火把20g黄油加热至起焦糖色泡泡散发浓郁坚果香，放入剥好的葱心段轻煎两面各45秒至表层微焦发亮。将葱心居中卧入深盘，旁衬数颗鲜嫩蛤蜊肉，大方倾入温热北欧发酵海鲜白黄油汁，点翠莳萝香草油与几粒晶莹三文鱼籽/鲜橙粒，撒片状海盐即成二星艺术品！',
        heatLevel: '小火焦化微煎 · 150°C',
        durationMinutes: 3,
        visualCue: '乳白浓汁托起焦金碧绿葱心，翠绿油珠与橙红鱼籽宛若北欧森林湖泊。',
        chefTip: '这道菜讲究“一口包含葱甜、海鲜鲜、发酵酸与鱼籽爆咸”，每一口都惊喜交织！',
      },
    ],
    homeAdaptation: {
      equipment: '家用烤箱（或空气炸锅200°C烤18分钟）+ 小奶锅，低成本在家体验人均2000元米其林二星味觉美学！',
      substitutions: [
        '没有北欧沙棘果，用“三文鱼籽”或“鲜柑橘果肉粒”点缀，爆汁果酸与海洋咸鲜同样无敌！',
        '大葱尽量挑选葱白粗壮如手腕的山东章丘大葱或超市法式韭葱（Leek）。',
      ],
      platingGuide: '强烈推荐用素雅温润的米白色或浅灰色手工深底汤盘，最能映衬白黄油与翡翠油滴的北欧极简质感。',
    },
    tags: ['米其林二星同款', '蔬菜封神', '北欧发酵美学', '极致Balance'],
  },
]

import { Dish } from '../types/culinary'

export const DISHES_S1_PART3: Dish[] = [
  {
    id: 's1-19',
    name: '客家龙虾泡饭（酿羊肚菌与青葱）',
    englishName: 'Hakka Stuffed Morel & Scallion Lobster Pao Fan',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 新加坡米其林二星主厨叶健楷（狮城黑马）入局名作',
    chefId: 'ye-jiankai',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 40,
    cookTimeMinutes: 35,
    baseServings: 2,
    image: '/images/dishes/s1-19-hakka-lobster.jpg',
    tagline: '安邦客家酿豆腐的米其林升维：把鲜带子与龙虾胶酿进羊肚菌和青葱，冲入琥珀龙虾浓汤泡饭',
    story:
      '来自马来西亚安邦、任职新加坡米其林二星 Saint Pierre 的“狮城黑马”叶健楷，在首轮入局战中将故乡记忆“客家酿豆腐”惊艳升维：以弹牙龙虾肉与北海道带子打成海鲜胶，精巧酿入名贵羊肚菌与翠绿大葱筒内，浸润在慢熬浓缩的琥珀龙虾壳浓汤中，佐以滚烫现撒金脆米泡饭，一路横扫杀入全国六强！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '把客家酿菜的灵魂嫁接到法式龙虾浓汤泡饭里，羊肚菌吸饱龙虾汤汁后咬下去爆汁弹牙，构思与执行都达到国际星厨水准！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '龙虾汤醇而不腥、鲜而不咸，脆米入汤的咔嚓声更是让整碗泡饭活了起来。',
      },
    ],
    ingredients: [
      {
        category: '客家海鲜酿料',
        items: [
          { name: '鲜活小青龙虾（约500g，虾肉切丁与打胶、虾壳熬汤）', amount: 500, unit: 'g' },
          { name: '新鲜带子肉（扇贝柱，剁茸增嫩甜）', amount: 80, unit: 'g' },
          { name: '干羊肚菌（温水泡发去沙剪去菌蒂）', amount: 8, unit: '朵' },
          { name: '粗大葱白（切4cm段掏空内芯做酿筒）', amount: 4, unit: '段' },
          { name: '蛋清 15g + 白胡椒 1g + 盐 2g + 玉米淀粉 6g', amount: 24, unit: 'g' },
        ],
      },
      {
        category: '琥珀龙虾汤与双态泡饭',
        items: [
          { name: '番茄切块 + 洋葱 + 胡萝卜 + 蒜瓣 + 姜片', amount: 150, unit: 'g' },
          { name: '白兰地（或花雕酒）', amount: 25, unit: 'ml' },
          { name: '清鸡汤或清水', amount: 800, unit: 'ml' },
          { name: '熟泰国香米饭', amount: 220, unit: 'g', note: '160g温热泡饭 + 60g高温炸成金黄脆米' },
          { name: '香葱花与香菜嫩叶', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '制海鲜酿胶',
        title: '龙虾钳肉与带子剁茸摔打上劲，精巧酿入羊肚菌与葱筒',
        instruction:
          '龙虾拆壳取肉，龙虾尾留大块微煎备用；龙虾钳肉与带子肉吸干水分剁成细腻海鲜胶，加入蛋清、盐、白胡椒与玉米淀粉顺同一方向摔打至粘稠起胶，装入裱花袋。将海鲜胶饱满挤入泡发洗净的羊肚菌腔与掏空的大葱白筒中，上蒸锅大火蒸5分钟定型熟透。',
        heatLevel: '大火蒸制 · 100°C',
        durationMinutes: 15,
        visualCue: '羊肚菌与葱筒饱满鼓胀，海鲜胶雪白弹嫩紧实不脱壳。',
        chefTip: '羊肚菌泡发的水沉淀后取上层清液加入龙虾汤里，菌香翻倍！',
      },
      {
        stepNumber: 2,
        phase: '熬浓稠琥珀龙虾汤',
        title: '重压炒香龙虾壳烹白兰地，慢滚压滤成金红鲜汤',
        instruction:
          '厚底锅放25ml油，中火将斩碎的龙虾头壳炒至干香焦红，用重勺压榨出浓郁虾膏；加入洋葱、胡萝卜、番茄块翻炒3分钟，烹25ml白兰地挥发酒气，冲入800ml开水与沉淀羊肚菌清液，大火熬煮20分钟后用细网大力压榨滤出约550ml极鲜橙红龙虾浓汤，调盐与极少许糖提鲜。',
        heatLevel: '中火煸壳 + 大火滚熬',
        durationMinutes: 25,
        visualCue: '汤色橙红油亮、香气直透肺腑，毫无海鲜腥味。',
        chefTip: '龙虾壳一定要炒到水分完全蒸发且发出焦香脆响再加水，鲜度才出得来！',
      },
      {
        stepNumber: 3,
        phase: '爆黄金脆米 + 微煎龙虾尾',
        title: '干米饭190°C秒爆金脆米，黄油微煎龙虾尾块至八分半熟',
        instruction:
          '60g烤干冷饭入190°C热油炸30秒至金黄浮起捞出吸油备用。平底锅融化一小块黄油，将龙虾尾大块煎30秒至表面橘红弹嫩离火。',
        heatLevel: '油炸 190°C + 快煎',
        durationMinutes: 4,
        visualCue: '脆米金黄酥松，龙虾肉弹牙透亮。',
        chefTip: '用空气炸锅200°C烤干米饭喷油炸脆也可免大锅油。',
      },
      {
        stepNumber: 4,
        phase: '堂冲泡饭滋滋呈献',
        title: '热饭、酿羊肚菌与龙虾肉入碗，冲入滚烫浓汤撒金脆米',
        instruction:
          '预热深瓷碗底铺160g热白米饭，优雅码上蒸好的海鲜酿羊肚菌、酿青葱段与嫩煎龙虾块，缓缓注入98°C滚烫龙虾浓汤，最后撒上葱花与一大把现炸黄金脆米，听见噼啪清响即刻享用！',
        heatLevel: '滚烫上桌',
        durationMinutes: 2,
        visualCue: '菌香、虾鲜、葱甜、脆米喀嚓，四重口感瞬间爆发。',
        chefTip: '脆米务必上桌前一秒才撒，保留最销魂的脆糯双重奏。',
      },
    ],
    homeAdaptation: {
      equipment: '家用蒸锅 + 汤锅即可完美还原新加坡二星主厨的客家泡饭。',
      substitutions: [
        '日常复刻可用“鲜活大罗氏虾/黑虎虾”替代小青龙，成本立减80%却依然极度鲜美！',
        '买不到干羊肚菌可用“新鲜香菇伞”或“苦瓜环/豆腐泡”还原经典客家酿菜。',
      ],
      platingGuide: '选暖白宽边浅汤碗，将酿羊肚菌对半斜切露出雪白海鲜切面，高级感满分。',
    },
    tags: ['新加坡米其林二星', '客家酿菜升维', '滋滋脆米泡饭', '第一季六强'],
  },
  {
    id: 's1-20',
    name: '九转大肠（小胖一雪前耻洁净版）',
    englishName: 'Redemption Shandong Nine-Turn Braised Pork Intestine',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 俞涛（九转大肠小胖）全网刷屏正名名场面',
    chefId: 'yu-tao',
    faction: '小厨',
    cuisine: '本帮菜',
    verdict: '经典名作',
    difficulty: '大师挑战',
    prepTimeMinutes: 50,
    cookTimeMinutes: 65,
    baseServings: 2,
    image: '/images/dishes/s1-20-jiuzhuan-intestine.jpg',
    tagline: '绝对不留“原味”！四遍彻底搓洗去腥，酸甜苦辣咸五味平衡的正统鲁菜名肴',
    story:
      '全网热梗主角俞涛重返《一饭封神》正面再战鲁菜四大名菜之首“九转大肠”。这一次他彻底抛弃侥幸，采用面粉白醋四遍深度洁净+双层套肠工艺，再以糖色微苦、米醋清酸、冰糖柔甜、白胡椒微辣、生抽醇咸层层煨透收成红宝石浓釉，甚至在评委Vicky动筷时主动陪吃一口，完成最热血干净的厨师正名局！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 2, tangy: 4, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '完全没有异味，洗得极其干净！而且肉桂、胡椒和糖醋的复合五味比例非常平衡，外弹内糯，真正做到了一雪前耻。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '敢在同一个舞台直面自己最大的标签并交出这么扎实干净的答卷，这份厨师的勇气值得所有掌声！',
      },
    ],
    ingredients: [
      {
        category: '主料与极致洁净',
        items: [
          { name: '鲜猪大肠（优选肥厚肠头与中段）', amount: 800, unit: 'g', note: '彻底翻面撕净淋巴与大半内油' },
          { name: '面粉 40g + 粗盐 20g + 白醋 30ml', amount: 90, unit: 'g', note: '分两次揉搓去黏液去腥' },
        ],
      },
      {
        category: '正宗鲁菜五味调和（酸甜苦辣咸）',
        items: [
          { name: '白砂糖（炒琥珀糖色取微焦苦韵 + 调味）', amount: 35, unit: 'g', note: '20g炒糖色 + 15g调味' },
          { name: '山东洛口米醋（或镇江香醋）', amount: 28, unit: 'ml' },
          { name: '头抽生抽 20ml + 绍兴花雕 25ml', amount: 45, unit: 'ml' },
          { name: '肉桂粉 1g + 砂仁粉 1g + 白胡椒粉 2.5g', amount: 4.5, unit: 'g', note: '正宗九转大肠三大灵魂香料粉！' },
          { name: '大葱姜蒜末 + 鲜香菜末', amount: 35, unit: 'g' },
          { name: '清高汤或开水', amount: 350, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '四遍深度洁净 + 卤煮脱腥',
        title: '翻面剥净淋巴，面粉醋盐揉搓四遍后套肠卤煮45分钟',
        instruction:
          '大肠冷水冲净后翻面，剪去全部白色淋巴结与多余厚肥油（保留薄薄一层肠脂最香）。加面粉、粗盐、白醋用力揉搓5分钟冲净，重复两次直至无滑腻异味。翻回正面，可将细肠套入粗肠内做成双层饱满“套肠”，冷水下锅加葱姜、花雕、花椒与两片白芷煮沸撇沫，转小火焖煮45分钟至筷子能轻松扎透，捞出切成2.5cm规整厚段。',
        heatLevel: '小火焖煮 · 95°C',
        durationMinutes: 50,
        visualCue: '肠段洁白微粉、饱满有弹性，闻起来只有清淡肉香毫无异味。',
        chefTip: '翻面必须剪掉黄白粒状淋巴！白芷是去除内脏腥味的天然克星。',
      },
      {
        stepNumber: 2,
        phase: '挂色微炸定型',
        title: '肠段裹薄老抽蜂蜜水，180°C油锅快炸45秒起红亮脆衣',
        instruction:
          '大肠段吸干水分，拌入半勺老抽与半勺蜂蜜上底色。油锅烧至180°C下肠段快炸45秒至表皮紧致红亮微微起泡立刻捞出控油（此步锁住形态，煨烧时绝不散开）。',
        heatLevel: '热油定型 · 180°C',
        durationMinutes: 2,
        visualCue: '肠段呈枣红色泽、边缘略微紧缩起皱。',
        chefTip: '炸的时间切勿超过1分钟，久炸大肠会变干硬像橡皮筋。',
      },
      {
        stepNumber: 3,
        phase: '炒微苦焦糖色 + 五味慢煨',
        title: '小火炒出琥珀微焦糖色，下高汤醋糖生抽小火收透',
        instruction:
          '锅留底油加20g白糖小火炒至深琥珀焦糖泡（刚好带出一丝高级微苦回甘，九转“苦”味来源！），立刻下葱姜蒜末爆香，沿锅边烹花雕酒、20ml米醋与20ml生抽，冲入350ml高汤与剩余15g白糖，倒入炸好的大肠段中小火加盖慢煨12分钟入味。',
        heatLevel: '中小火慢煨 · 98°C',
        durationMinutes: 14,
        visualCue: '红亮浓汁咕嘟翻滚，大肠彻底吸饱酸甜咸醇底味。',
        chefTip: '糖色炒至深琥珀大泡转为细密红泡的一瞬间加水，既出高级微苦又不发糊！',
      },
      {
        stepNumber: 4,
        phase: '三香粉收亮出锅',
        title: '大火收浓至挂釉，最后撒肉桂砂仁白胡椒粉与香菜末',
        instruction:
          '转大火不停晃锅收汁至红亮黏稠包裹每段大肠；关火前撒入灵魂三香粉（肉桂粉1g、砂仁粉1g、白胡椒粉2.5g）并沿锅边补8ml回头米醋激香，快速翻匀出锅整齐码盘，顶撒翠绿香菜末！',
        heatLevel: '大火收釉 · 110°C',
        durationMinutes: 3,
        visualCue: '红润照人如红玛瑙，入口先酸甜、再微辣、尾调一丝肉桂砂仁清香，肥而不腻！',
        chefTip: '肉桂粉和砂仁粉必须在最后30秒才放，久煮香气全失还会发苦！',
      },
    ],
    homeAdaptation: {
      equipment: '高压锅压18分钟可替代45分钟明火煮肠，省时又极度软糯！',
      substitutions: [
        '超市冷鲜柜可直接买“已清洗焯熟的精品卤猪大肠段”，省去最麻烦的洗肠步骤，直接从步骤2开始20分钟搞定！',
      ],
      platingGuide: '纯白圆瓷盘一圈圈同心圆整齐码放，顶缀鲜翠香菜末，经典国宴鲁菜范十足。',
    },
    tags: ['全网名场面正名', '正统鲁菜五味', '极度干净无异味', '下酒神菜'],
  },
  {
    id: 's1-21',
    name: '甲鱼冰淇淋（花雕胶原咸甜雪糕）',
    englishName: 'Avant-Garde Shaoxing Collagen Terrapin Gelato',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 九强黑马「摩登家常菜」震动全场入局作',
    chefId: 'modeng-jiachangcai',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '大师挑战',
    prepTimeMinutes: 30,
    cookTimeMinutes: 90,
    baseServings: 2,
    image: '/images/dishes/s1-21-turtle-icecream.jpg',
    tagline: '全季最大胆的暗黑分子脑洞！利用天然甲鱼裙边胶原替代明胶，做出醇厚花雕咸甜Gelato',
    story:
      '第一季九强选手“摩登家常菜”在入局战扔出一枚味觉核弹——把中国人滋补圣品炖甲鱼变成了甜品冰淇淋！其实原理极为科学：甲鱼裙边富含顶级天然胶原蛋白，浓缩澄清后毫无腥味且能赋予冰淇淋无与伦比的丝绒拉丝质地，再融入陈年花雕焦糖与微咸海盐，令评委一口惊呆！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 1, rich: 5 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '端上来我以为是黑暗料理，结果吃了一口完全颠覆认知！胶原蛋白让冰淇淋像天鹅绒一样绵密，花雕焦糖的咸甜尾韵简直太疯狂了！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '用天然动物胶原作为冰淇淋稳定剂非常聪明，去腥做得很干净，咸鲜与奶甜的临界点把握得极为大胆准确。',
      },
    ],
    ingredients: [
      {
        category: '无腥胶原清汤底（家用亦可用鸡爪/猪皮冻清汤平替）',
        items: [
          { name: '鲜甲鱼裙边与边角（或去骨花胶25g/老母鸡胶原高汤）', amount: 180, unit: 'g', note: '彻底去黄油与血膜' },
          { name: '十年花雕黄酒 + 鲜姜片 + 葱白', amount: 45, unit: 'ml' },
          { name: '纯净水', amount: 400, unit: 'ml' },
        ],
      },
      {
        category: '咸甜花雕 Gelato 基液',
        items: [
          { name: '全脂鲜牛奶', amount: 180, unit: 'ml' },
          { name: '35%动物淡奶油', amount: 160, unit: 'ml' },
          { name: '蛋黄', amount: 3, unit: '个' },
          { name: '细砂糖 + 转化糖浆（或蜂蜜）', amount: 55, unit: 'g', note: '细糖40g + 蜂蜜15g' },
          { name: '海盐（平衡咸鲜关键）', amount: 1.5, unit: 'g' },
          { name: '香草荚半根（柔和腥气）', amount: 0.5, unit: '根' },
        ],
      },
      {
        category: '花雕酱油焦糖淋汁',
        items: [
          { name: '黄砂糖 25g + 花雕酒 20ml + 淡奶油 25ml + 头抽 2滴', amount: 70, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '萃取零腥味琥珀胶原原液',
        title: '裙边焯水刮膜，加花雕姜片慢炖浓缩成80ml纯净胶原液',
        instruction:
          '甲鱼裙边（或泡发花胶）冷水下锅加姜葱料酒焯水3分钟，彻底刮去表面黏膜与所有黄色脂肪粒（去腥核心！）。加400ml清水、25ml花雕与几片老姜，隔水慢炖90分钟，过滤撇净所有浮油，大火再浓缩成80ml无色微金、放凉即凝冻的极纯胶原原液。',
        heatLevel: '隔水慢炖 90分钟',
        durationMinutes: 90,
        visualCue: '原液澄澈粘润，毫无腥味只有温润花雕清香。',
        chefTip: '家常零心理门槛平替：用25g优质干花胶（鱼胶）炖出胶原浓液，口感丝滑度100%还原且零腥气！',
      },
      {
        stepNumber: 2,
        phase: '熬制法式英式奶酱（Crème Anglaise）',
        title: '胶原原液融于热牛奶香草，82°C冲调蛋黄糊成丝绒基底',
        instruction:
          '牛奶、香草籽、海盐与80ml胶原原液小火加热至微沸离火。蛋黄加细糖与蜂蜜打发至发白，缓缓冲入热奶液边倒边搅，倒回小锅用极小火不停搅拌加热至82°C（木勺背挂厚膜，划指痕不流淌），立刻过细筛坐冰水彻底降温，拌入微打发的160ml淡奶油。',
        heatLevel: '极小火控温 · 82°C',
        durationMinutes: 12,
        visualCue: '奶酱丝绸般顺滑浓稠，散发花雕、香草与微咸鲜复合幽香。',
        chefTip: '超过85°C蛋黄会结块变蛋花汤，82°C离火坐冰水是丝绒冰淇淋的铁律！',
      },
      {
        stepNumber: 3,
        phase: '搅打冷冻成绵密 Gelato',
        title: '入冰淇淋机搅打25分钟（或手刮冷冻4小时）',
        instruction:
          '冷却透的基液倒入冰淇淋机搅打25分钟至绵密软雪糕状再冷冻定型2小时（家用无机器则装平盒冷冻，每45分钟取出用打蛋器搅打松散一次，重复3次即可获得极其绵密的胶原拉丝质感！）。',
        heatLevel: '冷冻定型 · -18°C',
        durationMinutes: 30,
        visualCue: '拉丝绵软如土耳其冰淇淋，全靠天然胶原支撑毫无冰渣。',
        chefTip: '天然胶原蛋白自带惊人的抗冰晶能力，融化速度极慢、入口糯滑！',
      },
      {
        stepNumber: 4,
        phase: '花雕微咸焦糖点睛装盘',
        title: '熬琥珀花雕酱油焦糖淋顶，插薄脆瓦片惊艳上桌',
        instruction:
          '25g糖小火化琥珀焦糖，离火冲入温热25ml淡奶油、20ml花雕与2滴头抽煮匀放凉。暗色冰镇石钵中挖出一枚饱满冰淇淋球，淋一缕花雕焦糖汁，撒两粒海盐片与酥脆焦糖薄片即成！',
        heatLevel: '冰镇呈现',
        durationMinutes: 5,
        visualCue: '象牙金球缀以琥珀酒釉，入口先是顶级海盐焦糖奶香，尾韵泛起花雕鲜醇！',
        chefTip: '切忌多放酱油，2滴头抽足矣，恰到好处引爆咸甜鲜 Umami！',
      },
    ],
    homeAdaptation: {
      equipment: '家用冰箱 + 手持打蛋器即可复刻；强烈推荐家庭新手用“泡发花胶/鱼胶片”平替甲鱼裙边，0腥味100%惊艳！',
      substitutions: [
        '花胶25g或食用吉利丁片6g + 10ml高汤替代甲鱼裙边，轻松体验同款“咸甜花雕焦糖米其林冰淇淋”！',
      ],
      platingGuide: '冰镇深黑小石钵垫干冰或碎冰碗，顶插一片焦糖薄脆片，逼格直接封神。',
    },
    tags: ['全季最炸裂脑洞', '天然胶原拉丝', '花雕咸甜冰淇淋', '第一季九强'],
  },
  {
    id: 's1-22',
    name: '女王鸡（海南文昌白切鸡创新版）',
    englishName: '“Queen’s Chicken” Poached Hainan Wenchang Chicken with Trio Condiments',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 「我不是女王」（日本 Choy Choy Kitchen）晋级16强名作',
    chefId: 'wo-bushi-nvwang',
    faction: '小厨',
    cuisine: '粤菜',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    baseServings: 2,
    image: '/images/dishes/s1-22-queen-chicken.jpg',
    tagline: '三提三浸85°C微火浸鸡法：皮爽如玻璃冻、骨髓带微粉红，三款手舂酱汁封神',
    story:
      '在日本主理 Choy Choy Kitchen 的女主厨“我不是女王”凭一道温柔至极的「女王鸡」杀入第一季16强。选用正宗海南文昌鸡，严格执行“三提三浸+冰火激脆”古法低温浸熟，令皮下凝出晶莹透亮的琥珀鸡油冻，搭配手剁沙姜葱油、青柠酸辣小米辣与特调陈年黑豉油三味蘸碟，极致还原南国白切鸡灵魂。',
    flavorProfile: { umami: 5, aroma: 5, spicy: 2, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '鸡皮爽脆得像海蜇一样，肉嫩得一咬爆汁，骨缝里还带着最完美的微微粉红，能把最见真章的白切鸡浸到这个火候，实至名归晋级！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '三款酱汁各有分工，特别是海南小青桔调出的酸辣酱非常提神，跟肥美鸡油完美平衡。',
      },
    ],
    ingredients: [
      {
        category: '主料与浸鸡汤底',
        items: [
          { name: '正宗海南文昌鸡（或清远走地三黄鸡，约1100g）', amount: 1100, unit: 'g', note: '选120天以上皮薄黄润母鸡' },
          { name: '香葱结 50g + 拍裂老姜 40g + 黄栀子 2颗（天然增金皮）', amount: 95, unit: 'g' },
          { name: '花雕酒 30ml + 盐 15g（入汤底码淡底味）', amount: 45, unit: 'g' },
          { name: '大盆冰水（冰块+饮用水）', amount: 2000, unit: 'ml', note: '激出爽脆水晶皮冻核心！' },
        ],
      },
      {
        category: '三款灵魂手舂蘸酱',
        items: [
          { name: '【沙姜葱油】沙姜末25g + 小葱白末30g + 热花生鸡油50ml + 盐2g', amount: 105, unit: 'g' },
          { name: '【青桔辣酱】小米辣碎15g + 蒜泥15g + 海南青桔汁20ml + 鸡汤15ml + 糖4g', amount: 70, unit: 'g' },
          { name: '【甜豉油】广式黑甜豉油（或老抽+头抽+冰糖熬匀）', amount: 30, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '三提三浸均衡内外温',
        title: '葱姜黄栀子水微沸，提鸡颈入锅浸10秒沥水重复三次',
        instruction:
          '大深汤锅加足量没过整鸡的清水，下葱结、老姜、拍裂黄栀子、花雕酒与15g盐大火煮沸5分钟出金黄底汤，调小火保持90°C微沸。提住鸡颈将整鸡缓缓浸入热汤10秒，提起倒出腹腔冷水；再浸10秒再提起沥水，重复三次使鸡腔内外温度彻底一致！',
        heatLevel: '微沸三提三浸 · 90°C',
        durationMinutes: 5,
        visualCue: '鸡皮瞬间收紧光滑、泛起天然淡淡金黄色。',
        chefTip: '三提三浸防止鸡腹内始终偏冷导致“外柴里生”，是广式海南鸡最高机密！',
      },
      {
        stepNumber: 2,
        phase: '85°C熄火慢焖浸熟',
        title: '整鸡完全沉入汤中，关极小火/熄火加盖闷浸22分钟',
        instruction:
          '整鸡彻底浸没在汤中，待水面刚冒极微细泡时立刻盖紧锅盖并熄火（若锅保温差则保持最小火维持82°C-85°C），安静焖浸22分钟。用竹签戳入鸡腿最厚处，无鲜红血水涌出（仅带淡粉肉汁）即达巅峰熟度！',
        heatLevel: '离火恒温焖浸 · 82°C-85°C',
        durationMinutes: 22,
        visualCue: '鸡身饱满完整零破皮，皮下油脂完整锁住未流失。',
        chefTip: '千万不要大火滚煮！沸水会把鸡肉纤维煮老变柴、鸡皮煮破！',
      },
      {
        stepNumber: 3,
        phase: '冰火骤冷凝水晶鸡冻',
        title: '立刻投入大盆冰水激镇12分钟，表皮刷醇香鸡油斩件',
        instruction:
          '迅速将烫鸡捞出整只浸入提前备好的满盆冰水中彻底冷镇12分钟（热胀冷缩令鸡皮骤然爽脆、皮下胶原瞬间凝成透亮果冻！）。捞出擦干水分，通体刷上一层撇出的原汤熟鸡油防风干发黑，利落斩件摆盘。',
        heatLevel: '冰水骤冷 · 2°C',
        durationMinutes: 12,
        visualCue: '切开横截面可见晶莹皮下水晶冻、肉质雪白滑嫩、骨髓微粉鲜香！',
        chefTip: '把浸鸡原汤盛一碗加两片冬瓜和鸡油煮丝苗米，顺手就是满分海南鸡饭！',
      },
      {
        stepNumber: 4,
        phase: '滚油激三酱同席呈现',
        title: '190°C热花生鸡油泼沙姜葱末，三味蘸碟随鸡上桌',
        instruction:
          '将50ml花生油混鸡油烧至微烟泼入沙姜葱白盐碗中激出暴烈岭南葱姜香；另两碟分别装好清爽酸辣的海南青桔辣酱与醇厚甜豉油，配几片清脆青瓜一同上桌！',
        heatLevel: '热油泼酱',
        durationMinutes: 3,
        visualCue: '金皮玉肉配三色鲜亮蘸碟，清爽、咸香、酸辣三种风味随心切换。',
        chefTip: '沙姜（山奈）绝不要用普通老姜替代！鲜沙姜特有的清冽木香才是海南鸡灵魂。',
      },
    ],
    homeAdaptation: {
      equipment: '家用大深汤锅 + 冰块即可一次成功，零油烟、夏秋宴客最受欢迎硬菜！',
      substitutions: [
        '一家两口吃不完整只鸡，直接用“2只带皮大鸡全腿（琵琶腿+大腿）”按相同方法浸15分钟，同样皮脆凝冻爆汁！',
      ],
      platingGuide: '素白长盘整齐码放鸡件如扇面，旁配三只同款精致白瓷小碟盛放三味蘸酱。',
    },
    tags: ['第1期16强晋级作', '水晶皮冻秘诀', '零油烟宴客菜', '一鸡配三酱'],
  },
  {
    id: 's1-23',
    name: '法式黄油鸡卷配川式鱼香汁',
    englishName: 'French Herb-Butter Chicken Ballotine with Sichuan Yu-Xiang Glaze',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 「爱卷才会赢」法川跨界入局16强名作',
    chefId: 'aijuan-caihuiying',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '入局晋级',
    difficulty: '进阶功底',
    prepTimeMinutes: 35,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-23-butter-chicken-roll.jpg',
    tagline: '法式鸡肉卷（Ballotine）外壳酥脆内芯爆汁黄油，撞上灵魂泡椒川式鱼香釉',
    story:
      '“爱卷才会赢”凭借极致的中西混血巧思成功杀入第一季16强：选用整块去骨带皮大鸡腿，内卷混合新鲜香草、蒜泥的法式复合黄油芯与菌菇，经低温定型再高温煎出金黄玻璃脆皮；打破法餐传统红酒汁套路，盘底大胆铺陈四川泡二荆条与保宁醋熬出的明亮酸甜微辣鱼香汁，一口爆油、酸甜解腻！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 4, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '法式黄油鸡卷最怕吃到后面太油腻，用四川鱼香汁的泡椒酸甜辣去切油脂，思路极佳，横截面圆润多汁非常专业！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '切开瞬间香草黄油香和川菜鱼香味一起冲上来，西餐外壳里藏着纯正的中国胃，太讨喜了！',
      },
    ],
    ingredients: [
      {
        category: '法式香草黄油鸡卷',
        items: [
          { name: '完整带皮去骨大鸡全腿', amount: 400, unit: 'g', note: '约2只，轻拍成均匀1cm厚大片' },
          { name: '软化无盐黄油（做香草黄油芯）', amount: 30, unit: 'g' },
          { name: '切碎欧芹 + 百里香 + 蒜末 + 柠檬皮屑', amount: 15, unit: 'g' },
          { name: '盐 3g + 黑胡椒碎 2g', amount: 5, unit: 'g' },
        ],
      },
      {
        category: '琥珀川式鱼香淋汁',
        items: [
          { name: '四川泡二荆条辣椒（去籽剁极细）', amount: 22, unit: 'g' },
          { name: '泡仔姜末 12g + 蒜末 12g + 葱白末 15g', amount: 40, unit: 'g' },
          { name: '白砂糖 18g + 保宁醋 18ml + 生抽 12ml', amount: 48, unit: 'g' },
          { name: '清鸡汤 80ml + 水淀粉 15ml', amount: 95, unit: 'ml' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '塑形冷冻香草黄油芯',
        title: '软化黄油拌香草蒜末卷成细柱，冷冻15分钟变硬便于卷入',
        instruction:
          '30g室温软化黄油加入欧芹碎、百里香、蒜末、柠檬皮屑与少许盐拌匀，用保鲜膜卷成两根直径1.5cm的香草黄油小柱，入冷冻室冻15分钟至坚硬。',
        heatLevel: '冷冻定型',
        durationMinutes: 15,
        visualCue: '黄油柱翠绿点缀、坚硬不软塌。',
        chefTip: '黄油芯必须冻硬再卷进鸡腿里，蒸定型时才会缓慢融化浸润鸡肉而不外泄！',
      },
      {
        stepNumber: 2,
        phase: '紧实卷制 + 低温蒸定型',
        title: '去骨鸡腿皮朝下包入黄油柱卷紧，78°C低温慢蒸20分钟',
        instruction:
          '去骨鸡腿肉面轻划浅刀并用刀背拍匀，撒盐与黑胡椒。鸡皮朝下铺在双层耐高温保鲜膜+锡纸上，在中央放一根冻硬香草黄油柱，连皮紧紧卷成扎实圆柱，像拧糖果般拧紧两端并扎牢。放入蒸锅保持中小火微汽（约80°C）慢蒸20分钟至中心熟透定型，取出拆膜用厨房纸彻底吸干鸡皮水分。',
        heatLevel: '中小火微汽蒸 · 80°C',
        durationMinutes: 20,
        visualCue: '鸡卷圆润笔直如完美法式火腿卷，弹性饱满。',
        chefTip: '蒸好后静置5分钟并吸干表面水分，再下锅煎皮绝不溅油且极速金脆！',
      },
      {
        stepNumber: 3,
        phase: '煎炙玻璃脆鸡皮',
        title: '平底锅少油中火慢煎四周至鸡皮琥珀酥脆，静置斜切',
        instruction:
          '平底锅放10ml油烧热，放入擦干的鸡卷中火不停滚动煎约4分钟，直至整圈鸡皮金黄焦脆起细泡散发浓郁烤鸡脂香，取出静置3分钟（锁住爆汁黄油肉汁）。',
        heatLevel: '中火滚煎脆皮 · 175°C',
        durationMinutes: 5,
        visualCue: '外皮如脆皮烧鸡般琥珀焦香，轻敲脆响。',
        chefTip: '煎完静置3分钟再下刀，切开时黄油肉汁柔润包裹肉纤而非一股脑流空。',
      },
      {
        stepNumber: 4,
        phase: '快炒亮红川式鱼香汁装盘',
        title: '小火炒出泡椒红油收浓鱼香汁，铺底立码厚切鸡卷',
        instruction:
          '另起小锅下15ml油，小火慢炒泡椒细末1分钟出亮红油，下泡姜蒜葱白炒香，倒入提前调匀的糖、醋、生抽与80ml鸡汤煮沸，淋水淀粉收成红亮浓稠的琥珀鱼香汁。温热浅盘中央先浇一轮红亮鱼香汁，放上斜切成3cm厚块的脆皮香草鸡卷，撒微绿嫩芽即成！',
        heatLevel: '小火炒红油 + 收浓汁',
        durationMinutes: 6,
        visualCue: '红亮鱼香镜面托起金脆切面圆润的鸡卷，香气复合诱人。',
        chefTip: '每一口蘸足盘底酸甜微辣鱼香汁，瞬间化解黄油厚重感，惊艳到拍桌子！',
      },
    ],
    homeAdaptation: {
      equipment: '家用蒸锅 + 平底锅即可零压力复刻米其林 Bistro 主菜！',
      substitutions: [
        '没有新鲜欧芹百里香，可用“中式小香葱末 + 少许蒜泥”拌入黄油，变成更接地气的葱香黄油鸡卷！',
      ],
      platingGuide: '纯白宽边浅盘，红亮鱼香汁画饱满圆底，两块斜切鸡卷错落立放露出迷人横截面。',
    },
    tags: ['法川跨界神作', '爆汁脆皮鸡卷', '酸甜鱼香解腻', '第1期16强'],
  },
  {
    id: 's1-24',
    name: '东海大墨鱼湘野脆爆',
    englishName: 'Hunan Wok-Blistered East China Sea Cuttlefish with Green Chili',
    season: 1,
    episode: '第1期 · 入局战',
    episodeDetail: '第一季 第1期 · 黑珍珠湘菜总厨龙宁（长沙小椒傲）代表作',
    chefId: 'long-ning',
    faction: '小厨',
    cuisine: '湘菜',
    verdict: '入局晋级',
    difficulty: '家庭易复刻',
    prepTimeMinutes: 20,
    cookTimeMinutes: 8,
    baseServings: 2,
    image: '/images/dishes/s1-24-xiang-squid.jpg',
    tagline: '黑珍珠一钻湘菜顶流绝技：麦穗花刀10秒飞水即卷，茶油猛火爆炒爽脆弹牙',
    story:
      '执掌新长福与上海湘翁的黑珍珠总厨龙宁（长沙小椒傲），用最见湘菜功底的猛火爆炒征服了首轮评委：精选厚身鲜甜东海大墨鱼，精刻细密麦穗花刀，沸水8秒快烫锁脆，再以湖南山茶油和猪油混合猛火逼香樟树港青椒、紫苏与蒜片，15秒急炒出锅，脆如象拔蚌、鲜辣滚烫直冲天灵盖！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 4, tangy: 1, rich: 3 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '大墨鱼炒老一秒就咬不动，但他的火候掐得丝毫不差，入口喀嚓脆嫩还爆出清甜汁水，紫苏和青椒香气把海鲜托得极鲜！',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '这股猛烈干净的湖湘锅气太上头了，高端海鲜遇上接地气湘菜猛火，爽快过瘾！',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '鲜活厚身东海大墨鱼（或鲜目鱼净身）', amount: 420, unit: 'g', note: '撕净黑膜与透明软膜，内侧刻细密斜十字麦穗花刀' },
          { name: '湖南樟树港青椒（或青二荆条/螺丝椒）', amount: 110, unit: 'g', note: '斜切滚刀块' },
          { name: '鲜红小米辣（斜切圈）', amount: 18, unit: 'g' },
          { name: '新鲜湖南紫苏叶（撕碎增山野奇香）', amount: 15, unit: 'g' },
        ],
      },
      {
        category: '湘味爆炒复合料',
        items: [
          { name: '湖南茶籽油 25ml + 熟猪油 15ml', amount: 40, unit: 'ml', note: '双油混合出极致湖湘锅气' },
          { name: '拍碎大蒜瓣 + 老姜丝 + 阳江豆豉 8g', amount: 40, unit: 'g' },
          { name: '高度米酒 / 花雕酒', amount: 15, unit: 'ml' },
          { name: '味极鲜生抽 15ml + 蚝油 8g + 极少许白胡椒与盐', amount: 26, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '撕双膜刻麦穗花刀',
        title: '彻底剥净墨鱼内侧薄韧筋膜，刻3mm细密交叉斜刀',
        instruction:
          '大墨鱼剥净外层黑皮及内侧一层极薄的透明硬膜（嚼不烂的元凶！），内侧朝上用45度斜刀每隔3mm切深至肉厚3/4（不切断），再垂直转90度直切细纹，最后分切成4×3cm块。',
        heatLevel: '精细刀工',
        durationMinutes: 10,
        visualCue: '花刀纹路深浅一致，下热水瞬间绽放如洁白麦穗卷。',
        chefTip: '一定要在墨鱼“内侧”划花刀，受热时才会自动向内卷成漂亮的麦穗卷！',
      },
      {
        stepNumber: 2,
        phase: '8秒滚水极速飞水定脆',
        title: '沸水加料酒姜片烫8秒微卷即捞，迅速沥干不留水',
        instruction:
          '宽水大火彻底滚沸，加姜片与少许料酒，倒入墨鱼块极速焯烫8-10秒，看见花刀刚一绽放卷曲立刻用大漏勺捞出彻底甩干水分（切忌久烫发韧！）。',
        heatLevel: '滚水急焯 · 100°C',
        durationMinutes: 1,
        visualCue: '墨鱼花洁白剔透、弹性十足，表面干爽不滴水。',
        chefTip: '这一步既去尽腥水防止炒菜出水成汤，又让入锅爆炒时间缩至15秒保持极致脆嫩！',
      },
      {
        stepNumber: 3,
        phase: '无油干煸虎皮青椒',
        title: '热锅不放油先干煸螺丝椒加少许盐，起焦虎皮盛出',
        instruction:
          '铁锅大火烧热不放油，下青椒块与1g盐用锅铲反复按压干煸1分30秒，逼出生辣水汽至表皮起焦香虎皮黑斑盛出备用。',
        heatLevel: '干锅大火煸香 · 210°C',
        durationMinutes: 2,
        visualCue: '青椒微软起焦斑、辣香清冽而不呛喉。',
        chefTip: '湘菜馆辣椒好吃的秘密就是“先干锅压盐煸出虎皮”！',
      },
      {
        stepNumber: 4,
        phase: '双油猛火15秒闪电爆炒',
        title: '猪油茶油爆蒜豉小米辣，墨鱼青椒紫苏回锅猛火呛酒出锅',
        instruction:
          '热锅下茶籽油与猪油烧至七成热，爆香蒜瓣、姜丝、豆豉与小米辣；瞬间开最大火倒入沥干的墨鱼花、虎皮青椒与新鲜紫苏叶，沿滚烫锅边呛入15ml米酒激起火焰锅气，快速烹入提前混合的生抽与蚝油，全程猛火翻抛15秒即刻起锅装盘！',
        heatLevel: '最大猛火急爆 · 230°C',
        durationMinutes: 1,
        visualCue: '雪白墨鱼花裹满翠绿青椒、紫苏与亮泽油光，盘底干爽无水，鲜脆辣香爆表！',
        chefTip: '从墨鱼下锅到盛盘绝对不超过20秒，趁滚烫吃那口脆甜堪比顶级海鲜刺身！',
      },
    ],
    homeAdaptation: {
      equipment: '家用熟铁锅开最大火，备齐调料再开火，10分钟搞定黑珍珠湘菜下饭神菜！',
      substitutions: [
        '买不到东海大墨鱼可用“鲜厚身大鱿鱼筒”或“鲜活鲜鲍鱼片”套用同一套湘野脆爆法则！',
      ],
      platingGuide: '用深灰粗陶深盘趁滚烫端上，紫苏奇香与猛火锅气直扑餐桌。',
    },
    tags: ['黑珍珠湘菜名作', '15秒闪电爆炒', '极致爽脆下饭', '第1期16强'],
  },
  {
    id: 's1-25',
    name: '北京豆汁三吃（酸面包/白酸汤/拔丝布丁）',
    englishName: 'Nomad Chef’s Beijing Douzhi Avant-Garde Trilogy',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「北京豆汁」地狱食材对决（游牧小厨 3:0 完胜！）',
    chefId: 'youmu-xiaochu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '对决胜出',
    difficulty: '大师挑战',
    prepTimeMinutes: 45,
    cookTimeMinutes: 35,
    baseServings: 2,
    image: '/images/dishes/s1-25-douzhi-trio.jpg',
    tagline: '3:0 零封法餐大厨的神级破局！用发酵烘焙、贵州白酸汤与焦糖果酸彻底驯服老北京豆汁',
    story:
      '面对全中国最具争议的“地狱盲盒”——老北京发酵绿豆汁，曾在法国米其林历练的“游牧小厨”赵耀没有掩盖它的酸香，而是顺势转化出三道惊为天人的作品：① 用豆汁代替酵种揉面炸出的「黄金甲酸面包」；② 借贵州凯里白酸汤与菌菇调和出清鲜温润的「菌菇豆汁清汤」；③ 融山楂沙棘果酸于豆汁奶冻、顶罩琥珀拔丝的「山楂豆汁布丁」，3:0全票完胜大厨！',
    flavorProfile: { umami: 4, aroma: 5, spicy: 1, tangy: 5, rich: 4 },
    judgeReviews: [
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '我本来对豆汁极其抗拒，但这三道让我吃得停不下来！面包带着欧包般的自然乳酸香，拔丝山楂布丁简直是神来之笔，3:0当之无愧！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '最难得的是三道菜都保留了豆汁的灵魂辨识度，却完全化去了令人不适的生馊气，这就是高明的转化。',
      },
    ],
    ingredients: [
      {
        category: '一吃：黄金甲豆汁酸面包球',
        items: [
          { name: '老北京生豆汁（或无糖酸奶+少许绿豆浆模拟）', amount: 110, unit: 'ml' },
          { name: '高筋面粉 160g + 干酵母 2.5g + 糖 12g + 盐 2g + 软化黄油 15g', amount: 192, unit: 'g' },
          { name: '帕玛森芝士碎（外裹酥香）', amount: 15, unit: 'g' },
        ],
      },
      {
        category: '二吃：凯里白酸汤菌菇豆汁汤',
        items: [
          { name: '鲜菌菇（白玉菇+松茸/香菇切片）', amount: 100, unit: 'g' },
          { name: '贵州米汤白酸汤（或稀释米醋+老姜汁）', amount: 80, unit: 'ml' },
          { name: '熟沸豆汁澄清液 60ml + 清鸡汤 220ml + 木姜子油 2滴', amount: 280, unit: 'ml' },
        ],
      },
      {
        category: '三吃：山楂沙棘拔丝豆汁布丁',
        items: [
          { name: '熟豆汁滤净细液 90ml + 淡奶油 110ml + 细砂糖 28g', amount: 228, unit: 'g' },
          { name: '山楂沙棘果泥（浓缩酸甜果酱）', amount: 40, unit: 'g' },
          { name: '吉利丁片（冰水泡软）', amount: 5, unit: 'g' },
          { name: '白砂糖（熬琥珀拉丝糖笼用）', amount: 30, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '三吃先行：山楂豆汁布丁凝冻',
        title: '熟豆汁融淡奶油与泡软吉利丁，冷藏成细腻果酸布丁',
        instruction:
          '90ml熟沸并过极细滤网的豆汁液加110ml淡奶油、28g白糖小火加热至60°C化糖，离火拌入挤干水分的5g吉利丁片彻底融化，倒入小瓷杯冷藏2小时凝固（急冻室30分钟速凝）。顶层铺一勺红艳酸甜的山楂沙棘果泥。',
        heatLevel: '微温融化 + 冷藏凝冻',
        durationMinutes: 35,
        visualCue: '布丁丝滑如杏仁豆腐，豆汁微酸被淡奶油和山楂果酸转化为高级酸奶酪味。',
        chefTip: '豆汁一定要先小火煮沸3分钟挥发尖锐生发酵气，再过滤使用，香气立刻变得温柔！',
      },
      {
        stepNumber: 2,
        phase: '一吃：豆汁酸面包球',
        title: '以温豆汁代水发面，搓圆快炸成外脆内松的酸种面包球',
        instruction:
          '将微温的110ml豆汁化开干酵母，加入高筋粉、糖、盐与黄油揉成光滑面团，温暖处发酵40分钟至两倍大。分割成30g小圆球醒10分钟，投入165°C油锅慢炸3分30秒至蓬松金黄酥脆（或烤箱200°C烤14分钟），趁热滚少许帕玛森芝士粉与海盐。',
        heatLevel: '温油慢炸 165°C / 烤箱 200°C',
        durationMinutes: 45,
        visualCue: '外皮金脆如黄金甲，撕开内部蓬松散发迷人天然酸种欧包香气。',
        chefTip: '豆汁天然乳酸菌简直是做酸种面包的绝佳搭档，高温烘焙后彻底无怪味只剩高级麦香！',
      },
      {
        stepNumber: 3,
        phase: '二吃：凯里白酸汤菌菇豆汁高汤',
        title: '鲜菌煸香冲白酸汤与豆汁清汤，点2滴木姜子油瞬间封神',
        instruction:
          '小锅少油将鲜菌菇片煸出浓郁焦香，注入220ml清鸡汤、80ml贵州白酸汤与60ml熟豆汁澄清液，小火滚煮5分钟调少许盐，关火点入2滴云南/贵州木姜子油即成一盏酸鲜通透的东方发酵清汤！',
        heatLevel: '中小火滚煮 · 98°C',
        durationMinutes: 8,
        visualCue: '汤色清亮泛金，木姜子柠檬清香完美统领菌鲜与发酵醇酸。',
        chefTip: '豆汁配贵州白酸汤是“以酸制酸、同频共振”的天才思路！',
      },
      {
        stepNumber: 4,
        phase: '拔丝收官三联呈席',
        title: '布丁顶饰琥珀焦糖拔丝鸟巢，三吃一字排开震撼上桌',
        instruction:
          '30g白糖加10ml水小火熬至琥珀焦糖，略降温2秒后用叉子挑起在涂油的铁勺背上快速甩绕出晶莹细密的焦糖丝鸟巢，轻放于山楂豆汁布丁之上。长黑盘依次排开酸面包球、菌菇白酸豆汁杯与拔丝豆汁布丁，完成3:0封神品鉴！',
        heatLevel: '焦糖拔丝 · 165°C',
        durationMinutes: 5,
        visualCue: '面包配热汤、拔丝甜品收口，彻底颠覆世人对老北京豆汁的认知。',
        chefTip: '吃的时候先撕开金脆酸面包蘸一口白酸菌菇豆汁汤，最后敲碎焦糖丝舀起山楂布丁！',
      },
    ],
    homeAdaptation: {
      equipment: '家用烤箱/小炸锅 + 小汤锅即可复刻这组让谢霆锋惊叹的创意品鉴三吃。',
      substitutions: [
        '外地买不到老北京豆汁，网购真空瓶装“尹三/磁器口生豆汁”或用“无糖老酸奶+熟绿豆沙清液”体验同款发酵风味逻辑。',
      ],
      platingGuide: '选修长深黑石板，按咸点→热汤→甜品从左至右排开，米其林 Tasting Menu 范拉满。',
    },
    tags: ['3:0零封大厨名局', '地狱食材神转化', '豆汁三吃', '第2期1V1'],
    duelId: 'duel-s1-douzhi',
  },
  {
    id: 's1-26',
    name: '豆汁金吉鱼配豆汁奶泡脆挞',
    englishName: 'Dry-Aged Kinki Fish with Douzhi Lemon Espuma & Tartlet',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「北京豆汁」对决（外籍法餐大厨 Lucas）',
    chefId: 'lucas-chef',
    faction: '大厨',
    cuisine: '创意融合',
    verdict: '经典名作',
    difficulty: '大师挑战',
    prepTimeMinutes: 35,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-26-douzhi-kinki.jpg',
    tagline: '外籍法餐星厨的惊艳跨文化翻译：以法式奶油柠檬奶泡温柔包裹老北京豆汁，衬顶级酥皮金吉鱼',
    story:
      '面对完全陌生的中华地狱发酵食材“老北京豆汁”，法餐大厨 Lucas 冷静地用欧洲酸奶油（Crème Fraîche）的味觉逻辑去拆解它：把豆汁与淡奶油、青柠乳化成轻盈雪白的法式豆汁泡沫，精准化解顶级深海金吉鱼丰腴饱满的油脂，一旁配炭烤豌豆松子仁与迷你豆汁脆挞，展现出极高的国际化法餐修养。',
    flavorProfile: { umami: 5, aroma: 4, spicy: 1, tangy: 4, rich: 5 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '一个外国厨师第一次接触北京豆汁，竟然敢拿它替代法式白葡萄酒和酸奶油来配金吉鱼，鱼皮煎得无可挑剔，奶泡极其柔和优雅！',
      },
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '金吉鱼肉嫩脂香，炭烤豌豆的清甜跟豆汁泡沫的微酸相得益彰，法餐底子非常扎实。',
      },
    ],
    ingredients: [
      {
        category: '主料：深海金吉鱼排',
        items: [
          { name: '鲜冷北海道金吉鱼（喜知次，或红甘鲷/三文鱼排）', amount: 280, unit: 'g', note: '带皮去骨分切2块厚排，表皮彻底风干' },
          { name: '海盐 3g + 葡萄籽油 15ml + 黄油 15g', amount: 33, unit: 'g' },
          { name: '鲜甜豌豆仁 60g + 烤松子仁 15g', amount: 75, unit: 'g' },
        ],
      },
      {
        category: '法式豆汁柠檬泡沫汁 & 迷你脆挞',
        items: [
          { name: '熟沸滤净北京豆汁清液', amount: 70, unit: 'ml' },
          { name: '35%动物淡奶油', amount: 110, unit: 'ml' },
          { name: '红葱头碎 15g + 干白葡萄酒 30ml + 冰黄油 20g', amount: 65, unit: 'g' },
          { name: '鲜黄柠檬汁 + 柠檬皮屑', amount: 8, unit: 'ml' },
          { name: '迷你咸味法式脆挞壳（或脆春卷小杯）', amount: 2, unit: '个' },
          { name: '三文鱼籽 / 鱼子酱（点缀脆挞）', amount: 10, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '制作法式豆汁轻盈泡沫',
        title: '白酒红葱缩汁融合熟豆汁与淡奶油，手持均质打出雪白奶泡',
        instruction:
          '小锅炒香红葱头碎，倒入30ml干白葡萄酒烧缩至1/3，加入70ml熟豆汁清液与110ml淡奶油小火微沸3分钟融合风味，滤去红葱头。离火加入20g冰黄油、柠檬汁与少许盐，用手持搅拌棒贴近液面高速打30秒，瞬间产生云朵般细腻绵密的乳白豆汁奶泡！',
        heatLevel: '微沸融合 + 高速打泡',
        durationMinutes: 10,
        visualCue: '泡沫洁白绵密宛若卡布奇诺奶盖，入口微酸甘润毫无生豆汁腥味。',
        chefTip: '取两勺未打泡前的浓郁豆汁奶油酱冷藏微稠，挤入迷你脆挞中缀以鱼籽即成开胃小挞！',
      },
      {
        stepNumber: 2,
        phase: '高火炭香炒豌豆松子',
        title: '大火快煎甜豌豆至表面微焦，拌入烤松子与柠檬皮屑',
        instruction:
          '平底锅少油大火将甜豌豆仁快煎90秒至豆皮出现焦香微黑斑点（炭烤香气），加1g海盐、烤松子仁与少许柠檬皮屑拌匀保温备用。',
        heatLevel: '大火快煎 · 200°C',
        durationMinutes: 3,
        visualCue: '豌豆碧绿微焦、脆甜爆汁。',
        chefTip: '甜豌豆不要水煮，大火干煎出的美拉德焦香最配浓郁深海鱼脂。',
      },
      {
        stepNumber: 3,
        phase: '法式重压脆皮煎金吉鱼',
        title: '鱼皮朝下重压慢煎3分钟至脆如薯片，淋焦化黄油润熟鱼肉',
        instruction:
          '金吉鱼排彻底吸干水分，鱼皮划2道浅口防卷曲，抹海盐。平底锅烧热15ml油，鱼皮朝下入锅并用锅铲轻轻压平30秒防翘起，中火慢煎3分钟至鱼皮通红极致酥脆；转小火放15g黄油，用汤勺不停把滚烫黄油浇淋鱼肉面45秒至鱼肉刚好离骨半透即起锅！',
        heatLevel: '中火脆皮煎 → 小火淋油',
        durationMinutes: 5,
        visualCue: '红皮薄脆如琉璃、鱼肉雪白如蒜瓣丰腴爆汁。',
        chefTip: '鱼皮占整个煎制时间的85%，鱼肉面仅靠热黄油浇淋余温润熟最嫩！',
      },
      {
        stepNumber: 4,
        phase: '星级法餐构图装盘',
        title: '甜豌豆松子垫底，卧脆皮金吉鱼，围舀豆汁云雾奶泡与迷你脆挞',
        instruction:
          '温热大白盘中央铺一勺炭香豌豆松子仁，稳放脆皮朝上的金吉鱼排，沿鱼身四周轻舀数勺雪白轻盈的豆汁柠檬奶泡，一侧优雅摆上点缀鱼籽的迷你豆汁脆挞即成！',
        heatLevel: '温热呈盘',
        durationMinutes: 2,
        visualCue: '珊瑚红鱼排、翠绿豌豆、雪白泡沫云雾与精致脆挞宛如巴黎星级主菜。',
        chefTip: '家里做即使完全不放豆汁、改用酸奶油/优格，这套“法式脆皮海鱼配柠檬奶泡”也是100分宴客神菜！',
      },
    ],
    homeAdaptation: {
      equipment: '一口厚底不粘锅 + 手持搅拌棒（或牛奶打泡器）即可完美还原法餐级泡沫酱汁！',
      substitutions: [
        '顶级金吉鱼昂贵，日常用“鲜红衫鱼排”、“东星斑排”或“带皮三文鱼排”完全通用！',
        '不适应豆汁者可用“无糖希腊酸奶 50g + 白葡萄酒 30ml”体验同款法式微酸海鲜泡沫。',
      ],
      platingGuide: '大留白法式纯白平盘，脆皮朝上绝不被奶泡淋湿，保持极致咔嚓酥度。',
    },
    tags: ['法式跨文化演绎', '酥皮海鱼技法', '云雾泡沫酱汁', '第2期1V1'],
    duelId: 'duel-s1-douzhi',
  },
  {
    id: 's1-27',
    name: '冲浪北部湾沙虫（川式酸汤竹荪鸽蛋）',
    englishName: 'Sichuan Golden Sour-Broth Poached Beibu Gulf Sandworm',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「广西沙虫」对决（首位米其林川菜女主厨曾怀君）',
    chefId: 'zeng-huaijun',
    faction: '大厨',
    cuisine: '川菜',
    verdict: '对决胜出',
    difficulty: '进阶功底',
    prepTimeMinutes: 25,
    cookTimeMinutes: 25,
    baseServings: 2,
    image: '/images/dishes/s1-27-surf-sandworm.jpg',
    tagline: '川菜女王的海洋神技：滚烫川式老坛酸汤三秒冲浪脆沙虫，吸汁竹荪与溏心鸽蛋锦上添花',
    story:
      '广西北部湾“海洋虫草”沙虫鲜甜极致却极其考验去沙与火候。首位米其林川菜女主厨曾怀君在1V1对决中巧妙借用川菜老坛酸菜鱼汤底灵感，慢熬出酸鲜明冽、微辣透亮的金汤，上桌瞬间用95°C滚烫金酸汤“冲浪”轻烫鲜沙虫段，5秒微卷脆爽如象拔蚌，辅以饱满竹荪与嫩滑蒸鸽蛋，鲜掉舌头！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 3, tangy: 5, rich: 3 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '沙虫洗得一粒沙都没有，滚汤一冲刚好五秒脆甜弹牙！酸汤酸得极其清雅通透，竹荪吸饱酸鲜汤汁太绝妙了。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '用“冲浪”的方式把广西海鲜和四川酸汤结合，不仅好吃还极富互动仪式感，彻底打消了对沙虫的恐惧！',
      },
    ],
    ingredients: [
      {
        category: '主料与配菜',
        items: [
          { name: '鲜活北部湾沙虫（摊主代为翻肠洗净去沙，或鲜海肠/象拔蚌替）', amount: 200, unit: 'g', note: '切4cm段，流水再次搓洗至零细沙' },
          { name: '干竹荪（淡盐水泡发剪去菌盖与菌裙尾）', amount: 6, unit: '根', note: '吸汁海绵绝配' },
          { name: '新鲜鸽子蛋（或鹌鹑蛋，微火蒸溏心）', amount: 4, unit: '枚' },
        ],
      },
      {
        category: '川式老坛金酸汤底',
        items: [
          { name: '四川老坛酸菜（切细丝）', amount: 80, unit: 'g' },
          { name: '泡仔姜丝 25g + 泡黄灯笼椒 20g + 蒜瓣 20g', amount: 65, unit: 'g' },
          { name: '熟猪油 20ml + 清鸡汤/鲫鱼浓汤 600ml', amount: 620, unit: 'ml' },
          { name: '鲜藤椒油 8ml + 白胡椒粉 2g + 葱花', amount: 15, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '沙虫彻底净沙 + 煮溏心鸽蛋',
        title: '流水轻揉洗净沙虫内壁，鸽子蛋冷水微煮4分30秒剥壳',
        instruction:
          '已翻肠的鲜沙虫用流动清水轻揉冲洗3遍，再泡入清水中轻晃沉淀确认碗底无一粒细沙，切4cm段吸干冰镇保脆。鸽子蛋冷水入锅微沸煮4分30秒立刻冰镇剥壳（蛋白晶莹半透明、蛋黄柔润溏心）。竹荪泡发焯水1分钟挤干水分。',
        heatLevel: '细致预处理',
        durationMinutes: 15,
        visualCue: '沙虫洁白微粉晶莹干净，鸽蛋宛若白玉珠。',
        chefTip: '买鲜沙虫一定让广西水产摊主用竹签翻肠清沙，回家复洗3遍就绝对零沙感！',
      },
      {
        stepNumber: 2,
        phase: '熬制透亮川味金酸汤',
        title: '猪油煸透老坛酸菜与泡黄椒，冲鲜汤滚煮10分钟滤净渣滓',
        instruction:
          '热锅下20ml猪油，中火把老坛酸菜丝、泡仔姜、蒜瓣与黄灯笼椒煸炒3分钟至彻底散发浓郁发酵酸香；冲入600ml滚烫高汤大火滚煮10分钟萃出明亮金汤，用细密漏勺滤除所有粗渣滓（仅留如琥珀般清亮的金汤），调少许盐与白胡椒粉，回锅烧至98°C剧烈滚沸。',
        heatLevel: '大火熬萃 · 100°C',
        durationMinutes: 14,
        visualCue: '金汤明艳清澈不浑浊，酸香鲜辣层次通透。',
        chefTip: '过滤掉酸菜渣能让这道“冲浪沙虫”一秒从江湖菜跃升米其林殿堂质感！',
      },
      {
        stepNumber: 3,
        phase: '竹荪吸汤 + 98°C堂冲沙虫',
        title: '温热深碗码竹荪鸽蛋与鲜沙虫，滚烫金汤一冲5秒即熟',
        instruction:
          '深瓷汤碗先用开水彻底烫热！碗底码入热汤烫透的竹荪与晶莹鸽子蛋，最上面铺上冰镇鲜脆的沙虫段，滴入几滴青藤椒油与嫩葱花。迅速从汤壶将98°C剧烈滚沸的金酸汤高冲淋在沙虫上，沙虫在5秒内瞬间雪白微卷脆嫩即刻开动！',
        heatLevel: '98°C滚汤堂冲5秒',
        durationMinutes: 1,
        visualCue: '雪白沙虫微卷浮于璀璨金汤中，咬下脆甜爆汁、酸爽无比！',
        chefTip: '沙虫万不可放锅里久煮！超过15秒就会缩成橡皮，堂冲5秒是唯一巅峰！',
      },
    ],
    homeAdaptation: {
      equipment: '家用汤锅 + 保温汤壶即可上演星级餐厅同款“冲浪堂灼”仪式感！',
      substitutions: [
        '内地不易买到鲜活广西沙虫时，直接用“鲜活胶东海肠”、“鲜切象拔蚌薄片”或“鲜活鲜鱿鱼薄片”完美平替！',
      ],
      platingGuide: '纯白宽口深瓷汤碗配透明玻璃分汤壶，当面高冲金汤的那一刻全场惊叹。',
    },
    tags: ['川菜女王名作', '5秒冲浪极致脆鲜', '老坛金酸汤', '第2期1V1'],
    duelId: 'duel-s1-sandworm',
  },
  {
    id: 's1-28',
    name: '法式煎沙虫墨鱼胶芦笋卷',
    englishName: 'Pan-Seared Sandworm, Cuttlefish Mousse & Asparagus Roll',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「广西沙虫」对决（化学系靓厨 郑紫欣）',
    chefId: 'huaxuexi-liangchu',
    faction: '小厨',
    cuisine: '创意融合',
    verdict: '评审盛赞',
    difficulty: '大师挑战',
    prepTimeMinutes: 35,
    cookTimeMinutes: 18,
    baseServings: 2,
    image: '/images/dishes/s1-28-sandworm-roll.jpg',
    tagline: '化学系港厨的视觉重构魔法：把沙虫隐于雪白墨鱼胶与翡翠芦笋芯中，法式焦化黄油煎香',
    story:
      '面对外形令不少食客望而却步的广西沙虫，“化学系靓厨”郑紫欣运用高明的法餐视觉心理学：将鲜甜脆爽的沙虫切细条与手打弹牙墨鱼胶、翠绿嫩芦笋层层包卷成精致海鲜圆柱，再借鉴法式经典名菜“香煎龙利鱼（Sole Meunière）”的焦化榛果黄油酸豆柠檬酱煎封提香，外金脆、内三重鲜脆弹嫩！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 3, rich: 4 },
    judgeReviews: [
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '非常聪明的去恐惧化处理！切开横截面就像宝石镶嵌一样漂亮，焦化黄油和柠檬酸豆把沙虫的海味衬托得无比高级优雅。',
      },
      {
        judge: '谢霆锋',
        dimension: '美食世界观与创意',
        comment:
          '化学系主厨每次都能精准拿捏食材的质地结构，脆芦笋、弹墨鱼胶、鲜沙虫三重口感在嘴里层层递进！',
      },
    ],
    ingredients: [
      {
        category: '三重质感海鲜卷',
        items: [
          { name: '鲜净沙虫（或鲜海肠/海虾仁替代）', amount: 140, unit: 'g', note: '剖开洗净吸干切长条' },
          { name: '鲜墨鱼胶（鲜墨鱼肉200g+肥膘25g+蛋清20g+盐2.5g打胶）', amount: 245, unit: 'g' },
          { name: '嫩绿细芦笋（焯水过冰保翠）', amount: 6, unit: '根' },
          { name: '极薄紫菜片或越南米纸（辅助定型，可选）', amount: 2, unit: '张' },
        ],
      },
      {
        category: '法式 Meunière 焦化黄油柠檬汁',
        items: [
          { name: '无盐发酵黄油', amount: 40, unit: 'g', note: '熬至榛果焦香色' },
          { name: '鲜黄柠檬汁', amount: 15, unit: 'ml' },
          { name: '法式腌酸豆（Capers，沥干切半）', amount: 10, unit: 'g' },
          { name: '欧芹叶细末', amount: 6, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '三层同心卷制蒸定型',
        title: '平铺墨鱼胶镶嵌沙虫条与翡翠芦笋，卷紧微蒸7分钟',
        instruction:
          '台面铺耐高温保鲜膜，均匀抹一层6mm厚弹牙墨鱼胶，居中整齐排入3根翠绿嫩芦笋与吸干的沙虫长条，借保鲜膜紧紧卷成直径3.5cm的圆润圆柱拧紧两头。入蒸锅中火微汽蒸7分钟定型熟透，拆膜吸干表面水汽。',
        heatLevel: '中火微汽蒸 · 95°C',
        durationMinutes: 12,
        visualCue: '海鲜卷洁白紧实弹手，绝不散裂。',
        chefTip: '墨鱼胶里加10%微小肥膘丁，蒸完不干柴且鲜香倍增！',
      },
      {
        stepNumber: 2,
        phase: '法式焦化黄油香煎',
        title: '轻扑极薄面粉煎至四面金脆，下黄油酸豆柠檬激出榛果香',
        instruction:
          '海鲜卷表面轻拍一层极薄低筋粉。平底锅少油中火将圆柱四面煎至金黄微脆（约2分30秒），盛出斜切3cm精致厚段露出绿白相间的横截面。锅内擦净下40g黄油中火加热至剧烈起泡并泛出迷人深金色榛果香气，立刻离火投入酸豆、欧芹末与15ml鲜柠檬汁瞬间起泡激香！',
        heatLevel: '中火焦化黄油 · 155°C',
        durationMinutes: 5,
        visualCue: '黄油呈明亮琥珀榛果色、散发强烈坚果焦香与清新柑橘酸香。',
        chefTip: '黄油一旦转浅琥珀闻到坚果香立刻离火挤柠檬汁，多留5秒就会变黑发苦！',
      },
      {
        stepNumber: 3,
        phase: '淋汁装盘',
        title: '温热盘立码海鲜宝石切段，绕淋滚烫焦化黄油柠檬酸豆汁',
        instruction:
          '将斜切好的沙虫墨鱼芦笋卷立放于温热暖白瓷盘，趁热绕圈淋上滚烫起泡的焦化黄油柠檬酸豆汁，现磨少许白胡椒即刻品尝！',
        heatLevel: '趁热上桌',
        durationMinutes: 2,
        visualCue: '金脆外圈、雪白墨鱼胶、翡翠芦笋芯，颜值与鲜味双巅峰。',
        chefTip: '即使完全不用沙虫、改包鲜甜大虾仁或干贝，这道法式海鲜卷依然是顶级西餐厅招牌主菜！',
      },
    ],
    homeAdaptation: {
      equipment: '家用蒸锅 + 平底锅即可轻松做出法式米其林级海鲜卷！',
      substitutions: [
        '墨鱼胶在菜市场海鲜摊或超市火锅丸料区可直接买到纯手工鲜墨鱼滑，省时又弹牙！',
      ],
      platingGuide: '选暖白宽边浅盘，三块高低错落立放，宛若法式高级珠宝展陈。',
    },
    tags: ['法式焦化黄油', '三重海鲜弹脆', '化学系美学', '第2期1V1'],
    duelId: 'duel-s1-sandworm',
  },
  {
    id: 's1-29',
    name: '熟醉法式盐池滩羊排',
    englishName: 'Jiangnan Huadiao-Drunken French-Cut Ningxia Lamb Chops',
    season: 1,
    episode: '第2期 · 对决战',
    episodeDetail: '第一季 第2期 · 1V1「宁夏滩羊」对决（江南星厨黄启云）',
    chefId: 'huang-qiyun',
    faction: '大厨',
    cuisine: '本帮菜',
    verdict: '评审盛赞',
    difficulty: '进阶功底',
    prepTimeMinutes: 120,
    cookTimeMinutes: 20,
    baseServings: 2,
    image: '/images/dishes/s1-29-drunken-lamb.jpg',
    tagline: '江南一坛十年花雕拥抱塞上盐池滩羊：粉嫩五分熟烤羊排邂逅甘醇话梅陈皮熟醉釉',
    story:
      '西北盐池滩羊向来以烤、手抓著称，第一季大厨黄启云在第2期1V1对决中另辟蹊径，把江浙名技法“花雕熟醉”大胆注入法式小羊排：先以十年陈酿花雕、话梅、陈皮与桂皮熬制秘制熟醉汁低温轻腌，再高火香煎至中心粉红五分熟，最后刷上浓缩花雕熟醉焦糖釉，羊脂甘香与微醺酒甜交织得不可思议！',
    flavorProfile: { umami: 5, aroma: 5, spicy: 1, tangy: 2, rich: 5 },
    judgeReviews: [
      {
        judge: '张勇（荣叔）',
        dimension: '食材本味与火候',
        comment:
          '把江南熟醉用到西北羊排上太有想法了！盐池滩羊本身就不膻，经过花雕和话梅陈皮的微醺点化，油脂入口简直像带着花香！',
      },
      {
        judge: '郑永麒（Vicky）',
        dimension: '调味平衡与完成度',
        comment:
          '羊排熟度控制得精准粉嫩，熟醉酱汁收浓后甜咸适中，彻底打破了地域菜系边界。',
      },
    ],
    ingredients: [
      {
        category: '主料',
        items: [
          { name: '宁夏盐池法式小羊肋排（约4根，带骨修净）', amount: 420, unit: 'g', note: '室温回温30分钟' },
          { name: '海盐 + 现磨黑胡椒 + 迷迭香 1枝', amount: 6, unit: 'g' },
        ],
      },
      {
        category: '江南十年花雕熟醉浓缩汁',
        items: [
          { name: '十年陈酿花雕黄酒', amount: 150, unit: 'ml' },
          { name: '头抽生抽 30ml + 冰糖 30g + 清水 80ml', amount: 140, unit: 'g' },
          { name: '广式九制话梅 4颗 + 陈皮 4g + 枸杞 8g + 八角 1颗 + 桂皮 2g', amount: 20, unit: 'g' },
          { name: '鲜柠檬片 2片 + 冰黄油 10g（最后乳化亮釉）', amount: 25, unit: 'g' },
        ],
      },
    ],
    steps: [
      {
        stepNumber: 1,
        phase: '熬制江南秘制熟醉汁',
        title: '香料话梅冰糖慢煮15分钟，冷却兑入花雕酒留醉香',
        instruction:
          '清水80ml加生抽、冰糖、话梅、陈皮、八角、桂皮小火煮12分钟出醇厚话梅甘香，滤出清汁自然放温后，兑入150ml十年花雕酒、枸杞与鲜柠檬片搅匀（花雕后放才留住浓郁微醺酯香！）。取一半熟醉汁冷藏腌渍羊排2小时；另一半小火熬缩成40ml浓稠熟醉糖釉留作最后挂釉。',
        heatLevel: '小火熬汁 + 冷藏轻醉',
        durationMinutes: 120,
        visualCue: '熟醉汁琥珀透亮、酒香果香交融扑鼻。',
        chefTip: '切忌把花雕酒直接下锅久煮，酒精与花香挥发完就只剩酸味了！',
      },
      {
        stepNumber: 2,
        phase: '高火锁汁香煎羊排',
        title: '擦干羊排高火煎焦油脂面，入200°C烤箱精准烤6分钟',
        instruction:
          '取出醉渍好的羊排用厨房纸彻底擦干表面水分（防止下锅变煮肉！），薄撒海盐黑胡椒。铸铁锅大火烧热放10ml油，先立着把羊排肥油边煎焦香逼出多余油脂，再两面各猛煎90秒至焦褐；放入预热200°C烤箱（加一枝迷迭香）烤5-6分钟至中心温度56°C（完美粉红五分熟）。',
        heatLevel: '猛火煎封 + 烤箱 200°C',
        durationMinutes: 9,
        visualCue: '羊排表皮金褐发亮，按压富有饱满弹性。',
        chefTip: '家无烤箱可用平底锅加盖最小火焖煎3分钟，静置5分钟同样粉嫩流汁！',
      },
      {
        stepNumber: 3,
        phase: '挂熟醉焦糖釉静置醒肉',
        title: '浓缩熟醉汁搅入冰黄油，滚刷羊排表层静置5分钟切盘',
        instruction:
          '将预留熬浓的40ml熟醉糖釉微热，离火拌入10g冰黄油乳化增亮。羊排出炉立刻通体刷满亮泽的熟醉黄油酒釉，在温热盘中静置醒肉5分钟锁住粉红汁水，沿骨缝利落分切交叉立盘，点缀醉枸杞与极细陈皮丝即成！',
        heatLevel: '刷釉醒肉',
        durationMinutes: 5,
        visualCue: '羊排切面呈诱人玫瑰粉红色，琥珀酒釉闪烁微光，入口嫩滑微醺零膻气！',
        chefTip: '多余的熟醉汁拿来泡熟虾、溏心蛋或毛豆，一汁多用简直宝藏！',
      },
    ],
    homeAdaptation: {
      equipment: '铸铁平底锅 + 家用烤箱（或空气炸锅195°C烤6分钟）即可完美复刻！',
      substitutions: [
        '买不到宁夏盐池滩羊，选用新西兰/澳洲法式小羊肋排一样嫩香不膻！',
      ],
      platingGuide: '深黑哑光平盘，两根法式羊排交叉立架成建筑三角感，底部画一抹琥珀花雕釉。',
    },
    tags: ['江南熟醉跨界', '五分熟粉嫩羊排', '零膻气微醺神作', '第2期1V1'],
    duelId: 'duel-s1-lamb',
  },
]

/* ============================================================
 * 全局配置 —— 尺度、生物学常量、行为阈值
 *
 * 尺度约定：1 世界单位 = 4 mm。
 *   蜂体、巢房、蜂箱之间保持真实比例（工蜂体长 13 mm ≈ 3.2 单位，
 *   巢房对边距 5.4 mm ≈ 1.35 单位），而采集距离做了压缩
 *   （真实工蜂可飞 3 km，此处压缩到 3–25 m），否则无法在一个画面内观察。
 *
 * 群势约定：模拟的是一个"核群/分蜂团"规模的小蜂群（300–700 只），
 *   而不是 3 万只的生产群，这样每一只蜜蜂都能被真正模拟和渲染。
 * ============================================================ */

// ---------- 尺度 ----------
export const U = 1;                 // 1 单位 = 4 mm
export const MM = 0.25;             // 1 毫米 = 0.25 单位
export const CM = 2.5;              // 1 厘米 = 2.5 单位
export const M = 250;               // 1 米 = 250 单位

// ---------- 蜂箱 / 巢脾 ----------
export const HIVE = {
  origin: [0, 62, 0],        // 蜂箱内部坐标原点（箱底中心）在世界中的位置
  interior: { x: 60, y: 40, z: 30 },  // 内腔尺寸（单位）
  wallT: 2.2,
  combCount: 3,
  combSpacing: 10,           // 巢脾中脊间距（含蜂路）
  combW: 54,                 // 巢脾宽
  combH: 34,                 // 巢脾高
  combTop: 38,               // 巢脾上沿（箱内 y）
  cellPitch: 1.35,           // 巢房对边距 ≈ 5.4 mm
  cellDepth: 2.9,            // 巢房深 ≈ 11.6 mm
  midribT: 0.35,
  entrance: { w: 22, h: 2.6, z: 0 }, // 巢门（z 由 interior.z/2 计算）
  landing: 26,               // 起落板长度
  standH: 62
};

// ---------- 世界 ----------
export const WORLD = {
  groundR: 4200,
  fogNear: 900,
  fogFar: 5200,
  foragingRange: [320, 2300],  // 蜜源距离范围（≈1.3 m – 9.2 m 折算后代表 300 m – 2 km）
  dcaCenter: [900, 900, -1400], // 雄蜂集结区（DCA）中心
  dcaRadius: 260
};

// ---------- 时间 ----------
export const TIME = {
  startDay: 118,         // 一年中的第几天（4 月下旬，春季繁殖期与油菜花期）
  startHour: 7.7,
  defaultSpeed: 10,      // 模拟分钟 / 真实秒
  visualSpeedCap: 6      // 蜜蜂运动最多按 6 倍速播放，再快也不至于糊成一片
};

// ---------- 蜂型（castes） ----------
export const CASTE = { QUEEN: 'queen', WORKER: 'worker', DRONE: 'drone' };

export const CASTE_INFO = {
  queen:  { cn: '蜂王',  sci: 'Apis mellifera ♀ (regina)', icon: '👑', bodyLen: 5.0 },
  worker: { cn: '工蜂',  sci: 'Apis mellifera ♀ (worker)', icon: '🐝', bodyLen: 3.2 },
  drone:  { cn: '雄蜂',  sci: 'Apis mellifera ♂ (drone)',  icon: '🪰', bodyLen: 4.0 }
};

// ---------- 发育（天，自产卵起算）----------
export const DEVELOPMENT = {
  worker: { egg: 3, larva: 9,   capped: 21 },   // 卵3天 → 幼虫6天 → 封盖12天
  queen:  { egg: 3, larva: 8.5, capped: 16 },   // 王台：卵3 → 幼虫5.5 → 封盖7.5
  drone:  { egg: 3, larva: 9.5, capped: 24 }    // 卵3 → 幼虫6.5 → 封盖14.5
};

// ---------- 日龄多态：工蜂随日龄更替职务 ----------
// 真实的蜂群不是按固定表分工，而是"日龄倾向 + 群体需求"共同决定，
// 这里给出倾向区间，实际分配在 colony.js 中按需求再做弹性调整。
export const AGE_TASKS = [
  { task: 'clean',    from: 0,  to: 3,   cn: '清理蜂', desc: '清理并抛光巢房，为蜂王产卵做准备' },
  { task: 'nurse',    from: 3,  to: 12,  cn: '哺育蜂', desc: '咽下腺分泌蜂王浆，饲喂幼虫与蜂王' },
  { task: 'attend',   from: 5,  to: 14,  cn: '侍从蜂', desc: '围绕蜂王，梳理、饲喂并传递蜂王信息素' },
  { task: 'build',    from: 12, to: 18,  cn: '造脾蜂', desc: '腹部蜡腺泌蜡，营造六角形巢房' },
  { task: 'receive',  from: 12, to: 18,  cn: '内勤蜂', desc: '接收采集蜂的花蜜，酿造并封盖成熟蜜' },
  { task: 'undertake',from: 14, to: 20,  cn: '清尸蜂', desc: '把死蜂与病虫尸体搬出巢外' },
  { task: 'fan',      from: 12, to: 20,  cn: '扇风蜂', desc: '振翅通风，控温控湿，蒸发蜜中水分' },
  { task: 'guard',    from: 18, to: 22,  cn: '守卫蜂', desc: '守在巢门辨识气味，驱赶盗蜂与天敌' },
  { task: 'forage',   from: 21, to: 999, cn: '采集蜂', desc: '外出采集花蜜、花粉、水和蜂胶' }
];

export const TASK_INFO = Object.fromEntries(AGE_TASKS.map(t => [t.task, t]));
Object.assign(TASK_INFO, {
  scout:   { task: 'scout',   cn: '侦察蜂', desc: '独立搜索新的蜜源与蜂巢地点' },
  queen:   { task: 'queen',   cn: '产卵',   desc: '巡视巢脾、测量巢房、逐房产卵' },
  drone:   { task: 'drone',   cn: '雄蜂',   desc: '不参与劳作，只在午后飞往集结区等待处女王' },
  idle:    { task: 'idle',    cn: '待命',   desc: '静止储备体力（蜂群中约 1/3 的蜜蜂随时处于休息状态）' },
  cluster: { task: 'cluster', cn: '结团',   desc: '低温时抱团震颤产热，维持蜂团核心温度' }
});

export const TASK_COLORS = {
  clean:    '#8fb0c9', nurse: '#7dd67d', attend: '#ff9ecd', build: '#f0d8a8',
  receive:  '#ffd76e', undertake: '#9d8ba0', fan: '#8fe0e8', guard: '#ff8a5c',
  forage:   '#f5a623', scout: '#ffe08a', idle: '#6e6152', cluster: '#a0c4ff'
};

// ---------- 生理与物质流（克 / 天）----------
export const PHYSIO = {
  honeyStomach: 0.05,       // 蜜囊容量 g（≈50 mg）
  pollenBasket: 0.018,      // 两侧花粉筐 g（≈18 mg）
  nectarToHoney: 0.36,      // 花蜜脱水成熟蜜的质量转化率
  honeyPerCell: 0.42,       // 一个封盖蜜房约 0.42 g
  pollenPerCell: 0.20,
  waxCostHoney: 0.085,      // 造一个巢房消耗的蜜（泌蜡耗蜜比 ≈ 7:1）
  // 一群蜂全年吃掉的蜜远多于人取走的。折算到每只每天：
  // 内勤蜂约 9 mg，采集蜂因飞行代谢极高（每小时烧掉约 10 mg 糖）可达 30 mg
  adultEat: 0.009,
  foragerEat: 0.030,
  // 一条工蜂幼虫一生总共吃掉约 140 mg 食物（其中花粉约 30 mg），
  // 分摊到 6 天的幼虫期
  larvaHoney: 0.020,        // 每条幼虫日耗蜜
  larvaPollen: 0.005,       // 每条幼虫日耗花粉（唯一的蛋白质来源）
  queenLarvaBoost: 3.2,     // 王台幼虫全程饲喂蜂王浆
  // 一条幼虫每天被探视上千次、累计受饲喂约 10 小时，
  // 而一只哺育蜂每天能投入的饲喂时间也就十来个小时 —— 折算下来约 1 : 1
  nursePerLarva: 0.9,
  // 真实蜂王的日产卵量约为群体数量的 4–5%（3 万只的群日产 1500 粒）。
  // 本模拟为核群规模，按同一比例折算并留出上浮空间。
  maxLayPerDay: 34,
  broodTempIdeal: 34.7,
  broodTempRange: [33.5, 36.0],
  forageMinTemp: 10.5,
  // 只有真正的严寒才会让全群停工抱团；十几度的凉爽天气里，
  // 蜜蜂照常在巢内育儿造脾，只是不出门而已
  clusterTemp: 8
};

// ---------- 寿命（成蜂日龄，天）----------
export const LIFESPAN = {
  workerSummer: [26, 42],
  workerWinter: [130, 200],
  drone: [30, 55],
  queen: [700, 1500]
};

// ---------- 舞蹈语言 ----------
export const DANCE = {
  roundMax: 520,          // 小于此距离跳圆圈舞（真实 ≈ 50–100 m）
  waggleBase: 0.55,       // 摇摆直线段基础时长 s
  wagglePerUnit: 0.0011,  // 每单位距离增加的时长（真实 ≈ 1 s / 1 km）
  angleNoise: 13 * Math.PI / 180,  // 舞者与跟随者的方向误差（真实约 ±13°）
  distNoise: 0.10,
  followRadius: 9,
  minProfitToDance: 0.34, // 低于此收益不跳舞（蜂群的经济学阈值）
  circuitsMax: 42
};

// ---------- 交尾 ----------
export const MATING = {
  virginFlightAgeMin: 6,      // 处女王首次婚飞日龄
  virginFlightAgeMax: 13,
  droneMatureAge: 12,         // 雄蜂性成熟日龄
  flightWindow: [13.0, 17.2], // 婚飞时段（下午）
  minTemp: 18,                // 婚飞的最低气温（低于此雄蜂根本不出巢）
  targetMates: 14,            // 目标交尾雄蜂数（真实 10–20 只）
  layDelay: 2.5,              // 交尾成功后开始产卵的间隔（天）
  foreignDrones: 34           // 集结区里来自其他蜂群的雄蜂数量
};

// ---------- 分蜂 ----------
export const SWARM = {
  popThreshold: 420,
  crowdingThreshold: 0.88,    // 蜂数 / 巢脾承载力，超过即"蜂多脾少"
  queenCellDays: 8,
  leaveFraction: 0.58
};

// ---------- 群体规模上限 ----------
export const LIMITS = {
  maxBees: 760,
  maxForeign: 40
};

// ---------- 花与季节 ----------
export const FLOWER_SPECIES = [
  { id: 'dandelion', cn: '蒲公英', color: '#ffd633', center: '#f2a300', petal: 'ray',
    bloom: [75, 165], nectar: 0.9, sugar: 0.36, pollen: 1.0, h: 20, headR: 3.6 },
  { id: 'clover',    cn: '白三叶', color: '#f6f2ea', center: '#e6dcc4', petal: 'ball',
    bloom: [130, 250], nectar: 1.25, sugar: 0.40, pollen: 0.55, h: 17, headR: 2.5 },
  { id: 'rape',      cn: '油菜',   color: '#ffe14d', center: '#f5c400', petal: 'cross',
    bloom: [85, 135], nectar: 1.5, sugar: 0.42, pollen: 1.35, h: 36, headR: 3.3 },
  { id: 'lavender',  cn: '薰衣草', color: '#a288d9', center: '#7c63b8', petal: 'spike',
    bloom: [165, 245], nectar: 1.1, sugar: 0.46, pollen: 0.4, h: 32, headR: 1.7 },
  { id: 'apple',     cn: '苹果花', color: '#ffe9ef', center: '#f7d774', petal: 'disc',
    bloom: [95, 125], nectar: 1.35, sugar: 0.30, pollen: 1.2, h: 13, headR: 3.6 },
  { id: 'sunflower', cn: '向日葵', color: '#ffc21f', center: '#6b4a1c', petal: 'ray',
    bloom: [190, 265], nectar: 0.85, sugar: 0.44, pollen: 1.6, h: 72, headR: 10.5 },
  { id: 'aster',     cn: '紫菀',   color: '#b48ce0', center: '#ffd24d', petal: 'ray',
    bloom: [235, 300], nectar: 0.75, sugar: 0.38, pollen: 0.8, h: 27, headR: 3.6 }
];

/** 草甸野花：不入模拟，只负责把草地点亮 */
export const WILD_SPECIES = [
  { id: 'daisy',      cn: '雏菊',   h: 21, headR: 3.3, bloom: [70, 300], count: 1100, patchy: .50 },
  { id: 'poppy',      cn: '虞美人', h: 34, headR: 5.2, bloom: [92, 225], count: 420,  patchy: .56 },
  { id: 'cornflower', cn: '矢车菊', h: 33, headR: 3.7, bloom: [98, 250], count: 520,  patchy: .55 }
];

export const SEASONS = [
  { id: 'spring', cn: '春', from: 60,  to: 151, badge: '' },
  { id: 'summer', cn: '夏', from: 152, to: 243, badge: 'summer' },
  { id: 'autumn', cn: '秋', from: 244, to: 334, badge: 'autumn' },
  { id: 'winter', cn: '冬', from: 335, to: 59,  badge: 'winter' }
];

export function seasonOf(dayOfYear) {
  const d = ((dayOfYear - 1) % 365 + 365) % 365 + 1;
  if (d >= 60 && d <= 151) return SEASONS[0];
  if (d >= 152 && d <= 243) return SEASONS[1];
  if (d >= 244 && d <= 334) return SEASONS[2];
  return SEASONS[3];
}

// ---------- 颜色 ----------
export const COLORS = {
  chitinDark: 0x241a10,     // 几丁质暗节
  chitinMid: 0x5b3a18,
  bandAmber: 0xd2932e,      // 腹部琥珀色环带
  bandLight: 0xe8b455,
  fuzzThorax: 0xb98f52,     // 胸部绒毛
  fuzzYoung: 0xe0c191,      // 新出房幼蜂的绒毛更浅更密
  eye: 0x14100c,
  wing: 0xdfe8f0,
  queenBody: 0xa8571a,
  droneBody: 0x4a3116,
  larva: 0xf6efe0,
  egg: 0xfbf7ee,
  waxNew: 0xe4cd9c,         // 新脾洁白
  waxOld: 0xc9a266,         // 老脾因蛹衣与蜂胶变深
  cappedBrood: 0xc9a06a,
  cappedHoney: 0xf5e6c0,
  nectar: 0xf0b64a,
  honey: 0xd98f1f,
  pollenColors: [0xf2c33d, 0xe08a2a, 0xd8d24a, 0xc46a2f, 0xefe0a0, 0x9fb83a]
};


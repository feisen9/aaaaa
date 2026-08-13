export type Category = "single" | "blend" | "drip";

export interface Product {
  id: string;
  name: string;
  en: string;
  category: Category;
  price: number;
  weight: string;
  origin: string;
  process: string;
  altitude: string;
  roast: number; // 1 浅 ~ 5 深
  notes: string[];
  desc: string;
  badge?: { text: string; tone: "ember" | "leaf" | "gold" };
  flavor: { label: string; value: number }[];
  brewTips: string[];
  image: string;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  single: "单品豆",
  blend: "意式拼配",
  drip: "挂耳咖啡",
};

export const ROAST_LABELS = ["", "极浅烘焙", "浅度烘焙", "中度烘焙", "中深烘焙", "深度烘焙"];

export const FREE_SHIPPING = 129;

export const PRODUCTS: Product[] = [
  {
    id: "yirgacheffe",
    name: "埃塞俄比亚 · 耶加雪菲 G1",
    en: "ETHIOPIA YIRGACHEFFE G1",
    category: "single",
    price: 88,
    weight: "200g / 袋",
    origin: "埃塞俄比亚 · 科契尔",
    process: "水洗处理",
    altitude: "1900 – 2200m",
    roast: 2,
    notes: ["柑橘", "佛手柑", "茉莉花"],
    desc: "来自咖啡发源地的高海拔水洗豆。入口是明亮的柑橘酸质，中段浮现佛手柑与茉莉花的香气，尾韵干净得像一杯冷萃柠檬茶。适合喜欢清爽花果调的你。",
    badge: { text: "招牌", tone: "ember" },
    flavor: [
      { label: "酸质", value: 5 },
      { label: "甜感", value: 3 },
      { label: "醇厚", value: 2 },
      { label: "余韵", value: 4 },
    ],
    brewTips: ["水温 91–93°C", "粉水比 1:15", "闷蒸 30 秒", "总萃取 2:00 左右"],
    image:
      "https://image.qwenlm.ai/generated-images/18b563f4-c61e-47a9-a1cf-642714883e56/_result.png",
  },
  {
    id: "huila-pink",
    name: "哥伦比亚 · 慧兰 粉波旁",
    en: "COLOMBIA HUILA PINK BOURBON",
    category: "single",
    price: 78,
    weight: "200g / 袋",
    origin: "哥伦比亚 · 慧兰省",
    process: "蜜处理",
    altitude: "1650 – 1850m",
    roast: 3,
    notes: ["红苹果", "焦糖", "榛果"],
    desc: "稀有粉波旁品种，蜜处理让果胶的甜感完整保留。红苹果般的圆润酸甜，裹着焦糖与榛果的尾韵，冷热皆宜，是日常手冲的安心之选。",
    badge: { text: "热卖", tone: "gold" },
    flavor: [
      { label: "酸质", value: 3 },
      { label: "甜感", value: 4 },
      { label: "醇厚", value: 3 },
      { label: "余韵", value: 3 },
    ],
    brewTips: ["水温 90–92°C", "粉水比 1:15", "闷蒸 30 秒", "中段缓慢注水"],
    image:
      "https://image.qwenlm.ai/generated-images/1b2b2881-10c8-4747-923e-37c8d92a9c81/_result.png",
  },
  {
    id: "kenya-aa",
    name: "肯尼亚 AA TOP · 涅里",
    en: "KENYA AA TOP NYERI",
    category: "single",
    price: 98,
    weight: "200g / 袋",
    origin: "肯尼亚 · 涅里产区",
    process: "水洗 K72",
    altitude: "1700 – 1900m",
    roast: 2,
    notes: ["黑加仑", "西柚", "黑糖"],
    desc: "经典 K72 双重水洗，SL28 品种带来标志性的黑加仑与西柚风味，酸质厚实有力，黑糖甜感在余韵中慢慢化开。每周限量 30 袋，售完即止。",
    badge: { text: "限量", tone: "leaf" },
    flavor: [
      { label: "酸质", value: 5 },
      { label: "甜感", value: 3 },
      { label: "醇厚", value: 3 },
      { label: "余韵", value: 4 },
    ],
    brewTips: ["水温 92–94°C", "粉水比 1:14", "闷蒸 35 秒", "适合稍快流速"],
    image:
      "https://image.qwenlm.ai/generated-images/655e283b-3416-4d6e-bd32-f9586938057e/_result.png",
  },
  {
    id: "midnight-blend",
    name: "午夜信使 · 意式拼配",
    en: "MIDNIGHT COURIER ESPRESSO",
    category: "blend",
    price: 68,
    weight: "250g / 袋",
    origin: "巴西 / 哥伦比亚 / 云南",
    process: "日晒 + 水洗",
    altitude: "—",
    roast: 5,
    notes: ["黑巧克力", "烤榛果", "麦芽"],
    desc: "为深夜与牛奶而生的拼配：巴西日晒提供醇厚body，哥伦比亚水洗稳住平衡，一小撮云南日晒点亮尾韵的麦芽甜。做拿铁不抢奶香，做美式不尖锐。",
    flavor: [
      { label: "酸质", value: 1 },
      { label: "甜感", value: 3 },
      { label: "醇厚", value: 5 },
      { label: "余韵", value: 4 },
    ],
    brewTips: ["意式粉量 18–20g", "萃取 25–30 秒", "液量 36–40g", "拿铁建议 60°C 牛奶"],
    image:
      "https://image.qwenlm.ai/generated-images/f21a90d1-a4bc-447d-b019-2e6ea6545e33/_result.png",
  },
  {
    id: "morning-drip",
    name: "晨光挂耳 · 综合装",
    en: "MORNING DRIP ASSORTED",
    category: "drip",
    price: 59,
    weight: "10 片 / 盒",
    origin: "当季精选拼配",
    process: "中烘焙 · 充氮保鲜",
    altitude: "—",
    roast: 3,
    notes: ["平衡", "顺滑", "红糖"],
    desc: "十片装的综合挂耳：五片花果调、五片坚果调，撕开即冲，办公室与差旅的体面备选。每片 10g 足量装，充氮锁鲜，风味在线 90 天。",
    badge: { text: "便捷", tone: "gold" },
    flavor: [
      { label: "酸质", value: 2 },
      { label: "甜感", value: 3 },
      { label: "醇厚", value: 3 },
      { label: "余韵", value: 3 },
    ],
    brewTips: ["水温 88–92°C", "分三次注水", "总水量 150–180ml", "萃取约 1:30"],
    image:
      "https://image.qwenlm.ai/generated-images/40e76a79-67f7-432d-8c87-c87d9240740a/_result.png",
  },
  {
    id: "yunnan-anaerobic",
    name: "云南 · 保山 厌氧日晒",
    en: "YUNNAN BAOSHAN ANAEROBIC",
    category: "single",
    price: 82,
    weight: "200g / 袋",
    origin: "中国 · 云南保山 潞江坝",
    process: "厌氧日晒 96h",
    altitude: "1200 – 1500m",
    roast: 3,
    notes: ["朗姆酒", "菠萝", "蜂蜜"],
    desc: "96 小时厌氧发酵带来的惊喜：朗姆酒般的成熟酒香开场，菠萝与热带果干层层展开，蜂蜜甜感收尾。国产精品豆的代表作，值得一试。",
    badge: { text: "新品", tone: "ember" },
    flavor: [
      { label: "酸质", value: 3 },
      { label: "甜感", value: 4 },
      { label: "醇厚", value: 3 },
      { label: "余韵", value: 4 },
    ],
    brewTips: ["水温 89–91°C", "粉水比 1:15", "闷蒸 30 秒", "稍降温饮用更甜"],
    image:
      "https://image.qwenlm.ai/generated-images/a4cd0324-066f-46b7-9b5b-ea3e64c6e96b/_result.png",
  },
];

export const HERO_IMAGE =
  "https://image.qwenlm.ai/generated-images/3313ca19-a2da-49ae-998a-c6d5e5c21c46/_result.png";

export const MARQUEE_ITEMS = [
  "耶加雪菲 · 佛手柑",
  "肯尼亚 AA · 黑加仑",
  "粉波旁 · 红苹果",
  "午夜信使 · 黑巧克力",
  "厌氧日晒 · 朗姆酒",
  "每周三新鲜烘焙",
  "满 ¥129 顺丰包邮",
  "48 小时内发货",
];

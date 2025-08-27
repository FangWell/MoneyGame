// 商品数据 - 以中国市场的真实商品和价格为基础
const products = [
  // 食物类 - 低中高档位
  {
    id: 1,
    name: "康师傅方便面",
    price: 4.5,
    image: "images/big-mac.jpg", // 使用替代图片
    category: "food",
  },
  {
    id: 2,
    name: "肯德基全家桶",
    price: 139,
    image: "images/big-mac.jpg", 
    category: "food",
  },
  {
    id: 3,
    name: "海底捞火锅套餐",
    price: 258,
    image: "images/lobster-dinner.jpg",
    category: "food",
  },
  {
    id: 4,
    name: "茅台飞天53度",
    price: 2899,
    image: "images/luxury-wine.jpg",
    category: "food",
  },
  
  // 日常用品类 - 低中高档位
  {
    id: 5,
    name: "优衣库T恤",
    price: 99,
    image: "images/flip-flops.jpg", // 使用替代图片
    category: "daily",
  },
  {
    id: 6,
    name: "IMAX电影票",
    price: 80,
    image: "images/movie-ticket.jpg",
    category: "daily",
  },
  {
    id: 7,
    name: "耐克Air Force 1",
    price: 899,
    image: "images/air-jordans.jpg",
    category: "daily",
  },
  {
    id: 8,
    name: "腾讯视频年度会员",
    price: 253,
    image: "images/year-of-netflix.jpg",
    category: "daily",
  },
  {
    id: 9,
    name: "SK-II护肤套装",
    price: 2680,
    image: "images/designer-handbag.jpg", // 使用替代图片
    category: "daily",
  },
  
  // 科技产品类 - 低中高档位
  {
    id: 10,
    name: "小米手环7",
    price: 249,
    image: "images/amazon-echo.jpg", // 使用替代图片
    category: "tech",
  },
  {
    id: 11,
    name: "苹果AirPods",
    price: 1099,
    image: "images/airpods.jpg",
    category: "tech",
  },
  {
    id: 12,
    name: "任天堂Switch",
    price: 2099,
    image: "images/gaming-console.jpg",
    category: "tech",
  },
  {
    id: 13,
    name: "华为Mate60 Pro",
    price: 6999,
    image: "images/smartphone.jpg",
    category: "tech",
  },
  {
    id: 14,
    name: "苹果MacBook Pro",
    price: 14999,
    image: "images/drone.jpg", // 使用替代图片
    category: "tech",
  },
  {
    id: 15,
    name: "大疆无人机Mavic 3",
    price: 13999,
    image: "images/drone.jpg",
    category: "tech",
  },
  
  // 交通工具类 - 低中高档位
  {
    id: 16,
    name: "小米电动滑板车",
    price: 1999,
    image: "images/bike.jpg", // 使用替代图片
    category: "vehicle",
  },
  {
    id: 17,
    name: "捷安特高端山地车",
    price: 12000,
    image: "images/bike.jpg",
    category: "vehicle",
  },
  {
    id: 18,
    name: "春风650NK摩托车",
    price: 46800,
    image: "images/jet-ski.jpg", // 使用替代图片
    category: "vehicle",
  },
  {
    id: 19,
    name: "比亚迪汉EV",
    price: 219800,
    image: "images/tesla.jpg", 
    category: "vehicle",
  },
  {
    id: 20,
    name: "保时捷911",
    price: 1458000,
    image: "images/ferrari.jpg",
    category: "vehicle",
  },
  {
    id: 21,
    name: "商务私人游艇",
    price: 15000000,
    image: "images/auto-rickshaw.jpg", // 使用替代图片
    category: "vehicle",
  },
  {
    id: 22,
    name: "湾流G650私人飞机",
    price: 450000000,
    image: "images/auto-rickshaw.jpg", // 使用替代图片
    category: "vehicle",
  },
  
  // 奢侈品类 - 低中高档位
  {
    id: 23,
    name: "LV Neverfull手袋",
    price: 14400,
    image: "images/designer-handbag.jpg",
    category: "luxury",
  },
  {
    id: 24,
    name: "卡地亚LOVE手镯",
    price: 45600,
    image: "images/diamond-ring.jpg", // 使用替代图片
    category: "luxury",
  },
  {
    id: 25,
    name: "劳力士日志型手表",
    price: 76500,
    image: "images/rolex.jpg",
    category: "luxury",
  },
  {
    id: 26,
    name: "1克拉钻石戒指",
    price: 120000,
    image: "images/diamond-ring.jpg",
    category: "luxury",
  },
  {
    id: 27,
    name: "爱马仕铂金包",
    price: 350000,
    image: "images/designer-handbag.jpg",
    category: "luxury",
  },
  {
    id: 28,
    name: "百达翡丽5711",
    price: 3500000,
    image: "images/rolex.jpg", // 使用替代图片
    category: "luxury",
  },
  
  // 资产投资类 - 低中高档位
  {
    id: 29,
    name: "北京三环内50平米房产",
    price: 10000000,
    image: "images/acre-of-farmland.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 30,
    name: "上海陆家嘴公寓",
    price: 30000000,
    image: "images/acre-of-farmland.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 31,
    name: "海南度假别墅",
    price: 50000000,
    image: "images/hot-tub.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 32,
    name: "小型连锁咖啡品牌",
    price: 100000000,
    image: "images/coca-cola-pack.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 33,
    name: "中型科技公司",
    price: 1000000000,
    image: "images/book.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 34,
    name: "中超足球俱乐部",
    price: 3000000000,
    image: "images/book.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 35,
    name: "国内电影制作公司",
    price: 8000000000,
    image: "images/book.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 36,
    name: "尖端科技研发机构",
    price: 30000000000,
    image: "images/book.jpg", // 使用替代图片
    category: "property",
  },
  {
    id: 37,
    name: "全球航空公司",
    price: 100000000000,
    image: "images/book.jpg", // 使用替代图片
    category: "property",
  }
];

export const categories = [
  {
    categoryId: 'c_oolong',
    categoryName: '烏龍茶',
    categoryDesc: '經典半發酵茶，隨發酵與烘焙程度不同，展現截然不同的茶香與焙火層次。',
    navLabel: '烏',
    bgColor: 'bg-[#fae3a3]',
    theme: 'light',
    products: [
      {
        id: 'p_honey_oolong',
        name: '蜜香烏龍',
        type: 'leaf',
        description: '經小綠葉蟬叮咬，散發天然蜜香。滑順入喉，尾韻回甘，深受年輕族群與女性喜愛。',
        variants: [
          { id: 'v_ho_4oz', weight: '四兩 (150g)', weightInCatty: 0.25, price: 700 },
          { id: 'v_ho_half', weight: '半斤 (300g)', weightInCatty: 0.5, price: 1300 },
          { id: 'v_ho_1ct', weight: '一斤 (600g)', weightInCatty: 1, price: 2400 },
          { id: 'v_ho_3ct', weight: '三斤', weightInCatty: 3, price: 7000 },
          { id: 'v_ho_5ct', weight: '五斤', weightInCatty: 5, price: 11000 },
        ],
        image: '/images/img_honey.png'
      },
      {
        id: 'p_qingxiang',
        name: '清香烏龍',
        type: 'leaf',
        description: '輕發酵、輕烘焙，保留茶葉最原始的高山清香，茶湯清透無負擔。',
        variants: [
          { id: 'v_qx_4oz', weight: '四兩 (150g)', weightInCatty: 0.25, price: 600 },
          { id: 'v_qx_half', weight: '半斤 (300g)', weightInCatty: 0.5, price: 1100 },
          { id: 'v_qx_1ct', weight: '一斤 (600g)', weightInCatty: 1, price: 2000 },
          { id: 'v_qx_3ct', weight: '三斤', weightInCatty: 3, price: 5800 },
          { id: 'v_qx_5ct', weight: '五斤', weightInCatty: 5, price: 9000 },
        ],
        image: '/images/img_qingxiang.png'
      },
      {
        id: 'p_peihuo',
        name: '培火烏龍',
        type: 'leaf',
        description: '經過慢火精心烘焙，茶湯呈琥珀色，帶有沉穩醇厚的熟果香與炭焙味。',
        variants: [
          { id: 'v_ph_4oz', weight: '四兩 (150g)', weightInCatty: 0.25, price: 650 },
          { id: 'v_ph_half', weight: '半斤 (300g)', weightInCatty: 0.5, price: 1200 },
          { id: 'v_ph_1ct', weight: '一斤 (600g)', weightInCatty: 1, price: 2200 },
          { id: 'v_ph_3ct', weight: '三斤', weightInCatty: 3, price: 6300 },
          { id: 'v_ph_5ct', weight: '五斤', weightInCatty: 5, price: 10000 },
        ],
        image: '/images/img_roasted.png'
      }
    ]
  },
  {
    categoryId: 'c_black',
    categoryName: '紅茶',
    categoryDesc: '全發酵茶種，茶湯紅潤透亮，風味醇厚甘甜。',
    navLabel: '紅',
    bgColor: 'bg-[#5c2a21]',
    theme: 'dark',
    products: [
      {
        id: 'p_ruby',
        name: '日月潭紅玉紅茶',
        type: 'leaf',
        description: '台灣特有品種台茶18號，具備天然肉桂香與淡雅薄荷香，極具盛名的台灣紅寶石。',
        variants: [
          { id: 'v_r_4oz', weight: '四兩 (150g)', weightInCatty: 0.25, price: 750 },
          { id: 'v_r_half', weight: '半斤 (300g)', weightInCatty: 0.5, price: 1400 },
          { id: 'v_r_1ct', weight: '一斤 (600g)', weightInCatty: 1, price: 2600 },
          { id: 'v_r_3ct', weight: '三斤', weightInCatty: 3, price: 7500 },
          { id: 'v_r_5ct', weight: '五斤', weightInCatty: 5, price: 12000 },
        ],
        image: '/images/img_ruby.png'
      },
      {
        id: 'p_assam_bag',
        name: '阿薩姆紅茶茶包',
        type: 'bag',
        description: '厚實醇香，麥芽香氣濃郁，適合單品或搭配鮮奶飲用，輕鬆享受好茶。',
        variants: [
          { id: 'v_a_bag_30', weight: '一盒 30 入', weightInCatty: 0, price: 450 }
        ],
        image: '/images/img_assam.png'
      }
    ]
  },
  {
    categoryId: 'c_aged',
    categoryName: '老茶',
    categoryDesc: '經過歲月沉澱封藏的珍寶，時間賦予了更深邃柔滑的口感。',
    navLabel: '老',
    bgColor: 'bg-[#1b1916]',
    theme: 'dark',
    products: [
      {
        id: 'p_aged_oolong',
        name: '精選老茶',
        type: 'leaf',
        description: '封存十年以上的頂級烏龍，歷經時光轉化，茶性溫潤，散發獨特的梅樟香。',
        variants: [
          { id: 'v_ag_4oz', weight: '四兩 (150g)', weightInCatty: 0.25, price: 1500 },
          { id: 'v_ag_half', weight: '半斤 (300g)', weightInCatty: 0.5, price: 2800 },
          { id: 'v_ag_1ct', weight: '一斤 (600g)', weightInCatty: 1, price: 5200 },
          { id: 'v_ag_3ct', weight: '三斤', weightInCatty: 3, price: 15000 },
          { id: 'v_ag_5ct', weight: '五斤', weightInCatty: 5, price: 24000 },
        ],
        image: '/images/img_aged.png'
      }
    ]
  },
  {
    categoryId: 'c_gift',
    categoryName: '茶禮盒',
    categoryDesc: '精緻包裝呈現心意，為重要節日或商務贈禮的最佳選擇。',
    navLabel: '禮',
    bgColor: 'bg-[#f4efe6]',
    theme: 'light',
    products: [
      {
        id: 'p_gift_box',
        name: '丘山經典雙罐禮盒',
        type: 'gift', // type 'gift' means it doesn't count towards the 5-catty free shipping promotion unless specified otherwise. However, since they might order a gift box expecting shipping rules to apply differently, right now 'gift' ensures weightInCatty is not counted recursively for free bags.
        description: '內含清香烏龍與紅玉紅茶各一罐 (各150g)，附贈精美品牌專屬提袋與提盒。',
        variants: [
          { id: 'v_gb_1', weight: '經典雙罐組', weightInCatty: 0, price: 1800 }
        ],
        image: '/images/img_giftbox.png'
      }
    ]
  }
];

export const GIFT_BAG_PRICE = 50;
export const SHIPPING_FEE = 100;

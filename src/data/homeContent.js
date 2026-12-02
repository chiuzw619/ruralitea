// 首頁所有文字都在這個檔案。改文案只需要改這裡，不用動版面程式。
// 標註「待確認」的地方是草稿，請依實際情況修改。

export const brand = {
  name: '丘山茗坊',
  latin: 'RuraliTea',
  place: '南投鹿谷',
  facebook: 'https://www.facebook.com/RuraliTea',
  instagram: 'ruralitea', // IG 帳號名稱（不含 @ 和網址）
  messenger: 'RuraliTea', // Facebook 粉專的用戶名稱，用來開啟 Messenger
}

export const hero = {
  eyebrow: '南投鹿谷 · 麒麟潭畔',
  title: ['山水為家，', '歲月為茶。'],
  lede: ['一潭山水，半世茶香。', '一家人，守著一方土地；', '六十載春秋，伴著山霧起落。', '一甲子的光陰，凝於一盞烏龍茶。'],
  cta: '往下，慢慢看',
  verse: '少無適俗韻　性本愛丘山',
  verseSource: '陶淵明〈歸園田居〉',
}

// 首頁第二屏：一句話帶出品牌故事（eyebrow 留空就不顯示）
export const intro = {
  eyebrow: '',
  title: ['半生識茶，', '以歲月藏香。'],
  note: [
    '在茶鄉長大，與茶相伴半生。',
    '從一片茶葉，到一盞陳年茶湯，',
    '這些年，有些茶賣了；有些茶，我們選擇留下，',
    '交給時間，慢慢成就它的滋味。',
  ],
}

// 每款茶底下的詢問按鈕
// template 裡的 {item} 會換成茶名（阿薩姆會加上茶葉或茶包），{price} 會換成售價
export const inquiry = {
  template: '你好，我想詢問「{item}」{price}。',
  ig: 'IG 私訊詢問',
  messenger: 'Facebook 私訊',
  hint: '點 IG 會先幫你複製詢問內容，到對話框貼上即可；Facebook 私訊會直接帶好。',
  copied: '已複製詢問內容，到 IG 對話框貼上即可',
}

// 包裝與計價方式
export const selling = {
  unit: '半斤',
  pack: '四兩一包，兩包為半斤',
  labels: { price: '商品售價', pack: '包裝規格' }, // 每款茶規格表最後兩列的欄位名稱
  // 包裝的圖示：一個小茶袋代表一包四兩；unit 是販售單位，會以深色標示
  packs: [
    { label: '四兩', grams: '150g', count: 1 },
    { label: '半斤', grams: '300g', count: 2, unit: true },
    { label: '一斤', grams: '600g', count: 4 },
  ],
  ask: '歡迎詢問',
}

// price 一律是「半斤」的售價（= 每斤價格 ÷ 2）；沒有 price 的會顯示「歡迎詢問」
// look.liquor 是畫面上那一輪「茶色的日」的顏色，改文案時不用動
export const teas = [
  {
    id: 'aged30', no: '壹', name: '三十年老茶', kind: '老茶', roman: 'Aged Tea · 30 Years',
    hook: '三十年前封存的茶，等的是今天這一泡。',
    desc: '存放三十年的老茶。火氣退盡，茶湯醇厚溫潤，喝得到時間。', // 待確認
    specs: [['陳放年份', '三十年'], ['茶品類型', '陳年老茶'], ['風味', '陳香　醇厚　溫潤']], // 待確認：風味
    price: 3000, // 每斤 6,000
    look: { liquor: '#5E220A' },
  },
  {
    id: 'aged20', no: '貳', name: '二十年老茶', kind: '老茶', roman: 'Aged Tea · 20 Years',
    hook: '剛好的年紀，老茶的入門。',
    desc: '存放二十年的老茶。保有茶的甜，也多了陳放後的圓潤。', // 待確認
    specs: [['陳放年份', '二十年'], ['茶品類型', '陳年老茶'], ['風味', '陳香　甘甜　圓潤']], // 待確認：風味
    price: 1500, // 每斤 3,000
    look: { liquor: '#8A3A10' },
  },
  {
    id: 'lishan', no: '參', name: '梨山烏龍', kind: '清香', roman: 'Lishan Oolong',
    hook: '高山孕育，清香甘韻。',
    desc: '來自梨山高海拔茶區，茶湯細緻清甜，帶有淡雅花果香。',
    specs: [['茶葉產地', '梨山'], ['茶品類型', '清香型烏龍茶']],
    price: 1750, // 每斤 3,500
    look: { liquor: '#D2CD5A' },
  },
  {
    id: 'shanlinxi', no: '肆', name: '杉林溪烏龍', kind: '清香', roman: 'Shanlinxi Oolong',
    hook: '雲霧裡長大的茶。',
    desc: '杉林溪茶區的清香烏龍。清爽、乾淨，帶山林的氣息。', // 待確認
    specs: [['茶葉產地', '杉林溪'], ['茶品類型', '清香型烏龍茶']],
    price: 1250, // 每斤 2,500
    look: { liquor: '#BFC457' },
  },
  {
    id: 'dongding', no: '伍', name: '凍頂烏龍', kind: '焙火蜜香', roman: 'Dongding Oolong',
    hook: '鹿谷在地的味道。',
    desc: '凍頂的焙火蜜香烏龍。焙火帶出熟香，尾韻有蜜甜。', // 待確認
    specs: [['茶葉產地', '凍頂'], ['茶品類型', '焙火蜜香型烏龍茶']],
    price: 750, // 每斤 1,500
    look: { liquor: '#C9801A' },
  },
  {
    id: 'assam', no: '陸', name: '阿薩姆紅茶', kind: '紅茶', roman: 'Assam Black Tea',
    hook: '每天都能喝的那一杯。',
    desc: '全發酵的阿薩姆紅茶，茶味厚實。單喝或加鮮奶都好。', // 待確認
    specs: [['茶品類型', '阿薩姆紅茶'], ['商品型態', '茶葉、茶包']],
    price: null, // 待補：茶葉的半斤售價
    forms: { leaf: '茶葉', bag: '茶包' }, // 這款同時有茶葉與茶包
    // 茶包的售價與包裝（選「茶包」時顯示）
    bag: { unit: '盒', price: 350, pack: '30 入／盒', menuUnit: '茶包一盒', box: true },
    bagNote: '茶包：一包一杯，辦公室、外出都方便。',
    look: { liquor: '#9E2A12' },
  },
]

// 茶單：寫在一張紙上的樣子，像舊時的藥單
export const menu = {
  shop: '丘山茗坊',
  title: '茶單',
  lede: '茶葉四兩一包，以半斤為單位販售，紙上為半斤售價；茶包一盒三十入。點任一味可看詳細。',
  closing: '右六味，以滾水沖之，不拘時候，慢飲。', // 仿藥單的結語，可自行改寫
  sign: '鹿谷麒麟潭畔　丘山謹具',
  stamp: '丘山',
  ask: '價洽',
  leafAsk: '茶葉價洽',
}

// lede 與 closing：每個項目是一段，段內用 \n 換行；beats 的 body 每個項目是一段
export const story = {
  eyebrow: '關於丘山',
  title: ['六十載春秋，', '一家人的茶緣。'],
  lede: [
    '我們生性愛山、愛林，也愛山間的那份寧靜。\n不追逐世間的繁華，只願守著自己喜愛的生活。',
    '因山而居，因茶而生，\n於是有了「丘山」。',
  ],
  beats: [
    {
      no: '壹', title: '世居鹿谷，長於茶香',
      body: [
        '邱家扎根鹿谷，已逾百年。山林承載著一家人世代的記憶，也孕育了我們與茶的緣分。',
        '父親自幼看著長輩採茶、製茶，山間的晨霧、焙茶的香氣，是童年最熟悉的記憶。',
        '茶，不只是一門生計，更是世代相伴的日常。',
      ],
    },
    {
      no: '貳', title: '半生為茶，親歷其道',
      body: [
        '從青年時期開始，種茶、製茶、賣茶，便成了父親大半輩子的日常。',
        '從枝頭的一片鮮葉，到杯中的一盞茶湯，每一道工序，都曾親手走過。',
        '後來，母親接手茶葉的買賣，夫妻二人以各自的方式，共同守著這份與茶相伴的生活。',
      ],
    },
    {
      no: '參', title: '半生識茶，擇茶而藏',
      body: [
        '父親熟悉茶的來處與工藝，母親則在多年經營中，累積了對茶的眼光與體會。',
        '經手的茶多了，走過的歲月長了，對於什麼是好茶，心中自有一把尺。',
        '如今，我們只將真正值得的茶，留給歲月，也留給愛茶的人。',
      ],
    },
    {
      no: '肆', title: '茶香未盡，故事延續',
      body: [
        '六十多年的光陰，沉澱的是父母親對茶的理解，也是我們一家人共同的記憶。',
        '如今，由我們這一代接續這份心意，讓父母親悉心挑選、珍藏的茶，走出山林，來到您的茶席。',
      ],
    },
  ],
  closing: '山水依舊，茶香如故。\n丘山的故事，仍在繼續。',
  // 圓窗裡的三張麒麟潭：往下讀時依序出現
  photos: [
    { src: '/photos/lake-day.jpg', label: '白日', alt: '白天的麒麟潭，遠處是環繞的山' },
    { src: '/photos/lake-sunset.jpg', label: '夕照', alt: '夕陽落在麒麟潭的水面上' },
    { src: '/photos/lake-dusk.jpg', label: '晚霞', alt: '晚霞染紅的麒麟潭' },
  ],
  photoCaption: '麒麟潭',
}

export const brew = {
  eyebrow: '怎麼泡',
  title: '沒有茶具，也能好好喝茶。',
  photos: [
    { src: '/photos/tea-cup.jpg', alt: '白瓷杯裡的茶湯與紅泥壺' },
    { src: '/photos/tea-leaves.jpg', alt: '竹盤上的茶葉與一杯茶湯' },
    { src: '/photos/tea-dried.jpg', alt: '茶葉的近照' },
  ],
  ways: [
    { icon: 'cold', title: '冷泡', spec: '茶葉 6g · 冷水 600ml · 冷藏 6–8 小時', body: '睡前丟進水壺，隔天帶出門。清香烏龍最適合。' },
    { icon: 'mug', title: '馬克杯', spec: '茶葉 3g · 熱水 300ml · 3 分鐘', body: '辦公室就能泡。用濾網或茶包，時間到拿起來。' },
    { icon: 'gaiwan', title: '蓋杯／茶壺', spec: '茶葉 5g · 熱水 100ml · 每泡 40–60 秒', body: '想認真喝的時候。同一把茶葉可以回沖好幾次，老茶尤其耐泡。' },
  ],
}

export const cta = {
  title: ['找一款，', '屬於你的丘山。'],
  lede: '不確定喝哪款？跟我們說你平常喝什麼、預算多少，我們幫你挑。',
  instagram: 'Instagram',
  facebook: 'Facebook',
}

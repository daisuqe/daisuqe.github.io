// アプリ一覧データ
// 追加するときはこの配列に1行足すだけでOK
//   slug  : https://daisuqe.github.io/<slug>/ のフォルダ名
//   name  : 表示名
//   date  : このページに登録した日 (並び替えと NEW 表示に使用)
//   desc  : 一言説明 (任意)
//   color : サムネイルの色 (任意)
//   thumb : サムネイル画像のパス (任意。例 "thumbs/fude.png")
//   pin   : true で並び順に関係なく先頭に表示 (任意)
//   label : サムネイル左上のラベル (任意。例 "Special" "Topic")
//   name_en / desc_en : 日本語以外の環境で表示する英語 (任意。無ければ name / desc)
window.APPS = [
  { slug: "HippoAndSumo",  name: "カバと初場所", name_en: "Hippo and SUMO", date: "2026-12-27", desc: "倉庫番的な協力ゲーム", desc_en: "Sokoban-style co-op game", color: "#4f8fa8", thumb: "thumbs/sumo.png" },
  { slug: "IzanagiIzanami", name: "イザナギ イザナミ", name_en: "Izanagi Izanami", date: "2026-12-26", desc: "都道府県創造パズル", desc_en: "Puzzle game creating the prefectures of Japan", color: "#c8553d", thumb: "thumbs/izanagiizanami.png" },
  { slug: "MaisonDeTetra", name: "Maison de Tetra", date: "2026-12-20", desc: "塔の上を目指すパズルゲーム", desc_en: "Puzzle game climbing to the top of a tower", color: "#8a5fb0" },
  { slug: "rightHand",     name: "rightHand",     date: "2026-12-13", desc: "ビートメイカー", desc_en: "Beat maker", color: "#2a9fb0" },
  { slug: "HamayaraWao",   name: "はまやら ワォ！", name_en: "Hamayara Wao!", date: "2026-12-07", desc: "ひらがなパネルパズル", desc_en: "Hiragana panel puzzle", color: "#e05a8a" },
  { slug: "ChainPoker",    name: "Chain Poker",   date: "2026-12-03", desc: "ポーカーパズルゲーム", desc_en: "Poker puzzle game", color: "#2f7a4a" },
  { slug: "TokiShogi",     name: "刻将棋", name_en: "TokiShogi", date: "2026-11-28", desc: "リアルタイム将棋", desc_en: "Real-time shogi", color: "#b5873a" },
  { slug: "Chime",         name: "Chime",         date: "2026-11-22", desc: "高校RPG", desc_en: "High school RPG", color: "#4a6fa8" },
  { slug: "EggQuest",      name: "EGG QUEST",     date: "2026-11-14", desc: "RPG風 落ちものゲーム", desc_en: "RPG-style falling-block game", color: "#c9a23a", thumb: "thumbs/egg_quest.png" },
  { slug: "ToPixel",       name: "To Pixel",      date: "2026-11-01", desc: "ドット絵風の画像をドット絵に変換", desc_en: "Turn pixel-art-style images into true pixel art", color: "#6a8f3a" },
  { slug: "Osaka",         name: "Osaka",         date: "2026-10-31", desc: "1024街作りゲーム", desc_en: "1024 city-building game", color: "#d8742a" },
  { slug: "PartlyRainy",   name: "時々、雨", name_en: "Partly Rainy", date: "2026-10-23", desc: "落ちもの系ゲーム", desc_en: "Falling-block puzzle game", color: "#5a7fa8", thumb: "thumbs/partlyrainy.png" },
  { slug: "Yokohama",      name: "Yokohama",      date: "2026-10-17", desc: "1024街作りゲーム", desc_en: "1024 city-building game", color: "#2a9fb0", thumb: "thumbs/nodegram/yokohama.png" },
  { slug: "GRAVITYFOUR",   name: "GRAVITY FOUR",  date: "2026-09-26", desc: "四目並べトーナメント", desc_en: "Connect Four tournament", color: "#1f7a4d" },
  { slug: "gyakuzan",      name: "gyakuzan",      date: "2026-07-11", desc: "逆算", desc_en: "Reverse calculation",       color: "#3b6fd8" },
  { slug: "MKYBD",         name: "MKYBD",         date: "2026-06-14", desc: "スマホ用キーボード", desc_en: "Keyboard for smartphones",           color: "#e0663a" },
  { slug: "nodegram",      name: "nodegram",      date: "2026-10-03", desc: "node プログラミング", desc_en: "Node-based programming",       color: "#8a4fd8", label: "Special" },
  { slug: "okudesu",       name: "okudesu",       date: "2026-06-20", desc: "3Dブロック並べ", desc_en: "3D block stacking",                           color: "#d84f7a" },
  { slug: "xwordx",        name: "xwordx",        date: "2026-10-03", desc: "対戦型クロスワード", desc_en: "Versus crossword",                           color: "#222222" },
];

// nodegram で作ったサンプル
//   name  : 表示名
//   desc  : 説明 (任意)
//   name_en / desc_en : 英語版 (任意)
//   url   : 開くURL
//   thumb : サムネイル画像のパス
window.NODEGRAM_APPS = [
  { name: "スライムダンジョン", name_en: "Slime Dungeon",                   thumb: "thumbs/slimedungeon.png",          url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/xruunjzq46c4o2olejmzi/SlimeDungeon.ngz?rlkey=tlsj2yglpsyy7jjvoqqjdzwjc&st=jkykr9z6&dl=0" },
  { name: "エイリアンシューティング", name_en: "Alien Shooting",               thumb: "thumbs/nodegram/shooting.png",     url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/cikjbcn27ka3j8dig37r4/shoot_test1.json?rlkey=6xp5eq89wcaujtaqi3tgpe3k8&st=7wfnoxc4&dl=0" },
  { name: "地球", desc: "3D ワイヤーフレーム", name_en: "Earth", desc_en: "3D wireframe",         thumb: "thumbs/nodegram/earth_wire.png",   url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/hjq7b2y24if7jiuidd95l/earth_line.ngz?rlkey=mqz5asvv11fov1p77ms8v1qis&st=upl7oum8&dl=0" },
  { name: "地球", desc: "ポリゴン", name_en: "Earth", desc_en: "Polygon",                   thumb: "thumbs/nodegram/earth_poly.png",   url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/5fgg6piiy29ch2eq9yhmk/earth.ngz?rlkey=w4xbj54w7yfhjg49zux6ig33r&st=96swizxt&dl=0" },
  { name: "月", desc: "3D ワイヤーフレーム、アート", name_en: "Moon", desc_en: "3D wireframe, art",   thumb: "thumbs/nodegram/moon_wire.png",    url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/h7g52fuylw7qnkabf2mzd/sphere_walk.ngz?rlkey=dat3rlg6enir65oh08qpmq3e0&st=96swizxt&dl=0" },
  { name: "sin カーブ", desc: "3D ワイヤーフレーム、アート", name_en: "Sine curve", desc_en: "3D wireframe, art", thumb: "thumbs/nodegram/sin_wire.png", url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/yd5iechxlyeef4gh33e7e/sine03c.ngz?rlkey=f34nxktk97l8d1p8r3ley4kli&st=z70ut0x4&dl=0" },
  { name: "花", desc: "合成音声", name_en: "Flower", desc_en: "Speech synthesis",                     thumb: "thumbs/nodegram/hana_voice.png",   url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/nk0yse375meh8otvv2nc5/hana.ngz?rlkey=296vnzprt57l3dpdwuvlvn1as&st=5omuifnr&dl=0" },
  { name: "ポリゴンサンプル", desc: "ポリゴン", name_en: "Polygon sample", desc_en: "Polygon",                   thumb: "thumbs/nodegram/robo_polygon.png", url: "https://daisuqe.github.io/nodegram/?url=https://www.dropbox.com/scl/fi/c7054kcosvl4rw2l6bkma/poly_shoot05.ngz?rlkey=8xwzgldc060s4x3tkngvwo1nv&st=q9gjvse2&dl=0" },
];

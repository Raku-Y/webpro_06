"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== ギター =====
let guitar = [
  { id:1, maker:"Fender", model:"Stratocaster", type:"エレキ", color:"サンバースト", price:150000 },
  { id:2, maker:"Gibson", model:"Les Paul Standard", type:"エレキ", color:"チェリーサンバースト", price:380000 },
  { id:3, maker:"Fender", model:"Telecaster", type:"エレキ", color:"バタースコッチブロンド", price:140000 },
  { id:4, maker:"Martin", model:"D-28", type:"アコギ", color:"ナチュラル", price:450000 },
  { id:5, maker:"Yamaha", model:"FG830", type:"アコギ", color:"ナチュラル", price:40000 },
];

// 一覧表示
app.get("/guitar", (req, res) => {
  res.render('guitar/list', { data: guitar });
});

// 追加フォーム（/guitar/:number より前に書くこと）
app.get("/guitar/create", (req, res) => {
  res.render('guitar/create');
});

// 追加処理
app.post("/guitar", (req, res) => {
  // idは今ある最大のid+1にする（削除後に重複しないように）
  let id = 1;
  for( let row of guitar ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const newdata = {
    id: id,
    maker: req.body.maker,
    model: req.body.model,
    type: req.body.type,
    color: req.body.color,
    price: req.body.price
  };
  guitar.push( newdata );
  console.log( newdata );
  res.redirect('/guitar');
});

// 詳細表示
app.get("/guitar/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).send("そのギターは存在しません");
  }
  res.render('guitar/detail', { number: number, data: detail });
});

// 編集フォーム
app.get("/guitar/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).send("そのギターは存在しません");
  }
  res.render('guitar/edit', { number: number, data: detail });
});

// 更新処理
app.post("/guitar/update/:number", (req, res) => {
  const number = req.params.number;
  if( !guitar[ number ] ) {
    return res.status(404).send("そのギターは存在しません");
  }
  // idは変更しない
  guitar[ number ].maker = req.body.maker;
  guitar[ number ].model = req.body.model;
  guitar[ number ].type = req.body.type;
  guitar[ number ].color = req.body.color;
  guitar[ number ].price = req.body.price;
  console.log( guitar[ number ] );
  res.redirect('/guitar/' + number);
});

// 削除確認
app.get("/guitar/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).send("そのギターは存在しません");
  }
  res.render('guitar/delete', { number: number, data: detail });
});

// 削除処理
app.post("/guitar/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !guitar[ number ] ) {
    return res.status(404).send("そのギターは存在しません");
  }
  guitar.splice( number, 1 );
  console.log( guitar );
  res.redirect('/guitar');
});

// ===== アブノーマリティ =====
let abno = [
  { id:1, code:"O-03-03", name:"たった一つの罪と何百もの善", risk:"ZAYIN", damage:"WHITE", escape:"しない", ego:"懺悔", memo:"" },
  { id:2, code:"O-02-56", name:"罰鳥", risk:"TETH", damage:"RED", escape:"する", ego:"くちばし", memo:"" },
  { id:3, code:"F-01-02", name:"マッチガール", risk:"TETH", damage:"RED", escape:"する", ego:"4本目のマッチの火", memo:"" },
  { id:4, code:"O-02-40", name:"大鳥", risk:"WAW", damage:"BLACK", escape:"する", ego:"ランプ", memo:"" },
  { id:5, code:"O-06-20", name:"何もない", risk:"ALEPH", damage:"RED", escape:"する", ego:"ミミクリー", memo:"" },
];

// 一覧表示
app.get("/abno", (req, res) => {
  res.render('abno/list', { data: abno });
});

// 追加フォーム（/abno/:number より前に書くこと）
app.get("/abno/create", (req, res) => {
  res.render('abno/create');
});

// 追加処理
app.post("/abno", (req, res) => {
  // idは今ある最大のid+1にする（削除後に重複しないように）
  let id = 1;
  for( let row of abno ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const newdata = {
    id: id,
    code: req.body.code,
    name: req.body.name,
    risk: req.body.risk,
    damage: req.body.damage,
    escape: req.body.escape,
    ego: req.body.ego,
    memo: req.body.memo
  };
  abno.push( newdata );
  console.log( newdata );
  res.redirect('/abno');
});

// 詳細表示
app.get("/abno/:number", (req, res) => {
  const number = req.params.number;
  const detail = abno[ number ];
  if( !detail ) {
    return res.status(404).send("そのアブノーマリティは存在しません");
  }
  res.render('abno/detail', { number: number, data: detail });
});

// 編集フォーム
app.get("/abno/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = abno[ number ];
  if( !detail ) {
    return res.status(404).send("そのアブノーマリティは存在しません");
  }
  res.render('abno/edit', { number: number, data: detail });
});

// 更新処理
app.post("/abno/update/:number", (req, res) => {
  const number = req.params.number;
  if( !abno[ number ] ) {
    return res.status(404).send("そのアブノーマリティは存在しません");
  }
  // idは変更しない
  abno[ number ].code = req.body.code;
  abno[ number ].name = req.body.name;
  abno[ number ].risk = req.body.risk;
  abno[ number ].damage = req.body.damage;
  abno[ number ].escape = req.body.escape;
  abno[ number ].ego = req.body.ego;
  abno[ number ].memo = req.body.memo;
  console.log( abno[ number ] );
  res.redirect('/abno/' + number);
});

// 削除確認
app.get("/abno/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = abno[ number ];
  if( !detail ) {
    return res.status(404).send("そのアブノーマリティは存在しません");
  }
  res.render('abno/delete', { number: number, data: detail });
});

// 削除処理
app.post("/abno/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !abno[ number ] ) {
    return res.status(404).send("そのアブノーマリティは存在しません");
  }
  abno.splice( number, 1 );
  console.log( abno );
  res.redirect('/abno');
});

// ===== 人格 =====
let identity = [
  { id:1, sinner:"イサン", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"", hp:"", speed:"", sins:"", passive:"", memo:"" },
  { id:2, sinner:"ファウスト", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"", hp:"", speed:"", sins:"", passive:"", memo:"" },
  { id:3, sinner:"ドンキホーテ", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"", hp:"", speed:"", sins:"", passive:"", memo:"" },
  { id:4, sinner:"良秀", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"", hp:"", speed:"", sins:"", passive:"", memo:"" },
  { id:5, sinner:"ムルソー", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"", hp:"", speed:"", sins:"", passive:"", memo:"" },
];

// 一覧表示
app.get("/identity", (req, res) => {
  res.render('identity/list', { data: identity });
});

// 追加フォーム（/identity/:number より前に書くこと）
app.get("/identity/create", (req, res) => {
  res.render('identity/create');
});

// 追加処理
app.post("/identity", (req, res) => {
  // idは今ある最大のid+1にする（削除後に重複しないように）
  let id = 1;
  for( let row of identity ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const newdata = {
    id: id,
    sinner: req.body.sinner,
    name: req.body.name,
    rarity: req.body.rarity,
    affiliation: req.body.affiliation,
    keyword: req.body.keyword,
    hp: req.body.hp,
    speed: req.body.speed,
    sins: req.body.sins,
    passive: req.body.passive,
    memo: req.body.memo
  };
  identity.push( newdata );
  console.log( newdata );
  res.redirect('/identity');
});

// 詳細表示
app.get("/identity/:number", (req, res) => {
  const number = req.params.number;
  const detail = identity[ number ];
  if( !detail ) {
    return res.status(404).send("その人格は存在しません");
  }
  res.render('identity/detail', { number: number, data: detail });
});

// 編集フォーム
app.get("/identity/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = identity[ number ];
  if( !detail ) {
    return res.status(404).send("その人格は存在しません");
  }
  res.render('identity/edit', { number: number, data: detail });
});

// 更新処理
app.post("/identity/update/:number", (req, res) => {
  const number = req.params.number;
  if( !identity[ number ] ) {
    return res.status(404).send("その人格は存在しません");
  }
  // idは変更しない
  identity[ number ].sinner = req.body.sinner;
  identity[ number ].name = req.body.name;
  identity[ number ].rarity = req.body.rarity;
  identity[ number ].affiliation = req.body.affiliation;
  identity[ number ].keyword = req.body.keyword;
  identity[ number ].hp = req.body.hp;
  identity[ number ].speed = req.body.speed;
  identity[ number ].sins = req.body.sins;
  identity[ number ].passive = req.body.passive;
  identity[ number ].memo = req.body.memo;
  console.log( identity[ number ] );
  res.redirect('/identity/' + number);
});

// 削除確認
app.get("/identity/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = identity[ number ];
  if( !detail ) {
    return res.status(404).send("その人格は存在しません");
  }
  res.render('identity/delete', { number: number, data: detail });
});

// 削除処理
app.post("/identity/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !identity[ number ] ) {
    return res.status(404).send("その人格は存在しません");
  }
  identity.splice( number, 1 );
  console.log( identity );
  res.redirect('/identity');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

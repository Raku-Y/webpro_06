"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 操作後のメッセージ（リダイレクト先のURLに ?msg=added などを付けて受け取る）
function messageText( msg ) {
  if( msg == "added" ) return "追加しました";
  if( msg == "updated" ) return "更新しました";
  if( msg == "deleted" ) return "削除しました";
  return "";
}

// ===== ギター =====
let guitar = [
  { id:1, maker:"Fender", model:"Stratocaster", type:"エレキ", color:"サンバースト", price:150000 },
  { id:2, maker:"Gibson", model:"Les Paul Standard", type:"エレキ", color:"チェリーサンバースト", price:380000 },
  { id:3, maker:"Fender", model:"Telecaster", type:"エレキ", color:"バタースコッチブロンド", price:140000 },
  { id:4, maker:"Martin", model:"D-28", type:"アコギ", color:"ナチュラル", price:450000 },
  { id:5, maker:"Yamaha", model:"FG830", type:"アコギ", color:"ナチュラル", price:40000 },
];

// 一覧表示（?q=文字 で文字の絞り込み，?maker=値，?type=値 で項目の絞り込み）
app.get("/guitar", (req, res) => {
  const q = req.query.q || "";
  const sort = req.query.sort || "";
  const maker = req.query.maker || "";
  const type = req.query.type || "";
  // メーカーの選択肢は，登録されているギターから重複なしで作る
  let makers = [];
  for( let row of guitar ) {
    if( !makers.includes( row.maker ) ) makers.push( row.maker );
  }
  const types = [ "エレキ", "アコギ" ];
  // 絞り込み後も元の配列の番号で詳細ページに行けるように，番号とデータを組にして渡す
  let list = [];
  for( let i = 0; i < guitar.length; i++ ) {
    const row = guitar[ i ];
    const text = row.maker + " " + row.model + " " + row.type + " " + row.color;
    if( ( q == "" || text.includes( q ) ) &&
        ( maker == "" || row.maker == maker ) &&
        ( type == "" || row.type == type ) ) {
      list.push( { number: i, data: row } );
    }
  }
  // 並び替え（何も選ばなければ登録順のまま）
  const sorts = [
    { value: "price_desc", label: "値段の高い順" },
    { value: "price_asc", label: "値段の低い順" }
  ];
  if( sort == "price_desc" ) {
    list.sort( (a, b) => Number( b.data.price ) - Number( a.data.price ) );
  } else if( sort == "price_asc" ) {
    list.sort( (a, b) => Number( a.data.price ) - Number( b.data.price ) );
  }
  res.render('guitar/list', { list: list, q: q, maker: maker, type: type, makers: makers, types: types, sort: sort, sorts: sorts, message: messageText( req.query.msg ) });
});

// 追加フォーム（/guitar/:number より前に書くこと）
app.get("/guitar/create", (req, res) => {
  res.render('guitar/create');
});

// 追加処理
app.post("/guitar", (req, res) => {
  // 値段はマイナスにできない
  if( Number( req.body.price ) < 0 ) {
    return res.status(400).render('error', { message: "値段は0以上で入力してください", back: "/guitar/create" });
  }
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
  res.redirect('/guitar?msg=added');
});

// 詳細表示
app.get("/guitar/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "そのギターは存在しません", back: "/guitar" });
  }
  res.render('guitar/detail', { number: number, data: detail, message: messageText( req.query.msg ) });
});

// 編集フォーム
app.get("/guitar/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "そのギターは存在しません", back: "/guitar" });
  }
  res.render('guitar/edit', { number: number, data: detail });
});

// 更新処理
app.post("/guitar/update/:number", (req, res) => {
  const number = req.params.number;
  if( !guitar[ number ] ) {
    return res.status(404).render('error', { message: "そのギターは存在しません", back: "/guitar" });
  }
  // 値段はマイナスにできない
  if( Number( req.body.price ) < 0 ) {
    return res.status(400).render('error', { message: "値段は0以上で入力してください", back: "/guitar/edit/" + number });
  }
  // idは変更しない
  guitar[ number ].maker = req.body.maker;
  guitar[ number ].model = req.body.model;
  guitar[ number ].type = req.body.type;
  guitar[ number ].color = req.body.color;
  guitar[ number ].price = req.body.price;
  console.log( guitar[ number ] );
  res.redirect('/guitar/' + number + '?msg=updated');
});

// 削除確認
app.get("/guitar/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "そのギターは存在しません", back: "/guitar" });
  }
  res.render('guitar/delete', { number: number, data: detail });
});

// 削除処理
app.post("/guitar/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !guitar[ number ] ) {
    return res.status(404).render('error', { message: "そのギターは存在しません", back: "/guitar" });
  }
  guitar.splice( number, 1 );
  console.log( guitar );
  res.redirect('/guitar?msg=deleted');
});

// ===== アブノーマリティ =====
let abno = [
  { id:1, code:"O-03-03", name:"たった一つの罪と何百もの善", risk:"ZAYIN", damage:"WHITE", escape:"しない", ego:"懺悔", memo:"" },
  { id:2, code:"O-02-56", name:"罰鳥", risk:"TETH", damage:"RED", escape:"する", ego:"くちばし", memo:"" },
  { id:3, code:"F-01-02", name:"マッチガール", risk:"TETH", damage:"RED", escape:"する", ego:"4本目のマッチの火", memo:"" },
  { id:4, code:"O-02-40", name:"大鳥", risk:"WAW", damage:"BLACK", escape:"する", ego:"ランプ", memo:"" },
  { id:5, code:"O-06-20", name:"何もない", risk:"ALEPH", damage:"RED", escape:"する", ego:"ミミクリー", memo:"" },
];

// 一覧表示（?q=文字 で文字の絞り込み，?risk=値，?damage=値 で項目の絞り込み）
app.get("/abno", (req, res) => {
  const q = req.query.q || "";
  const sort = req.query.sort || "";
  const risk = req.query.risk || "";
  const damage = req.query.damage || "";
  const risks = [ "ZAYIN", "TETH", "HE", "WAW", "ALEPH" ];
  const damages = [ "RED", "WHITE", "BLACK", "PALE" ];
  // 絞り込み後も元の配列の番号で詳細ページに行けるように，番号とデータを組にして渡す
  let list = [];
  for( let i = 0; i < abno.length; i++ ) {
    const row = abno[ i ];
    const text = row.code + " " + row.name + " " + row.risk + " " + row.damage + " " + row.escape + " " + row.ego + " " + row.memo;
    if( ( q == "" || text.includes( q ) ) &&
        ( risk == "" || row.risk == risk ) &&
        ( damage == "" || row.damage == damage ) ) {
      list.push( { number: i, data: row } );
    }
  }
  // 並び替え（何も選ばなければ登録順のまま）
  const sorts = [
    { value: "risk_desc", label: "危険度の高い順" },
    { value: "risk_asc", label: "危険度の低い順" }
  ];
  if( sort == "risk_desc" ) {
    list.sort( (a, b) => risks.indexOf( b.data.risk ) - risks.indexOf( a.data.risk ) );
  } else if( sort == "risk_asc" ) {
    list.sort( (a, b) => risks.indexOf( a.data.risk ) - risks.indexOf( b.data.risk ) );
  }
  res.render('abno/list', { list: list, q: q, risk: risk, damage: damage, risks: risks, damages: damages, sort: sort, sorts: sorts, message: messageText( req.query.msg ) });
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
  res.redirect('/abno?msg=added');
});

// 詳細表示
app.get("/abno/:number", (req, res) => {
  const number = req.params.number;
  const detail = abno[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "そのアブノーマリティは存在しません", back: "/abno" });
  }
  res.render('abno/detail', { number: number, data: detail, message: messageText( req.query.msg ) });
});

// 編集フォーム
app.get("/abno/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = abno[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "そのアブノーマリティは存在しません", back: "/abno" });
  }
  res.render('abno/edit', { number: number, data: detail });
});

// 更新処理
app.post("/abno/update/:number", (req, res) => {
  const number = req.params.number;
  if( !abno[ number ] ) {
    return res.status(404).render('error', { message: "そのアブノーマリティは存在しません", back: "/abno" });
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
  res.redirect('/abno/' + number + '?msg=updated');
});

// 削除確認
app.get("/abno/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = abno[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "そのアブノーマリティは存在しません", back: "/abno" });
  }
  res.render('abno/delete', { number: number, data: detail });
});

// 削除処理
app.post("/abno/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !abno[ number ] ) {
    return res.status(404).render('error', { message: "そのアブノーマリティは存在しません", back: "/abno" });
  }
  abno.splice( number, 1 );
  console.log( abno );
  res.redirect('/abno?msg=deleted');
});

// ===== 人格 =====
// 囚人名と囚人番号の対応表（配列の番号+1が囚人番号）
const sinners = [ "イサン", "ファウスト", "ドンキホーテ", "良秀", "ムルソー", "ホンル",
  "ヒースクリフ", "イシュメール", "ロージャ", "シンクレア", "ウーティス", "グレゴール" ];

// sinner_no：囚人番号，no：その囚人の何番目の人格か（IDは「sinner_no-no」と表示する）
let identity = [
  { sinner_no:1, no:1, sinner:"イサン", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"沈潜", hp:233, speed:"4-8", sins:"憂鬱，嫉妬，怠惰", passive:"情報伝達（憂鬱×4 共鳴）：操作パネルにて、自分より後ろの味方2名にダメージ量増加1を付与", memo:"" },
  { sinner_no:2, no:1, sinner:"ファウスト", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"", hp:273, speed:"2-4", sins:"傲慢，怠惰，暴食", passive:"分析（傲慢×2 共鳴）：マイナス効果に掛かっている対象への与ダメージ量+10%", memo:"" },
  { sinner_no:3, no:1, sinner:"ドンキホーテ", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"出血", hp:214, speed:"3-6", sins:"色欲，嫉妬，暴食", passive:"正義の成敗（色欲×3 共鳴）：マッチ勝利時、該当スキルの与ダメージ量+10%", memo:"" },
  { sinner_no:4, no:1, sinner:"良秀", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"呼吸", hp:214, speed:"3-6", sins:"暴食，色欲，傲慢", passive:"無差別的芸術（暴食×3 共鳴）：自分の被ダメージ量と与ダメージ量をそれぞれ+25%", memo:"" },
  { sinner_no:5, no:1, sinner:"ムルソー", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"振動", hp:292, speed:"2-3", sins:"怠惰，傲慢，憂鬱", passive:"覚悟（怠惰×2 保有）：戦闘開始時、自分の体力が50%未満なら保護1を得る", memo:"" },
  { sinner_no:6, no:1, sinner:"ホンル", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"破裂，沈潜", hp:214, speed:"3-6", sins:"傲慢，怠惰，色欲", passive:"遊戯（怠惰×2 共鳴）：次のターン開始時、精神力を6回復", memo:"" },
  { sinner_no:7, no:1, sinner:"ヒースクリフ", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"振動", hp:253, speed:"2-5", sins:"嫉妬，憤怒，色欲", passive:"ルサンチマン（嫉妬×4 共鳴）：対象が自分より最大体力が高ければダメージ量+10%", memo:"" },
  { sinner_no:8, no:1, sinner:"イシュメール", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"振動", hp:253, speed:"5-8", sins:"憤怒，暴食，憂鬱", passive:"足掻く（憤怒×3 保有）：マッチ進行時、自分の体力が25%未満ならマッチ威力+1", memo:"" },
  { sinner_no:9, no:1, sinner:"ロージャ", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"出血", hp:253, speed:"2-5", sins:"暴食，傲慢，憤怒", passive:"断悪（憤怒×5 保有）：攻撃的中時、50%の確率で出血1を付与", memo:"" },
  { sinner_no:10, no:1, sinner:"シンクレア", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"破裂", hp:195, speed:"3-7", sins:"傲慢，憤怒，嫉妬", passive:"覚悟（傲慢×3 保有）：このターンで味方が死亡すると、次のターンに攻撃威力増加1を得る", memo:"" },
  { sinner_no:11, no:1, sinner:"ウーティス", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"破裂", hp:195, speed:"3-7", sins:"怠惰，傲慢，憂鬱", passive:"処刑（怠惰×4 保有）：対象の精神力が0未満のとき、与ダメージ量+10%", memo:"" },
  { sinner_no:12, no:1, sinner:"グレゴール", name:"LCB囚人", rarity:"0", affiliation:"LCB", keyword:"破裂", hp:233, speed:"3-7", sins:"憂鬱，暴食，怠惰", passive:"強制生存（憂鬱×3 保有）：戦闘開始時、自分の体力を5回復", memo:"" },
];

// その囚人の次の番号（一番大きいno+1）を求める
function nextNo( sinner_no ) {
  let no = 1;
  for( let row of identity ) {
    if( row.sinner_no == sinner_no && row.no >= no ) no = row.no + 1;
  }
  return no;
}

// 囚人番号順，同じ囚人の中では番号順に並べ替える
function sortIdentity() {
  identity.sort( (a, b) => {
    if( a.sinner_no != b.sinner_no ) return a.sinner_no - b.sinner_no;
    return a.no - b.no;
  });
}

// 一覧表示（?q=文字 で文字の絞り込み，?sinner=値，?rarity=値 で項目の絞り込み）
app.get("/identity", (req, res) => {
  const q = req.query.q || "";
  const sort = req.query.sort || "";
  const sinner = req.query.sinner || "";
  const rarity = req.query.rarity || "";
  const rarities = [ "0", "00", "000" ];
  // 絞り込み後も元の配列の番号で詳細ページに行けるように，番号とデータを組にして渡す
  let list = [];
  for( let i = 0; i < identity.length; i++ ) {
    const row = identity[ i ];
    const text = row.sinner + " " + row.name + " " + row.rarity + " " + row.affiliation + " " + row.keyword + " " + row.sins + " " + row.memo;
    if( ( q == "" || text.includes( q ) ) &&
        ( sinner == "" || row.sinner == sinner ) &&
        ( rarity == "" || row.rarity == rarity ) ) {
      list.push( { number: i, data: row } );
    }
  }
  // 並び替え（何も選ばなければ登録順のまま）
  const sorts = [
    { value: "hp_desc", label: "HPの高い順" },
    { value: "hp_asc", label: "HPの低い順" }
  ];
  if( sort == "hp_desc" ) {
    list.sort( (a, b) => Number( b.data.hp ) - Number( a.data.hp ) );
  } else if( sort == "hp_asc" ) {
    list.sort( (a, b) => Number( a.data.hp ) - Number( b.data.hp ) );
  }
  res.render('identity/list', { list: list, q: q, sinner: sinner, rarity: rarity, sinners: sinners, rarities: rarities, sort: sort, sorts: sorts, message: messageText( req.query.msg ) });
});

// 追加フォーム（/identity/:number より前に書くこと）
app.get("/identity/create", (req, res) => {
  res.render('identity/create');
});

// 追加処理
app.post("/identity", (req, res) => {
  // HPはマイナスにできない
  if( Number( req.body.hp ) < 0 ) {
    return res.status(400).render('error', { message: "HPは0以上で入力してください", back: "/identity/create" });
  }
  // 囚人名から囚人番号を求める（対応表にない名前は登録しない）
  const index = sinners.indexOf( req.body.sinner );
  if( index == -1 ) {
    return res.status(400).render('error', { message: "囚人名が正しくありません（" + sinners.join("，") + "）", back: "/identity/create" });
  }
  const sinner_no = index + 1;
  const newdata = {
    sinner_no: sinner_no,
    no: nextNo( sinner_no ),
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
  sortIdentity();
  console.log( newdata );
  res.redirect('/identity?msg=added');
});

// 詳細表示
app.get("/identity/:number", (req, res) => {
  const number = req.params.number;
  const detail = identity[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "その人格は存在しません", back: "/identity" });
  }
  res.render('identity/detail', { number: number, data: detail, message: messageText( req.query.msg ) });
});

// 編集フォーム
app.get("/identity/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = identity[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "その人格は存在しません", back: "/identity" });
  }
  res.render('identity/edit', { number: number, data: detail });
});

// 更新処理
app.post("/identity/update/:number", (req, res) => {
  const number = req.params.number;
  const data = identity[ number ];
  if( !data ) {
    return res.status(404).render('error', { message: "その人格は存在しません", back: "/identity" });
  }
  const index = sinners.indexOf( req.body.sinner );
  if( index == -1 ) {
    return res.status(400).render('error', { message: "囚人名が正しくありません（" + sinners.join("，") + "）", back: "/identity/edit/" + number });
  }
  // HPはマイナスにできない
  if( Number( req.body.hp ) < 0 ) {
    return res.status(400).render('error', { message: "HPは0以上で入力してください", back: "/identity/edit/" + number });
  }
  // 囚人が変わった場合は，新しい囚人の番号を振り直す
  if( index + 1 != data.sinner_no ) {
    // 先に番号を求めてから囚人番号を変える（自分自身を数えないように）
    data.no = nextNo( index + 1 );
    data.sinner_no = index + 1;
  }
  data.sinner = req.body.sinner;
  data.name = req.body.name;
  data.rarity = req.body.rarity;
  data.affiliation = req.body.affiliation;
  data.keyword = req.body.keyword;
  data.hp = req.body.hp;
  data.speed = req.body.speed;
  data.sins = req.body.sins;
  data.passive = req.body.passive;
  data.memo = req.body.memo;
  sortIdentity();
  console.log( data );
  // 並べ替えで番号が変わることがあるので，探し直してから詳細表示に戻る
  res.redirect('/identity/' + identity.indexOf( data ) + '?msg=updated');
});

// 削除確認
app.get("/identity/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = identity[ number ];
  if( !detail ) {
    return res.status(404).render('error', { message: "その人格は存在しません", back: "/identity" });
  }
  res.render('identity/delete', { number: number, data: detail });
});

// 削除処理
app.post("/identity/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !identity[ number ] ) {
    return res.status(404).render('error', { message: "その人格は存在しません", back: "/identity" });
  }
  identity.splice( number, 1 );
  console.log( identity );
  res.redirect('/identity?msg=deleted');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

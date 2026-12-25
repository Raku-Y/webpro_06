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

// 詳細表示
app.get("/guitar/:number", (req, res) => {
  const number = req.params.number;
  const detail = guitar[ number ];
  if( !detail ) {
    return res.status(404).send("そのギターは存在しません");
  }
  res.render('guitar/detail', { number: number, data: detail });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

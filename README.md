# webpro_06

千葉工業大学「Webプログラミング」の授業で作成したプログラムと，最終課題のリポジトリです．

## 最終課題：基本的なデータ表示のWebアプリ

以下の3つのシステムを，REST APIによる統一した操作（一覧・詳細表示・追加・編集・削除）で作成した．

システム | URL | 内容
-|-|-
ギター | `/guitar` | 持っているギターや気になるギターの記録
アブノーマリティ | `/abno` | ゲーム「Lobotomy Corporation」のアブノーマリティの記録
人格 | `/identity` | ゲーム「Limbus Company」の囚人の人格の記録

- 仕様書（利用者向け・管理者向け・開発者向け）：[spec.md](spec.md)
- サーバプログラム：[report.js](report.js)
- タスクリスト：[tasks.md](tasks.md)

### 起動方法

```
npm install
npm start
```

起動後，Webブラウザで http://localhost:8080/guitar などを開く．

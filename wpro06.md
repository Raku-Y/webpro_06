# webpro_06のページ遷移図

### じゃんけん関係
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /public/janken.html
/public/janken.html --> /janken:手を選択(1)
/janken --> /janken:手を選択(2)
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | 0
total | hidden | 対戦数 | 0

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | これまでの勝利数
total | hidden | 対戦数 | これまでの対戦数


### 京葉線データベースアプリ（keiyo2）
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /keiyo2
/keiyo2 --> /keiyo2/:number:駅名をクリック
/keiyo2 --> /keiyo2/create:追加
/keiyo2/create --> /public/keiyo2_new.html:リダイレクト
/public/keiyo2_new.html --> /keiyo2:登録(POST)(1)
/keiyo2/:number --> /keiyo2/edit/:number:編集
/keiyo2/edit/:number --> /keiyo2/update/:number:更新(POST)(2)
/keiyo2/update/:number --> /keiyo2:リダイレクト
/keiyo2/:number --> /keiyo2/delete/:number:削除(確認ダイアログでOK)
/keiyo2/delete/:number --> /keiyo2:リダイレクト
/keiyo2/:number --> /keiyo2:駅一覧に戻る
/keiyo2/edit/:number --> /keiyo2:駅一覧に戻る
/public/keiyo2_new.html --> /keiyo2:駅一覧に戻る
```

#### リソース名と機能
機能 | メソッド | リソース名
-|-|-
一覧 | GET | /keiyo2
新規登録フォーム | GET | /keiyo2/create
新規登録処理 | POST | /keiyo2
詳細表示 | GET | /keiyo2/:number
編集フォーム | GET | /keiyo2/edit/:number
更新処理 | POST | /keiyo2/update/:number
削除処理 | GET | /keiyo2/delete/:number

#### (1)(2)のパラメータ（リクエストボディ）

パラメータ名 | 属性 | 内容
-|-|-
code | text | 駅コード
name | text | 駅名
change | text | 乗り換え線
passengers | text | 乗降客数
distance | text | 東京駅からの距離

### ギター管理アプリ（guitar）
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /guitar
/guitar --> /guitar/:number:モデル名をクリック
/guitar --> /guitar/create:追加
/guitar/create --> /public/guitar_new.html:リダイレクト
/public/guitar_new.html --> /guitar:登録(POST)(1)
/guitar/:number --> /guitar/edit/:number:編集
/guitar/edit/:number --> /guitar/update/:number:更新(POST)(2)
/guitar/update/:number --> /guitar:リダイレクト
/guitar/:number --> /guitar/delete/:number:削除(確認ダイアログでOK)
/guitar/delete/:number --> /guitar:リダイレクト
/guitar/:number --> /guitar:一覧に戻る
/guitar/edit/:number --> /guitar:一覧に戻る
/public/guitar_new.html --> /guitar:一覧に戻る
```

#### リソース名と機能
機能 | メソッド | リソース名
-|-|-
一覧 | GET | /guitar
新規登録フォーム | GET | /guitar/create
新規登録処理 | POST | /guitar
詳細表示 | GET | /guitar/:number
編集フォーム | GET | /guitar/edit/:number
更新処理 | POST | /guitar/update/:number
削除処理 | GET | /guitar/delete/:number

#### (1)(2)のパラメータ（リクエストボディ）

パラメータ名 | 属性 | 内容
-|-|-
maker | text | メーカー
model | text | モデル名

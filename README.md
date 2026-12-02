# FGO サポートツール（画面）

スマホゲーム「Fate/Grand Order」の素材集めとガチャを助ける Web アプリの **フロントエンド** です。
React で作り、Laravel で作った API とつないでいます。

- API（バックエンド）のリポジトリ：https://github.com/anayamayuto/fgo-calc-api

<!-- スクリーンショットを追加したら、下の2行の先頭と末尾の記号を消してください
![周回効率ランキング](docs/ranking.png)
![ガチャ](docs/gacha.png)
-->

## できること

- **周回効率**タブ：素材を選ぶと、その素材を1個集めるのに必要な AP が少ない順にクエストが並びます
- **ガチャ**タブ：10連ガチャを引けます。レア度ごとにカードの見た目が変わり、合計で何連引いたかも表示します（330連ごとに天井）

## 使用技術

- React 19
- Vite

## 動かし方

先に [fgo-calc-api](https://github.com/anayamayuto/fgo-calc-api) を起動しておいてください（`http://localhost/api` に接続します）。

```bash
git clone https://github.com/anayamayuto/fgo-frontend.git
cd fgo-frontend
npm install
npm run dev
```

表示された URL（通常は http://localhost:5173 ）をブラウザで開きます。

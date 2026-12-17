# IgxDataChart 目盛り線を表示する。

IgxDataChart の軸に目盛り線を表示するサンプルです。
軸の `tickLength` を 1 以上にすると、目盛り線が表示されます。色を変えたいときは `tickStroke` を指定します。

詳しい解説は、KB 記事「[IgxDataChart 目盛り線を表示する。](https://kb.jp.infragistics.com/?p=6008)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): X 軸 (`igx-numeric-x-axis`) の `tickLength` に `10` を指定して、目盛り線を表示しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。

# Memory Log

バリ2026の10種目と Memory League の6種目に対応するメモリースポーツの記録アプリ。

**[Memory Log を開く](https://shunagao123.github.io/Memory-Log/)**

- 練習と大会の記録を追加・編集。IAM換算ポイントと種目別の自己ベストを確認できます。
- 直近5・10・30回と、種目別・総合の目標を比較できます。
- 場所とプレイスを管理し、記録に紐づけられます。
- 日本語・英語、白と青・黒と青の表示に対応します。

## 保存とバックアップ

GitHub Pages版の記録は、使っている端末のブラウザ内に保存されます。端末間の移行には、設定画面のJSON書き出し・読み込みを使います。

## ソースとローカル起動

[Memory Log v2 ソース一式](./Memory-Log-v2.zip) をダウンロードして展開します。Node.js 22.13以上で、展開した `memory-log-v2` フォルダから実行します。

```sh
npm ci
npm test
npm run dev
```

[http://127.0.0.1:4173](http://127.0.0.1:4173) で開けます。`npm start` はローカルAPIとSQLiteを使う起動方法です。GitHub Actionsはソース一式を展開し、テストとビルドを行ってPagesへ公開します。

[バリ大会公式日程](https://wmc.memorysports.id/) · [IAM公式計算機](https://iam-stats.org/calculator.php)

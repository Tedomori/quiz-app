# quiz-app

一般常識クイズアプリ。

## 技術スタック

- HTML5
- CSS3
- JavaScript (Vanilla JS)

## プロジェクト構成

```
quiz-app/
├── index.html        # メインページ
├── style.css         # スタイルシート
├── script.js         # アプリロジック
└── questions.js      # クイズ問題データ
```

## 開発ルール

- フレームワーク・ライブラリは使用しない（Vanilla JS のみ）
- `index.html` / `style.css` / `script.js` の3ファイル構成を基本とする
- 問題データは `questions.js` に分離して管理する

## 禁止事項

- npm / node_modules の導入（純粋な HTML/CSS/JS のみ）
- 外部 CDN スクリプトの無断追加

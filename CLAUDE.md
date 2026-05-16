# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ。HTML/CSS/JavaScript のみで構成されたフロントエンド完結型のシングルページアプリケーション。

## 技術スタック

- HTML5
- CSS3
- Vanilla JavaScript（フレームワーク・ビルドツールなし）

## 開発・実行方法

ビルドツールは使用しない。ブラウザで `index.html` を直接開けば動作する。

ローカルサーバーを立てる場合（CORS 回避やモジュール使用時）:

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .
```

## アーキテクチャ方針

- `index.html` — アプリのエントリーポイント。DOM 構造を定義する。
- `style.css` — 全スタイルを管理。
- `app.js` — クイズロジック（問題データ、スコア計算、画面遷移）を担当するメインスクリプト。

問題データは `app.js` 内の配列オブジェクト（またはJSONファイル）として管理する。外部APIや非同期処理は使用しない想定。

## コーディング規約

- `var` は使わず `const` / `let` を使用する。
- DOM 操作は `getElementById` / `querySelector` を使用する。
- クイズの問題・選択肢・正解はオブジェクト配列で管理する（例: `{ question, choices, answer }`）。

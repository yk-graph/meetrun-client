# MeetRun Client Project

## Index

1. 構成
2. アカウント・認証管理
3. 導入ライブラリ
4. style ルール
5. fetch ルール
6. Tips

## 1. 構成

```
.
├── Dockerfile			本番環境・テスト環境へデプロイする時に読み込まれるDockerファイル
├── Dockerfile.dev		開発環境をDockerComposeで起動する時に読み込まれるDockerファイル
├── README.md			---
├── cloudbuild.yaml		GCPのCloudBuild
├── next-env.d.ts		？？？
├── next.config.js		NextJSのプロジェクトの設定
├── package-lock.json	---
├── package.json		---
├── postcss.config.js	TailwindCSSをインストールする際に設定されるファイル
├── prisma				ｓ
│   ├── data			ダミーデータを格納しているディレクトリ データを入れる際はseed.tsを動かす
│   ├── schema.prisma	prismaのスキーマファイル
│   └── seed.ts			ダミーデータをインサートする際の処理を記述
├── public				ｂ
├── src					ｂ
│   ├── app				ｂ
│   ├── components		ｂ
│   ├── constants		サイト内で使用する定数を記述
│   ├── enums			ｂ
│   ├── httpClient		ｂ
│   ├── lib				外部ライブラリを使用する時の設定処理を記述
│   ├── service			データフェッチをする際の関数はこちらに記述
│   ├── types			ｂ
│   └── utils			ｂ
├── tailwind.config.ts	tailwindの設定ファイル
└── tsconfig.json		typescriptの設定
```

## 2. アカウント・認証管理

### 会員登録

- ① 氏名 ② メールアドレス ③ パスワードで会員登録をする
- アカウント有効化の処理はさせないため、会員登録が完了したらサインインした状態で TOP に遷移する導線

#### follow

1. ① 氏名 ② メールアドレス ③ パスワードを入力 submit ボタンをクリック
2. エラー検知<br>
   ・すでにメールが登録されている場合<br>
   ・ユーザー登録に失敗した場合
3. パスワードをハッシュ化して User テーブルに情報をインサート
4. サインイン処理
5. TOP ページに遷移※直前に閲覧していたページがあればそこに遷移する

### ログイン

- ① メールアドレス ③ パスワードでログインをする

#### follow

1. ① メールアドレス ③ パスワードを入力 submit ボタンをクリック
2. エラー検知<br>
   ・メールアドレスに該当するユーザーが存在しない場合<br>
   ・メールアドレスとパスワードが一致しない場合
3. サインイン処理
4. TOP ページに遷移※直前に閲覧していたページがあればそこに遷移する

### Tips

| overview                        | hints       |
| :------------------------------ | :---------- |
| tailwind でベースの設定をしたい | @layer base |

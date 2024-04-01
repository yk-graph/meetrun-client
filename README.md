# MeetRun Client Project

## Index

1. 構成
2. アカウント・認証管理
3. 導入ライブラリ
4. ルール
5. Prisma
6. Tips
7. local By Docker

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
│   ├── actions			ServerActionを使ってAPIにリクエストをする際の処理を記述
│   ├── app				ｂ
│   ├── components		ｂ
│   ├── constants		サイト内で使用する定数を記述
│   ├── enums			ｂ
│   ├── httpClient		ｂ
│   ├── lib				外部ライブラリを使用する時の設定処理を記述
│   ├── providers		アプリケーション全体をラップするUIの制御を記述
│   ├── service			データフェッチをする際の関数はこちらに記述
│   ├── stores			zustandを使った状態管理はこちらに記述
│   ├── types			ｂ
│   └── utils			ｂ
│   └── validations		フロント側で制御するバリデーションはこちらに記述
├── tailwind.config.ts	tailwindの設定ファイル
└── tsconfig.json		typescriptの設定
```

## 2. アカウント・認証管理

- 認証には Auth.js(NextAuth) を使用
- Database Adapters には prisma-adapter を使用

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

## 3. 導入ライブラリ

| lib                                                   | overview    |
| :---------------------------------------------------- | :---------- |
| [NextAuthv5](https://authjs.dev/guides/upgrade-to-v5) | 認証まわり  |
| [bcryptjs](https://www.npmjs.com/package/bcryptjs)    | ハッシュ化  |
| [nanoid](https://www.npmjs.com/package/nanoid)        | id 作成     |
| [react-hot-toast](https://react-hot-toast.com/)       | トースト UI |

## 4. ルール

- 実装時に知ったテクニックはコメントアウトで Tips と記述する
- shadcn のスタイルを変更するときはコメントアウトで Arrange と記述する

## 5. Prisma

| overview                                  | command                  |
| :---------------------------------------- | :----------------------- |
| prisma インスタンスを作成したい           | npx prisma generate      |
| DB に migrate file を作らずに反映させたい | npx prisma db push       |
| DB をリセットしたい                       | npx prisma migrate reset |

## 6. Tips

| overview                        | hints       |
| :------------------------------ | :---------- |
| tailwind でベースの設定をしたい | @layer base |

## Error

Error: 'sharp' is required to be installed in standalone mode for the image optimization to function correctly. Read more at: https://nextjs.org/docs/messages/sharp-missing-in-production

→https://nextjs.org/docs/messages/sharp-missing-in-production
→ ネクストスタートを使用する本番環境では、シャープをインストールすることを強く推奨する。

`$ npm install sharp`

## 7. local By Docker

- `docker-compose.yml` の階層まで移動する
- 同じ階層に `.env` ファイルがあるか確認（下記の項目で値が入っていれば OK）
  - DATABASE_URL
  - CLIENT_URL
  - NEXTAUTH_SECRET
  - NEXTAUTH_URL
  - AUTH_URL
- `$ docker compose up --build -d db client` image を build してから docker のコンテナを起動するコマンド
  - `db` `admin` `client` のコンテナが起動していれば OK
  - admin も起動しているのは `docker-compose.yml` で `depends_on: - admin` を指定しているため
  - client 側のアプリは `localhost://3000` でアクセス
- `$ npx prisma db seed` local の db の中身が消えていたら seed データをインサートする

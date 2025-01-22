### MeetRun

- 2024年10月~12月までの開発

| Index   | Description |
| ------- | ----------- |
| version | 5th-meetrun |
| DB      | PosgresQL   |
| Deploy  | vercel      |

### 開発環境の起動方法

1. DockerでPosgresqlのイメージを作成

- TOP階層でコマンド実行

```
docker compose up -d
```

2. テーブルの構築

- clientの階層に移動してコマンドを実行

```
cd client
npx prisma generate
npx prisma db push
```

3. 初期データの挿入

- prisma/seed.ts のファイル内で、`async function main() {}`内でコメントアウトされている関数のコメントアウトを解除して、下記のコマンドを実行

```
npx prisma seed
```

4. ローカル環境で起動

```
npx run dev
```

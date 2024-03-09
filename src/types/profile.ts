// プロフィールページで使用する型を定義（プロフィール画面からパスワード変更ができる使用のため、passwordの値も返却する型定義をしている）

import { ActiveArea, Job, User } from '@prisma/client'

export type Profile = User & {
  jobs?: Job[]
  activeAreas?: ActiveArea[]
}

/*
  [Tips] ★ サーバーコンポーネント側でsearchParamsを使うと、下記のエラーになるケースの対処法
  Dynamic server usage: Page couldn't be rendered statically because it used `nextUrl.searchParams`
  　↓
  動的にsearchParamsを取得しようとしたが失敗したケースで出るエラー
  　↓
  [Tips] force-dynamic を指定して動的にsearchParamsの値を取得する方法
  https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config
*/
export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { Storage } from '@google-cloud/storage'

export async function GET(req: NextRequest) {
  try {
    const fileName = req.nextUrl.searchParams.get('fileName')

    if (!fileName) {
      // [Tips] NextResponseを使ってJSON形式でレスポンスを返す（レスポンスに含めるエラーメッセージとStatusCodeを返却する）
      return NextResponse.json('ファイルが確認できませんでした', { status: 400 })
    }

    const storage = new Storage({
      // keyFilename: `conf/credentials/${process.env.KEY_FILENAME!}`, // jsonファイルのパスを指定するケースはこのように指定する
      credentials: JSON.parse(process.env.GOOGLE_CLOUD_CREDENTIALS!),
    })

    const bucket = storage.bucket(process.env.BUCKET_NAME!)
    const file = bucket.file(fileName)
    const options = {
      expires: Date.now() + 1 * 60 * 1000,
      fields: { 'x-goog-meta-test': 'data' },
    }

    const [response] = await file.generateSignedPostPolicyV4(options)

    return NextResponse.json(response, { status: 200 })
  } catch (error) {
    console.log('[UPDATE_GET]', error)
    return NextResponse.json('Internal Server Error', { status: 500 })
  }
}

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
      projectId: process.env.PROJECT_ID!,
      // keyFilename: `conf/credentials/${process.env.GOOGLE_APPLICATION_CREDENTIALS!}`,
      keyFilename: 'conf/credentials/gcp-storage-test.json',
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

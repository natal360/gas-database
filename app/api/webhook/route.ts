// app/api/webhook/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // 1. POSTデータを取得（JSON形式の場合）
    const body = await request.json();

    // 例：受け取ったデータをコンソールに表示
    console.log("Received data:", body);

    // 2. 外部サービスに返すレスポンス
    return NextResponse.json(
      { message: "データを受信しました" },
      { status: 200 },
    );
  } catch (error) {
    // エラーハンドリング
    return NextResponse.json(
      { error: "無効なリクエストです" },
      { status: 400 },
    );
  }
}

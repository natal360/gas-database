import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // セキュリティ設定
    // ヘッダーから認証トークンを取得
    const authHeader = request.headers.get("Authorization");

    // 環境変数に設定したシークレットキー（例: WEBHOOK_SECRET）
    const expectedSecret = process.env.WEBHOOK_SECRET;

    // トークンが未設定、または一致しない場合は401（未認証）を返す
    if (!authHeader || authHeader !== `Bearer ${expectedSecret}`) {
      return NextResponse.json(
        { error: "アクセス権限がありません" },
        { status: 401 },
      );
    }

    // 1. POSTデータを取得
    const body = await request.json();

    // GASから送られてきた配列データを取り出す（空なら空配列をデフォルトに）
    const sheetRows = body.data || [];

    if (sheetRows.length === 0) {
      return NextResponse.json(
        { message: "登録するデータがありません" },
        { status: 400 },
      );
    }

    // 2. Prismaを使ってデータベースに一括登録
    const result = await prisma.sheetData.createMany({
      data: sheetRows,
      skipDuplicates: true, // 任意：同じキー（ID等）のデータ重複時にエラーにせずスキップする場合
    });

    revalidatePath("/");

    // 3. 外部サービスに返すレスポンス
    return NextResponse.json(
      {
        message: "データを正常に登録しました",
        count: result.count, // 登録された件数が返ります
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Database insertion error:", error);

    return NextResponse.json(
      { error: "データの登録に失敗しました" },
      { status: 500 }, // サーバー内部エラー
    );
  }
}

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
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

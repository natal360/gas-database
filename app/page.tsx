// import prisma from "@/lib/prisma";

export default async function Home() {
  // const localCreate = async() => {
  //   const result = await prisma.sheetData.createMany({
  //     data:  { id: "a001", title: "test1" },
  //     skipDuplicates: true, // 任意：同じキー（ID等）のデータ重複時にエラーにせずスキップする場合
  //   });
  // }

  // localCreate()

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="">

      </main>
    </div>
  );
}

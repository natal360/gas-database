import prisma from "@/lib/prisma";

export default async function Home() {

  const sheets = await prisma.sheetData.findMany();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {sheets.map((sheet) => (
        <div key={sheet.id} className="w-32 flex gap-x-4 gap-y-2 bg-blue-950 p-2 border">
          <p>{sheet.id}</p>
          <p>{sheet.title}</p>
        </div>
      ))}
    </div>
  );
}

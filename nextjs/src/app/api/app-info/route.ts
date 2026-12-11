import { connection } from "next/server";

import { APP_MODE, isAppMode } from "@/api/app-info";

export async function GET() {
  await connection();

  const mode = process.env.APP_MODE ?? APP_MODE.Demo;
  const headers = { "Cache-Control": "no-store" };

  if (!isAppMode(mode)) {
    return Response.json(
      { status: 500, detail: "Internal Server Error" },
      { status: 500, headers },
    );
  }

  return Response.json({ mode }, { headers });
}

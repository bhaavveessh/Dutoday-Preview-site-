import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(3).max(120),
  body: z.string().min(10).max(5000),
  contact: z.string().optional()
});

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const payload = Object.fromEntries(form) as any;
  const parse = schema.safeParse(payload);
  if (!parse.success) return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });
  // TODO: store in DB or send email; for now just log server-side.
  console.log("New submission:", parse.data);
  return NextResponse.json({ ok: true });
}

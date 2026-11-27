import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "A paid ticket is required. Please purchase through the event page to receive your unique access QR." }, { status: 410 });
}

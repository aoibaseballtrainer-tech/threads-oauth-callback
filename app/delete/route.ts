import { NextResponse } from "next/server";

function confirmationCode() {
  return `del_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function GET(request: Request) {
  const baseUrl = new URL(request.url).origin;
  const code = confirmationCode();
  return NextResponse.json({
    url: `${baseUrl}/delete?code=${code}`,
    confirmation_code: code,
  });
}

export async function POST(request: Request) {
  const baseUrl = new URL(request.url).origin;
  const code = confirmationCode();
  return NextResponse.json({
    url: `${baseUrl}/delete?code=${code}`,
    confirmation_code: code,
  });
}

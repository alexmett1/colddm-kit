import { NextResponse } from "next/server";

// Checkout is disabled: ColdDM Kit is a billing prototype and takes no payments.
// The session-creation code is kept in src/lib/checkout.ts for reference.
export async function POST() {
  return NextResponse.json(
    {
      error: "Checkout is disabled. ColdDM Kit is a billing prototype and does not take payments.",
    },
    { status: 410 },
  );
}

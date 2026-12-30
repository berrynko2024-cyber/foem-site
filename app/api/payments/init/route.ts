import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { getMember } from "@/lib/supabaseServer";

export async function POST(request: Request) {
  try {
    const { orderId, customer, items, currency, amount } = await request.json();

    if (!orderId || !customer || !items || !currency || amount === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    // 로그인한 회원이면 주문을 회원 계정에 연결 (서버에서 확인한 회원 id만 사용)
    const member = await getMember();

    // pending_orders 테이블에 임시 주문 내역 적재
    const { error } = await supabase.from("pending_orders").upsert({
      order_id: orderId,
      customer,
      items,
      currency,
      amount,
      status: "pending",
      user_id: member?.id ?? null,
    });

    if (error) {
      console.error("Failed to insert pending order:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, orderId });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

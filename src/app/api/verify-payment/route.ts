import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    const text = `${razorpay_order_id}|${razorpay_payment_id}`;

    // Verify using our Key Secret
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET as string)
      .update(text)
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      // Signature is valid. Update our Postgres Order!
      await prisma.order.updateMany({
        where: { razorpayOrderId: razorpay_order_id },
        data: {
          status: "PAID",
          razorpayPaymentId: razorpay_payment_id,
        },
      });

      return NextResponse.json({
        success: true,
        message: "Payment verified successfully",
      });
    } else {
      return NextResponse.json(
        { success: false, message: "Invalid Signature" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Payment Verification Error:", error);
    return NextResponse.json({ error: "Verification Failed" }, { status: 500 });
  }
}

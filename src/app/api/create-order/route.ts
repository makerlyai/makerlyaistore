import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import prisma from "@/lib/prisma";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string,
  key_secret: process.env.RAZORPAY_KEY_SECRET as string,
});

export async function POST(req: Request) {
  try {
    const { items } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Securely calculate total by pulling prices directly from our Postgres Database
    let subtotal = 0;
    const orderItemsData = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return NextResponse.json({ error: `Product not found: ${item.productId}` }, { status: 404 });
      }

      subtotal += product.price * item.quantity;
      
      orderItemsData.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    // Adding 18% GST and fixed 200 INR shipping
    const gst = subtotal * 0.18;
    const shipping = 200;
    const total = subtotal + gst + shipping;

    // Create the DB Order First
    const dbOrder = await prisma.order.create({
      data: {
        subtotal,
        gst,
        shipping,
        total,
        status: "PENDING",
        items: {
          create: orderItemsData,
        },
      },
    });

    // Create Razorpay Order
    // Amount must be in the smallest currency unit (paise for INR)
    const options = {
      amount: Math.round(total * 100), 
      currency: "INR",
      receipt: dbOrder.id,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Update DB Order with Razorpay Order ID
    await prisma.order.update({
      where: { id: dbOrder.id },
      data: { razorpayOrderId: razorpayOrder.id },
    });

    return NextResponse.json({
      orderId: razorpayOrder.id,
      amount: options.amount,
      currency: options.currency,
      dbOrderId: dbOrder.id,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

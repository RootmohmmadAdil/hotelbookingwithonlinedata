import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderId, transactionId, status } = body;

    if (!orderId || !transactionId) {
      return NextResponse.json(
        { message: "Missing order or transaction ID" },
        { status: 400 }
      );
    }

    // Verify payment status with Paytm (in production)
    const paymentStatus =
      status === "TXN_SUCCESS" ? "Completed" : "Failed";

    return NextResponse.json({
      success: true,
      message: "Payment status updated",
      status: paymentStatus,
      transactionId,
    });
  } catch (error) {
    console.error("Paytm callback error:", error);
    return NextResponse.json(
      { message: "Payment verification failed" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, bookingId, userName, userEmail, userPhone } = body;

    if (!amount || !bookingId) {
      return NextResponse.json(
        { message: "Amount and booking ID required" },
        { status: 400 }
      );
    }

    const MERCHANT_KEY = process.env.PAYTM_MERCHANT_KEY || "";
    const MERCHANT_ID = process.env.PAYTM_MERCHANT_ID || "";
    const PAYTM_HOST = process.env.PAYTM_ENVIRONMENT === "prod"
      ? "https://securegw.paytm.in"
      : "https://securegw-stage.paytm.in";

    if (!MERCHANT_KEY || !MERCHANT_ID) {
      return NextResponse.json(
        {
          message: "Paytm credentials not configured",
          redirect: true,
          redirectUrl: `/hotels`,
        },
        { status: 200 }
      );
    }

    // Generate Paytm transaction token
    const orderId = `ORD_${bookingId}_${Date.now()}`;
    const txnAmount = amount.toString();
    const callbackUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/payments/paytm/callback`;

    const paytmParams = {
      requestType: "Payment",
      mid: MERCHANT_ID,
      orderId: orderId,
      custId: userEmail,
      industrType: "Retail",
      channel: "WEB",
      txnAmount: txnAmount,
      email: userEmail,
      phone: userPhone,
      website: "WEBSTAGING",
      callbackUrl: callbackUrl,
    };

    // Generate checksum (mock for now - in production, use actual Paytm API)
    const checksumString = Object.keys(paytmParams)
      .sort()
      .map((key) => `${key}=${paytmParams[key as keyof typeof paytmParams]}`)
      .join("&");

    const checksum = crypto
      .createHmac("sha256", MERCHANT_KEY)
      .update(checksumString)
      .digest("hex");

    // For demonstration, return redirect with form data
    const redirectUrl = `${PAYTM_HOST}/oltp-web/processTransaction`;

    return NextResponse.json({
      redirectUrl,
      formData: {
        ...paytmParams,
        checksum,
      },
      orderId,
    });
  } catch (error) {
    console.error("Paytm initiate error:", error);
    return NextResponse.json(
      { message: "Failed to initiate Paytm payment" },
      { status: 500 }
    );
  }
}

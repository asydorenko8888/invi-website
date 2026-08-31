import { NextResponse } from "next/server";

type QuotePayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  pickupLocation?: string;
  deliveryLocation?: string;
  freightType?: string;
  approximateWeight?: string;
  preferredPickupDate?: string;
  message?: string;
};

function field(label: string, value: string | undefined) {
  const trimmed = (value || "").trim();
  return `${label}: ${trimmed || "—"}`;
}

export async function POST(request: Request) {
  let body: QuotePayload;

  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const company = (body.company || "").trim();
  const pickupLocation = (body.pickupLocation || "").trim();
  const deliveryLocation = (body.deliveryLocation || "").trim();
  const freightType = (body.freightType || "").trim();
  const approximateWeight = (body.approximateWeight || "").trim();
  const preferredPickupDate = (body.preferredPickupDate || "").trim();
  const message = (body.message || "").trim();

  if (!name || !email || !phone) {
    return NextResponse.json(
      {
        ok: false,
        message: "Name, email, and phone are required.",
      },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const quoteToEmail = process.env.QUOTE_TO_EMAIL;

  if (!resendApiKey || !quoteToEmail) {
    console.error("[quote] Missing RESEND_API_KEY or QUOTE_TO_EMAIL");
    return NextResponse.json(
      {
        ok: false,
        message:
          "Online quote delivery is not connected yet. Please call +1 (786) 299-7727 or email ihvillc@gmail.com.",
      },
      { status: 503 }
    );
  }

  const textBody = [
    field("Name", name),
    field("Company", company),
    field("Email", email),
    field("Phone", phone),
    field("Pickup Location", pickupLocation),
    field("Delivery Location", deliveryLocation),
    field("Freight Type", freightType),
    field("Approximate Weight", approximateWeight),
    field("Preferred Pickup Date", preferredPickupDate),
    field("Message / Load Details", message),
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "IHVI LLC <onboarding@resend.dev>",
        to: [quoteToEmail],
        subject: "IHVI Quote Request",
        text: textBody,
        reply_to: email,
      }),
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      console.error("[quote] Resend API error", {
        status: resendResponse.status,
        body: errorBody,
      });
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to send quote request. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you. Your quote request was received.",
    });
  } catch (error) {
    console.error("[quote] Resend request failed", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to send quote request. Please try again.",
      },
      { status: 502 }
    );
  }
}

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

/**
 * Quote form endpoint.
 *
 * INTEGRATION NOTE:
 * Connect a real email/CRM provider here (Resend, Nodemailer, Formspree, etc.)
 * before enabling success responses in production.
 *
 * Until EMAIL_PROVIDER is configured, this route validates input and returns
 * a clear "not configured" response so the UI does not fake a successful send.
 */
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

  const providerConfigured = Boolean(
    process.env.RESEND_API_KEY || process.env.SMTP_HOST || process.env.FORMSPREE_ID
  );

  if (!providerConfigured) {
    console.info("[quote] Received quote request (email provider not configured)", {
      name,
      email,
      phone,
      company: body.company,
      pickupLocation: body.pickupLocation,
      deliveryLocation: body.deliveryLocation,
      freightType: body.freightType,
    });

    return NextResponse.json(
      {
        ok: false,
        message:
          "Online quote delivery is not connected yet. Please call +1 (786) 299-7727 or email ihvillc@gmail.com.",
      },
      { status: 503 }
    );
  }

  // Placeholder for future provider integration.
  return NextResponse.json({
    ok: true,
    message: "Thank you. Your quote request was received.",
  });
}

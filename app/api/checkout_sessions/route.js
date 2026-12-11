import { NextResponse } from "next/server"
import { headers } from "next/headers"

import { stripe } from "../../../lib/stripe"
import { getSessionServer } from "../../../lib/currentUserSession/getSessionServer"

export async function POST() {
  try {
    const { user } = await getSessionServer()
    const headersList = await headers()
    const origin = headersList.get("origin")

    console.log(user)

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price: "price_1UlLsjLEfmJ5QwBUdoV4cjyT",
          quantity: 1,
        },
      ],
      mode: "payment",
      customer_email: user?.email,
      metadata: {
        vendorId: user?.id,
      },
      success_url: `${origin}/success/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: "pizza_web_0001",
    })
    return NextResponse.redirect(session.url, 303)
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 }
    )
  }
}

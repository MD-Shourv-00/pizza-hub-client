import { redirect } from "next/navigation"

import { stripe } from "../../../lib/stripe"
import paymentAction from "../../../lib/apiAction/paymentAction"

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams

  if (!session_id)
    throw new Error("Please provide a valid session_id (`cs_test_...`)")

  const {
    status,
    customer_details,
    customer_email,
    payment_status,
    metadata,
    payment_intent,
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  })

  if (status === "open") {
    return redirect("/")
  }

  if (status === "complete" && payment_status === "paid") {
    console.log({
      status,
      customer_details,
      customer_email,
      payment_status,
      metadata,
      payment_intent,
    })

    const res = await paymentAction(session_id)
    console.log(res);

    return (
      <section id="success">
        <p>
          We appreciate your business! A confirmation email will be sent to{" "}
          {customer_details?.email}. If you have any questions, please email{" "}
          <a href="mailto:orders@example.com">orders@example.com</a>.
        </p>
      </section>
    )
  }
}

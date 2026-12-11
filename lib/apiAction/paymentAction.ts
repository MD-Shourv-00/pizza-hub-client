import { apiRequest } from "./fetchHelper";

export default async function paymentAction(session_id: string){
  const res = await apiRequest("/payment/checkout-verify", {method: "POST", body: {session_id}} )

  return res;


}
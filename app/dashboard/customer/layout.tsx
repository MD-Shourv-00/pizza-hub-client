import { checkUser } from "@/lib/currentUserSession/checkUser";

export default async function RoleLayout({
  children,
}: {
  children: React.ReactNode
}) {

  await checkUser("customer");
  return children
}

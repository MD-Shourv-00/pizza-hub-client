import { redirect } from "next/navigation";
import { getSessionServer } from "./getSessionServer"

export const checkUser = async (role: string) => {
    const {user} = await getSessionServer();

    if(user?.role !== role) redirect("/unauthorized")
}
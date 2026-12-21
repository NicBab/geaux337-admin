import { redirect } from "next/navigation";
import { clientUrl } from "@/config/auth";

export function AdminLogin() {
  return redirect(clientUrl + "/login");
}

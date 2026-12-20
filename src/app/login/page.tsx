import { AdminLogin } from "@/features/auth/components/AdminLogin";
export const metadata = { title: "Admin sign in" };
export default function Page() {
  return <AdminLogin preview={process.env.NODE_ENV === "development"} />;
}

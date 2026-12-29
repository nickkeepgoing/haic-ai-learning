import "server-only";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";

/** หน้าที่ต้องเข้าสู่ระบบก่อน */
export async function requirePageUser() {
  const u = await currentUser();
  if (!u) redirect("/login");
  return u;
}

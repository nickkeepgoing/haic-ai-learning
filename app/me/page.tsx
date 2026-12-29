import type { Metadata } from "next";
import { requirePageUser } from "@/lib/page";
import { MeForm } from "@/components/MeForm";

export const metadata: Metadata = { title: "บัญชีของฉัน" };
export const dynamic = "force-dynamic";

export default async function MePage() {
  const user = await requirePageUser();
  return (
    <>
      <div className="page-head"><div><h1>บัญชีของฉัน</h1><p>ชื่อเล่น: {user.nick}</p></div></div>
      <MeForm level={user.level} />
    </>
  );
}

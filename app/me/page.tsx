import type { Metadata } from "next";
import { requirePageUser } from "@/lib/page";
import { avatarUrl } from "@/lib/avatar";
import { getProgress } from "@/lib/store";
import { ALL_LESSONS, doneCount } from "@/lib/content";
import { Dots } from "@/components/Dots";
import { AvatarEditor } from "@/components/AvatarEditor";
import { MeForm } from "@/components/MeForm";

export const metadata: Metadata = { title: "บัญชีของฉัน" };
export const dynamic = "force-dynamic";

export default async function MePage() {
  const user = await requirePageUser();
  const prog = await getProgress(user.id);
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <h1>{user.nick}</h1>
          <Dots lessons={ALL_LESSONS} prog={prog} size="lg" grouped />
          <p className="lead">เรียนจบ {doneCount(prog)} จาก {ALL_LESSONS.length} บท</p>
        </div>
      </header>
      <div className="wrap page-body">
        <AvatarEditor nick={user.nick} url={await avatarUrl(user.id)} />
        <MeForm level={user.level} />
      </div>
    </>
  );
}

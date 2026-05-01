import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EcmoLayeredAnimation } from "@/components/EcmoLayeredAnimation";

export default function EcmoAnimationPage() {
  return (
    <main className="page-shell bg-white">
      <div className="content-wrap">
        <div className="mb-5 flex flex-wrap gap-3">
          <Link href="/" className="secondary-button">
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>
          <Link href="/theory" className="secondary-button">
            理论学习
          </Link>
        </div>
        <EcmoLayeredAnimation title="ECMO 分层血流与氧供动态演示" />
      </div>
    </main>
  );
}

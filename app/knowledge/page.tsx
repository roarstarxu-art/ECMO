import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EcmoKnowledgePage } from "@/components/knowledge/EcmoKnowledgePage";

export default function KnowledgePage() {
  return (
    <main className="page-shell">
      <div className="content-wrap">
        <Link href="/" className="secondary-button mb-5">
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>
        <EcmoKnowledgePage />
      </div>
    </main>
  );
}


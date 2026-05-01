import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RecordsDashboard } from "@/components/RecordsDashboard";

export default function RecordsPage() {
  return (
    <main className="page-shell">
      <div className="content-wrap">
        <Link href="/" className="secondary-button mb-5">
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>
        <RecordsDashboard />
      </div>
    </main>
  );
}

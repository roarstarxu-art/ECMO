import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TheoryCards } from "@/components/TheoryCards";

export default function TheoryPage() {
  return (
    <main className="page-shell">
      <div className="content-wrap">
        <Link href="/" className="secondary-button mb-5">
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>
        <TheoryCards />
      </div>
    </main>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { VVEcmoTrainingInterface } from "@/components/VVEcmoTrainingInterface";

export default function VVEcmoPage() {
  return (
    <main className="bg-white">
      <div className="px-4 pt-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-4 w-full max-w-7xl">
          <Link href="/" className="secondary-button">
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>
        </div>
      </div>
      <VVEcmoTrainingInterface />
    </main>
  );
}

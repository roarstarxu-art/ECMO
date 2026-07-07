import type { Metadata } from "next";
import "./globals.css";
import { AppHeader } from "@/components/AppHeader";
import { IphonePreviewFrame } from "@/components/IphonePreviewFrame";

export const metadata: Metadata = {
  title: "ECMO 模式选择培训系统",
  description: "基于虚拟患者交互的 VV / VA / VAV ECMO 模式识别、应用与护理观察训练平台"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <IphonePreviewFrame>
          <AppHeader />
          {children}
        </IphonePreviewFrame>
      </body>
    </html>
  );
}

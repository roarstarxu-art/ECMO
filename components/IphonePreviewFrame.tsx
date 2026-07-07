"use client";

import type { ReactNode } from "react";

interface IphonePreviewFrameProps {
  children: ReactNode;
}

export function IphonePreviewFrame({ children }: IphonePreviewFrameProps) {
  return (
    <div className="iphone-preview-stage">
      <div className="iphone-mobile-content">{children}</div>
    </div>
  );
}

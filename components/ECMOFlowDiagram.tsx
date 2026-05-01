import type { AnimationState, EcmoMode } from "@/lib/types";
import { ECMOScene } from "@/components/ECMOScene";

interface ECMOFlowDiagramProps {
  mode: EcmoMode;
  state: AnimationState;
}

export function ECMOFlowDiagram({ mode, state }: ECMOFlowDiagramProps) {
  return <ECMOScene mode={mode} state={state} />;
}

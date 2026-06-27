import { BackgroundGlow } from "./BackgroundGlow";
import { BackgroundGrid } from "./BackgroundGrid";
import { BackgroundNoise } from "./BackgroundNoise";

export function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-background">
      <BackgroundGlow />
      <BackgroundGrid />
      <BackgroundNoise />
    </div>
  );
}
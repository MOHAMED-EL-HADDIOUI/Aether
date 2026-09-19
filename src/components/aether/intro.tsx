import { Button } from "@/components/ui/button";
import { useAether } from "@/lib/store";

export function Intro() {
  const enter = useAether((s) => s.enter);

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center bg-bg px-6 text-center">
      <div className="rise-in stagger-1 mb-10 flex items-center justify-center">
        <span className="relative flex size-3 items-center justify-center">
          <span className="aether-ring absolute size-3 rounded-full bg-accent" />
          <span className="aether-breathe relative size-1.5 rounded-full bg-accent" />
        </span>
      </div>
      <h1 className="rise-in stagger-2 font-display text-3xl text-fg">Aether</h1>
      <p className="rise-in stagger-3 mt-4 max-w-sm text-base leading-relaxed text-muted">
        It sits across Palisade’s tools. It appears only when a decision, a risk, or an opening is actually worth the interruption.
      </p>
      <div className="rise-in stagger-4 mt-10">
        <Button variant="inverse" size="lg" onClick={enter}>
          Open Palisade
        </Button>
      </div>
      <p className="rise-in stagger-5 mt-8 text-xs tracking-wide text-subtle">No dashboard. One whisper at a time.</p>
    </main>
  );
}

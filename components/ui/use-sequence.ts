import { useEffect, useState } from "react";

export function useSequence(durations: number[], playing: boolean) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((step + 1) % durations.length), durations[step]);
    return () => clearTimeout(timer);
  }, [step, playing, durations]);

  return step;
}

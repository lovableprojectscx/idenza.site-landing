import { useEffect, useRef, useState } from "react";
import type { Delivery } from "@/lib/lead";

export type Status = "idle" | "invalid" | "sending" | Delivery["status"];

// Zero is reserved for the idle effect.
export const unlockDelay = (ms: number) => Math.max(1, ms);
export function useLeadSubmit(valid: boolean, send: () => Promise<Delivery>) {
  const [status, setStatus] = useState<Status>("idle");
  const [delay, setDelay] = useState(0);
  const locked = useRef(false);
  useEffect(() => {
    if (!delay) return;
    const timer = window.setTimeout(() => {
      locked.current = false;
      setDelay(0);
      setStatus("idle");
    }, delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (locked.current) return;
    if (!valid) return setStatus("invalid");
    locked.current = true;
    setStatus("sending");
    try {
      const result = await send();
      if (result.status === "accepted") return setStatus("accepted");
      if (result.status === "rejected" || result.status === "cooldown") {
        setDelay(unlockDelay(result.retryAfterMs));
        setStatus(result.status);
        return;
      }
    } catch {
      // The server may have accepted the submission before the response was lost.
    }
    setStatus("unknown");
  }
  return {
    status,
    handleSubmit,
    disabled: status !== "idle" && status !== "invalid",
    reset: () => {
      if (!locked.current) setStatus("idle");
    },
  };
}

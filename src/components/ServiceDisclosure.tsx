import type { ReactNode } from "react";
import "./service-disclosure.css";
export function ServiceDisclosure({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={"s132-disclosure " + className}>
      <summary>
        {label}
        <span className="s132-plus" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="s132-panel">{children}</div>
    </details>
  );
}

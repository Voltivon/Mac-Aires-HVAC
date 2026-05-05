"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_THRESHOLD = 320;
const COLLAPSED_LINE_CLAMP = "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:6] overflow-hidden";

export function ExpandableQuote({
  text,
  threshold = DEFAULT_THRESHOLD,
  className,
}: {
  text: string;
  threshold?: number;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const needsToggle = text.length > threshold;

  if (!needsToggle) {
    return <blockquote className={className}>“{text}”</blockquote>;
  }

  return (
    <div>
      <blockquote
        id={id}
        className={cn(className, !expanded && COLLAPSED_LINE_CLAMP)}
      >
        “{text}”
      </blockquote>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={id}
        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover focus-visible:shadow-focus rounded"
      >
        {expanded ? "Show less" : "Read full review"}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200 ease-trust",
            expanded && "rotate-180"
          )}
          aria-hidden
        />
      </button>
    </div>
  );
}

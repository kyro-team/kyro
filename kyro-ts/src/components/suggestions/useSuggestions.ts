import { useState } from "react";
import type { Suggestion } from "./SuggestionCard";

/** Hides removed suggestions, and can bring the last one back. */
export function useSuggestions<S extends Suggestion>(all: S[]) {
  const [removed, setRemoved] = useState<string[]>([]);
  const [last, setLast] = useState<string | null>(null);

  const remove = (suggestion: Suggestion) => {
    setRemoved((ids) => [...ids, suggestion.id]);
    setLast(suggestion.id);
  };

  const undo = last
    ? () => {
        setRemoved((ids) => ids.filter((id) => id !== last));
        setLast(null);
      }
    : undefined;

  return { suggestions: all.filter((s) => !removed.includes(s.id)), remove, undo };
}

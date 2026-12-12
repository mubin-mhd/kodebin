import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/use-debounce";
import { SearchIcon } from "./element-icons";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function ElementsSearchBar({ value, onChange }: Props) {
  const [draft, setDraft] = useState(value);
  const debounced = useDebounce(draft, 300);

  // Keep the field in sync when the URL changes (back button, tab switch).
  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (debounced !== value) onChange(debounced);
    // Only react to the debounced draft, never to external `value` changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <label className="flex border border-text-primary items-center gap-3 rounded-md bg-[#888] px-5 py-4 text-text-secondary focus-within:shadow-md">
      <SearchIcon />
      <span className="sr-only">Search components</span>
      <input
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Search components..."
        className="w-full bg-transparent text-lg text-text-primary outline-none placeholder:text-text-primary"
      />
    </label>
  );
}

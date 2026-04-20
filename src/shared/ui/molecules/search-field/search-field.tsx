import { type ChangeEvent } from "react";
import { searchBarSlots } from "@design-system/components/molecules/SearchBar/contract";
import { Button } from "../../atoms/button";
import { Input } from "../../atoms/input";

type SearchFieldProps = {
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  value: string;
};

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="7" strokeWidth="2" />
      <path d="M20 20L16.5 16.5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SearchField({
  onChange,
  onClear,
  placeholder = "Search courses",
  value,
}: SearchFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className={searchBarSlots.root}>
      <span className={searchBarSlots.icon}>
        <SearchIcon />
      </span>
      <Input
        className={searchBarSlots.input}
        onChange={handleChange}
        placeholder={placeholder}
        value={value}
      />
      {value && onClear ? (
        <Button
          aria-label="Clear search"
          className={searchBarSlots.clear}
          onClick={onClear}
          size="sm"
          type="button"
          variant="ghost"
        >
          x
        </Button>
      ) : null}
    </div>
  );
}

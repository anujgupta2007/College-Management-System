import React, { useState, useRef, useEffect } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

const Select: React.FC<SelectProps> = ({ label, options, error, value, onChange, className = "", ...props }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Find currently selected option
  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    setIsOpen(false);
    if (onChange) {
      // Simulate ChangeEvent for compatibility
      const event = {
        target: {
          name: props.name || "",
          value: optionValue,
        },
      } as unknown as React.ChangeEvent<HTMLSelectElement>;
      onChange(event);
    }
  };

  return (
    <div className="space-y-2 w-full relative" ref={containerRef}>
      <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
        {label}
      </label>

      {/* Hidden native select for form control binding */}
      <select
        {...props}
        value={value}
        onChange={onChange}
        className="sr-only"
        tabIndex={-1}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {/* Styled custom selector element */}
      <div className="relative group">
        <button
          type="button"
          onClick={() => !props.disabled && setIsOpen(!isOpen)}
          disabled={props.disabled}
          className={`flex h-12 w-full items-center justify-between rounded-2xl border bg-bg-surface px-4 py-2 text-sm transition-all duration-200 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 text-left disabled:opacity-50 disabled:cursor-not-allowed ${
            isOpen ? "border-accent-primary/60 ring-2 ring-accent-primary/20" : "border-border-subtle hover:border-zinc-700"
          } ${error ? "border-status-rejected-text ring-status-rejected-text/10" : ""} ${className}`}
        >
          <span className={!value ? "text-text-tertiary font-medium" : "text-text-primary font-medium"}>
            {selectedOption ? selectedOption.label : "Select..."}
          </span>
          <div className={`text-text-tertiary group-hover:text-text-secondary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </button>

        {/* Dropdown Options List */}
        {isOpen && (
          <div className="absolute left-0 right-0 mt-2 z-50 rounded-2xl bg-bg-surface border border-border-subtle shadow-2xl max-h-60 overflow-y-auto p-1 animate-in fade-in slide-in-from-top-2 duration-150 scrollbar">
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <div
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={`flex items-center justify-between px-4 py-2.5 text-sm rounded-xl cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? "bg-accent-primary/10 text-accent-primary font-semibold"
                      : "text-text-primary hover:bg-bg-surface-hover hover:text-white"
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent-primary">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-semibold text-status-rejected-text mt-1.5 animate-in fade-in slide-in-from-top-1 duration-150">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 shrink-0">
            <path fillRule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;

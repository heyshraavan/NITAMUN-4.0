import React, { useState, useRef, useEffect, useId, useMemo } from 'react';
import { Search, X, Check } from 'lucide-react';
import { PortfolioOption } from '../data/portfolios';

interface PortfolioAutocompleteProps {
  id: string;
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
  placeholder?: string;
  suggestions?: string[];
  options?: PortfolioOption[];
  strictSelection?: boolean;
  committee?: string;
  otherSelectedPortfolios?: string[];
  label: string;
}

export const PortfolioAutocomplete: React.FC<PortfolioAutocompleteProps> = ({
  id,
  value,
  onChange,
  disabled = false,
  placeholder = 'Type portfolio name...',
  suggestions = [],
  options,
  strictSelection = false,
  committee = '',
  otherSelectedPortfolios = [],
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [query, setQuery] = useState<string>(value);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  // Keep local search input synced with committed form value and committee selection
  useEffect(() => {
    setQuery(value);
  }, [value, committee]);

  const normalizedOptions: PortfolioOption[] = useMemo(() => {
    if (options !== undefined) return options;
    return suggestions.map((item) => ({
      displayName: item,
      value: item,
      aliases: [],
    }));
  }, [options, suggestions]);

  const activeText = strictSelection ? query : value;
  const trimmedValue = activeText.trim().toLowerCase();

  // Match against display name and search-only aliases; deduplicated per official option
  const filteredOptions = useMemo(() => {
    if (!trimmedValue) {
      return strictSelection ? normalizedOptions : [];
    }

    const exactMatches: PortfolioOption[] = [];
    const partialMatches: PortfolioOption[] = [];

    for (const opt of normalizedOptions) {
      const nameLower = opt.displayName.toLowerCase();
      const aliasesLower = opt.aliases.map((a) => a.toLowerCase());
      const isExact = nameLower === trimmedValue || aliasesLower.includes(trimmedValue);

      if (isExact) {
        exactMatches.push(opt);
      } else if (
        nameLower.includes(trimmedValue) ||
        aliasesLower.some((a) => a.includes(trimmedValue))
      ) {
        partialMatches.push(opt);
      }
    }

    return [...exactMatches, ...partialMatches];
  }, [normalizedOptions, strictSelection, trimmedValue]);

  const findExactApprovedOption = (text: string): PortfolioOption | undefined => {
    const norm = text.trim().toLowerCase();
    if (!norm) return undefined;
    return normalizedOptions.find((opt) => {
      if (opt.displayName.toLowerCase() === norm) return true;
      return opt.aliases.some((alias) => alias.toLowerCase() === norm);
    });
  };

  const commitStrictOrRevert = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setQuery('');
      if (value) onChange('');
      return;
    }

    const exact = findExactApprovedOption(trimmed);
    if (exact && !otherSelectedPortfolios.includes(exact.value)) {
      setQuery(exact.displayName);
      if (value !== exact.value) onChange(exact.value);
      return;
    }

    // Reject unapproved input by reverting to last valid approved selection (or empty)
    setQuery(value);
  };

  // Handle outside click to close dropdown and enforce strict selection on blur
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
        if (strictSelection) {
          commitStrictOrRevert(query);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [strictSelection, query, value, normalizedOptions, otherSelectedPortfolios]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen && (trimmedValue || strictSelection)) {
        setIsOpen(true);
        setHighlightedIndex(0);
      } else if (filteredOptions.length > 0) {
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isOpen && filteredOptions.length > 0) {
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1
        );
      }
    } else if (e.key === 'Enter') {
      if (isOpen && highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
        e.preventDefault();
        const selected = filteredOptions[highlightedIndex];
        if (!otherSelectedPortfolios.includes(selected.value)) {
          setQuery(selected.displayName);
          onChange(selected.value);
          setIsOpen(false);
          setHighlightedIndex(-1);
        }
      } else if (strictSelection) {
        e.preventDefault();
        commitStrictOrRevert(query);
        setIsOpen(false);
        setHighlightedIndex(-1);
      } else {
        // Allow user to keep manual input for non-strict committees (e.g. AIPPM)
        setIsOpen(false);
      }
    } else if (e.key === 'Escape') {
      if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
        if (strictSelection) {
          setQuery(value);
        }
      }
    } else if (e.key === 'Tab') {
      setIsOpen(false);
      setHighlightedIndex(-1);
      if (strictSelection) {
        commitStrictOrRevert(query);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    if (strictSelection) {
      setQuery(newVal);
      if (newVal.trim().length === 0 && value) {
        onChange('');
      }
      setIsOpen(true);
      setHighlightedIndex(-1);
    } else {
      onChange(newVal);
      if (newVal.trim().length > 0) {
        setIsOpen(true);
        setHighlightedIndex(-1);
      } else {
        setIsOpen(false);
      }
    }
  };

  const handleSelectOption = (option: PortfolioOption) => {
    setQuery(option.displayName);
    onChange(option.value);
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setQuery('');
    onChange('');
    setIsOpen(strictSelection);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-label={label}
          value={activeText}
          onChange={handleInputChange}
          onFocus={() => {
            if (strictSelection || trimmedValue.length > 0) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={disabled ? 'Select committee first' : placeholder}
          autoComplete="off"
          className="w-full px-3.5 py-2.5 pr-14 bg-[#F6F4EB] text-[#25231F] border border-[#25231F]/20 rounded-xs font-body text-xs sm:text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#CB1B29] disabled:bg-[#EBE9D8] disabled:text-[#25231F]/40 disabled:cursor-not-allowed placeholder:text-[#25231F]/40"
        />

        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {activeText && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-[#25231F]/50 hover:text-[#CB1B29] transition-colors cursor-pointer rounded-xs"
              aria-label="Clear portfolio"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <Search className="w-3.5 h-3.5 text-[#25231F]/40 pointer-events-none" />
        </div>
      </div>

      {/* Suggestion Dropdown */}
      {isOpen && !disabled && (strictSelection || trimmedValue.length > 0) && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1 max-h-56 overflow-y-auto bg-[#F6F4EB] border border-[#25231F]/20 rounded-xs shadow-xl z-30 overscroll-contain animate-in fade-in-50 duration-150"
        >
          {filteredOptions.length > 0 ? (
            <div className="py-1">
              <div className="px-3 py-1 text-[10px] font-mono-tech uppercase text-[#CB1B29] tracking-wider border-b border-[#25231F]/10 flex items-center justify-between">
                <span>{strictSelection ? 'Approved Portfolios' : 'Matching Portfolios'}</span>
                <span>{filteredOptions.length} found</span>
              </div>

              {filteredOptions.map((option, index) => {
                const isSelected = value.trim().toLowerCase() === option.value.toLowerCase();
                const isTaken = otherSelectedPortfolios.includes(option.value);
                const isHighlighted = highlightedIndex === index;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={isTaken}
                    onClick={() => !isTaken && handleSelectOption(option)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`w-full text-left px-3.5 py-2 text-xs font-body flex items-center justify-between transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#25231F] text-[#EBE9D8]'
                        : isSelected
                        ? 'bg-[#CB1B29]/10 text-[#CB1B29] font-medium'
                        : 'text-[#25231F] hover:bg-[#25231F]/5'
                    } ${isTaken ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    <span className="truncate pr-2">{option.displayName}</span>
                    {isTaken ? (
                      <span className="text-[10px] font-mono-tech text-[#CB1B29] shrink-0">
                        (Chosen)
                      </span>
                    ) : isSelected ? (
                      <Check className="w-3.5 h-3.5 text-[#CB1B29] shrink-0" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-3 text-xs font-mono-tech text-[#25231F]/70 space-y-1">
              <div className="text-[#CB1B29] font-semibold text-[11px]">
                {normalizedOptions.length === 0
                  ? 'No portfolios available'
                  : `No approved portfolio matching "${activeText}"`}
              </div>
              <p className="text-[10px] text-[#25231F]/60">
                {normalizedOptions.length === 0
                  ? 'Portfolio allocation details will be announced separately.'
                  : strictSelection
                  ? 'Only approved portfolios for this committee can be selected.'
                  : 'You can keep typing to submit this as a custom portfolio choice.'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

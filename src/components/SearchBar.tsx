import { useEffect, useState } from 'react';
import { searchCities } from '../api/weather';
import { useDebounce } from '../hooks/useDebounce';
import type { City } from '../types';

interface Props {
  onSelect: (city: City) => void;
}

export function SearchBar({ onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debouncedQuery = useDebounce(query.trim(), 350);

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setIsLoading(true);
    searchCities(debouncedQuery, controller.signal)
      .then((cities) => {
        setResults(cities);
        setActiveIndex(-1);
      })
      .catch(() => {
        if (!controller.signal.aborted) setResults([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  const choose = (city: City) => {
    onSelect(city);
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === 'Enter') {
      choose(results[activeIndex >= 0 ? activeIndex : 0]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const showDropdown = isOpen && debouncedQuery.length >= 2;

  return (
    <div className="search">
      <input
        className="search__input"
        type="search"
        placeholder="Search for a city…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        onKeyDown={handleKeyDown}
        aria-label="City"
        aria-expanded={showDropdown}
        role="combobox"
        aria-controls="city-list"
      />
      {showDropdown && (
        <ul className="search__list" id="city-list" role="listbox">
          {isLoading && <li className="search__hint">Searching…</li>}
          {!isLoading && results.length === 0 && <li className="search__hint">No cities found</li>}
          {results.map((city, i) => (
            <li
              key={city.id}
              role="option"
              aria-selected={i === activeIndex}
              className={`search__item ${i === activeIndex ? 'search__item--active' : ''}`}
              onMouseDown={() => choose(city)}
            >
              <span>{city.name}</span>
              <small>{[city.admin1, city.country].filter(Boolean).join(', ')}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

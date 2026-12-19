import { useEffect, useId, useState, type KeyboardEvent } from 'react';
import { searchIndex, type SearchItem } from '../data/content';
import { ArrowUpRight, SearchIcon } from './Icons';
import { Modal } from './Modal';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (target: SearchItem['target']) => void;
}

const suggestions = ['Villas', 'Interiors', 'Residential', 'Consultation'];

export function SearchDialog({ open, onClose, onNavigate }: SearchDialogProps) {
  const titleId = useId();
  const inputId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);

  const results: SearchItem[] = normalized
    ? searchIndex
        .filter((item) => {
          const haystack =
            `${item.title} ${item.category} ${item.description} ${item.keywords}`.toLowerCase();
          return tokens.every((token) => haystack.includes(token));
        })
        .slice(0, 7)
    : searchIndex.filter((item) => item.quick).slice(0, 4);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const active = document.getElementById(`search-result-${activeIndex}`);
    active?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const selectResult = (item: SearchItem) => {
    onNavigate(item.target);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter') {
      const item = results[activeIndex];
      if (item) {
        event.preventDefault();
        selectResult(item);
      }
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="search-panel"
      overlayClassName="modal--search"
      closeLabel="Close search"
    >
      <div className="search-dialog">
        <h2 id={titleId} className="sr-only">
          Search AAKRITI
        </h2>

        <div className="search-dialog__field">
          <SearchIcon size={21} className="search-dialog__icon" />
          <label htmlFor={inputId} className="sr-only">
            Search projects, services and pages
          </label>
          <input
            id={inputId}
            className="search-dialog__input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search projects, services, spaces&hellip;"
            autoComplete="off"
            spellCheck={false}
            data-autofocus
          />
        </div>

        <div className="search-dialog__suggestions">
          <span>Try</span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="search-dialog__chip"
              onClick={() => setQuery(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="search-dialog__results">
          <p className="search-dialog__label">
            {normalized ? `Results for "${query.trim()}"` : 'Quick links'}
            <span>{results.length} found</span>
          </p>

          {results.length > 0 ? (
            <ul className="search-results">
              {results.map((item, index) => (
                <li key={`${item.category}-${item.title}`}>
                  <button
                    type="button"
                    id={`search-result-${index}`}
                    className={`search-result ${index === activeIndex ? 'is-active' : ''}`.trim()}
                    onClick={() => selectResult(item)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                  >
                    <span className="search-result__icon" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                    <span className="search-result__body">
                      <span className="search-result__category">{item.category}</span>
                      <span className="search-result__title">{item.title}</span>
                      <span className="search-result__desc">{item.description}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="search-empty">
              <p>No matches for &ldquo;{query.trim()}&rdquo;.</p>
              <p>Try a broader term such as &ldquo;villa&rdquo;, &ldquo;interior&rdquo; or &ldquo;contact&rdquo;.</p>
            </div>
          )}
        </div>

        <div className="search-dialog__footer" aria-hidden="true">
          <span>
            <kbd>&uarr;</kbd>
            <kbd>&darr;</kbd> to navigate
          </span>
          <span>
            <kbd>Enter</kbd> to select
          </span>
          <span>
            <kbd>Esc</kbd> to close
          </span>
        </div>
      </div>
    </Modal>
  );
}

import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { PokeInput } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { useGetPokemonListQuery } from "@PokeStore/services/pokemonApi";
import { pokemonFrontSprite } from "@PokeUtils/spriteUrls";
import { formatId, getIdFromUrl, titleCase } from "@PokeUtils/typeColors";
import * as S from "./PokemonPicker.styles";

const DEX_SIZE = 1025;
const MAX_SUGGESTIONS = 8;

interface PokemonPickerProps {
  label: string;
  onPick: (name: string) => void;
  /** Names that cannot be picked again. */
  exclude?: readonly string[];
  disabled?: boolean;
}

/** Search box that suggests Pokémon by name or number. */
export default function PokemonPicker({
  label,
  onPick,
  exclude = [],
  disabled = false,
}: PokemonPickerProps) {
  const { t } = useAppTranslation();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const { data } = useGetPokemonListQuery({ limit: DEX_SIZE, offset: 0 });

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, "-");
    if (!q || !data) return [];
    const all = data.results
      .map(({ name, url }) => ({ name, id: getIdFromUrl(url) }))
      .filter((p) => !exclude.includes(p.name));
    const starts = all.filter((p) => p.name.startsWith(q) || String(p.id) === q);
    const contains = all.filter((p) => p.name.includes(q) && !starts.includes(p));
    return [...starts, ...contains].slice(0, MAX_SUGGESTIONS);
  }, [query, data, exclude]);

  const showList = isOpen && query.trim() !== "" && data !== undefined;

  const pick = (name: string) => {
    onPick(name);
    setQuery("");
    setIsOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") setIsOpen(false);
    if (!showList || matches.length === 0) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setHighlighted((i) => (i + step + matches.length) % matches.length);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      pick(matches[highlighted].name);
    }
  };

  return (
    <div css={S.root}>
      <PokeInput
        role="combobox"
        aria-label={label}
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          showList && matches.length > 0 ? `${listId}-${highlighted}` : undefined
        }
        autoComplete="off"
        placeholder={disabled ? label : t("LblSearchPlaceholder")}
        disabled={disabled}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlighted(0);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onKeyDown={onKeyDown}
      />
      {showList && (
        <ul id={listId} role="listbox" aria-label={label} css={S.list}>
          {matches.length === 0 && (
            <li css={S.empty}>{t("LblNoPokemonFound")}</li>
          )}
          {matches.map((p, i) => (
            <li
              key={p.name}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === highlighted}
              css={S.option(i === highlighted)}
              // Keeps focus in the box, so its blur does not close the list before the click.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(p.name)}
              onMouseEnter={() => setHighlighted(i)}
            >
              <img src={pokemonFrontSprite(p.id)} alt="" css={S.sprite} />
              <span css={S.name}>{titleCase(p.name)}</span>
              <span css={S.number}>{formatId(p.id)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { useId, useState } from "react";
import { PokeInput, PokeSelect } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { SORT_LABEL_KEYS } from "@PokeI18n/config";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  selectPanelFilterCount,
  setCollectionFilterId,
  setSearch,
  setSort,
  toggleFavouritesOnly,
  toggleType,
  type SortKey,
} from "@PokeStore/slices/filtersSlice";
import { ALL_TYPES, titleCase, typeBgColor } from "@PokeUtils/typeColors";
import * as S from "./FilterBar.styles";

/** Search, sort and filters for the list page. */
export default function FilterBar() {
  const { t } = useAppTranslation();
  const dispatch = useAppDispatch();
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const { search, sort, types, favouritesOnly, collectionFilterId } =
    useAppSelector((s) => s.filters);
  const activeCount = useAppSelector(selectPanelFilterCount);
  const collections = useAppSelector((s) => s.collections.collections);
  const savedCount = useAppSelector((s) => s.favorites.favourites.length);

  return (
    <section css={S.root} aria-label={t("LblFilters")}>
      <div css={S.searchRow}>
        <PokeInput
          type="search"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder={t("LblSearchPlaceholder")}
          aria-label={t("LblSearchPlaceholder")}
          leftAdornment={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          }
        />
        <button
          type="button"
          css={S.filtersBtn}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M4 7h16M7 12h10M10 17h4" />
          </svg>
          {t("LblFilters")}
          {activeCount > 0 && <span css={S.badge}>{activeCount}</span>}
        </button>
      </div>

      <div id={panelId} css={S.panel(isOpen)}>
        <PokeSelect
          aria-label={t("LblSortPrefix")}
          value={sort}
          onChange={(e) => dispatch(setSort(e.target.value as SortKey))}
        >
          {SORT_LABEL_KEYS.map((o) => (
            <option key={o.value} value={o.value}>
              {t("LblSortPrefix")} {t(o.key)}
            </option>
          ))}
        </PokeSelect>

        {collections.length > 0 && (
          <PokeSelect
            aria-label={t("LblCustomCollections")}
            value={collectionFilterId ?? ""}
            onChange={(e) =>
              dispatch(setCollectionFilterId(e.target.value || null))
            }
          >
            <option value="">{t("LblAllPokemon")}</option>
            {collections.map((c) => (
              <option key={c.id} value={c.id}>
                {t("LblCollectionOptionCount", {
                  name: c.name,
                  count: c.pokemonNames.length,
                })}
              </option>
            ))}
          </PokeSelect>
        )}

        <button
          type="button"
          css={S.favourites(favouritesOnly)}
          aria-pressed={favouritesOnly}
          onClick={() => dispatch(toggleFavouritesOnly())}
        >
          <svg
            viewBox="0 0 24 24"
            fill={favouritesOnly ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {t("LblFavouritesOnly")}
          {savedCount > 0 && <span css={S.badge}>{savedCount}</span>}
        </button>

        <div css={S.types} role="group" aria-label={t("LblTypes")}>
          {ALL_TYPES.map((type) => {
            const isActive = types.includes(type);
            return (
              <button
                key={type}
                type="button"
                css={S.type(typeBgColor[type], isActive)}
                aria-pressed={isActive}
                onClick={() => dispatch(toggleType(type))}
              >
                {titleCase(type)}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

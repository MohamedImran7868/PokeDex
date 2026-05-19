import { PokeInput, PokeSelect } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { setSearch, setSort, type SortKey } from "@PokeStore/slices/filtersSlice";
import { SORT_OPTIONS, useSearchBar } from "./useSearchBar";
import * as S from "./SearchBar.styles";

export default function SearchBar() {
  const { t } = useAppTranslation();
  const { dispatch, search, sort } = useSearchBar();

  return (
    <div css={S.row}>
      <div css={S.flex1}>
        <PokeInput
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder={t("LblSearchPlaceholder")}
          type="search"
          leftAdornment={
            <svg
              css={S.searchIcon}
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
      </div>
      <PokeSelect
        css={S.selectStretch}
        value={sort}
        onChange={(e) => dispatch(setSort(e.target.value as SortKey))}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {t("LblSortPrefix")} {t(o.key)}
          </option>
        ))}
      </PokeSelect>
    </div>
  );
}

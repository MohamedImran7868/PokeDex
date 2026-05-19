import { useAppTranslation } from "@PokeI18n";
import { toggleFavouritesOnly } from "@PokeStore/slices/filtersSlice";
import { useFavouriteFilter } from "./useFavouriteFilter";
import * as S from "./FavouriteFilter.styles";

export default function FavouriteFilter() {
  const { t } = useAppTranslation();
  const { dispatch, active, saved } = useFavouriteFilter();

  return (
    <div css={S.row}>
      <span css={S.label}>{t("LblFavorites")}</span>
      <button
        type="button"
        onClick={() => dispatch(toggleFavouritesOnly())}
        css={S.toggle(active)}
        aria-pressed={active}
      >
        <svg
          viewBox="0 0 24 24"
          css={S.heart}
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          />
        </svg>
        {t("LblFavouritesOnly")}
        {saved > 0 && <span css={S.countMini(active)}>{saved}</span>}
      </button>
    </div>
  );
}

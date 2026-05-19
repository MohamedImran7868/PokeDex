import { useAppTranslation } from "@PokeI18n";
import { ALL_TYPES, titleCase, typeBgColor } from "@PokeUtils/typeColors";
import { clearTypes, toggleType } from "@PokeStore/slices/filtersSlice";
import { useTypeFilter } from "./useTypeFilter";
import * as S from "./TypeFilter.styles";

export default function TypeFilter() {
  const { t } = useAppTranslation();
  const { dispatch, selected } = useTypeFilter();

  return (
    <div css={S.row}>
      <span css={S.label}>{t("LblTypes")}</span>
      {ALL_TYPES.map((t) => {
        const isActive = selected.includes(t);
        return (
          <button
            key={t}
            type="button"
            onClick={() => dispatch(toggleType(t))}
            css={S.typeBtn(typeBgColor[t], isActive)}
            aria-pressed={isActive}
          >
            {titleCase(t)}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button type="button" onClick={() => dispatch(clearTypes())} css={S.clearBtn}>
          {t("LblClear")}
        </button>
      )}
    </div>
  );
}

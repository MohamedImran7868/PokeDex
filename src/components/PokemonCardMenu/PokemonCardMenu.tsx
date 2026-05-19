import { useEffect, useRef, useState } from "react";
import AddToCollectionPanel from "@PokeComponent/AddToCollectionPanel";
import { PokeButton } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { zIndex } from "@PokeTheme/tokens";
import * as S from "./PokemonCardMenu.styles";

interface Props {
  pokemonName: string;
}

export default function PokemonCardMenu({ pokemonName }: Props) {
  const { t } = useAppTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div css={S.root} ref={rootRef}>
      <PokeButton
        type="button"
        variant="iconFloating"
        size="sm"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t("LblAriaOpenCardActions")}
      >
        <svg
          viewBox="0 0 24 24"
          css={S.menuIcon}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </PokeButton>

      {open && (
        <div css={S.popover(zIndex.menu)} role="menu">
          <div css={S.popoverHeader}>
            <p css={S.popoverHeaderText}>{t("LblQuickActions")}</p>
          </div>
          <div css={S.popoverSection}>
            <p css={S.sectionTitle}>{t("LblAddToCollection")}</p>
            <AddToCollectionPanel pokemonName={pokemonName} />
          </div>
        </div>
      )}
    </div>
  );
}

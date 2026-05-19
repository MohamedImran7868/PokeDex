import { useEffect, useRef, useState } from "react";
import AddToCollectionPanel from "@PokeComponent/AddToCollectionPanel";
import { PokeButton } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { zIndex } from "@PokeTheme/tokens";
import * as S from "./AddToCollectionDropdown.styles";

interface Props {
  pokemonName: string;
}

export default function AddToCollectionDropdown({ pokemonName }: Props) {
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
        variant="secondary"
        size="md"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <svg
          viewBox="0 0 24 24"
          css={S.icon}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
        {t("LblAddToCollection")}
        <svg
          viewBox="0 0 24 24"
          css={[S.icon, open ? S.chevronOpen : undefined]}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </PokeButton>

      {open && (
        <div css={S.dropdown(zIndex.dropdown)}>
          <AddToCollectionPanel pokemonName={pokemonName} />
        </div>
      )}
    </div>
  );
}

import { type FormEvent, useId, useState } from "react";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import {
  createCollectionWithPokemon,
  pokemonInCollection,
  togglePokemonInCollection,
} from "@PokeStore/slices/collectionsSlice";
import * as S from "./AddToCollectionPanel.styles";

interface Props {
  pokemonName: string;
}

export default function AddToCollectionPanel({ pokemonName }: Props) {
  const inputId = useId();
  const dispatch = useAppDispatch();
  const collections = useAppSelector((s) => s.collections.collections);
  const [newName, setNewName] = useState("");

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    const v = newName.trim();
    if (!v) return;
    dispatch(createCollectionWithPokemon({ collectionName: v, pokemonName }));
    setNewName("");
  };

  return (
    <div css={S.root}>
      {collections.length > 0 ?
        <div css={S.listScroll}>
          {collections.map((c) => {
            const inCol = pokemonInCollection(c, pokemonName);
            return (
              <button
                key={c.id}
                type="button"
                css={S.listBtn}
                onClick={() =>
                  dispatch(
                    togglePokemonInCollection({
                      collectionId: c.id,
                      pokemonName,
                    })
                  )
                }
              >
                <span css={S.nameTruncate}>{c.name}</span>
                <span css={S.mark(inCol)} aria-hidden>
                  {inCol ? "✓" : "+"}
                </span>
              </button>
            );
          })}
        </div>
      : <p css={S.emptyHint}>No collections yet — create one below.</p>}

      <form css={S.form} onSubmit={onCreate}>
        <label htmlFor={inputId} css={S.srOnly}>
          New collection name
        </label>
        <div css={S.formRow}>
          <input
            id={inputId}
            css={S.tinyInput}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Name your collection…"
          />
          <button type="submit" css={S.tinyBtn}>
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

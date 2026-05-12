import { type FormEvent, useId, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  createCollectionWithPokemon,
  pokemonInCollection,
  togglePokemonInCollection,
} from "@/store/slices/collectionsSlice";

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
    <div className="p-2 min-w-[220px] max-w-[min(100vw-2rem,280px)]">
      {collections.length > 0 ? (
        <div className="max-h-36 overflow-y-auto space-y-0.5 mb-2">
          {collections.map((c) => {
            const inCol = pokemonInCollection(c, pokemonName);
            return (
              <button
                key={c.id}
                type="button"
                className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-left text-sm font-medium text-slate-800 hover:bg-slate-100 transition"
                onClick={() =>
                  dispatch(
                    togglePokemonInCollection({
                      collectionId: c.id,
                      pokemonName,
                    })
                  )
                }
              >
                <span className="truncate">{c.name}</span>
                <span
                  className={`text-xs font-bold shrink-0 ${inCol ? "text-pokered" : "text-slate-300"}`}
                  aria-hidden
                >
                  {inCol ? "✓" : "+"}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-slate-500 px-2 pb-2">
          No collections yet — create one below.
        </p>
      )}

      <form onSubmit={onCreate} className="border-t border-slate-100 pt-2">
        <label htmlFor={inputId} className="sr-only">
          New collection name
        </label>
        <div className="flex gap-1.5 px-1">
          <input
            id={inputId}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Name your collection…"
            className="flex-1 min-w-0 text-xs rounded-lg border border-slate-200 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-pokered/30"
          />
          <button
            type="submit"
            className="px-2.5 py-1.5 rounded-lg bg-pokered text-white text-xs font-bold shrink-0 hover:bg-pokered2 transition"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

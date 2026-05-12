import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SortableCollectionCard from "@/components/collections/SortableCollectionCard";
import PokemonCard from "@/components/PokemonCard";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetPokemonListQuery } from "@/store/services/pokemonApi";
import {
  createCollection,
  deleteCollection,
  removePokemonFromCollection,
  renameCollection,
  setCollectionPokemonOrder,
} from "@/store/slices/collectionsSlice";
import { getIdFromUrl, titleCase } from "@/utils/typeColors";

export default function Collections() {
  const dispatch = useAppDispatch();
  const collections = useAppSelector((s) => s.collections.collections);

  const { data: dexData } = useGetPokemonListQuery({ limit: 1025, offset: 0 });
  const nationalDexByName = useMemo(() => {
    const m = new Map<string, number>();
    dexData?.results.forEach((r) => {
      m.set(r.name, getIdFromUrl(r.url));
    });
    return m;
  }, [dexData]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newCollectionName, setNewCollectionName] = useState("");
  const [renameValue, setRenameValue] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [reorderMode, setReorderMode] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const selected = useMemo(
    () => collections.find((c) => c.id === selectedId) ?? null,
    [collections, selectedId]
  );

  useEffect(() => {
    if (collections.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !collections.some((c) => c.id === selectedId)) {
      setSelectedId(collections[0].id);
    }
  }, [collections, selectedId]);

  useEffect(() => {
    if (!selected) return;
    setRenameValue(selected.name);
  }, [selected?.id, selected?.name]);

  useEffect(() => {
    setReorderMode(false);
  }, [selectedId]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newCollectionName.trim();
    if (!label) return;
    dispatch(createCollection({ name: label }));
    setNewCollectionName("");
  };

  const handleRenameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const label = renameValue.trim();
    if (!label) return;
    dispatch(renameCollection({ id: selected.id, name: label }));
    setRenaming(false);
  };

  const handleDeleteCollection = () => {
    if (!selected) return;
    if (
      !window.confirm(
        `Delete collection "${selected.name}"? This cannot be undone.`
      )
    ) {
      return;
    }
    dispatch(deleteCollection(selected.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (!selected || !reorderMode) return;
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const items = [...selected.pokemonNames];
    const oldIndex = items.indexOf(String(active.id));
    const newIndex = items.indexOf(String(over.id));
    if (oldIndex < 0 || newIndex < 0) return;
    dispatch(
      setCollectionPokemonOrder({
        collectionId: selected.id,
        pokemonNames: arrayMove(items, oldIndex, newIndex),
      })
    );
  };

  const pokemonNames = selected?.pokemonNames ?? [];

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
      <aside className="w-full lg:w-80 shrink-0 space-y-5 lg:sticky lg:top-24">
        <div>
          <p className="font-display text-[10px] tracking-widest text-pokered mb-1">
            LIBRARY
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Collections
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Create sets, manage Pokémon, and reorder them when needed.
          </p>
        </div>

        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-slate-200 bg-white p-4 card-shadow space-y-2"
        >
          <label htmlFor="new-coll" className="text-xs font-bold text-slate-600">
            New collection
          </label>
          <div className="flex gap-2">
            <input
              id="new-coll"
              value={newCollectionName}
              onChange={(e) => setNewCollectionName(e.target.value)}
              placeholder="Name…"
              className="flex-1 min-w-0 text-sm rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pokered/30"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-pokered text-white text-sm font-bold hover:bg-pokered2 transition shrink-0"
            >
              Create
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 card-shadow">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Your collections
          </h2>
          {collections.length === 0 ? (
            <p className="text-sm text-slate-500">No collections yet.</p>
          ) : (
            <ul className="space-y-1 max-h-48 overflow-y-auto pr-1">
              {collections.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full text-left rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      c.id === selectedId
                        ? "bg-pokered text-white shadow"
                        : "bg-slate-50 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span className="truncate block">{c.name}</span>
                    <span
                      className={`text-[11px] font-medium ${
                        c.id === selectedId ? "text-white/80" : "text-slate-500"
                      }`}
                    >
                      {c.pokemonNames.length} Pokémon
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {selected && (
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
              {renaming ? (
                <form onSubmit={handleRenameSubmit} className="flex gap-2">
                  <input
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    className="flex-1 text-sm rounded-lg border border-slate-200 px-2 py-1.5"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-2 py-1 text-xs font-bold bg-slate-900 text-white rounded-lg"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRenaming(false);
                      setRenameValue(selected.name);
                    }}
                    className="px-2 py-1 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRenaming(true)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
                  >
                    Rename
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteCollection}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {selected && pokemonNames.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 card-shadow">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Pokémon in this set
            </h2>
            <ol className="space-y-1 max-h-56 overflow-y-auto text-sm">
              {pokemonNames.map((n, idx) => (
                <li
                  key={n}
                  className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1.5"
                >
                  <span className="text-slate-400 text-xs font-mono w-5 shrink-0">
                    {idx + 1}.
                  </span>
                  <Link
                    to={`/pokemon/${n}`}
                    className="flex-1 truncate font-medium text-slate-800 capitalize hover:text-pokered"
                  >
                    {titleCase(n)}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        removePokemonFromCollection({
                          collectionId: selected.id,
                          pokemonName: n,
                        })
                      )
                    }
                    className="shrink-0 text-xs font-semibold text-rose-500 hover:text-rose-700 px-1"
                    aria-label={`Remove ${n}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </aside>

      <section className="flex-1 min-w-0 w-full space-y-4">
        {!selected ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
            <p className="font-semibold text-slate-700">
              Create a collection to get started.
            </p>
            <Link
              to="/"
              className="inline-block mt-4 text-sm font-semibold text-pokered hover:underline"
            >
              Browse the Pokédex
            </Link>
          </div>
        ) : pokemonNames.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center px-4">
            <p className="font-semibold text-slate-700">
              This collection is empty.
            </p>
            <p className="text-sm text-slate-500 mt-2">
              Add Pokémon from the Pokédex or a Pokémon page.
            </p>
            <Link
              to="/"
              className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-pokered text-white font-bold hover:bg-pokered2 transition"
            >
              Open Pokédex
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 capitalize">
                  {selected.name}
                </h2>
                <p className="text-sm text-slate-500">
                  {pokemonNames.length} Pokémon · same cards as the dashboard
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReorderMode((v) => !v)}
                aria-pressed={reorderMode}
                className={`px-4 py-2 rounded-xl text-sm font-bold border transition ${
                  reorderMode
                    ? "bg-pokered text-white border-pokered shadow"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {reorderMode ? "Done reordering" : "Change order"}
              </button>
            </div>

            {reorderMode && (
              <p className="text-sm text-slate-600 bg-amber-50 border border-amber-100 rounded-xl px-4 py-2">
                Drag any Pokémon card to reorder. Use the heart or ⋮ menu without
                dragging. Order saves when you drop a card.
              </p>
            )}

            {reorderMode ? (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={pokemonNames}
                  strategy={rectSortingStrategy}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {pokemonNames.map((n) => (
                      <SortableCollectionCard
                        key={n}
                        sortableId={n}
                        name={n}
                        id={nationalDexByName.get(n)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {pokemonNames.map((n) => (
                  <PokemonCard
                    key={n}
                    name={n}
                    id={nationalDexByName.get(n)}
                    fetchPriority="low"
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

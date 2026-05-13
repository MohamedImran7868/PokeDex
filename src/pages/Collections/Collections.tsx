import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { Link } from "react-router-dom";
import SortableCollectionCard from "@PokeComponent/collections/SortableCollectionCard";
import PokemonCard from "@PokeComponent/PokemonCard";
import { PokeButton, PokeGrid, PokeInput, PokeLink } from "@PokeComponent/ui";
import { removePokemonFromCollection } from "@PokeStore/slices/collectionsSlice";
import { titleCase } from "@PokeUtils/typeColors";
import * as S from "./Collections.styles";
import { useCollections } from "./useCollections";

export default function Collections() {
  const {
    dispatch,
    collections,
    nationalDexByName,
    selectedId,
    setSelectedId,
    newCollectionName,
    setNewCollectionName,
    renameValue,
    setRenameValue,
    renaming,
    setRenaming,
    reorderMode,
    setReorderMode,
    sensors,
    selected,
    handleCreate,
    handleRenameSubmit,
    handleDeleteCollection,
    handleDragEnd,
    pokemonNames,
  } = useCollections();

  return (
    <div css={S.layout}>
      <aside css={S.aside}>
        <div>
          <p css={S.kicker}>LIBRARY</p>
          <h1 css={S.pageTitle}>Collections</h1>
          <p css={S.lead}>
            Create sets, manage Pokémon, and reorder them when needed.
          </p>
        </div>

        <form css={S.card} onSubmit={handleCreate}>
          <div css={S.formStack}>
            <label htmlFor="new-coll" css={S.fieldLabel}>
              New collection
            </label>
            <div css={S.row}>
              <div css={S.flex1}>
                <PokeInput
                  id="new-coll"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="Name…"
                />
              </div>
              <PokeButton type="submit" variant="primary" size="md">
                Create
              </PokeButton>
            </div>
          </div>
        </form>

        <div css={S.card}>
          <h2 css={S.sectionTitle}>Your collections</h2>
          {collections.length === 0 ?
            <p css={S.emptyCollections}>No collections yet.</p>
          : <ul css={S.listUl}>
              {collections.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    css={S.listItemBtn(c.id === selectedId)}
                  >
                    <span css={S.listItemName}>{c.name}</span>
                    <span css={S.listItemMeta(c.id === selectedId)}>
                      {c.pokemonNames.length} Pokémon
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          }

          {selected && (
            <div css={S.manageBlock}>
              {renaming ?
                <form css={S.renameRow} onSubmit={handleRenameSubmit}>
                  <input
                    css={S.renameInput}
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    autoFocus
                  />
                  <PokeButton type="submit" variant="dark" size="xs">
                    Save
                  </PokeButton>
                  <PokeButton
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => {
                      setRenaming(false);
                      setRenameValue(selected.name);
                    }}
                  >
                    Cancel
                  </PokeButton>
                </form>
              : <div css={S.btnRow}>
                  <PokeButton
                    type="button"
                    variant="secondary"
                    size="xs"
                    onClick={() => setRenaming(true)}
                  >
                    Rename
                  </PokeButton>
                  <PokeButton
                    type="button"
                    variant="dangerOutline"
                    size="xs"
                    onClick={handleDeleteCollection}
                  >
                    Delete
                  </PokeButton>
                </div>
              }
            </div>
          )}
        </div>

        {selected && pokemonNames.length > 0 && (
          <div css={S.card}>
            <h2 css={S.sectionTitle}>Pokémon in this set</h2>
            <ol css={S.olList}>
              {pokemonNames.map((n, idx) => (
                <li key={n} css={S.pokemonRow}>
                  <span css={S.idx}>{idx + 1}.</span>
                  <Link css={S.pokeLink} to={`/pokemon/${n}`}>
                    {titleCase(n)}
                  </Link>
                  <button
                    type="button"
                    css={S.removeBtn}
                    onClick={() =>
                      dispatch(
                        removePokemonFromCollection({
                          collectionId: selected.id,
                          pokemonName: n,
                        })
                      )
                    }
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

      <section css={S.main}>
        {!selected ?
          <div css={S.dashedPanel}>
            <p css={S.mutedTitle}>Create a collection to get started.</p>
            <PokeLink to="/" variant="primaryInline" css={{ marginTop: "1rem" }}>
              Browse the Pokédex
            </PokeLink>
          </div>
        : pokemonNames.length === 0 ?
          <div css={S.dashedPanelSm}>
            <p css={S.mutedTitle}>This collection is empty.</p>
            <p css={S.mutedHint}>
              Add Pokémon from the Pokédex or a Pokémon page.
            </p>
            <PokeLink
              to="/"
              variant="primaryButton"
              css={{ marginTop: "1rem" }}
            >
              Open Pokédex
            </PokeLink>
          </div>
        : <>
            <div css={S.headerRow}>
              <div>
                <h2 css={S.collectionTitle}>{selected.name}</h2>
                <p css={S.collectionMeta}>
                  {pokemonNames.length} Pokémon · same cards as the dashboard
                </p>
              </div>
              <PokeButton
                type="button"
                size="md"
                variant={reorderMode ? "toggleOn" : "toggleOff"}
                aria-pressed={reorderMode}
                onClick={() => setReorderMode((v) => !v)}
              >
                {reorderMode ? "Done reordering" : "Change order"}
              </PokeButton>
            </div>

            {reorderMode && (
              <p css={S.reorderHint}>
                Drag any Pokémon card to reorder. Use the heart or ⋮ menu
                without dragging. Order saves when you drop a card.
              </p>
            )}

            {reorderMode ?
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={pokemonNames}
                  strategy={rectSortingStrategy}
                >
                  <PokeGrid>
                    {pokemonNames.map((n) => (
                      <SortableCollectionCard
                        key={n}
                        sortableId={n}
                        name={n}
                        id={nationalDexByName.get(n)}
                      />
                    ))}
                  </PokeGrid>
                </SortableContext>
              </DndContext>
            : <PokeGrid>
                {pokemonNames.map((n) => (
                  <PokemonCard
                    key={n}
                    name={n}
                    id={nationalDexByName.get(n)}
                    fetchPriority="low"
                  />
                ))}
              </PokeGrid>
            }
          </>
        }
      </section>
    </div>
  );
}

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
import { PokeButton, PokeInput, PokeLink } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { usePageTitle } from "../../hooks/usePageTitle";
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
  const { t } = useAppTranslation();
  usePageTitle(t("LblCollections"));

  return (
    <div css={S.layout}>
      <aside css={S.aside}>
        <div>
          <p css={S.kicker}>{t("LblLibrary")}</p>
          <h1 css={S.pageTitle}>{t("LblCollections")}</h1>
          <p css={S.lead}>{t("LblCollectionsLead")}</p>
        </div>

        <form css={S.card} onSubmit={handleCreate}>
          <div css={S.formStack}>
            <label htmlFor="new-coll" css={S.fieldLabel}>
              {t("LblNewCollection")}
            </label>
            <div css={S.row}>
              <div css={S.flex1}>
                <PokeInput
                  id="new-coll"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder={t("LblCollectionNamePlaceholder")}
                />
              </div>
              <PokeButton type="submit" variant="primary" size="md">
                {t("LblCreate")}
              </PokeButton>
            </div>
          </div>
        </form>

        <div css={S.card}>
          <h2 css={S.sectionTitle}>{t("LblYourCollections")}</h2>
          {collections.length === 0 ?
            <p css={S.emptyCollections}>{t("LblNoCollectionsYet")}</p>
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
                      {t("LblPokemonCount", { count: c.pokemonNames.length })}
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
                    {t("LblSave")}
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
                    {t("LblCancel")}
                  </PokeButton>
                </form>
              : <div css={S.btnRow}>
                  <PokeButton
                    type="button"
                    variant="secondary"
                    size="xs"
                    onClick={() => setRenaming(true)}
                  >
                    {t("LblRename")}
                  </PokeButton>
                  <PokeButton
                    type="button"
                    variant="dangerOutline"
                    size="xs"
                    onClick={handleDeleteCollection}
                  >
                    {t("LblDelete")}
                  </PokeButton>
                </div>
              }
            </div>
          )}
        </div>

        {selected && pokemonNames.length > 0 && (
          <div css={S.card}>
            <h2 css={S.sectionTitle}>{t("LblPokemonInThisSet")}</h2>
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
                    aria-label={t("LblAriaRemovePokemon", { name: n })}
                  >
                    {t("LblRemove")}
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
            <p css={S.mutedTitle}>{t("LblCreateCollectionToStart")}</p>
            <PokeLink to="/" variant="primaryInline" css={{ marginTop: "1rem" }}>
              {t("LblBrowsePokedex")}
            </PokeLink>
          </div>
        : pokemonNames.length === 0 ?
          <div css={S.dashedPanelSm}>
            <p css={S.mutedTitle}>{t("LblCollectionEmpty")}</p>
            <p css={S.mutedHint}>{t("LblCollectionEmptyHint")}</p>
            <PokeLink
              to="/"
              variant="primaryButton"
              css={{ marginTop: "1rem" }}
            >
              {t("LblOpenPokedex")}
            </PokeLink>
          </div>
        : <>
            <div css={S.headerRow}>
              <div>
                <h2 css={S.collectionTitle}>{selected.name}</h2>
                <p css={S.collectionMeta}>
                  {t("LblCollectionMeta", { count: pokemonNames.length })}
                </p>
              </div>
              <PokeButton
                type="button"
                size="md"
                variant={reorderMode ? "toggleOn" : "toggleOff"}
                aria-pressed={reorderMode}
                onClick={() => setReorderMode((v) => !v)}
              >
                {reorderMode ? t("LblDoneReordering") : t("LblChangeOrder")}
              </PokeButton>
            </div>

            {reorderMode && (
              <p css={S.reorderHint}>{t("LblReorderHint")}</p>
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
                  <div css={S.collectionGrid}>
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
            : <div css={S.collectionGrid}>
                {pokemonNames.map((n, i) => (
                  <PokemonCard
                    key={n}
                    name={n}
                    id={nationalDexByName.get(n)}
                    fetchPriority="low"
                    enterIndex={i}
                  />
                ))}
              </div>
            }
          </>
        }
      </section>
    </div>
  );
}

import {
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { useGetPokemonListQuery } from "@PokeStore/services/pokemonApi";
import {
  createCollection,
  deleteCollection,
  renameCollection,
  setCollectionPokemonOrder,
} from "@PokeStore/slices/collectionsSlice";
import { getLabel } from "@PokeI18n";
import { getIdFromUrl } from "@PokeUtils/typeColors";

export function useCollections() {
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
        getLabel("LblDeleteCollectionConfirm", { name: selected.name })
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

  return {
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
  };
}

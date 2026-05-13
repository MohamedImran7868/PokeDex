import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import PokemonCard from "@PokeComponent/PokemonCard";
import * as S from "./SortableCollectionCard.styles";

interface Props {
  /** Must match `name` and be unique within the sortable list. */
  sortableId: string;
  name: string;
  /** National Dex id for optimistic sprite (same as dashboard). */
  id?: number;
}

/** Whole card is draggable; fav + burger menu opt out via PokemonCard props. */
export default function SortableCollectionCard({
  sortableId,
  name,
  id,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: sortableId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 60 : undefined,
    opacity: isDragging ? 0.92 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      css={S.sortableRoot}
      {...attributes}
      {...listeners}
    >
      <PokemonCard
        name={name}
        id={id && id > 0 ? id : undefined}
        linkToDetail={false}
        isolateInteractiveControls
        fetchPriority="low"
      />
    </div>
  );
}

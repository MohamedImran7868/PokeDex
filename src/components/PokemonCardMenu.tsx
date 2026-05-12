import { useEffect, useRef, useState } from "react";
import AddToCollectionPanel from "@/components/AddToCollectionPanel";

interface Props {
  pokemonName: string;
}

export default function PokemonCardMenu({ pokemonName }: Props) {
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
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="p-2 rounded-full bg-white/95 text-slate-700 shadow-md border border-slate-200 hover:bg-white hover:text-slate-900 transition z-10"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Open card actions"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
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
      </button>

      {open && (
        <div
          className="absolute bottom-full right-0 mb-1.5 z-[60] w-[min(calc(100vw-2rem),280px)] rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden"
          role="menu"
        >
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Quick actions
            </p>
          </div>
          <div className="border-b border-slate-100">
            <p className="text-xs font-semibold text-slate-700 px-3 pt-2 pb-1">
              Add to collection
            </p>
            <AddToCollectionPanel pokemonName={pokemonName} />
          </div>
          {/* Future menu items go here */}
        </div>
      )}
    </div>
  );
}

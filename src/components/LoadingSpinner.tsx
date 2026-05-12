interface Props {
  label?: string;
}

export default function LoadingSpinner({ label = "Loading..." }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="relative w-16 h-16 rounded-full pokeball-bg border-2 border-slate-900 animate-spin-slow shadow-md" />
      <p className="text-sm font-semibold text-slate-500 animate-pulse-soft">
        {label}
      </p>
    </div>
  );
}

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-10 mt-20">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-[3px]
          border-transparent border-t-black border-r-black
          animate-spin" />
      </div>
      <span className="text-xs uppercase tracking-widest text-slate-500">
        Loading
      </span>
    </div>
  );
}
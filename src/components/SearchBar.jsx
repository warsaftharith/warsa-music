import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex w-full max-w-xs items-center gap-2 rounded-full border border-white/[0.07] bg-[#1a1a21] px-4 py-2.5">
      <Search size={17} className="shrink-0 text-zinc-500" />

      <input
        value={value}
        onChange={onChange}
        placeholder="Search your music..."
        className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-zinc-600"
      />
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBar({ initial = "", onDone, autoFocus }) {
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    onDone?.();
  };

  return (
    <form
      onSubmit={submit}
      className="flex w-full items-center border-b border-gold/60"
    >
      <Search size={16} className="shrink-0 text-gold" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoFocus={autoFocus}
        placeholder="Search perfumes, brands, notes..."
        className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-burgundy/40"
      />
      <button
        type="submit"
        className="shrink-0 text-[11px] uppercase tracking-widest text-burgundy transition hover:text-gold"
      >
        Search
      </button>
    </form>
  );
}

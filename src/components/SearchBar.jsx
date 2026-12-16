import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

// Home-page search: sends the visitor to the Explore page with the search applied.
export default function SearchBar() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/projects?q=${encodeURIComponent(q.trim())}` : "/projects");
  };

  return (
    <form onSubmit={submit} className="flex w-full max-w-xl items-center gap-2 rounded-xl border bg-white p-1.5 shadow-card focus-within:border-sky-400">
      <Search className="ml-3 size-5 shrink-0 text-muted-foreground" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search projects, e.g. hospital, e-commerce, Flutter"
        aria-label="Search projects"
        className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}

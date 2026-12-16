import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PackageSearch, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import ProjectCard from "@/components/ProjectCard";
import { allProjects, unique } from "@/lib/projects";
import { site } from "@/config/site";

const priceRanges = [
  { value: "0-3000", label: `Under ${site.currencySymbol}3,000`, min: 0, max: 3000 },
  { value: "3000-5000", label: `${site.currencySymbol}3,000 to ${site.currencySymbol}5,000`, min: 3000, max: 5000 },
  { value: "5000-99999", label: `Above ${site.currencySymbol}5,000`, min: 5000, max: Infinity },
];

const sorts = [
  { value: "latest", label: "Latest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export default function Explore() {
  // All filters live in the URL, so filtered pages can be shared and the back button works.
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const get = (k) => params.get(k) || "";
  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const q = get("q"), category = get("category"), language = get("language"),
        framework = get("framework"), database = get("database"), price = get("price"),
        sort = get("sort") || "latest";

  const options = useMemo(() => ({
    category: unique("category"), language: unique("language"),
    framework: unique("framework"), database: unique("database"),
  }), []);

  const results = useMemo(() => {
    const range = priceRanges.find((r) => r.value === price);
    const term = q.trim().toLowerCase();
    const list = allProjects.filter((p) => {
      if (term && ![p.title, p.id, p.shortDescription, p.language, p.framework, p.database, p.category].join(" ").toLowerCase().includes(term)) return false;
      if (category && p.category !== category) return false;
      if (language && p.language !== language) return false;
      if (framework && p.framework !== framework) return false;
      if (database && p.database !== database) return false;
      if (range && !(p.discountedPrice >= range.min && p.discountedPrice < range.max)) return false;
      return true;
    });
    list.sort((a, b) =>
      sort === "price-asc" ? a.discountedPrice - b.discountedPrice
      : sort === "price-desc" ? b.discountedPrice - a.discountedPrice
      : new Date(b.addedDate) - new Date(a.addedDate));
    return list;
  }, [q, category, language, framework, database, price, sort]);

  const activeCount = [category, language, framework, database, price].filter(Boolean).length;
  const clearAll = () => setParams(q ? { q } : {}, { replace: true });

  const FilterSelect = ({ id, label, value, items }) => (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select id={id} value={value} onChange={(e) => setParam(id, e.target.value)}>
        <option value="">All</option>
        {items.map((i) => <option key={i.value ?? i} value={i.value ?? i}>{i.label ?? i}</option>)}
      </Select>
    </div>
  );

  return (
    <>
      <section className="border-b bg-gradient-to-b from-sky-50 to-white">
        <div className="container py-12">
          <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl">Explore projects</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Search and filter {allProjects.length} ready-made projects. Every listing includes a video walkthrough.</p>
          <div className="relative mt-6 max-w-xl">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-10" value={q} onChange={(e) => setParam("q", e.target.value)} placeholder="Search by project name, ID or technology" aria-label="Search projects" />
          </div>
        </div>
      </section>

      <div className="container grid gap-8 py-10 lg:grid-cols-[270px_1fr]">
        <aside>
          <Button variant="outline" className="w-full lg:hidden" onClick={() => setShowFilters((s) => !s)}>
            <SlidersHorizontal /> Filters {activeCount > 0 && `(${activeCount})`}
          </Button>
          <div className={`${showFilters ? "mt-4 block" : "hidden"} space-y-4 rounded-xl border bg-card p-5 shadow-card lg:sticky lg:top-24 lg:block`}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-navy-900">Filters</h2>
              {activeCount > 0 && <button onClick={clearAll} className="text-xs font-semibold text-sky-500 hover:underline">Clear filters</button>}
            </div>
            <FilterSelect id="category" label="Category" value={category} items={options.category} />
            <FilterSelect id="language" label="Programming language" value={language} items={options.language} />
            <FilterSelect id="framework" label="Framework" value={framework} items={options.framework} />
            <FilterSelect id="database" label="Database" value={database} items={options.database} />
            <FilterSelect id="price" label="Price" value={price} items={priceRanges} />
          </div>
        </aside>

        <section>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Showing <strong className="text-navy-900">{results.length}</strong> of {allProjects.length} projects
            </p>
            <div className="flex items-center gap-2">
              <Label htmlFor="sort" className="whitespace-nowrap text-muted-foreground">Sort by</Label>
              <Select id="sort" value={sort} onChange={(e) => setParam("sort", e.target.value)} className="w-48">
                {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </Select>
            </div>
          </div>

          {results.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          ) : (
            <div className="grid place-items-center rounded-xl border border-dashed py-20 text-center">
              <PackageSearch className="size-10 text-sky-300" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy-900">No projects match these filters</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">Try removing a filter or searching with fewer words. You can also ask me on WhatsApp for a custom project.</p>
              <Button className="mt-5" variant="outline" onClick={() => setParams({}, { replace: true })}><X /> Reset everything</Button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

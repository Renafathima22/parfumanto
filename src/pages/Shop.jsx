import { Link, useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import PageHeader from "../components/PageHeader";
import Loading, { ErrorState, EmptyState } from "../components/Loading";
import { useProducts, useCategories } from "../hooks/useData";

const SORTS = {
  featured: {},
  "price-asc": { _sort: "price", _order: "asc" },
  "price-desc": { _sort: "price", _order: "desc" },
  popular: { _sort: "reviews", _order: "desc" },
  rating: { _sort: "rating", _order: "desc" },
};

const PRICES = [
  ["", "Any price"],
  ["0-100", "Under $100"],
  ["100-150", "$100 – $150"],
  ["150-200", "$150 – $200"],
  ["200-9999", "$200 +"],
];

export default function Shop() {
  const { category } = useParams();
  const [params, setParams] = useSearchParams();
  const brand = params.get("brand") || "";
  const price = params.get("price") || "";
  const sort = params.get("sort") || "featured";
  const [min, max] = price ? price.split("-") : ["", ""];

  const setParam = (key, value) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      return next;
    });
  };

  const { data: categories = [] } = useCategories();
  const { data, isLoading, isError, error, refetch, isFetching } = useProducts({
    category,
    brandId: brand,
    price_gte: min,
    price_lte: max,
    ...SORTS[sort],
  });

  const current = categories.find((c) => c.id === category);

  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title={current ? current.name : "All Fragrances"}
        text={
          current?.description ||
          "Discover a curated collection of the world's finest perfumes."
        }
      />
      <div className="container-luxe py-10">
        <div className="mb-8 flex flex-wrap justify-center gap-6 border-b border-beige pb-4">
          {[{ id: undefined, name: "All" }, ...categories].map((c) => (
            <Link
              key={c.id || "all"}
              to={c.id ? `/shop/${c.id}` : "/shop"}
              className={`text-[11px] uppercase tracking-[0.18em] transition-colors ${
                category === c.id ? "text-gold font-medium" : "text-burgundy hover:text-gold"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <select
            value={price}
            onChange={(e) => setParam("price", e.target.value)}
            className="input-luxe !w-auto cursor-pointer"
            aria-label="Filter by price"
          >
            {PRICES.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) =>
              setParam("sort", e.target.value === "featured" ? "" : e.target.value)
            }
            className="input-luxe !w-auto cursor-pointer md:ml-auto"
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="popular">Most popular</option>
            <option value="rating">Top rated</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>

          {(brand || price || (sort && sort !== "featured")) && (
            <button
              onClick={() => setParams({})}
              className="text-[11px] uppercase tracking-widest text-burgundy/70 underline hover:text-burgundy"
            >
              Clear filters
            </button>
          )}
        </div>

        {isLoading && <Loading label="Loading fragrance collection..." />}
        {isError && (
          <ErrorState message={error?.message || "Failed to load products."} onRetry={refetch} />
        )}
        {!isLoading && !isError && data?.length === 0 && (
          <EmptyState
            title="No fragrances found"
            text="Try changing or clearing your filters to see more results."
          />
        )}
        {!isLoading && !isError && data && data.length > 0 && (
          <>
            <p className="mb-6 text-xs text-burgundy/60">
              Showing {data.length} fragrance{data.length === 1 ? "" : "s"}{" "}
              {isFetching && "· updating..."}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {data.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

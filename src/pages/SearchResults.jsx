import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import Loading, { ErrorState, EmptyState } from "../components/Loading";
import { useProducts } from "../hooks/useData";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const trimmed = q.trim();
  const { data, isLoading, isError, error, refetch } = useProducts(
    { q: trimmed },
    { enabled: Boolean(trimmed) }
  );

  return (
    <>
      <PageHeader
        eyebrow="Search"
        title={trimmed ? `Results for “${trimmed}”` : "Search Our Collection"}
      />
      <div className="container-luxe py-10">
        <div className="mx-auto mb-10 max-w-xl">
          <SearchBar key={trimmed} initial={trimmed} />
        </div>

        {!trimmed && (
          <EmptyState
            title="Start typing to search"
            text="Search by fragrance name, perfume house, or scent notes."
          />
        )}

        {trimmed && isLoading && <Loading label="Searching our catalogue..." />}
        {trimmed && isError && (
          <ErrorState message={error?.message || "Search failed."} onRetry={refetch} />
        )}
        {trimmed && !isLoading && !isError && data?.length === 0 && (
          <EmptyState
            title="No matches found"
            text={`No fragrances matched “${trimmed}”. Try searching for a different note or brand.`}
            to="/shop"
            action="Browse All Fragrances"
          />
        )}
        {trimmed && !isLoading && !isError && data?.length > 0 && (
          <>
            <p className="mb-6 text-xs text-burgundy/60">
              Found {data.length} fragrance{data.length === 1 ? "" : "s"} for “{trimmed}”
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

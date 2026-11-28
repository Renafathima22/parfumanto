import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Loading, { ErrorState, EmptyState } from "../components/Loading";
import { useBrands } from "../hooks/useData";

export default function Brands() {
  const { data, isLoading, isError, error, refetch } = useBrands();
  return (
    <>
      <PageHeader eyebrow="The Houses" title="Our Brands" text="The world's most celebrated perfume houses, in one place." />
      <div className="container-luxe py-14">
        {isLoading && <Loading />}
        {isError && <ErrorState message={error.message} onRetry={refetch} />}
        {data?.length === 0 && <EmptyState title="No brands yet" />}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data?.map((b) => (
            <Link key={b.id} to={`/brands/${b.id}`} className="group border border-beige bg-white/50 p-8 text-center transition hover:border-gold hover:bg-cream">
              <h3 className="text-2xl">{b.name}</h3>
              <p className="eyebrow mt-2">{b.country} · {b.founded}</p>
              <p className="mt-4 line-clamp-3 text-sm text-burgundy/70">{b.description}</p>
              <span className="mt-5 inline-block text-[11px] uppercase tracking-widest underline-offset-4 group-hover:underline">Explore</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

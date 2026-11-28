import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";
import Loading, { ErrorState, EmptyState } from "../components/Loading";
import { useBrand, useProducts } from "../hooks/useData";

export default function BrandDetails() {
  const { id } = useParams();
  const brand = useBrand(id);
  const products = useProducts({ brandId: id }, { enabled: !!id });

  if (brand.isLoading) return <Loading label="Loading perfume house..." />;
  if (brand.isError || !brand.data) {
    return (
      <div className="container-luxe py-16">
        <ErrorState
          message="This brand could not be found."
          onRetry={brand.refetch}
        />
      </div>
    );
  }

  const b = brand.data;
  const eyebrowText = [b.country, b.founded ? `Est. ${b.founded}` : ""]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <PageHeader
        eyebrow={eyebrowText || "Perfume House"}
        title={b.name}
        text={b.description}
      />
      <div className="container-luxe py-14">
        <Link to="/brands" className="text-xs underline hover:text-gold">
          ← All brands
        </Link>

        {products.isLoading && <Loading label="Loading fragrances..." />}
        {products.isError && (
          <ErrorState
            message={products.error?.message || "Failed to load fragrances."}
            onRetry={products.refetch}
          />
        )}
        {!products.isLoading && !products.isError && products.data?.length === 0 && (
          <EmptyState
            title="No fragrances yet"
            text="This house has no products in our collection right now."
            to="/shop"
            action="Browse the shop"
          />
        )}
        {products.data && products.data.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {products.data.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

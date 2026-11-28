import {
  ArrowRight,
  ArrowUpRight,
  Gem,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Loading, { EmptyState, ErrorState } from "../components/Loading";
import ProductCard from "../components/ProductCard";
import { useCategories, useProducts } from "../hooks/useData";

const benefits = [
  { Icon: Truck, title: "Complimentary delivery", text: "On orders over $50" },
  { Icon: ShieldCheck, title: "Authenticity assured", text: "Genuine fragrances only" },
  { Icon: Gem, title: "Thoughtfully curated", text: "Iconic and niche scents" },
  { Icon: RefreshCw, title: "Easy returns", text: "Within 14 days" },
];

const categoryVisuals = {
  women: {
    image: "https://i.pinimg.com/1200x/58/49/6c/58496c8448a20534c5bfe259dc75259a.jpg",
    description: "Soft florals, luminous fruits and elegant signatures.",
  },
  men: {
    image: "https://i.pinimg.com/736x/4f/ea/71/4fea716ab26754515c752d1c0087e8c7.jpg",
    description: "Confident woods, fresh notes and timeless classics.",
  },
  unisex: {
    image: "https://i.pinimg.com/1200x/ce/c3/37/cec33730d0e355e48f444b30ec7b6792.jpg",
    description: "Expressive compositions made to be shared.",
  },
  niche: {
    image: "https://i.pinimg.com/736x/66/0c/51/660c51430fc3f93f84ee1cc8e4d49c90.jpg",
    description: "Distinctive blends for the curious fragrance lover.",
  },
};

export default function Home() {
  const {
    data: bestSellers = [],
    isLoading: productsLoading,
    isError: productsError,
    error: productsErrorMessage,
    refetch: refetchProducts,
  } = useProducts({ bestseller: true, _limit: 4 });

  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
    error: categoriesErrorMessage,
    refetch: refetchCategories,
  } = useCategories();

  return (
    <>
      <Hero />

      {/* Brand value benefits */}
      <section className="border-b border-beige/60 bg-cream/40 py-8">
        <div className="container-luxe">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            {benefits.map(({ Icon, title, text }) => (
              <div key={title} className="flex flex-col items-center text-center">
                <Icon size={22} strokeWidth={1.2} className="text-gold" />
                <h3 className="mt-3 text-xs font-medium uppercase tracking-widest text-burgundy">
                  {title}
                </h3>
                <p className="mt-1 text-[11px] text-burgundy/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by collection */}
      <section className="py-16 md:py-20">
        <div className="container-luxe">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow">Find your fragrance</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">Explore by collection</h2>
            <p className="mt-3 text-sm leading-relaxed text-burgundy/65">
              From delicate everyday favourites to bold, memorable blends, discover a scent that feels like you.
            </p>
          </div>

          {categoriesLoading && <Loading label="Loading collections..." />}
          {categoriesError && (
            <ErrorState message={categoriesErrorMessage?.message} onRetry={refetchCategories} />
          )}
          {!categoriesLoading && !categoriesError && categories.length > 0 && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {categories.map((category) => {
                const visual = categoryVisuals[category.id] || categoryVisuals.unisex;
                return (
                  <Link
                    key={category.id}
                    to={`/shop/${category.id}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-beige/40">
                      <img
                        src={visual.image}
                        alt={`${category.name} fragrance collection`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-burgundy/75 via-burgundy/5 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-cream md:p-5">
                        <h3 className="font-serif text-2xl md:text-3xl">{category.name}</h3>
                        <p className="mt-1 text-[10px] leading-relaxed text-cream/85 md:text-xs">
                          {visual.description}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.16em]">
                          Explore <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-cream/55 py-16 md:py-20">
        <div className="container-luxe">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Loved by fragrance lovers</p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl">Best sellers</h2>
              <p className="mt-2 max-w-lg text-sm text-burgundy/65">
                Discover the scents our customers keep coming back to.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border-b border-gold pb-1 text-[10px] uppercase tracking-[0.16em] transition hover:text-gold"
            >
              Shop all fragrances <ArrowRight size={14} />
            </Link>
          </div>

          {productsLoading && <Loading label="Loading best sellers..." />}
          {productsError && (
            <ErrorState message={productsErrorMessage?.message} onRetry={refetchProducts} />
          )}
          {bestSellers.length === 0 && !productsLoading && !productsError && (
            <EmptyState
              title="Our collection is being refreshed"
              text="Please check back soon for our featured fragrances."
            />
          )}
          {bestSellers.length > 0 && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Shopping callout */}
      <section className="container-luxe py-16 text-center md:py-20">
        <p className="eyebrow">Your next signature scent awaits</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl md:text-4xl">
          Make every moment memorable.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-burgundy/65">
          Browse our fragrance collection and find the notes that speak to you.
        </p>
        <Link to="/shop" className="btn-solid mt-7">
          Explore the collection <ArrowRight size={14} />
        </Link>
      </section>
    </>
  );
}

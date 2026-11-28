import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden">
      <div className="relative h-[650px] w-full md:h-[780px] lg:h-[750px]">
        {/* Hero Background Image */}
        <img
          src="https://i.pinimg.com/1200x/b6/56/80/b65680d971fc82dab4385b0dab88b7f7.jpg"
          alt="Perfume collection"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark overlay for text visibility */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Hero Content */}
        <div className="container-luxe relative z-10 flex h-full items-center px-6">
          <div className="max-w-lg">
            <p className="eyebrow text-gray-900">PARFUMANTO</p>

            <h1 className="my-5 font-serif text-5xl leading-tight text-gray-900 md:text-6xl lg:text-7xl">
              Fragrance
              <span className="block italic">that stays with you</span>
            </h1>

            <p className="max-w-md text-sm leading-7 text-gray-800 md:text-base">
              Discover a curated collection of the world's finest perfumes.
            </p>

            <Link to="/shop" className="btn-solid mt-8">
              Explore Collection
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section >
  );
}

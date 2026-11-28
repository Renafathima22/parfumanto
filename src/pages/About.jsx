import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="More than a fragrance." text="A curated space for those who appreciate beauty in the details." />
      <section className="container-luxe grid items-center gap-12 py-16 md:grid-cols-2">
        <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80" alt="" className="aspect-[4/5] w-full object-cover" />
        <div>
          <h2 className="text-3xl md:text-4xl">Our story</h2>
          <p className="mt-5 text-sm leading-relaxed text-burgundy/80">Parfumanto was founded on a simple belief: a perfume is the most intimate form of luxury. We work directly with respected houses to bring you authentic fragrances, thoughtfully selected and beautifully presented.</p>
          <p className="mt-4 text-sm leading-relaxed text-burgundy/80">Every bottle we sell is 100% authentic and carefully packed. Our team is here to help you find a scent that feels like yours.</p>
          <Link to="/shop" className="btn-solid mt-8">Explore Collection</Link>
        </div>
      </section>
      <section className="bg-cream py-16">
        <div className="container-luxe grid gap-8 text-center md:grid-cols-3">
          {[["Authentic", "Sourced only from brands and authorised distributors."], ["Curated", "A focused edit of icons and rare discoveries."], ["Considered", "Gift-ready packaging and 14-day easy returns."]].map(([t, d]) => (
            <div key={t}><h3 className="text-2xl">{t}</h3><p className="mt-2 text-sm text-burgundy/70">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="container-luxe max-w-3xl space-y-10 py-16 text-sm leading-relaxed text-burgundy/80">
        <div id="privacy"><h3 className="text-2xl text-burgundy">Privacy Policy</h3><p className="mt-2">We collect only the information needed to process your orders and improve your experience. We never sell your personal data.</p></div>
        <div id="terms"><h3 className="text-2xl text-burgundy">Terms of Service</h3><p className="mt-2">By using this site you agree to our ordering, shipping and returns terms. Items may be returned unopened within 14 days of delivery.</p></div>
      </section>
    </>
  );
}

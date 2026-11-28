export default function PageHeader({ eyebrow, title, text }) {
  return (
    <div className="bg-cream py-14 text-center">
      <div className="container-luxe">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
        {text && <p className="mx-auto mt-4 max-w-xl text-sm text-burgundy/70">{text}</p>}
      </div>
    </div>
  );
}

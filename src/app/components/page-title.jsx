export default function PageTitle({ title, description }) {
  return (
    <section className="bg-[url('/assets/images/about/main-bg.webp')] py-32 bg-cover bg-center bg-no-repeat">
      <div className="container text-center text-white">
        <h2 className="text-4xl">{title}</h2>
        <p className="mt-4 max-w-4xl mx-auto">{description}</p>
      </div>
    </section>
  );
}

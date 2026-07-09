const clients = [
  "Public Schools",
  "Private Schools",
  "Senior Schools",
  "Teachers",
  "School Administrators",
  "Education Institutions",
  "Training Centres",
  "Education Entrepreneurs",
];

export default function Clients() {
  return (
    <section id="clients" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="margin-rule max-w-2xl">
          <p className="eyebrow mb-4">Who We Serve</p>
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Built for everyone shaping education in Kenya
          </h2>
          <p className="mt-4 text-lg text-navy-700">
            Whether you run one school or train hundreds of teachers, Koritech
            has a solution sized for you.
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap gap-3">
          {clients.map((client) => (
            <li
              key={client}
              className="rounded-full border border-navy-100 bg-navy-50 px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-gold-500 hover:bg-gold-100"
            >
              {client}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

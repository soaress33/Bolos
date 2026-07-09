export default function HeroSection() {
  return (
    <section className="w-full bg-yellow-400 px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-900">
          Bolos artesanais
        </p>
        <h1 className="text-4xl font-black text-yellow-950 sm:text-5xl">
          Bolos do Zambrota
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-yellow-900">
          Bolos frescos, opções personalizadas para festas e atendimento com carinho — feito para adoçar seus momentos.
        </p>
        <a
          href="#contato"
          className="mt-6 inline-block rounded-full bg-yellow-950 px-5 py-3 font-semibold text-white"
        >
          Peça agora
        </a>
      </div>
    </section>
  );
}

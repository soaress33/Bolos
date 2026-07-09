export default function CTASection() {
  return (
    <section id="contato" className="w-full bg-yellow-950 px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-4xl text-center text-yellow-50">
        <h2 className="text-2xl font-bold">Bolos do Zambrota</h2>
        <p className="mt-3 text-yellow-200">
          Encomendas personalizadas e bolos fresquinhos — peça pelo WhatsApp ou venha nos visitar.
        </p>
        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full bg-yellow-400 px-5 py-3 font-semibold text-yellow-950"
        >
          Peça pelo WhatsApp
        </a>
      </div>
    </section>
  );
}

import TopBar from "./components/TopBar";
import HeroSection from "./components/HeroSection";
import FeatureCard from "./components/FeatureCard";
import CTASection from "./components/CTASection";

const features = [
  {
    title: "Bolos frescos",
    description: "Bolos preparados diariamente com ingredientes de qualidade.",
  },
  {
    title: "Encomendas personalizadas",
    description: "Decorações e sabores sob medida para festas e datas especiais.",
  },
  {
    title: "Entrega local",
    description: "Entrega rápida no bairro para quem precisa de praticidade.",
  },
];

const services = [
  {
    title: "Encomendas sob medida",
    description: "Bolos personalizados para aniversários, casamentos e eventos.",
  },
  {
    title: "Bolos caseiros",
    description: "Receitas tradicionais com aquele sabor de casa.",
  },
  {
    title: "Consultoria de sabores",
    description: "Ajudamos a escolher recheios, coberturas e decoração ideais.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-yellow-50 text-yellow-950">
      <TopBar />
      <main>
        <HeroSection />

        <section id="sobre" className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-700">
            Sobre nós
          </p>
          <h2 className="mt-2 text-2xl font-bold text-yellow-950">
            Bolos artesanais com sabor caseiro e capricho
          </h2>
          <p className="mt-3 text-base leading-7 text-yellow-800">
            A Bolos do Zambrota prepara bolos frescos e personalizados, feitos com ingredientes selecionados e muito carinho. Atendemos encomendas para aniversários, comemorações e ocasiões especiais — fale conosco para combinar sabores e decoração.
          </p>
        </section>

        <section id="servicos" className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-700">Serviços</p>
          <h2 className="mt-2 text-2xl font-bold text-yellow-950">O que oferecemos</h2>
          <p className="mt-3 text-base leading-7 text-yellow-800">Conheça os serviços que oferecemos para tornar sua celebração ainda mais especial.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <FeatureCard key={s.title} {...s} />
            ))}
          </div>
        </section>

        <section id="destaques" className="mx-auto max-w-4xl px-6 pb-12 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>
      </main>

      <CTASection />
    </div>
  );
}

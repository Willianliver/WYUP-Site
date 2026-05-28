import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowRight,
  ArrowDown,
  Monitor,
  ShoppingBag,
  ShoppingCart,
  Plug,
  Bot,
  MessageCircle,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "WYUP — Agência Digital · Landing Pages, Sites e E-commerce" },
      {
        name: "description",
        content:
          "WYUP é a agência digital que entrega landing pages, sites, e-commerce, integrações e automações — do zero ao ar, com foco em resultado.",
      },
      { property: "og:title", content: "WYUP — Agência Digital" },
      {
        property: "og:description",
        content: "Landing pages, sites, e-commerce, integrações e automações.",
      },
    ],
  }),
});

const WHATSAPP_URL =
  "https://wa.me/55SEUNUMERO?text=Oi,%20vim%20pelo%20site%20da%20WYUP!";

function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-extrabold tracking-tight text-foreground ${className}`}
    >
      WYU<span style={{ color: "#4DFFC3" }}>P</span>
    </span>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#servicos", label: "serviços" },
    { href: "#processo", label: "processo" },
    { href: "#cases", label: "cases" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(8,12,18,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "0.5px solid rgba(255,255,255,0.06)" : "0.5px solid transparent",
      }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8 md:py-5">
        <a href="#top" aria-label="WYUP home">
          <Logo className="text-xl md:text-2xl" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[12px] transition-colors hover:text-foreground"
                style={{ color: "var(--text-mono)" }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-[4px] px-4 py-2.5 font-mono text-[12px] transition-opacity hover:opacity-90 md:inline-flex"
          style={{ background: "#4DFFC3", color: "#080C12" }}
        >
          falar com a gente <ArrowRight size={14} />
        </a>

        <button
          aria-label="Abrir menu"
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div
          className="md:hidden"
          style={{
            background: "rgba(8,12,18,0.95)",
            backdropFilter: "blur(12px)",
            borderTop: "0.5px solid rgba(255,255,255,0.06)",
          }}
        >
          <ul className="flex flex-col gap-5 px-5 py-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm"
                  style={{ color: "var(--text-mono)" }}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 font-mono text-[12px]"
                style={{ background: "#4DFFC3", color: "#080C12" }}
              >
                falar com a gente <ArrowRight size={14} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
      style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
    >
      <div
        className="dot-grid pointer-events-none absolute right-0 top-20 h-64 w-64 md:h-96 md:w-96"
        aria-hidden
      />

      <div className="hero-stagger mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex items-center gap-3">
          <span
            className="block h-px w-10"
            style={{ background: "#4DFFC3" }}
          />
          <span
            className="font-mono text-[11px] uppercase"
            style={{ letterSpacing: "0.12em", color: "var(--text-dim)" }}
          >
            agência digital · wyup.com.br
          </span>
        </div>

        <h1
          className="mt-8 font-display font-extrabold text-foreground"
          style={{
            fontSize: "clamp(36px, 6vw, 52px)",
            lineHeight: 1.05,
            letterSpacing: "-1.5px",
          }}
        >
          Seu <span style={{ color: "#4DFFC3" }}>negócio</span> online
          <br />
          <span style={{ color: "rgba(255,255,255,0.35)" }}>
            que precisa ser.
          </span>
        </h1>

        <p
          className="mt-6 max-w-xl font-mono text-[13px] leading-relaxed"
          style={{ color: "var(--text-mono)" }}
        >
          Landing pages, sites, e-commerce, integrações e automações — do zero ao ar.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-[4px] px-6 py-3.5 font-display font-bold transition-opacity hover:opacity-90"
            style={{ background: "#4DFFC3", color: "#080C12" }}
          >
            <MessageCircle size={18} className="whatsapp-pulse" />
            Falar no WhatsApp
          </a>

          <a
            href="#servicos"
            className="inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 font-mono text-[13px] transition-colors hover:border-white/40"
            style={{
              border: "0.5px solid rgba(255,255,255,0.2)",
              color: "var(--foreground)",
            }}
          >
            ver nossos serviços <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);
  return ref;
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div
      className="font-mono text-[10px] uppercase"
      style={{ letterSpacing: "0.14em", color: "rgba(255,255,255,0.25)" }}
    >
      {children}
    </div>
  );
}

type ServiceCardProps = {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  span?: boolean;
  highlight?: boolean;
  delay?: number;
};

function ServiceCard({ num, title, desc, icon, span, highlight, delay = 0 }: ServiceCardProps) {
  const borderColor = highlight ? "rgba(77,255,195,0.3)" : "rgba(255,255,255,0.07)";
  const iconColor = highlight ? "#4DFFC3" : "rgba(255,255,255,0.6)";
  return (
    <article
      className={`service-card reveal relative rounded-lg p-6 md:p-8 ${span ? "md:col-span-2" : ""}`}
      style={{
        background: "#0E1420",
        border: `0.5px solid ${borderColor}`,
        transitionDelay: `${delay}ms`,
      }}
    >
      <span
        className="absolute right-5 top-5 font-mono text-[11px]"
        style={{ color: "rgba(255,255,255,0.12)" }}
      >
        {num}
      </span>
      <div className="mb-5" style={{ color: iconColor }}>
        {icon}
      </div>
      <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
        {title}
      </h3>
      <p
        className="mt-3 max-w-xl font-mono text-[12.5px] leading-relaxed"
        style={{ color: "var(--text-dim)" }}
      >
        {desc}
      </p>
    </article>
  );
}

function Services() {
  const ref = useReveal();
  return (
    <section
      id="servicos"
      ref={ref}
      className="py-24 md:py-32"
      style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionLabel>// o que fazemos</SectionLabel>

        <div className="mt-10 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <ServiceCard
            num="01"
            span
            icon={<Monitor size={28} strokeWidth={1.25} />}
            title="Landing Pages & Sites"
            desc="Páginas de alta conversão, sites institucionais e portfólios com design focado em resultado. Entregamos rápido, sem abrir mão da qualidade."
            delay={0}
          />
          <ServiceCard
            num="02"
            span
            highlight
            icon={<ShoppingBag size={28} strokeWidth={1.25} />}
            title="E-commerce"
            desc="Montamos e estruturamos seu e-commerce rapidamente — da escolha da plataforma à configuração de pagamentos, catálogo e integrações."
            delay={80}
          />
          <ServiceCard
            num="03"
            icon={<ShoppingCart size={28} strokeWidth={1.25} />}
            title="Marketplaces"
            desc="Estruturação completa de canais de venda online com foco em escalabilidade."
            delay={160}
          />
          <ServiceCard
            num="04"
            icon={<Plug size={28} strokeWidth={1.25} />}
            title="Integrações"
            desc="Conectamos ferramentas, APIs e plataformas para que tudo funcione junto."
            delay={240}
          />
          <ServiceCard
            num="05"
            span
            icon={<Bot size={28} strokeWidth={1.25} />}
            title="Automações"
            desc="Fluxos automáticos que economizam tempo e eliminam erros manuais."
            delay={320}
          />
        </div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useReveal();
  const steps = [
    {
      n: "01",
      t: "Briefing & Diagnóstico",
      d: "Entendemos o seu negócio, objetivo e o que você já tem hoje.",
    },
    {
      n: "02",
      t: "Proposta & Escopo",
      d: "Apresentamos o plano, prazo e investimento sem surpresas.",
    },
    {
      n: "03",
      t: "Desenvolvimento",
      d: "Execução ágil com atualizações frequentes durante o projeto.",
    },
    {
      n: "04",
      t: "Entrega & Suporte",
      d: "Lançamento, treinamento e acompanhamento pós-entrega.",
    },
  ];

  return (
    <section
      id="processo"
      ref={ref}
      className="py-24 md:py-32"
      style={{ borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionLabel>// como funciona</SectionLabel>

        <div className="mt-10">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="reveal grid grid-cols-[auto_1fr] items-start gap-6 py-7 md:grid-cols-[80px_1fr_2fr] md:gap-10 md:py-9"
              style={{
                borderTop: i === 0 ? "0.5px solid rgba(255,255,255,0.05)" : "none",
                borderBottom: "0.5px solid rgba(255,255,255,0.05)",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <span
                className="font-mono text-sm"
                style={{ color: "#4DFFC3" }}
              >
                {s.n}
              </span>
              <h3 className="font-display text-lg font-bold text-foreground md:text-xl">
                {s.t}
              </h3>
              <p
                className="col-span-2 font-mono text-[12.5px] leading-relaxed md:col-span-1"
                style={{ color: "var(--text-dim)" }}
              >
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaWhatsapp() {
  return (
    <section
      id="cases"
      className="py-24 md:py-32"
      style={{
        background: "#0A0F18",
        borderBottom: "0.5px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2
          className="font-display font-extrabold text-foreground"
          style={{
            fontSize: "clamp(28px, 4.5vw, 34px)",
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          Pronto pra <span style={{ color: "#4DFFC3" }}>decolar?</span>
        </h2>

        <p
          className="mx-auto mt-5 max-w-md font-mono text-[13px] leading-relaxed"
          style={{ color: "var(--text-mono)" }}
        >
          Fala com a gente pelo WhatsApp. Resposta rápida, sem enrolação.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center justify-center gap-3 rounded-[4px] px-8 py-4 font-display font-bold text-white transition-opacity hover:opacity-90"
          style={{ background: "#25D366" }}
        >
          <MessageCircle size={20} className="whatsapp-pulse" />
          Chamar no WhatsApp
        </a>

        <p
          className="mt-6 font-mono text-[11px]"
          style={{ color: "var(--text-mono)" }}
        >
          seg–sex · 9h às 18h · normalmente respondemos em minutos
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="py-8"
      style={{ borderTop: "0.5px solid rgba(255,255,255,0.06)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 md:flex-row md:items-center md:px-8">
        <Logo className="text-lg" />
        <p
          className="font-mono text-[10px]"
          style={{ color: "var(--text-mono)" }}
        >
          © 2026 WYUP · Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <CtaWhatsapp />
      </main>
      <Footer />
    </div>
  );
}

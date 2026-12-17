"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Clock, Globe, GraduationCap, MapPin, Menu, MessageCircle, Phone, Star, X } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WA_NUMBER = "5547992352537";
const wa = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
const WA_MAIN =
  "https://wa.me/5547992352537?text=Ol%C3%A1%2C+Marcela%21+Vim+pelo+seu+site+e+gostaria+de+agendar+uma+sess%C3%A3o.";

const IG_TERAPIA = "https://www.instagram.com/terapeuta__marcela_santos/";
const IG_PARA = "https://www.instagram.com/parapsicologa__marcela_santos/";
const THREADS = "https://www.threads.net/@terapeuta__marcela_santos";
const LINKEDIN = "https://www.linkedin.com/search/results/all/?keywords=Terapeuta%20Marcela%20Dos%20santos";
const MAPS = "https://www.google.com/maps/search/?api=1&query=R.+Otto+Mordhorst%2C+63+Itoupava+Norte+Blumenau+SC";

const NAV = [
  { label: "Terapias", href: "#terapias" },
  { label: "Sobre", href: "#sobre" },
  { label: "Processo", href: "#processo" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
];

const PILLARS = [
  { icon: GraduationCap, title: "Formação IPC", text: "Parapsicologia Clínica e Terapia Integrativa" },
  { icon: Star, title: "Nota 4,9 ★ no Google", text: "17 avaliações verificadas de pacientes" },
  { icon: Globe, title: "Presencial & Online", text: "Blumenau - SC ou por videochamada" },
  { icon: Clock, title: "Horário Estendido", text: "Seg a Sex 18h–23h • Sáb 09h–17h" },
];

type Therapy = {
  n: string;
  name: string;
  text: string;
  img: string;
  pos: string;
  scale: string;
  span: string;
};

const THERAPIES: Therapy[] = [
  {
    n: "01",
    name: "Parapsicologia Clínica (IPC)",
    text: "Investigação e ressignificação da mente, das crenças, dos padrões emocionais e dos traumas profundos.",
    img: "/images/terapia-parapsicologia.jpg",
    pos: "50% 50%",
    scale: "scale-100",
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    n: "02",
    name: "Regressão Terapêutica",
    text: "Compreensão e liberação de memórias, medos, perdas e bloqueios emocionais, no seu ritmo.",
    img: "/images/terapia-regressao.jpg",
    pos: "85% 70%",
    scale: "scale-150",
    span: "lg:col-span-5",
  },
  {
    n: "03",
    name: "Abordagem Psicossomática",
    text: "Olhar integrado para corpo e mente: ansiedade, baixa autoestima e sintomas físicos de origem emocional.",
    img: "/images/terapia-psicossomatica.jpg",
    pos: "50% 85%",
    scale: "scale-150",
    span: "lg:col-span-5",
  },
  {
    n: "04",
    name: "Numerologia & Autoconhecimento",
    text: "Clareza sobre ciclos pessoais, potenciais e direcionamento de vida.",
    img: "/images/terapia-numerologia.jpg",
    pos: "15% 80%",
    scale: "scale-[1.6]",
    span: "lg:col-span-6",
  },
  {
    n: "05",
    name: "Radiestesia & Shamballa",
    text: "Abordagens integrativas voltadas ao equilíbrio energético, à harmonia e à leveza no dia a dia.",
    img: "/images/terapia-shamballa.jpg",
    pos: "50% 100%",
    scale: "scale-[1.7]",
    span: "lg:col-span-6",
  },
];

const THEMES = [
  { n: "01", title: "Ressignificação de Traumas & Medos", text: "Acolhimento seguro para perdas, bloqueios e conflitos internos." },
  { n: "02", title: "Ansiedade & Autoestima", text: "Construção de equilíbrio emocional e leveza no dia a dia." },
  { n: "03", title: "Conexão Corpo & Mente", text: "Olhar atento aos sintomas psicossomáticos e à história de cada pessoa." },
  { n: "04", title: "Atendimento no Seu Tempo", text: "Escuta acolhedora, humana e respeitosa em sessões presenciais ou online." },
];

const STEPS = [
  { n: "01", title: "Contato pelo WhatsApp", text: "Você conta, em poucas linhas, o que está buscando. Sem compromisso." },
  { n: "02", title: "Presencial ou Online", text: "Escolha entre o atendimento em Blumenau - SC ou por videochamada." },
  { n: "03", title: "Agendamento no melhor horário", text: "Noites de segunda a sexta ou sábado durante o dia, com hora marcada." },
  { n: "04", title: "Sessão acolhedora", text: "Cuidado personalizado, no seu tempo e respeitando a sua história." },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] ${light ? "text-white/70" : "text-ink/60"}`}>
      <span className="h-px w-10 bg-gold" aria-hidden />
      {children}
    </p>
  );
}

export default function Landing() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", {
          y: 28,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: "transform,opacity,visibility",
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 36,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: mainRef },
  );

  return (
    <div ref={mainRef}>
      <div className="grain" aria-hidden />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#131117]/85 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <a href="#topo" className="flex min-h-[44px] flex-col justify-center leading-tight">
            <span className="font-serif text-2xl font-medium">Marcela Santos</span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-white/60">Parapsicologia • Blumenau - SC</span>
          </a>
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="text-[11px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-gold">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="btn hidden bg-gold text-ink-deep hover:bg-[#d9b784] sm:inline-flex">
              Agendar sessão
            </a>
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-white/15 lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-ink-deep px-8 pt-[72px] text-white transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {NAV.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="flex min-h-[56px] items-baseline gap-4 border-b border-white/10 font-serif text-4xl"
          >
            <span className="font-sans text-[11px] tracking-[0.2em] text-gold">0{i + 1}</span>
            {l.label}
          </a>
        ))}
        <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-gold text-ink-deep">
          Agendar sessão <ArrowRight size={14} />
        </a>
      </div>

      <main>
        {/* HERO */}
        <section id="topo" className="relative isolate -mt-[72px] flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-ink-deep text-white">
          <Image src="/images/hero-mobile.jpg" alt="Espaço terapêutico acolhedor com poltronas e luz quente" fill priority sizes="100vw" className="-z-20 object-cover md:hidden" />
          <Image src="/images/hero-desktop.jpg" alt="" fill priority sizes="100vw" className="-z-20 hidden object-cover md:block" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#121016]/60 via-[#121016]/70 to-[#121016] md:bg-gradient-to-r md:from-[#121016] md:via-[#121016]/85 md:to-[#121016]/25" />

          <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-36 lg:px-10">
            <div className="max-w-2xl">
              <p data-hero className="flex items-start gap-3 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white/70 sm:text-[11px]">
                <span className="mt-2 h-px w-8 shrink-0 bg-gold" aria-hidden />
                Parapsicologia Clínica (IPC) • Terapia Integrativa • Blumenau - SC
              </p>
              <h1 data-hero className="mt-6 font-serif text-5xl font-light leading-[1.02] md:text-6xl lg:text-7xl">
                Transforme conflitos internos em <em className="font-normal text-gold">clareza</em>, equilíbrio e leveza.
              </h1>
              <p data-hero className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75">
                Atendimentos presenciais em Blumenau e online por videochamada, com regressão, numerologia, radiestesia, Shamballa e abordagem
                psicossomática — no seu tempo e respeitando a sua história.
              </p>
              <div data-hero className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="btn bg-gold text-ink-deep hover:bg-[#d9b784]">
                  Agendar pelo WhatsApp <ArrowRight size={14} />
                </a>
                <a href="#terapias" className="btn border border-white/30 text-white hover:border-gold hover:text-gold">
                  Conhecer terapias <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div data-hero className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((p) => (
                <div key={p.title} className="rounded-md border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
                  <p.icon size={18} className="text-gold" aria-hidden />
                  <p className="mt-3 text-sm font-semibold">{p.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-white/65">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TERAPIAS (claro) */}
        <section id="terapias" className="bg-linen py-24 text-ink lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div data-reveal className="flex flex-col justify-between gap-6 border-b border-current/10 pb-10 lg:flex-row lg:items-end">
              <div>
                <Eyebrow>Terapias & ferramentas</Eyebrow>
                <h2 className="mt-5 max-w-2xl font-serif text-4xl font-light leading-tight md:text-5xl">
                  Escolha o caminho que <em className="text-[#9a7845]">mais faz sentido</em> para o seu momento.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-ink/65">
                Cada abordagem pode ser combinada. Toque em uma delas e a conversa no WhatsApp já começa com o tema escolhido.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {THERAPIES.map((t) => (
                <article
                  key={t.n}
                  data-reveal
                  className={`group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-lg border border-current/10 bg-ink text-white ${t.span}`}
                >
                  <Image
                    src={t.img}
                    alt={`Ambiente terapêutico — ${t.name}`}
                    fill
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className={`-z-20 object-cover transition-transform duration-[1200ms] group-hover:scale-105 ${t.scale}`}
                    style={{ objectPosition: t.pos }}
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#121016] via-[#121016]/60 to-transparent" />
                  <div className="p-6 lg:p-8">
                    <p className="text-[11px] tracking-[0.2em] text-gold">{t.n}</p>
                    <h3 className="mt-2 font-serif text-3xl leading-tight">{t.name}</h3>
                    <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-white/75">{t.text}</p>
                    <a
                      href={wa(`Olá, Marcela! Vim pelo seu site e tenho interesse em: ${t.name}. Gostaria de agendar uma sessão.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-6 border border-white/30 text-white hover:border-gold hover:text-gold"
                    >
                      Falar sobre isso <ArrowRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE (escuro) */}
        <section id="sobre" className="bg-ink py-24 text-white lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:gap-20 lg:px-10">
            <div data-reveal className="lg:col-span-5">
              <Eyebrow light>Sobre Marcela Santos</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight md:text-5xl">
                O cuidado humano vem <em className="text-gold">antes</em> de qualquer técnica.
              </h2>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-white/70">
                <p>
                  Sou a Marcela Santos, terapeuta integrativa em Blumenau - SC, com formação em Parapsicologia pelo IPC – Instituto de
                  Parapsicologia Clínica. Trabalho com regressão, numerologia, radiestesia, Shamballa e abordagem psicossomática.
                </p>
                <p>
                  Meu propósito é ajudar você a transformar conflitos internos em mais clareza, equilíbrio emocional e leveza no dia a dia,
                  em um atendimento acolhedor que respeita o seu tempo e a sua história.
                </p>
              </div>
              <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="btn mt-9 bg-gold text-ink-deep hover:bg-[#d9b784]">
                Agendar sessão <ArrowRight size={14} />
              </a>
            </div>

            <ol className="lg:col-span-7">
              {THEMES.map((t) => (
                <li key={t.n} data-reveal className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-white/10 py-8 last:border-b">
                  <span className="font-serif text-4xl text-gold">{t.n}</span>
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl">{t.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/65">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PROCESSO (areia) */}
        <section id="processo" className="bg-sand py-24 text-ink lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div data-reveal>
              <Eyebrow>Como funciona a sessão</Eyebrow>
              <h2 className="mt-5 max-w-2xl font-serif text-4xl font-light leading-tight md:text-5xl">
                Quatro passos simples, <em className="text-[#9a7845]">sem pressa</em>.
              </h2>
            </div>
            <ol className="mt-14 grid gap-0 border-t border-current/10 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.n} data-reveal className="border-b border-current/10 py-8 md:pr-8 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:pl-8 lg:first:pl-0">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-5xl text-[#9a7845]">{s.n}</span>
                    {i < STEPS.length - 1 && <ArrowRight size={16} className="hidden text-ink/30 lg:block" aria-hidden />}
                  </div>
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.12em]">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink/65">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* AVALIAÇÕES + CONTATO (escuro) */}
        <section id="avaliacoes" className="bg-ink-deep py-24 text-white lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-12">
              <div data-reveal className="lg:col-span-5">
                <Eyebrow light>Avaliações no Google</Eyebrow>
                <div className="mt-6 flex items-end gap-4">
                  <span className="font-serif text-8xl font-light leading-none text-gold">4,9</span>
                  <div className="pb-2">
                    <div className="flex gap-1 text-gold" aria-label="4,9 de 5 estrelas">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mt-1 text-[12px] uppercase tracking-[0.16em] text-white/60">17 avaliações</p>
                  </div>
                </div>
              </div>
              <figure data-reveal className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-14">
                <blockquote className="font-serif text-3xl font-light leading-snug md:text-4xl">
                  “Marcela é uma ótima terapeuta. Espaço acolhedor, recomendo 🙌.”
                </blockquote>
                <figcaption className="mt-6 text-[11px] uppercase tracking-[0.2em] text-white/55">Avaliação de paciente • Google</figcaption>
              </figure>
            </div>

            <div id="contato" data-reveal className="mt-20 grid overflow-hidden rounded-lg border border-white/10 lg:grid-cols-2">
              <div className="space-y-7 bg-white/[0.03] p-7 lg:p-12">
                <Eyebrow light>Localização & horários</Eyebrow>
                <div className="flex gap-4">
                  <MapPin size={20} className="mt-1 shrink-0 text-gold" aria-hidden />
                  <address className="text-[15px] not-italic leading-relaxed text-white/80">
                    R. Otto Mordhorst, 63 – Itoupava Norte,
                    <br />
                    Blumenau – SC, CEP 89053-610
                    <br />
                    <span className="text-[13px] text-white/55">Banheiro no local.</span>
                    <br />
                    <a href={MAPS} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center text-[11px] uppercase tracking-[0.18em] text-gold hover:underline">
                      Ver no mapa →
                    </a>
                  </address>
                </div>
                <div className="flex gap-4">
                  <Clock size={20} className="mt-1 shrink-0 text-gold" aria-hidden />
                  <p className="text-[15px] leading-relaxed text-white/80">
                    Segunda a sexta: 18h00 às 23h00
                    <br />
                    Sábado: 09h00 às 17h00
                    <br />
                    <span className="text-[13px] text-white/55">Domingo: fechado (atendimento com hora marcada).</span>
                  </p>
                </div>
                <p className="border-t border-white/10 pt-6 text-[13px] leading-relaxed text-white/55">
                  Atendimento presencial em Blumenau - SC e online por videochamada. Há também referência de atendimento no Centro (Rua XV de
                  Novembro, 1405, sala 7) — confirmamos a disponibilidade no agendamento.
                </p>
              </div>
              <div className="space-y-6 border-t border-white/10 bg-white/[0.06] p-7 lg:border-l lg:border-t-0 lg:p-12">
                <Eyebrow light>Canais oficiais</Eyebrow>
                <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-3 text-2xl font-serif hover:text-gold">
                  <Phone size={20} className="text-gold" aria-hidden /> (47) 99235-2537
                </a>
                <ul className="space-y-1 text-[14px] text-white/75">
                  <li>
                    <a href={IG_TERAPIA} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">
                      Instagram Terapia — @terapeuta__marcela_santos
                    </a>
                  </li>
                  <li>
                    <a href={IG_PARA} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">
                      Instagram Parapsicologia — @parapsicologa__marcela_santos
                    </a>
                  </li>
                  <li>
                    <a href={THREADS} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">
                      Threads — @terapeuta__marcela_santos
                    </a>
                  </li>
                  <li>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">
                      LinkedIn — Terapeuta Marcela Dos santos
                    </a>
                  </li>
                </ul>
                <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="btn bg-gold text-ink-deep hover:bg-[#d9b784]">
                  Agendar pelo WhatsApp <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FECHAMENTO */}
        <section className="relative isolate overflow-hidden bg-ink-deep py-28 text-center text-white lg:py-40">
          <Image src="/images/footer-atmosfera.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: "85% 60%" }} />
          <div className="absolute inset-0 -z-10 bg-[#121016]/85" />
          <div data-reveal className="mx-auto max-w-3xl px-5">
            <h2 className="font-serif text-4xl font-light leading-tight md:text-6xl">
              Pronto para dar o primeiro passo nesse <em className="text-gold">cuidado com você</em>?
            </h2>
            <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
              Uma conversa simples pelo WhatsApp é o suficiente para começar.
            </p>
            <a href={WA_MAIN} target="_blank" rel="noopener noreferrer" className="btn mt-10 bg-gold text-ink-deep hover:bg-[#d9b784]">
              Agendar pelo WhatsApp <ArrowRight size={14} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0e0c12] px-5 py-10 text-white/60 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <p>
            <span className="text-white">Marcela dos Santos — Parapsicóloga & Terapeuta Integrativa</span>
            <br />
            Blumenau - SC • Presencial e online
          </p>
          <div className="flex flex-wrap gap-x-6">
            <a href={IG_TERAPIA} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">Instagram Terapia</a>
            <a href={IG_PARA} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">Instagram Parapsicologia</a>
            <a href={THREADS} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">Threads</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center hover:text-gold">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a
        href={WA_MAIN}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ink-deep/90 text-gold backdrop-blur-md transition-colors hover:bg-gold hover:text-ink-deep"
      >
        <MessageCircle size={20} />
      </a>
    </div>
  );
}

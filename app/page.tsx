"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion"
import {
  ArrowDownRight,
  ArrowUpRight,
  Instagram,
  Mail,
  MoveRight,
  Play,
  Youtube,
  Zap,
} from "lucide-react"
import { Header } from "@/components/shared/Header"
import { Footer } from "@/components/shared/Footer"
import { MagneticButton } from "@/components/shared/MagneticButton"
import { NAV_ITEMS, NAV_LINKS, ANIMATION_CONFIG } from "@/lib/constants"
import { photos, socialCards } from "@/lib/data"

const copy = {
  pt: {
    eyebrow: "Piloto de karting • Brasil",
    heroName: "DANILO\nVICENTIN",
    heroTagline: "NASCIDO PARA ACELERAR",
    heroBody:
      "Da primeira curva ao próximo grid. Uma jornada de velocidade, foco e ambição sem limites.",
    cta: "Acessar meus vídeos",
    reel: "Conheça a jornada",
    journeyEyebrow: "01 / A jornada",
    journeyTitle: "Toda grande\nlinha de chegada\ncomeça aqui.",
    journeyBody:
      "Começou no kartodromo de Nova Odessa - SP, onde começou a dar seus primeiros passos em direção ao sonho de um dia ser um piloto de corrida, e cada volta, cada curva, começou a se dedicar cada vez mais para algo que um dia seria algo mais que um hooby",
    read: "Ler a história completa",
    galleryEyebrow: "02 / Dentro da pista",
    galleryTitle: "Velocidade\nem movimento",
    helmetsEyebrow: "03 / Minha identidade",
    helmetsTitle: "Do primeiro\n ao oficial.",
    helmetsIntro:
      "Cada capacete marca uma etapa da jornada — e leva um pouco da minha história para a pista.",
    firstHelmetTitle: "Meu primeiro capacete",
    firstHelmetDescription:
      "O começo de tudo: meu primeiro companheiro de pista e o início de uma identidade nas corridas.",
    officialHelmetTitle: "Meu capacete oficial",
    officialHelmetDescription:
      "Com as cores do Brasil e meu nome em destaque, representa quem sou hoje e tudo o que ainda quero conquistar.",
    socialEyebrow: "04 / Acompanhe de perto",
    socialTitle: "WHAT’S UP\nNAS REDES",
    socialFollow: "Siga Danilo nas redes sociais",
    socialLinkLabel: "Abrir perfil de",
    partnersEyebrow: "05 / Parceiros de corrida",
    partnersTitle: "Acelere\ncom a minha marca.",
    partnersBody:
      "Marcas que querem sair do grid comigo e construir o próximo capítulo.",
    contact: "Entrar em contato",
    footer: "A próxima volta começa agora.",
  },
  en: {
    eyebrow: "Karting driver • Brazil",
    heroName: "DANILO\nVICENTIN",
    heroTagline: "BORN TO PUSH",
    heroBody:
      "From the first corner to the next grid. A journey of speed, focus and limitless ambition.",
    cta: "Watch my videos",
    reel: "Know the journey",
    journeyEyebrow: "01 / The journey",
    journeyTitle: "Every great\nfinish line\nstarts here.",
    journeyBody:
      "It all started at the karting track in Nova Odessa - SP, where he took his first steps towards the dream of one day becoming a racing driver, and every lap, every corner, he began to dedicate himself more and more to something that would one day be more than a hobby.",
    read: "Read the full story",
    galleryEyebrow: "02 / Trackside",
    galleryTitle: "Speed\nin motion",
    helmetsEyebrow: "03 / My identity",
    helmetsTitle: "From my first\nto my official.",
    helmetsIntro:
      "Each helmet marks a new chapter in my journey — carrying a piece of my story onto the track.",
    firstHelmetTitle: "My first helmet",
    firstHelmetDescription:
      "Where it all began: my first companion on the track and the start of my racing identity.",
    officialHelmetTitle: "My official helmet",
    officialHelmetDescription:
      "With Brazil’s colors and my name on it, it represents who I am today and what I still hope to achieve.",
    socialEyebrow: "04 / Follow the journey",
    socialTitle: "WHAT’S UP\nON SOCIALS",
    socialFollow: "Follow Danilo on social media",
    socialLinkLabel: "Visit",
    partnersEyebrow: "05 / Race partners",
    partnersTitle: "Accelerate\nwith my brand.",
    partnersBody:
      "Brands ready to leave the grid with me and build the next chapter.",
    contact: "Start a conversation",
    footer: "The next lap starts now.",
  },
}

type Lang = keyof typeof copy

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span className="label-dot" />
      {children}
    </div>
  )
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("pt")
  const [activeSocial, setActiveSocial] = useState(3)
  const mainRef = useRef<HTMLElement>(null)
  const { scrollYProgress, scrollY } = useScroll({
    target: mainRef,
    offset: ["start start", "end end"],
  })
  const heroY = useTransform(scrollYProgress, [0, 0.3], ["0%", "34%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0])
  const lineX = useTransform(scrollY, [0, 2400], [0, -420])
  const activeCopy = copy[lang]

  return (
    <main ref={mainRef} className="overflow-hidden bg-[#06102d] text-white">
      <Header
        lang={lang}
        onLangChange={() => setLang(lang === "pt" ? "en" : "pt")}
        navItems={NAV_ITEMS[lang]}
        navLinks={NAV_LINKS}
      />

      <section
        id="top"
        className="hero-section relative flex min-h-[820px] items-end md:min-h-screen"
      >
        <motion.div
          className="hero-grid"
          animate={{ backgroundPosition: ["0px 0px", "80px 40px", "0px 0px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          style={{ x: lineX }}
          className="speed-lines"
          animate={{ opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-orb orb-one"
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{
            rotate: { duration: 24, repeat: Infinity, ease: "linear" },
            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        <motion.div
          className="hero-image-wrap"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <motion.img
            src="/Imagens/CleevStudio_CKB_JUL26-0668.webp"
            alt="Danilo Vicentin pilotando seu kart azul"
            loading="eager"
            decoding="async"
            animate={{ scale: [1.05, 1.1, 1.05] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="image-wash" />
        </motion.div>
        <motion.div
          className="hero-copy"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="hero-kicker">
            <span>{"///"}</span> {activeCopy.eyebrow}
          </div>
          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.12, delayChildren: 0.32 },
              },
            }}
          >
            {activeCopy.heroName.split("\n").map((line) => (
              <motion.span
                key={line}
                variants={{
                  hidden: { opacity: 0, x: -80, skewX: -16 },
                  show: {
                    opacity: 1,
                    x: 0,
                    skewX: -7,
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                {line}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div
            className="hero-tagline"
            initial={{ opacity: 0, letterSpacing: ".6em" }}
            animate={{ opacity: 1, letterSpacing: ".22em" }}
            transition={{ delay: 0.85, duration: 1 }}
          >
            {activeCopy.heroTagline}
          </motion.div>
          <div className="hero-bottomline">
            <p>{activeCopy.heroBody}</p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton
                href="https://www.youtube.com/@DRVICENTIN"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play size={15} fill="currentColor" />
                {activeCopy.cta}
              </MagneticButton>
              <a href="#gallery" className="text-button">
                <Play size={15} fill="currentColor" /> {activeCopy.reel}
              </a>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="hero-number"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
        >
          01 <span>/ 06</span>
        </motion.div>
        <motion.a
          href="#journey"
          className="scroll-cue"
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <span>Scroll to explore</span>
          <ArrowDownRight size={20} />
        </motion.a>
      </section>

      <section id="journey" className="journey-section section-clip relative">
        <motion.div
          className="journey-flow"
          animate={{
            x: ["-4%", "5%", "-4%"],
            y: ["0%", "8%", "0%"],
            rotate: [-2, 2, -2],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="noise-overlay" />
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-32 md:grid-cols-12 md:px-10 md:py-48">
          <motion.div
            className="md:col-span-5"
            initial={{ x: -90, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionLabel>{activeCopy.journeyEyebrow}</SectionLabel>
            <h2 className="display-title mt-7">
              {activeCopy.journeyTitle.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p className="body-copy mt-9 max-w-md">{activeCopy.journeyBody}</p>
            <a
              href="/about"
              className="underlined-link mt-10 inline-flex items-center gap-4"
            >
              {activeCopy.read} <MoveRight size={18} />
            </a>
          </motion.div>
          <motion.div
            className="relative md:col-span-7"
            initial={{ x: 100, opacity: 0, rotate: 3 }}
            whileInView={{ x: 0, opacity: 1, rotate: 0 }}
            whileHover={{ y: -12, rotate: -1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="journey-photo">
              <img
                src="/Imagens/CLEEVSTUDIO-21JUL26-CKB-533.webp"
                alt="Danilo Vicentin pilotando seu kart na pista"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="number-card">
              <span>KART</span>
              <img className="number-card-logo" src="/Marca/logo.webp" alt="Logo de Danilo Vicentin" />
              <i>THE STARTING LINE</i>
            </div>
            <div className="photo-caption">
              SÃO PAULO / BRAZIL <span>2024</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="gallery"
        className="gallery-section relative px-6 py-32 md:px-10 md:py-44"
      >
        <motion.div
          className="gallery-flow"
          animate={{ x: ["-8%", "4%", "-8%"], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel>{activeCopy.galleryEyebrow}</SectionLabel>
            <h2 className="display-title mt-7 max-w-lg">
              {activeCopy.galleryTitle.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </motion.div>
          <div className="gallery-grid mt-16">
            {photos.map((photo, index) => (
              <motion.a
                href="#contact"
                className={`gallery-card ${photo.className}`}
                key={photo.src}
                initial={{ opacity: 0, y: 70, rotate: index % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{ y: -14, rotate: index % 2 ? -1 : 1 }}
                viewport={{ once: false, amount: 0.18 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  loading="lazy"
                  decoding="async"
                />
                <div className="gallery-overlay">
                  <span>{photo.category}</span>
                  <strong>{photo.label}</strong>
                  <ArrowUpRight size={24} />
                </div>
                <div className="gallery-index">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="helmets"
        className="relative overflow-hidden bg-[#081437] px-6 py-28 md:px-10 md:py-40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-12 h-96 w-96 rounded-full border border-white/10 md:right-[-5rem] md:top-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-36 h-48 w-48 rounded-full bg-[#0047ab]/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            className="grid gap-8 md:grid-cols-12 md:items-end"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.75 }}
          >
            <div className="md:col-span-7">
              <SectionLabel>{activeCopy.helmetsEyebrow}</SectionLabel>
              <h2 className="display-title mt-7">
                {activeCopy.helmetsTitle.split("\n").map((line) => (
                  <span key={line}>{line.trim()}</span>
                ))}
              </h2>
            </div>
            <p className="body-copy max-w-md md:col-span-4 md:col-start-9">
              {activeCopy.helmetsIntro}
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
            {[
              {
                title: activeCopy.firstHelmetTitle,
                description: activeCopy.firstHelmetDescription,
                image: "/Imagens/meu%20primeiro%20capacete.webp",
                alt: activeCopy.firstHelmetTitle,
                number: "01",
                badge: lang === "pt" ? "O começo" : "The beginning",
              },
              {
                title: activeCopy.officialHelmetTitle,
                description: activeCopy.officialHelmetDescription,
                image: "/Imagens/meu%20capacete%20oficial.webp",
                alt: activeCopy.officialHelmetTitle,
                number: "02",
                badge: lang === "pt" ? "Atual" : "Current",
              },
            ].map((helmet, index) => (
              <motion.article
                key={helmet.number}
                className="group relative overflow-hidden border border-white/10 bg-white/[0.035] p-4 md:p-6"
                initial={{ opacity: 0, y: 55 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] font-black tracking-[0.2em] text-[#ffd700]">
                    {lang === "pt" ? "CAPACETE" : "HELMET"} / {helmet.number}
                  </span>
                  <span className="border border-[#32cd32]/40 px-3 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-[#32cd32]">
                    {helmet.badge}
                  </span>
                </div>
                <div className="relative flex aspect-[0.82] items-center justify-center overflow-hidden bg-[#050b1e] md:aspect-[0.9]">
                  <div
                    aria-hidden="true"
                    className="absolute h-[72%] w-[72%] rounded-full border border-[#0047ab]/40 transition-transform duration-700 group-hover:scale-110"
                  />
                  <Image
                    src={helmet.image}
                    alt={helmet.alt}
                    loading="lazy"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="relative z-10 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 right-4 z-20 text-5xl font-black italic leading-none text-white/10 md:text-7xl">
                    {helmet.number}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-6 px-1 pb-2 pt-6">
                  <div>
                    <h3 className="text-2xl font-black italic uppercase tracking-[-0.06em] md:text-3xl">
                      {helmet.title}
                    </h3>
                    <p className="body-copy mt-3 max-w-lg text-sm">
                      {helmet.description}
                    </p>
                  </div>
                  <span className="mt-1 hidden h-2 w-2 shrink-0 bg-[#32cd32] shadow-[0_0_14px_#32cd32] sm:block" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="socials"
        className="social-section relative overflow-hidden px-6 pt-14 pb-24 md:px-10 md:pt-16 md:pb-32"
      >
        <motion.div
          className="social-section-content relative z-10 mx-auto max-w-7xl"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
        >
          <div className="social-heading">
            <SectionLabel>{activeCopy.socialEyebrow}</SectionLabel>
            <h2 className="display-title social-display-title">
              {activeCopy.socialTitle.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </div>

          <div
            className="social-card-stack"
            aria-label={activeCopy.socialFollow}
            onMouseLeave={() => setActiveSocial(3)}
          >
            {socialCards.map((card, index) => (
              <motion.a
                key={`${card.platform}-${index}`}
                href={card.href}
                target="_blank"
                rel="noreferrer"
                className={`social-card social-card-${index}${activeSocial === index ? " is-active" : ""}`}
                aria-label={`${activeCopy.socialLinkLabel} ${card.platform}: ${card.caption[lang]}`}
                onMouseEnter={() => setActiveSocial(index)}
                onFocus={() => setActiveSocial(index)}
                whileInView={{ opacity: 1 }}
                initial={{ opacity: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img src={card.src} alt={card.caption[lang]} loading="lazy" />
              </motion.a>
            ))}
          </div>

          <div className="social-follow">
            <p>{activeCopy.socialFollow}</p>
            <div className="social-platform-links">
              {socialCards
                .filter(
                  (card, index, cards) =>
                    cards.findIndex(
                      (item) => item.platform === card.platform,
                    ) === index,
                )
                .map((card) => (
                  <a
                    key={card.platform}
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {card.platform}
                    <ArrowUpRight size={12} />
                  </a>
                ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="ticker-section">
        <motion.div
          className="ticker-glow"
          animate={{ x: ["-20%", "30%", "-20%"], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="ticker-track">
          <motion.div style={{ x: lineX }} className="ticker-content">
            {Array.from({ length: 3 }).map((_, index) => (
              <span key={index}>
                CKB <b>•</b> DANILO VICENTIN<b>•</b> KNO{" "}
                <b>•</b> KART <b>•</b>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="partners"
        className="partners-section relative px-6 py-32 md:px-10 md:py-48"
      >
        <motion.div
          className="partner-flow"
          animate={{
            x: ["0%", "-5%", "0%"],
            backgroundPosition: ["0px 0px", "90px 45px", "0px 0px"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 partner-grid" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12 md:items-end">
            <motion.div
              className="md:col-span-7"
              initial={{ x: -80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.9 }}
            >
              <SectionLabel>{activeCopy.partnersEyebrow}</SectionLabel>
              <h2 className="display-title mt-7">
                {activeCopy.partnersTitle.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
            </motion.div>
            <motion.p
              className="body-copy md:col-span-4 md:col-start-9"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 }}
            >
              {activeCopy.partnersBody}
            </motion.p>
          </div>
          <div aria-hidden="true" className="sponsor-grid mt-24 min-h-[150px]" />
          <div id="contact" className="contact-row mt-24">
            <span>{activeCopy.contact}</span>
            <div className="flex flex-wrap gap-4">
              <MagneticButton className="button-lime" href="mailto:danilovicentindasilva@gmail.com">
                <Mail size={17} /> EMAIL
              </MagneticButton>
              <MagneticButton className="button-outline" href="https://www.instagram.com/danilo_vicentin_silva/">
                <Instagram size={17} /> INSTAGRAM
              </MagneticButton>
              <MagneticButton className="button-outline" href="https://www.youtube.com/@DRVICENTIN">
                <Youtube size={17} /> YOUTUBE
              </MagneticButton>
              <MagneticButton className="button-outline" href="https://www.tiktok.com/@danilovicentindasilva">
                <Zap size={17} /> TIKTOK
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

import React, { useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Check,
  Droplets,
  Sun,
  PawPrint,
  Sparkles,
  Menu,
  X,
  Ruler,
  Layers,
  ShieldCheck,
  Calculator,
  Send,
} from 'lucide-react';

type Lang = 'en' | 'es';
type TurfKey = 'residential' | 'poolside' | 'pet' | 'putting' | 'commercial';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
  residential:
    'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80',
  poolside:
    'https://images.unsplash.com/photo-1706164971293-2d58eb66242b?auto=format&fit=crop&w=1200&q=80',
  pet: 'https://images.unsplash.com/photo-1506070920589-a3d6dad5ade1?auto=format&fit=crop&w=1200&q=80',
  putting:
    'https://images.unsplash.com/photo-1621005570352-6418df03796b?auto=format&fit=crop&w=1200&q=80',
  commercial:
    'https://images.unsplash.com/photo-1643063231577-959abf98b59c?auto=format&fit=crop&w=1200&q=80',
};

interface TurfOption {
  key: TurfKey;
  rateLow: number;
  rateHigh: number;
  image: string;
  en: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    detail: string;
  };
  es: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    detail: string;
  };
}

const TURF_OPTIONS: TurfOption[] = [
  {
    key: 'residential',
    rateLow: 9,
    rateHigh: 13,
    image: PHOTOS.residential,
    en: {
      name: 'Residential Artificial Lawns',
      shortName: 'Residential Lawn',
      tagline: 'Front & Back Yards',
      description:
        'Natural-looking multi-tone blades tailored for Miami front yards, backyards, and side paths—green every day without weekly mowing or heavy watering.',
      detail: 'Compacted lime-rock base with clean perimeter edging.',
    },
    es: {
      name: 'Césped Artificial Residencial',
      shortName: 'Jardín Residencial',
      tagline: 'Patios y Frentes',
      description:
        'Fibras de aspecto natural ideales para patios y jardines en Miami, manteniéndose siempre verde e impecable sin podar ni regar cada semana.',
      detail: 'Base compactada con bordes limpios y nivelación precisa.',
    },
  },
  {
    key: 'poolside',
    rateLow: 11,
    rateHigh: 15,
    image: PHOTOS.poolside,
    en: {
      name: 'Poolside & Paver Turf',
      shortName: 'Poolside & Pavers',
      tagline: 'Clean Edges Around Water',
      description:
        'Precision-cut turf strips and lush pool surrounds that keep mud, clippings, and loose mulch out of your swimming pool while softening hardscape patios.',
      detail: 'Custom-fitted around travertine, concrete pavers, and decks.',
    },
    es: {
      name: 'Césped para Piscinas y Adoquines',
      shortName: 'Piscina y Adoquines',
      tagline: 'Bordes Limpios junto al Agua',
      description:
        'Cortes de precisión entre adoquines y alrededor de la piscina que evitan barro y restos de pasto en el agua, suavizando el diseño exterior.',
      detail: 'Ajuste a medida junto a travertino, concreto y terrazas.',
    },
  },
  {
    key: 'pet',
    rateLow: 10,
    rateHigh: 15,
    image: PHOTOS.pet,
    en: {
      name: 'Pet-Friendly Turf with Drainage',
      shortName: 'Pet-Friendly Turf',
      tagline: 'Fast-Draining & Easy Rinse',
      description:
        'Permeable backing and drainage-ready sub-base built for dogs and active pets—no muddy paws after South Florida rain and simple hose-down cleanup.',
      detail: 'Designed for rapid drainage and odor-control infill options.',
    },
    es: {
      name: 'Césped para Mascotas con Drenaje',
      shortName: 'Para Mascotas',
      tagline: 'Drenaje Rápido y Fácil Limpieza',
      description:
        'Respaldo permeable y sub-base drenante pensada para perros y mascotas: adiós a las patas con lodo después de la lluvia y limpieza sencilla con manguera.',
      detail: 'Diseñado para drenaje rápido y fácil mantenimiento diario.',
    },
  },
  {
    key: 'putting',
    rateLow: 14,
    rateHigh: 21,
    image: PHOTOS.putting,
    en: {
      name: 'Backyard Putting Greens',
      shortName: 'Putting Green',
      tagline: 'Custom Practice Surfaces',
      description:
        'Short-pile putting turf graded for smooth, consistent ball roll right in your backyard, complete with fringe turf and cup placements shaped to your space.',
      detail: 'Custom contours, fringe collar, and recessed golf cups.',
    },
    es: {
      name: 'Putting Greens Residenciales',
      shortName: 'Putting Green',
      tagline: 'Práctica de Golf en Casa',
      description:
        'Superficie de pelo corto nivelada para un rodamiento uniforme en tu propio patio, con borde de césped exterior y hoyos adaptados a tu espacio.',
      detail: 'Contornos a medida, borde exterior y hoyos empotrados.',
    },
  },
  {
    key: 'commercial',
    rateLow: 10,
    rateHigh: 15,
    image: PHOTOS.commercial,
    en: {
      name: 'Commercial & Playground Turf',
      shortName: 'Commercial / Play',
      tagline: 'High-Traffic Durability',
      description:
        'Clean, resilient synthetic turf for courtyards, apartment common areas, retail storefronts, and play zones where natural grass struggles to survive foot traffic.',
      detail: 'Built for consistent appearance across high-use areas.',
    },
    es: {
      name: 'Césped Comercial y Áreas de Juego',
      shortName: 'Comercial / Juegos',
      tagline: 'Alta Resistencia al Tráfico',
      description:
        'Césped sintético resistente para áreas comunes, patios comerciales, edificios y zonas infantiles donde el pasto natural se desgasta rápidamente.',
      detail: 'Acabado uniforme para espacios de alto tránsito diario.',
    },
  },
];

const COPY = {
  en: {
    nav: {
      services: 'Services',
      estimator: 'Estimator',
      benefits: 'Why Turf',
      quote: 'Free Estimate',
      hablamos: 'Hablamos Español',
    },
    hero: {
      eyebrow: 'Miami-Dade & South Florida • Hablamos Español',
      titleStart: 'A lush Miami lawn that stays',
      titleItalic: 'green and effortless',
      titleEnd: 'year-round.',
      subtitle:
        'Miami Artificial Lawns, LLC designs and installs residential lawns, poolside paver turf, pet-friendly drainage systems, backyard putting greens, and commercial turf built for South Florida sun and rain.',
      ctaPrimary: 'Estimate Your Turf',
      ctaSecondary: 'Call (305) 744-1042',
      highlights: [
        'No weekly mowing or heavy watering',
        'Built for South Florida rain & sun',
        'Residential & commercial installations',
      ],
      photoLabel: 'Miami Artificial Lawns, LLC',
      photoSub: 'Custom on-site measurements across Miami-Dade & South Florida',
    },
    services: {
      eyebrow: 'Our Specialties',
      title: 'Tailored synthetic turf for every South Florida space.',
      subtitle:
        'From crisp poolside paver inlays to fast-draining pet yards and custom putting greens, every installation is measured and fitted to your property.',
      estimateBtn: 'Estimate this turf',
    },
    estimator: {
      eyebrow: 'Interactive Turf Estimator',
      title: 'Explore a ballpark range for your space.',
      subtitle:
        'Choose your turf application and slide to your approximate square footage. Numbers update live to help you plan before an on-site visit.',
      step1: '1. Select turf type',
      step2: '2. Approximate area',
      sqFtUnit: 'sq ft',
      prepLabel: 'Include existing grass removal & full base prep',
      prepHint: 'Adds estimated excavation and base grading allowance.',
      rangeLabel: 'Estimated Ballpark Range',
      to: 'to',
      disclaimer:
        'Ballpark estimate for planning only. Exact pricing is confirmed after a free on-site measurement reviewing access, drainage, edging, and base preparation.',
      ctaQuote: 'Request Exact On-Site Quote',
      callInstead: 'Or call us directly:',
    },
    benefits: {
      eyebrow: 'Built for Miami Living',
      title: 'Why South Florida homeowners switch to synthetic turf.',
      items: [
        {
          icon: 'droplets',
          title: 'Engineered for Heavy Rain & Drainage',
          desc: 'Properly compacted sub-bases and permeable turf backing help water move through quickly after tropical downpours, reducing standing mud and puddles.',
        },
        {
          icon: 'sun',
          title: 'Consistent Green Under Florida Sun',
          desc: 'Skip patchy brown spots, constant sprinklers, and weekend lawn care. Your yard keeps a clean, manicured appearance through every season.',
        },
        {
          icon: 'paw',
          title: 'Clean & Practical for Pets and Kids',
          desc: 'No mud tracked indoors, no lawn chemicals, and straightforward rinse-off maintenance for everyday family and pet use.',
        },
        {
          icon: 'sparkles',
          title: 'Sharp Architectural Curb Appeal',
          desc: 'Crisp borders along travertine, concrete pavers, and garden beds give patios, courtyards, and storefronts a finished look.',
        },
      ],
    },
    process: {
      eyebrow: 'How It Works',
      title: 'Straightforward from measurement to final brush-in.',
      steps: [
        {
          num: '01',
          title: 'On-Site Walkthrough & Quote',
          desc: 'We visit your Miami-Dade or South Florida property, measure the space, review drainage and edging, and provide a clear written quote.',
        },
        {
          num: '02',
          title: 'Site Prep & Compacted Base',
          desc: 'Old sod is cleared as needed and a level, compacted drainage base is shaped to support smooth seams and proper runoff.',
        },
        {
          num: '03',
          title: 'Precision Installation & Finish',
          desc: 'Turf is cut to fit pavers, pools, and curves, secured along the perimeter, infilled, and power-brushed for an upright, natural look.',
        },
      ],
    },
    quote: {
      eyebrow: 'Get Your Free Estimate',
      title: 'Tell us about your Miami project.',
      subtitle:
        'Share a few details below or reach out by phone or email. We serve homeowners, property managers, and businesses across Miami-Dade and South Florida.',
      directTitle: 'Direct Contact',
      serviceAreaLabel: 'Service Area',
      serviceAreaValue: 'Miami, FL — Miami-Dade & South Florida',
      bilingualNote: 'Hablamos Español — Bilingual consultations available.',
      form: {
        name: 'Full Name',
        namePh: 'Your name',
        phone: 'Phone Number',
        phonePh: '(305) 000-0000',
        email: 'Email Address',
        emailPh: 'you@example.com',
        service: 'Turf Application',
        sqft: 'Approx. Square Feet',
        notes: 'Project Details (optional)',
        notesPh: 'Poolside pavers, backyard for two dogs, putting green, side yard...',
        submit: 'Send Estimate Request',
        sentTitle: 'Request Ready to Confirm',
        sentBody:
          'Thank you! Your project summary has been prepared. For the fastest scheduling in Miami-Dade & South Florida, call us at (305) 744-1042 or email info@miamiartificiallawns.com.',
        sendAnother: 'Edit or submit another inquiry',
        mailtoCta: 'Open in Email App',
      },
    },
    footer: {
      rights: 'Miami Artificial Lawns, LLC. All rights reserved.',
      area: 'Serving Miami, FL • Miami-Dade & South Florida',
    },
  },
  es: {
    nav: {
      services: 'Servicios',
      estimator: 'Cotizador',
      benefits: 'Ventajas',
      quote: 'Cotización Gratis',
      hablamos: 'Hablamos Español',
    },
    hero: {
      eyebrow: 'Miami-Dade y Sur de Florida • Hablamos Español',
      titleStart: 'Tu patio en Miami siempre',
      titleItalic: 'verde e impecable',
      titleEnd: 'todo el año.',
      subtitle:
        'Miami Artificial Lawns, LLC diseña e instala césped artificial residencial, bordes de piscina y adoquines, césped con drenaje para mascotas, putting greens y áreas comerciales pensadas para el sol y la lluvia del sur de Florida.',
      ctaPrimary: 'Calcular Estimado',
      ctaSecondary: 'Llamar (305) 744-1042',
      highlights: [
        'Sin podar ni regar cada semana',
        'Preparado para el sol y la lluvia de Miami',
        'Proyectos residenciales y comerciales',
      ],
      photoLabel: 'Miami Artificial Lawns, LLC',
      photoSub: 'Mediciones en sitio en Miami-Dade y el Sur de Florida',
    },
    services: {
      eyebrow: 'Nuestras Especialidades',
      title: 'Césped sintético a la medida para cada espacio.',
      subtitle:
        'Desde cortes precisos entre adoquines de piscina hasta patios con drenaje para mascotas y putting greens, cada proyecto se mide y ajusta exactamente a tu propiedad.',
      estimateBtn: 'Estimar este césped',
    },
    estimator: {
      eyebrow: 'Cotizador Interactivo',
      title: 'Explora un rango aproximado para tu proyecto.',
      subtitle:
        'Elige el tipo de césped y desliza hasta el área aproximada en pies cuadrados. Los números se actualizan al instante para ayudarte a planificar.',
      step1: '1. Elige el tipo de césped',
      step2: '2. Área aproximada',
      sqFtUnit: 'sq ft',
      prepLabel: 'Incluir retiro de césped actual y preparación completa de base',
      prepHint: 'Agrega un estimado por excavación y nivelación de base.',
      rangeLabel: 'Rango Estimado Aproximado',
      to: 'a',
      disclaimer:
        'Estimado referencial para planificación. El precio final se confirma tras una medición gratuita en sitio evaluando accesos, drenaje, bordes y preparación de base.',
      ctaQuote: 'Solicitar Cotización Exacta',
      callInstead: 'O llámanos directamente:',
    },
    benefits: {
      eyebrow: 'Pensado para Miami',
      title: 'Por qué los propietarios en el sur de Florida eligen césped sintético.',
      items: [
        {
          icon: 'droplets',
          title: 'Drenaje Preparado para Lluvias Fuertes',
          desc: 'Una base compactada y respaldo permeable ayudan a que el agua drene rápidamente tras las lluvias tropicales, evitando charcos y lodo.',
        },
        {
          icon: 'sun',
          title: 'Verde e Impecable Bajo el Sol de Florida',
          desc: 'Olvídate de zonas secas, riego constante y mantenimiento semanal. Tu jardín luce limpio y cuidado en cualquier temporada.',
        },
        {
          icon: 'paw',
          title: 'Limpio y Práctico para Mascotas y Niños',
          desc: 'Sin barro dentro de casa y con limpieza rápida con manguera para disfrutar el patio todos los días.',
        },
        {
          icon: 'sparkles',
          title: 'Acabado Arquitectónico Limpio',
          desc: 'Bordes precisos junto a travertino, adoquines y jardineras que realzan patios, terrazas y fachadas comerciales.',
        },
      ],
    },
    process: {
      eyebrow: 'Nuestro Proceso',
      title: 'Claro y ordenado de la medición al cepillado final.',
      steps: [
        {
          num: '01',
          title: 'Visita y Cotización en Sitio',
          desc: 'Visitamos tu propiedad en Miami-Dade o el sur de Florida, medimos el área, revisamos drenaje y bordes, y entregamos una cotización clara.',
        },
        {
          num: '02',
          title: 'Preparación y Base Compactada',
          desc: 'Retiramos el pasto existente cuando corresponde y nivelamos una base drenante compactada para uniones firmes.',
        },
        {
          num: '03',
          title: 'Instalación de Precisión y Acabado',
          desc: 'Cortamos el césped a la medida de piscinas, adoquines y curvas, aseguramos el perímetro y cepillamos para un acabado natural.',
        },
      ],
    },
    quote: {
      eyebrow: 'Solicita Tu Cotización Gratis',
      title: 'Cuéntanos sobre tu proyecto en Miami.',
      subtitle:
        'Comparte algunos datos abajo o contáctanos directamente por teléfono o correo. Atendemos residencias, administradores de propiedades y comercios en Miami-Dade y el sur de Florida.',
      directTitle: 'Contacto Directo',
      serviceAreaLabel: 'Área de Servicio',
      serviceAreaValue: 'Miami, FL — Miami-Dade y Sur de Florida',
      bilingualNote: 'Hablamos Español — Atención bilingüe en todo el proceso.',
      form: {
        name: 'Nombre Completo',
        namePh: 'Tu nombre',
        phone: 'Teléfono',
        phonePh: '(305) 000-0000',
        email: 'Correo Electrónico',
        emailPh: 'tu@correo.com',
        service: 'Tipo de Instalación',
        sqft: 'Pies Cuadrados Aprox.',
        notes: 'Detalles del Proyecto (opcional)',
        notesPh: 'Adoquines de piscina, patio para mascotas, putting green, jardín lateral...',
        submit: 'Enviar Solicitud de Cotización',
        sentTitle: 'Solicitud Lista para Confirmar',
        sentBody:
          '¡Gracias! Hemos preparado el resumen de tu proyecto. Para agendar más rápido en Miami-Dade y el sur de Florida, llámanos al (305) 744-1042 o escríbenos a info@miamiartificiallawns.com.',
        sendAnother: 'Editar o enviar otra consulta',
        mailtoCta: 'Abrir en Correo',
      },
    },
    footer: {
      rights: 'Miami Artificial Lawns, LLC. Todos los derechos reservados.',
      area: 'Atendiendo Miami, FL • Miami-Dade y Sur de Florida',
    },
  },
} as const;

const SQFT_PRESETS = [300, 600, 1000, 2000];

export default function MiamiLawnsApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estimator state
  const [selectedTurf, setSelectedTurf] = useState<TurfKey>('residential');
  const [sqFt, setSqFt] = useState<number>(650);
  const [includePrep, setIncludePrep] = useState<boolean>(true);

  // Quote form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formService, setFormService] = useState<TurfKey>('residential');
  const [formSqFt, setFormSqFt] = useState('650');
  const [formNotes, setFormNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];
  const activeTurf =
    TURF_OPTIONS.find((item) => item.key === selectedTurf) ?? TURF_OPTIONS[0];

  const prepAddonLow = includePrep ? 2 : 0;
  const prepAddonHigh = includePrep ? 3 : 0;
  const estimateLow = Math.round(sqFt * (activeTurf.rateLow + prepAddonLow));
  const estimateHigh = Math.round(sqFt * (activeTurf.rateHigh + prepAddonHigh));

  const handleSelectTurfForEstimate = (key: TurfKey) => {
    setSelectedTurf(key);
    setFormService(key);
    const el = document.getElementById('estimator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUseEstimateInForm = () => {
    setFormService(selectedTurf);
    setFormSqFt(String(sqFt));
    const el = document.getElementById('quote');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || (!formPhone.trim() && !formEmail.trim())) return;
    setSubmitted(true);
  };

  const mailtoHref = (() => {
    const chosen =
      TURF_OPTIONS.find((item) => item.key === formService) ?? TURF_OPTIONS[0];
    const subject = encodeURIComponent(
      `Free Estimate Request — ${chosen.en.name} (${formSqFt || sqFt} sq ft)`
    );
    const body = encodeURIComponent(
      `Name: ${formName}\nPhone: ${formPhone}\nEmail: ${formEmail}\nService: ${chosen.en.name}\nApprox. Area: ${formSqFt || sqFt} sq ft\nNotes: ${formNotes || 'N/A'}`
    );
    return `mailto:info@miamiartificiallawns.com?subject=${subject}&body=${body}`;
  })();

  const renderBenefitIcon = (name: string) => {
    switch (name) {
      case 'droplets':
        return <Droplets className="h-5 w-5 text-botanical-800" />;
      case 'sun':
        return <Sun className="h-5 w-5 text-botanical-800" />;
      case 'paw':
        return <PawPrint className="h-5 w-5 text-botanical-800" />;
      default:
        return <Sparkles className="h-5 w-5 text-botanical-800" />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-sand-50 text-ink-950">
        {/* Sticky Header */}
        <header className="sticky top-0 z-40 border-b border-sand-200/80 bg-sand-50/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <a
              href="#"
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-botanical-900 text-sm font-semibold tracking-tight text-sand-50 transition-transform duration-150 group-hover:scale-105">
                ML
              </span>
              <div className="leading-tight">
                <span className="block text-sm font-bold tracking-tight text-ink-950 sm:text-[15px]">
                  Miami Artificial Lawns
                </span>
                <span className="block text-[11px] font-medium text-ink-500">
                  Miami-Dade &amp; South Florida
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-7 md:flex">
              <a
                href="#services"
                className="text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.services}
              </a>
              <a
                href="#estimator"
                className="text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.estimator}
              </a>
              <a
                href="#benefits"
                className="text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.benefits}
              </a>
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              {/* Bilingual EN/ES Toggle */}
              <div
                className="relative inline-flex items-center rounded-full border border-sand-200 bg-sand-100 p-0.5 text-xs font-semibold"
                role="group"
                aria-label="Language toggle"
              >
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={active}
                      className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 transition-colors duration-150 ${
                        active ? 'text-white' : 'text-ink-600 hover:text-ink-950'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-full bg-botanical-900"
                        />
                      )}
                      {code.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              <a
                href="tel:+13057441042"
                className="hidden items-center gap-1.5 rounded-full border border-sand-300 bg-white px-3.5 py-2 text-xs font-semibold text-ink-950 transition-all duration-150 hover:border-botanical-800 hover:text-botanical-900 active:scale-[0.98] lg:inline-flex"
              >
                <Phone className="h-3.5 w-3.5 text-botanical-800" />
                (305) 744-1042
              </a>

              <a
                href="#quote"
                className="hidden items-center gap-1.5 rounded-full bg-botanical-900 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-botanical-800 active:scale-[0.98] sm:inline-flex"
              >
                {t.nav.quote}
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sand-200 bg-white text-ink-800 md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="border-t border-sand-200 bg-sand-50 px-4 py-4 md:hidden"
              >
                <div className="flex flex-col gap-3">
                  <a
                    href="#services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-800 hover:bg-sand-100"
                  >
                    {t.nav.services}
                  </a>
                  <a
                    href="#estimator"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-800 hover:bg-sand-100"
                  >
                    {t.nav.estimator}
                  </a>
                  <a
                    href="#benefits"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-800 hover:bg-sand-100"
                  >
                    {t.nav.benefits}
                  </a>
                  <div className="mt-1 flex flex-col gap-2 border-t border-sand-200 pt-3">
                    <a
                      href="tel:+13057441042"
                      className="flex items-center justify-center gap-2 rounded-full border border-sand-300 bg-white py-2.5 text-sm font-semibold text-ink-950"
                    >
                      <Phone className="h-4 w-4 text-botanical-800" />
                      (305) 744-1042
                    </a>
                    <a
                      href="#quote"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-full bg-botanical-900 py-2.5 text-sm font-semibold text-white"
                    >
                      {t.nav.quote}
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* Editorial Hero Section */}
          <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-botanical-900/15 bg-botanical-50 px-3.5 py-1.5 text-xs font-semibold text-botanical-900">
                  <MapPin className="h-3.5 w-3.5 text-botanical-700" />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1 className="mt-5 font-serif text-4xl leading-[1.06] tracking-tight text-ink-950 sm:text-5xl lg:text-[3.65rem]">
                  {t.hero.titleStart}{' '}
                  <span className="italic text-botanical-800">
                    {t.hero.titleItalic}
                  </span>{' '}
                  {t.hero.titleEnd}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#estimator"
                    className="inline-flex items-center gap-2 rounded-full bg-botanical-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-botanical-800 active:scale-[0.98]"
                  >
                    <Calculator className="h-4 w-4" />
                    {t.hero.ctaPrimary}
                  </a>
                  <a
                    href="tel:+13057441042"
                    className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white px-6 py-3.5 text-sm font-semibold text-ink-950 transition-all duration-150 hover:border-botanical-800 hover:text-botanical-900 active:scale-[0.98]"
                  >
                    <Phone className="h-4 w-4 text-botanical-800" />
                    {t.hero.ctaSecondary}
                  </a>
                </div>

                <ul className="mt-8 grid gap-2.5 border-t border-sand-200 pt-6 sm:grid-cols-3">
                  {t.hero.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium leading-snug text-ink-700"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-botanical-100 text-botanical-800">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <div className="relative overflow-hidden rounded-3xl border border-sand-200 bg-sand-100 shadow-lg shadow-botanical-950/5">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={PHOTOS.hero}
                      alt="Modern South Florida residence with manicured green lawn and patio"
                      className="h-full w-full object-cover"
                      loading="eager"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-sand-200/80 bg-white/95 px-5 py-4">
                    <div>
                      <p className="text-sm font-bold text-ink-950">
                        {t.hero.photoLabel}
                      </p>
                      <p className="text-xs text-ink-500">{t.hero.photoSub}</p>
                    </div>
                    <a
                      href="#quote"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-botanical-50 px-3.5 py-2 text-xs font-semibold text-botanical-900 transition-colors hover:bg-botanical-100"
                    >
                      <span>{t.nav.quote}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Services Section */}
          <section
            id="services"
            className="border-t border-sand-200/80 bg-white py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="max-w-2xl"
              >
                <p className="text-xs font-bold tracking-widest text-botanical-700 uppercase">
                  {t.services.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight text-ink-950 sm:text-4xl">
                  {t.services.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-600">
                  {t.services.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {TURF_OPTIONS.map((service, idx) => {
                  const copy = service[lang];
                  return (
                    <motion.article
                      key={service.key}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.05,
                        ease: EASE_OUT,
                      }}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-sand-50/70 transition-colors duration-200 hover:border-botanical-800/30 hover:bg-white"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-sand-200">
                        <img
                          src={service.image}
                          alt={copy.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <span className="text-[11px] font-semibold tracking-wider text-terracotta-600 uppercase">
                          {copy.tagline}
                        </span>
                        <h3 className="mt-1 text-lg font-bold tracking-tight text-ink-950">
                          {copy.name}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
                          {copy.description}
                        </p>
                        <p className="mt-3 border-t border-sand-200/80 pt-3 text-xs font-medium text-ink-500">
                          {copy.detail}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectTurfForEstimate(service.key)
                          }
                          className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-bold text-botanical-900 transition-colors hover:text-botanical-700"
                        >
                          <span>{t.services.estimateBtn}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Turf Estimator */}
          <section
            id="estimator"
            className="border-t border-sand-200/80 bg-sand-100/70 py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="max-w-2xl"
              >
                <p className="text-xs font-bold tracking-widest text-botanical-700 uppercase">
                  {t.estimator.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight text-ink-950 sm:text-4xl">
                  {t.estimator.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-600">
                  {t.estimator.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 grid gap-8 lg:grid-cols-12">
                {/* Left Controls */}
                <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
                  <div>
                    <label className="text-xs font-bold tracking-wider text-ink-500 uppercase">
                      {t.estimator.step1}
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {TURF_OPTIONS.map((option) => {
                        const isActive = option.key === selectedTurf;
                        return (
                          <button
                            key={option.key}
                            type="button"
                            onClick={() => setSelectedTurf(option.key)}
                            aria-pressed={isActive}
                            className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                              isActive
                                ? 'text-white'
                                : 'border border-sand-200 bg-sand-50 text-ink-800 hover:border-botanical-800/40'
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="estimator-turf-pill"
                                transition={SPRING}
                                className="absolute inset-0 rounded-full bg-botanical-900"
                              />
                            )}
                            <span className="relative z-10">
                              {option[lang].shortName}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Area Slider */}
                  <div className="mt-8">
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="sqft-slider"
                        className="text-xs font-bold tracking-wider text-ink-500 uppercase"
                      >
                        {t.estimator.step2}
                      </label>
                      <div className="flex items-baseline gap-1.5 text-2xl font-bold tabular-nums text-botanical-900 sm:text-3xl">
                        <NumberFlow value={sqFt} />
                        <span className="text-sm font-semibold text-ink-500">
                          {t.estimator.sqFtUnit}
                        </span>
                      </div>
                    </div>

                    <input
                      id="sqft-slider"
                      type="range"
                      min={100}
                      max={4000}
                      step={50}
                      value={sqFt}
                      onChange={(e) => setSqFt(Number(e.target.value))}
                      className="turf-slider mt-4 w-full"
                    />

                    <div className="mt-2 flex justify-between text-[11px] font-medium text-ink-500">
                      <span>100 sq ft</span>
                      <span>1,500 sq ft</span>
                      <span>4,000 sq ft</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {SQFT_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setSqFt(preset)}
                          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-[0.98] ${
                            sqFt === preset
                              ? 'border-botanical-900 bg-botanical-50 text-botanical-900'
                              : 'border-sand-200 bg-white text-ink-600 hover:border-sand-300'
                          }`}
                        >
                          {preset.toLocaleString('en-US')} sq ft
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Base Prep Toggle */}
                  <div className="mt-7 rounded-2xl border border-sand-200 bg-sand-50 p-4">
                    <label className="flex cursor-pointer items-start justify-between gap-4">
                      <div>
                        <span className="block text-sm font-semibold text-ink-950">
                          {t.estimator.prepLabel}
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-500">
                          {t.estimator.prepHint}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={includePrep}
                        onClick={() => setIncludePrep((v) => !v)}
                        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
                          includePrep ? 'bg-botanical-900' : 'bg-sand-300'
                        }`}
                      >
                        <motion.span
                          layout
                          transition={SPRING}
                          className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm ${
                            includePrep ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </label>
                  </div>
                </div>

                {/* Right Live Summary Card */}
                <div className="flex flex-col justify-between rounded-3xl bg-botanical-950 p-6 text-sand-50 shadow-lg sm:p-8 lg:col-span-5">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-botanical-100">
                      <Ruler className="h-3.5 w-3.5" />
                      <span>{activeTurf[lang].name}</span>
                    </div>

                    <p className="mt-6 text-xs font-semibold tracking-wider text-botanical-100/75 uppercase">
                      {t.estimator.rangeLabel}
                    </p>

                    <div className="mt-2 flex flex-wrap items-baseline gap-2.5 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                      <NumberFlow
                        value={estimateLow}
                        locales="en-US"
                        format={{
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }}
                      />
                      <span className="text-lg font-normal text-botanical-100/70">
                        {t.estimator.to}
                      </span>
                      <NumberFlow
                        value={estimateHigh}
                        locales="en-US"
                        format={{
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }}
                      />
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-botanical-100/80">
                      {t.estimator.disclaimer}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={handleUseEstimateInForm}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-botanical-950 transition-all duration-150 hover:bg-sand-100 active:scale-[0.98]"
                    >
                      <span>{t.estimator.ctaQuote}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="mt-3 text-center text-xs text-botanical-100/75">
                      {t.estimator.callInstead}{' '}
                      <a
                        href="tel:+13057441042"
                        className="font-semibold text-white underline underline-offset-2"
                      >
                        (305) 744-1042
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section
            id="benefits"
            className="border-t border-sand-200/80 bg-white py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="max-w-2xl"
              >
                <p className="text-xs font-bold tracking-widest text-botanical-700 uppercase">
                  {t.benefits.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight text-ink-950 sm:text-4xl">
                  {t.benefits.title}
                </h2>
              </motion.div>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {t.benefits.items.map((benefit, i) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: i * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="rounded-2xl border border-sand-200 bg-sand-50/70 p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-botanical-100">
                      {renderBenefitIcon(benefit.icon)}
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-ink-950">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">
                      {benefit.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* 3-Step Process Band */}
              <div className="mt-16 rounded-3xl border border-sand-200 bg-sand-50 p-6 sm:p-10">
                <div className="max-w-xl">
                  <p className="text-xs font-bold tracking-widest text-botanical-700 uppercase">
                    {t.process.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-ink-950 sm:text-3xl">
                    {t.process.title}
                  </h3>
                </div>
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {t.process.steps.map((step, idx) => (
                    <div
                      key={step.num}
                      className="rounded-2xl border border-sand-200/80 bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl italic text-botanical-800">
                          {step.num}
                        </span>
                        {idx === 0 && (
                          <Ruler className="h-4 w-4 text-ink-500" />
                        )}
                        {idx === 1 && (
                          <Layers className="h-4 w-4 text-ink-500" />
                        )}
                        {idx === 2 && (
                          <ShieldCheck className="h-4 w-4 text-ink-500" />
                        )}
                      </div>
                      <h4 className="mt-3 text-base font-bold text-ink-950">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Quote Request & Direct Contact Section */}
          <section
            id="quote"
            className="border-t border-sand-200/80 bg-sand-100/70 py-16 sm:py-24"
          >
            <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              {/* Left Direct Info */}
              <div className="lg:col-span-5">
                <p className="text-xs font-bold tracking-widest text-botanical-700 uppercase">
                  {t.quote.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight text-ink-950 sm:text-4xl">
                  {t.quote.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-600">
                  {t.quote.subtitle}
                </p>

                <div className="mt-8 space-y-4 rounded-2xl border border-sand-200 bg-white p-6">
                  <h3 className="text-xs font-bold tracking-wider text-ink-500 uppercase">
                    {t.quote.directTitle}
                  </h3>

                  <a
                    href="tel:+13057441042"
                    className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-sand-50"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-botanical-100 text-botanical-900">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs text-ink-500">Phone</span>
                      <span className="block text-sm font-bold text-ink-950">
                        (305) 744-1042
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:info@miamiartificiallawns.com"
                    className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-sand-50"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-botanical-100 text-botanical-900">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs text-ink-500">Email</span>
                      <span className="block text-sm font-bold text-ink-950 break-all">
                        info@miamiartificiallawns.com
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl p-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-botanical-100 text-botanical-900">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs text-ink-500">
                        {t.quote.serviceAreaLabel}
                      </span>
                      <span className="block text-sm font-semibold text-ink-950">
                        {t.quote.serviceAreaValue}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-botanical-50 px-4 py-3 text-xs font-semibold text-botanical-900">
                    {t.quote.bilingualNote}
                  </div>
                </div>
              </div>

              {/* Right Quote Form */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="submitted"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28, ease: EASE_OUT }}
                        className="py-8 text-center"
                      >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-botanical-100 text-botanical-900">
                          <Check className="h-6 w-6" />
                        </div>
                        <h3 className="mt-4 font-serif text-2xl text-ink-950">
                          {t.quote.form.sentTitle}
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-600">
                          {t.quote.form.sentBody}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-2 rounded-full bg-botanical-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-botanical-800"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {t.quote.form.mailtoCta}
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="cursor-pointer rounded-full border border-sand-300 bg-white px-5 py-2.5 text-xs font-semibold text-ink-800 hover:border-botanical-800"
                          >
                            {t.quote.form.sendAnother}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleQuoteSubmit}
                        className="space-y-4"
                      >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="quote-name"
                              className="block text-xs font-semibold text-ink-700"
                            >
                              {t.quote.form.name} *
                            </label>
                            <input
                              id="quote-name"
                              type="text"
                              required
                              value={formName}
                              onChange={(e) => setFormName(e.target.value)}
                              placeholder={t.quote.form.namePh}
                              className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition-colors focus:border-botanical-800 focus:bg-white"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="quote-phone"
                              className="block text-xs font-semibold text-ink-700"
                            >
                              {t.quote.form.phone} *
                            </label>
                            <input
                              id="quote-phone"
                              type="tel"
                              required
                              value={formPhone}
                              onChange={(e) => setFormPhone(e.target.value)}
                              placeholder={t.quote.form.phonePh}
                              className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition-colors focus:border-botanical-800 focus:bg-white"
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="quote-email"
                              className="block text-xs font-semibold text-ink-700"
                            >
                              {t.quote.form.email}
                            </label>
                            <input
                              id="quote-email"
                              type="email"
                              value={formEmail}
                              onChange={(e) => setFormEmail(e.target.value)}
                              placeholder={t.quote.form.emailPh}
                              className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition-colors focus:border-botanical-800 focus:bg-white"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="quote-sqft"
                              className="block text-xs font-semibold text-ink-700"
                            >
                              {t.quote.form.sqft}
                            </label>
                            <input
                              id="quote-sqft"
                              type="number"
                              min={50}
                              max={50000}
                              value={formSqFt}
                              onChange={(e) => setFormSqFt(e.target.value)}
                              className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition-colors focus:border-botanical-800 focus:bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-service"
                            className="block text-xs font-semibold text-ink-700"
                          >
                            {t.quote.form.service}
                          </label>
                          <select
                            id="quote-service"
                            value={formService}
                            onChange={(e) =>
                              setFormService(e.target.value as TurfKey)
                            }
                            className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition-colors focus:border-botanical-800 focus:bg-white"
                          >
                            {TURF_OPTIONS.map((opt) => (
                              <option key={opt.key} value={opt.key}>
                                {opt[lang].name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-notes"
                            className="block text-xs font-semibold text-ink-700"
                          >
                            {t.quote.form.notes}
                          </label>
                          <textarea
                            id="quote-notes"
                            rows={3}
                            value={formNotes}
                            onChange={(e) => setFormNotes(e.target.value)}
                            placeholder={t.quote.form.notesPh}
                            className="mt-1.5 w-full rounded-xl border border-sand-200 bg-sand-50/70 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition-colors focus:border-botanical-800 focus:bg-white"
                          />
                        </div>

                        <button
                          type="submit"
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-botanical-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-botanical-800 active:scale-[0.98]"
                        >
                          <Send className="h-4 w-4" />
                          <span>{t.quote.form.submit}</span>
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-sand-200 bg-botanical-950 py-10 text-sand-100">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="text-base font-bold text-white">
                Miami Artificial Lawns, LLC
              </p>
              <p className="mt-1 text-xs text-botanical-100/75">
                {t.footer.area} • Hablamos Español
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-botanical-100/85">
              <a href="tel:+13057441042" className="hover:text-white">
                (305) 744-1042
              </a>
              <span aria-hidden="true">•</span>
              <a
                href="mailto:info@miamiartificiallawns.com"
                className="hover:text-white"
              >
                info@miamiartificiallawns.com
              </a>
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-6xl border-t border-white/10 px-4 pt-5 text-[11px] text-botanical-100/60 sm:px-6 lg:px-8">
            © {new Date().getFullYear()} {t.footer.rights}
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

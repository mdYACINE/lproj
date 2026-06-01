import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Users, GraduationCap, HeartPulse, Bus, Cpu, X, Menu, Sparkles, ArrowLeft, Play, Quote, ArrowUpLeft, CheckCircle2, Send, Calendar, Mail, Facebook, Instagram, Twitter, Youtube, MapPin, Phone } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { z } from "zod";
const news1 = "/assets/news-1-UV6RLYbO.jpg";
const news2 = "/assets/news-2-BjIuJJ4K.jpg";
const news3 = "/assets/news-3-BrZnG7x7.jpg";
const candidate = {
  name: "كريم بلقاسم",
  title: "مرشح للانتخابات الرئاسية",
  tagline: "نبني معاً وطناً حديثاً، عادلاً ومزدهراً — قائماً على العمل، الكرامة، والوحدة الوطنية بين كل بنات وأبناء الجزائر.",
  bioShort: "اقتصادي، وزير سابق وخادم للجمهورية. يحمل كريم بلقاسم رؤية واقعية وطموحة لتحقيق النهضة الاقتصادية والاجتماعية في الجزائر.",
  mission: "استعادة الثقة بين الدولة والمواطن، وتحرير المبادرات الاقتصادية، وفتح آفاق واعدة أمام الشباب الجزائري ليكون على قدر طموحاته.",
  vision: "جزائر ذات سيادة كاملة، منفتحة على العالم، ورائدة إقليمياً في مجالات الابتكار، الطاقة المتجددة، والعمق الثقافي المتوسطي."
};
const stats = [
  { value: "58", label: "ولاية تم زيارتها" },
  { value: "+300", label: "لقاء مواطنة مباشر" },
  { value: "25", label: "سنة في الخدمة العمومية" },
  { value: "+500", label: "داعم ومناصر" }
];
const timeline = [
  { year: "1998", title: "التخرج من المدرسة الوطنية للإدارة (ENA)", desc: "الأول في الدفعة، تخصص اقتصاد عمومي." },
  { year: "2006", title: "إدارة مؤسسة اقتصادية كبرى", desc: "استحداث 1,200 منصب شغل في منطقة منطقة القبائل." },
  { year: "2014", title: "وزير التطوير والاستشراف", desc: "قيادة إصلاحات شاملة لمنظومة الاستثمار الوطنية." },
  { year: "2022", title: "تأسيس حركة 'النهضة والمواطنة'", desc: "منصة تفاعلية وطنية تجمع الكفاءات والمواطنين." },
  { year: "2025", title: "الترشح للرئاسيات", desc: "تقديم رؤية استراتيجية واعدة للعقد القادم." }
];
const program = [
  { icon: Briefcase, title: "التشغيل والإنتاج", desc: "خلق 500,000 منصب شغل خلال 5 سنوات بدعم المؤسسات المصغرة والمتوسطة، الصادرات، والطاقات المتجددة.", color: "from-amber-300 to-yellow-500" },
  { icon: Users, title: "تمكين الشباب", desc: "إطلاق قروض بدون فوائد للمشاريع الناشئة، تمويل الخدمة المدنية، وضمان السكن الجامعي والمهني.", color: "from-sky-300 to-indigo-500" },
  { icon: GraduationCap, title: "التعليم والمنظومة التربوية", desc: "مدرسة رقمية في كل بلدية، رد الاعتبار للأستاذ والتربويين، وجامعات ثنائية اللغة لمواكبة العصر.", color: "from-emerald-300 to-teal-500" },
  { icon: HeartPulse, title: "الصحة والمنظومة العلاجية", desc: "بطاقة الشفاء الشاملة لكل المواطنين، تحديث المستشفيات، وتطوير الطب الجواري في ولايات الجنوب.", color: "from-rose-300 to-red-500" },
  { icon: Bus, title: "النقل والمنشآت القاعدة", desc: "توسيع خطوط الترامواي في 10 ولايات، خط قطار سريع (TGV) يربط العاصمة بوهران، وتحديث الموانئ الكبرى.", color: "from-violet-300 to-fuchsia-500" },
  { icon: Cpu, title: "التحول الرقمي", desc: "رقمنة الإدارة بنسبة 100%، تعميم الألياف البصرية عبر الوطن، وجعل الجزائر قطباً متوسطياً للذكاء الاصطناعي.", color: "from-cyan-300 to-blue-500" }
];
const news = [
  { img: news1, date: "12 ماي 2025", tag: "تجمع شعبي", title: "حشد جماهيري ضخم بملعب 5 جويلية بالعاصمة", excerpt: "أكثر من 80,000 مواطن يلتقون في العاصمة للإطلاق الرسمي للحملة الانتخابية وسط أجواء حماسية." },
  { img: news2, date: "28 أفريل 2025", tag: "اقتصاد", title: "لقاء تفاعلي مع المقاولين الشباب بوهران", excerpt: "عرض ملامح خطة 'الجزائر 2030' أمام 500 من مدراء الشركات وأصحاب المشاريع الناشئة." },
  { img: news3, date: "15 أفريل 2025", tag: "المواطنون", title: "جلسات حوار مقاهي في 12 ولاية جنوبية", excerpt: "الاستماع، الفهم، والعمل المشترك.. الجولة الوطنية تواصل مسارها الناجح لجمع تطلعات المواطنين." }
];
const testimonials = [
  { name: "ياسمين ب.", role: "طالبة جامعية، قسنطينة", quote: "أخيراً مرشح يخاطب الشباب بلغة الواقع والمنطق. رؤيته للتعليم الرقمي وتحديث الجامعات تمنحنا أملاً حقيقياً." },
  { name: "محمد ل.", role: "مستثمر، وهران", quote: "برنامج اقتصادي متكامل، مرقم وواقعي بعيداً عن الشعارات الوعود الجوفاء. هذا بالضبط ما تحتاجه الجزائر حالياً." },
  { name: "آمنة ك.", role: "طبيبة، تمنراست", quote: "لقد استمع لانشغالاتنا في الجنوب العميق بكل اهتمام وصاغ لها حلولاً عملية في التغطية الصحية الجوارية." },
  { name: "رشيد م.", role: "فلاح، سطيف", quote: "لأول مرة نشعر أن التنمية الريفية والفلاحة في صلب البرنامج الانتخابي وليست مجرد هامش." }
];
const wilayas = [
  "أدرار",
  "الشلف",
  "الأغواط",
  "أم البواقي",
  "باتنة",
  "بجاية",
  "بسكرة",
  "بشار",
  "البليدة",
  "البويرة",
  "تمنراست",
  "تبسة",
  "تلمسان",
  "تيارت",
  "تيزي وزو",
  "الجزائر العاصمة",
  "الجلفة",
  "جيجل",
  "سطيف",
  "سعيدة",
  "سكيكدة",
  "سيدي بلعباس",
  "عنابة",
  "قالمة",
  "قسنطينة",
  "المدية",
  "مستغانم",
  "المسيلة",
  "معسكر",
  "ورقلة",
  "وهران",
  "البيض",
  "إليزي",
  "برج بوعريريج",
  "بومرداس",
  "الطارف",
  "تندوف",
  "تيسمسيلت",
  "الوادي",
  "خنشلة",
  "سوق أهراس",
  "تيبازة",
  "ميلة",
  "عين الدفلى",
  "النعامة",
  "عين تموشنت",
  "غرداية",
  "غليزان",
  "تيميمون",
  "برج باجي مختار",
  "أولاد جلال",
  "بني عباس",
  "إن صالح",
  "إن قزام",
  "تقرت",
  "جانت",
  "المغير",
  "المنيعة"
];
const navLinks = [
  { href: "#accueil", label: "الرئيسية" },
  { href: "#candidat", label: "عن المرشح" },
  { href: "#programme", label: "البرنامج" },
  { href: "#citoyens", label: "أصواتكم" },
  { href: "#actualites", label: "المستجدات" }
];
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function GoldButton({
  variant = "gold",
  className,
  children,
  href,
  onClick,
  type = "button"
}) {
  const base = "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 overflow-hidden group cursor-pointer";
  const styles = {
    gold: "gradient-gold text-gold-foreground shadow-gold hover:shadow-[0_25px_70px_-15px_oklch(0.82_0.14_85/0.6)]",
    outline: "text-foreground border border-gold/40 hover:border-gold hover:bg-gold/10 backdrop-blur-sm",
    ghost: "text-foreground hover:bg-white/5"
  };
  const inner = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("span", { className: "relative z-10 flex items-center gap-2", children }),
    variant === "gold" && /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" })
  ] });
  if (href) {
    return /* @__PURE__ */ jsx(
      motion.a,
      {
        href,
        whileHover: { y: -2 },
        whileTap: { scale: 0.97 },
        className: cn(base, styles[variant], className),
        children: inner
      }
    );
  }
  return /* @__PURE__ */ jsx(
    motion.button,
    {
      type,
      onClick,
      whileHover: { y: -2 },
      whileTap: { scale: 0.97 },
      className: cn(base, styles[variant], className),
      children: inner
    }
  );
}
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxs(
    motion.header,
    {
      initial: { y: -40, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "glass-strong py-3" : "bg-transparent py-5"}`,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "container-page flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("a", { href: "#accueil", className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "relative grid h-10 w-10 place-items-center rounded-full gradient-gold shadow-gold", children: /* @__PURE__ */ jsx("span", { className: "font-display text-lg font-semibold text-gold-foreground", children: "ك" }) }),
            /* @__PURE__ */ jsxs("div", { className: "leading-tight", children: [
              /* @__PURE__ */ jsx("div", { className: "font-display text-lg tracking-wide", children: candidate.name }),
              /* @__PURE__ */ jsx("div", { className: "text-[10px] uppercase tracking-[0.3em] text-gold/80", children: "2025" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("nav", { className: "hidden items-center gap-9 lg:flex", children: navLinks.map((l) => /* @__PURE__ */ jsxs(
            "a",
            {
              href: l.href,
              className: "group relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground",
              children: [
                l.label,
                /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" })
              ]
            },
            l.href
          )) }),
          /* @__PURE__ */ jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsx(GoldButton, { href: "#citoyens", children: "انضم للحملة" }) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setOpen((v) => !v),
              className: "grid h-11 w-11 place-items-center rounded-full glass lg:hidden",
              "aria-label": "القائمة",
              children: open ? /* @__PURE__ */ jsx(X, { size: 18 }) : /* @__PURE__ */ jsx(Menu, { size: 18 })
            }
          )
        ] }),
        /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -10 },
            className: "container-page mt-4 lg:hidden",
            children: /* @__PURE__ */ jsx("div", { className: "glass rounded-2xl p-6", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4", children: [
              navLinks.map((l) => /* @__PURE__ */ jsx(
                "a",
                {
                  href: l.href,
                  onClick: () => setOpen(false),
                  className: "text-base text-foreground/90",
                  children: l.label
                },
                l.href
              )),
              /* @__PURE__ */ jsx(GoldButton, { href: "#citoyens", children: "انضم للحملة" })
            ] }) })
          }
        ) })
      ]
    }
  );
}
const heroImg = "/assets/candidate-hero-DRQcCuTS.jpg";
function Hero() {
  return /* @__PURE__ */ jsxs("section", { id: "accueil", className: "relative isolate min-h-screen overflow-hidden pt-32", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 gradient-hero" }),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/20 blur-[120px]",
        animate: { x: [0, 40, 0], y: [0, 30, 0] },
        transition: { duration: 14, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-primary/40 blur-[140px]",
        animate: { x: [0, -50, 0], y: [0, -20, 0] },
        transition: { duration: 18, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0", children: [...Array(6)].map((_, i) => /* @__PURE__ */ jsx(
      motion.span,
      {
        className: "absolute h-1.5 w-1.5 rounded-full bg-gold/60",
        style: { right: `${10 + i * 14}%`, top: `${20 + i % 3 * 22}%` },
        animate: { y: [0, -20, 0], opacity: [0.3, 1, 0.3] },
        transition: { duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }
      },
      i
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "container-page relative grid gap-12 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 lg:pt-12", children: [
        /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2, duration: 0.8 },
            className: "mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs uppercase tracking-[0.1em] text-gold",
            children: [
              /* @__PURE__ */ jsx(Sparkles, { size: 12 }),
              "الانتخابات الرئاسية الجزائرية"
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.35, duration: 1, ease: [0.22, 1, 0.36, 1] },
            className: "text-balance text-5xl font-light leading-[1.1] md:text-7xl lg:text-[5.5rem]",
            children: [
              "من أجل جزائر",
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsx("span", { className: "gradient-text-gold italic font-normal", children: "جديدة واعدة" }),
              /* @__PURE__ */ jsx("br", {}),
              "معا نصنع الغد"
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.55, duration: 0.8 },
            className: "mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground",
            children: candidate.tagline
          }
        ),
        /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.75, duration: 0.8 },
            className: "mt-10 flex flex-wrap items-center gap-4",
            children: [
              /* @__PURE__ */ jsxs(GoldButton, { href: "#programme", children: [
                "اكتشف البرنامج الانتخابي ",
                /* @__PURE__ */ jsx(ArrowLeft, { size: 16, className: "mr-1" })
              ] }),
              /* @__PURE__ */ jsxs(GoldButton, { variant: "outline", href: "#candidat", children: [
                /* @__PURE__ */ jsx(Play, { size: 14, className: "ml-2" }),
                " شاهد الفيديو التعريفى"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 1, duration: 1 },
            className: "mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-foreground/10 pt-8",
            children: [
              { v: "69", l: "ولاية" },
              { v: "+500", l: "مؤيد ومناصر" },
              { v: "25", l: "عاماً من الخدمة" }
            ].map((s) => /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "font-display text-2xl md:text-3xl text-gold font-bold", children: s.v }),
              /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground mt-1", children: s.l })
            ] }, s.l))
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          transition: { delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] },
          className: "relative lg:col-span-5",
          children: /* @__PURE__ */ jsxs("div", { className: "relative mx-auto aspect-[3/4] max-w-md", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/40 via-transparent to-primary/40 blur-2xl" }),
            /* @__PURE__ */ jsxs("div", { className: "relative h-full w-full overflow-hidden rounded-[1.75rem] gradient-border shadow-elegant", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: heroImg,
                  alt: `${candidate.name}, ${candidate.title}`,
                  width: 1080,
                  height: 1440,
                  className: "h-full w-full object-cover"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" })
            ] }),
            /* @__PURE__ */ jsxs(
              motion.div,
              {
                animate: { y: [0, -10, 0] },
                transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                className: "absolute -right-8 bottom-10 hidden w-64 rounded-2xl glass p-4 md:block",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-widest text-gold font-semibold", children: "شعارنا" }),
                  /* @__PURE__ */ jsx("div", { className: "mt-1 font-display text-base leading-relaxed", children: '"خدمة الوطن شرف، ومسؤولية نلتزم بها."' })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              motion.div,
              {
                animate: { y: [0, 12, 0] },
                transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                className: "absolute -left-6 top-8 hidden rounded-2xl glass px-4 py-3 md:block",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "font-display text-2xl text-gold font-bold", children: "رقم 1" }),
                  /* @__PURE__ */ jsx("div", { className: "text-[10px] uppercase tracking-widest text-muted-foreground", children: "في القائمة الانتخابية" })
                ]
              }
            )
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2", children: /* @__PURE__ */ jsx(
      motion.div,
      {
        animate: { y: [0, 8, 0] },
        transition: { duration: 2, repeat: Infinity },
        className: "text-[10px] uppercase tracking-[0.2em] text-muted-foreground",
        children: "اسحب للأسفل"
      }
    ) })
  ] });
}
function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const isCenter = align === "center";
  return /* @__PURE__ */ jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      className: isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
      children: [
        eyebrow && /* @__PURE__ */ jsxs("div", { className: `mb-5 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`, children: [
          /* @__PURE__ */ jsx("span", { className: "h-px w-10 bg-gold/60" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-medium uppercase tracking-[0.3em] text-gold", children: eyebrow }),
          /* @__PURE__ */ jsx("span", { className: "h-px w-10 bg-gold/60" })
        ] }),
        /* @__PURE__ */ jsx("h2", { className: "text-balance text-4xl font-light leading-[1.05] md:text-6xl", children: title }),
        subtitle && /* @__PURE__ */ jsx("p", { className: "mt-6 text-base leading-relaxed text-muted-foreground md:text-lg", children: subtitle })
      ]
    }
  );
}
function About() {
  return /* @__PURE__ */ jsx("section", { id: "candidat", className: "relative py-32", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
    /* @__PURE__ */ jsx(
      SectionHeading,
      {
        eyebrow: "المرشح",
        title: "مسيرة حافلة في خدمة الوطن",
        subtitle: candidate.bioShort
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-6 md:grid-cols-2", children: [
      { label: "رسالتنا", body: candidate.mission },
      { label: "رؤيتنا", body: candidate.vision }
    ].map((b, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { delay: i * 0.1, duration: 0.7 },
        className: "relative gradient-border rounded-3xl glass p-10",
        children: [
          /* @__PURE__ */ jsx(Quote, { className: "mb-6 text-gold", size: 32 }),
          /* @__PURE__ */ jsx("div", { className: "mb-3 text-sm font-bold uppercase tracking-wider text-gold", children: b.label }),
          /* @__PURE__ */ jsx("p", { className: " text-[22px] leading-relaxed text-foreground/80 ", children: b.body })
        ]
      },
      b.label
    )) }),
    /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-px overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5 md:grid-cols-4", children: stats.map((s, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.08, duration: 0.6 },
        className: "bg-background/60 px-8 py-10 text-center",
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "text-5xl font-medium text-gold  flex justify-center gap-1",
              dir: "ltr",
              children: [
                " ",
                s.value
              ]
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: s.label })
        ]
      },
      s.label
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-24", children: [
      /* @__PURE__ */ jsx("h3", { className: "mb-10 text-center font-display text-3xl font-bold text-foreground/90 md:text-4xl", children: "المسار والالتزامات" }),
      /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-3xl", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute right-4 top-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:right-1/2" }),
        timeline.map((t, i) => /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: i % 2 === 0 ? 30 : -30 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true, margin: "-60px" },
            transition: { duration: 0.6 },
            className: `relative mb-12 grid grid-cols-[2rem_1fr] gap-6 md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[direction:ltr]"}`,
            children: [
              /* @__PURE__ */ jsx("div", { className: "hidden md:block" }),
              /* @__PURE__ */ jsxs("div", { className: "md:[direction:rtl]", children: [
                /* @__PURE__ */ jsx("div", { className: "absolute right-4 top-1.5 h-3 w-3 translate-x-1/2 rounded-full gradient-gold shadow-gold md:right-1/2" }),
                /* @__PURE__ */ jsxs("div", { className: "pr-12 md:pr-0", children: [
                  /* @__PURE__ */ jsx("div", { className: "text-sm font-bold uppercase tracking-wider text-gold", children: t.year }),
                  /* @__PURE__ */ jsx("div", { className: "mt-1 font-display text-2xl font-bold", children: t.title }),
                  /* @__PURE__ */ jsx("div", { className: "mt-2 text-muted-foreground leading-relaxed", children: t.desc })
                ] })
              ] })
            ]
          },
          t.year
        ))
      ] })
    ] })
  ] }) });
}
function Program() {
  return /* @__PURE__ */ jsxs("section", { id: "programme", className: "relative py-32", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/20 to-transparent" }),
    /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
      /* @__PURE__ */ jsx(
        SectionHeading,
        {
          eyebrow: "البرنامج الانتخابي",
          title: "ستة التزامات لبناء المستقبل",
          subtitle: "إجراءات ملموسة، مرقمة، وقابلة للتنفيذ منذ العهدة الأولى — لنجعل من الجزائر أمة حديثة ومزدهرة."
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: program.map((p, i) => {
        const Icon = p.icon;
        return /* @__PURE__ */ jsxs(
          motion.article,
          {
            initial: { opacity: 0, y: 40 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-60px" },
            transition: { delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            whileHover: { y: -8 },
            className: "group relative overflow-hidden rounded-3xl gradient-border glass p-8 transition-shadow duration-500 hover:shadow-elegant",
            children: [
              /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-gold/0 blur-3xl transition-all duration-700 group-hover:bg-gold/20" }),
              /* @__PURE__ */ jsx("div", { className: "mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-foreground/10 to-foreground/0 ring-1 ring-foreground/10", children: /* @__PURE__ */ jsx(Icon, { className: "text-gold", size: 26 }) }),
              /* @__PURE__ */ jsxs("div", { className: "mb-2 text-sm font-bold uppercase tracking-wider text-gold/80", children: [
                "0",
                i + 1
              ] }),
              /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold md:text-3xl", children: p.title }),
              /* @__PURE__ */ jsx("p", { className: "mt-4 leading-relaxed text-muted-foreground", children: p.desc }),
              /* @__PURE__ */ jsxs("div", { className: "mt-8 flex items-center gap-2 text-sm font-semibold text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100", children: [
                "اكتشف التفاصيل ",
                /* @__PURE__ */ jsx(ArrowUpLeft, { size: 16 })
              ] })
            ]
          },
          p.title
        );
      }) })
    ] })
  ] });
}
const schema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً").max(100),
  wilaya: z.string().min(1, "يرجى اختيار الولاية"),
  problem: z.string().trim().min(10, "يرجى وصف انشغالك بوضوح (10 أحرف على الأقل)").max(1e3)
});
function CitizensForm() {
  const [form, setForm] = useState({ name: "", wilaya: "", problem: "" });
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      setError(r.error.issues[0].message);
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xnjryron", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          "الاسم": form.name,
          "الولاية": form.wilaya,
          "الانشغال_أو_المقترح": form.problem
        })
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        setError("عذراً، حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة لاحقاً.");
      }
    } catch (err) {
      setError("تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsx("section", { id: "citoyens", className: "relative py-32", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
    /* @__PURE__ */ jsx(
      SectionHeading,
      {
        eyebrow: "أصواتكم تهمنا",
        title: "شاركنا انشغالاتك وتطلعاتك",
        subtitle: "صوتك يبني برنامجنا. فريقنا يقرأ كل رسالة بعناية لتكون جزءاً من مقترحاتنا وحلولنا القادمة لبناء جزائر أفضل."
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.8 },
        className: "mx-auto mt-16 max-w-3xl",
        children: /* @__PURE__ */ jsx("div", { className: "relative rounded-3xl gradient-border glass p-2", children: /* @__PURE__ */ jsx("div", { className: "rounded-[1.4rem] bg-background/40 p-8 md:p-12", children: submitted ? /* @__PURE__ */ jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            className: "py-16 text-center",
            children: [
              /* @__PURE__ */ jsx(CheckCircle2, { className: "mx-auto mb-6 text-gold", size: 56 }),
              /* @__PURE__ */ jsxs("h3", { className: "font-display text-3xl font-bold", children: [
                "شكراً لك، ",
                form.name,
                "."
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground text-lg", children: "لقد تم إرسال رسالتك إلى فريق الحملة بنجاح." })
            ]
          }
        ) : /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-6", children: [
          /* @__PURE__ */ jsx(Field, { label: "الاسم الكامل", children: /* @__PURE__ */ jsx(
            "input",
            {
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "اكتب اسمك الكامل",
              maxLength: 100,
              className: "w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground/50",
              disabled: isSubmitting
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "الولاية", children: /* @__PURE__ */ jsxs(
            "select",
            {
              value: form.wilaya,
              onChange: (e) => setForm({ ...form, wilaya: e.target.value }),
              className: "w-full bg-transparent text-lg outline-none cursor-pointer",
              disabled: isSubmitting,
              children: [
                /* @__PURE__ */ jsx("option", { value: "", className: "bg-background", children: "اختر ولايتك من القائمة" }),
                wilayas.map((w) => /* @__PURE__ */ jsx("option", { value: w, className: "bg-background", children: w }, w))
              ]
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "انشغالك أو مقترحك", children: /* @__PURE__ */ jsx(
            "textarea",
            {
              value: form.problem,
              onChange: (e) => setForm({ ...form, problem: e.target.value }),
              placeholder: "صف الوضع الذي تواجهه، أو شاركنا مقترحك...",
              rows: 5,
              maxLength: 1e3,
              className: "w-full resize-none bg-transparent text-base outline-none placeholder:text-muted-foreground/50",
              disabled: isSubmitting
            }
          ) }),
          error && /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold text-red-500", children: error }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col-reverse items-center justify-between gap-4 pt-2 sm:flex-row", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "* بياناتك تبقى سرية ومحفوظة تماماً." }),
            /* @__PURE__ */ jsx(GoldButton, { type: "submit", disabled: isSubmitting, children: isSubmitting ? "جاري الإرسال..." : /* @__PURE__ */ jsxs(Fragment, { children: [
              "إرسال ",
              /* @__PURE__ */ jsx(Send, { size: 14, className: "mr-2 -scale-x-100" })
            ] }) })
          ] })
        ] }) }) })
      }
    )
  ] }) });
}
function Field({ label, children }) {
  return /* @__PURE__ */ jsxs("label", { className: "block rounded-2xl border border-foreground/10 bg-foreground/[0.02] px-5 py-4 transition-colors focus-within:border-gold/50 cursor-text", children: [
    /* @__PURE__ */ jsx("div", { className: "mb-1.5 text-xs font-bold uppercase tracking-wider text-gold/80", children: label }),
    children
  ] });
}
function News() {
  return /* @__PURE__ */ jsx("section", { id: "actualites", className: "relative py-32", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
    /* @__PURE__ */ jsx(
      SectionHeading,
      {
        eyebrow: "المستجدات",
        title: "الحملة في الميدان",
        subtitle: "تابع التجمعات، اللقاءات، وأبرز محطات الحملة الانتخابية التي نقودها عن قرب مع المواطنين في كل ولايات الوطن."
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3", children: news.map((n, i) => /* @__PURE__ */ jsxs(
      motion.article,
      {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { delay: i * 0.1, duration: 0.7 },
        whileHover: { y: -6 },
        className: "group cursor-pointer overflow-hidden rounded-3xl gradient-border glass",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/3] overflow-hidden", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: n.img,
                alt: n.title,
                loading: "lazy",
                width: 1024,
                height: 768,
                className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" }),
            /* @__PURE__ */ jsx("span", { className: "absolute right-4 top-4 rounded-full bg-gold/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-foreground", children: n.tag })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-7", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs font-semibold text-muted-foreground", children: [
              /* @__PURE__ */ jsx(Calendar, { size: 12, className: "text-gold" }),
              n.date
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "mt-3 font-display text-2xl font-bold leading-tight transition-colors group-hover:text-gold", children: n.title }),
            /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm leading-relaxed text-muted-foreground", children: n.excerpt }),
            /* @__PURE__ */ jsxs("div", { className: "mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold", children: [
              "اقرأ المزيد",
              " ",
              /* @__PURE__ */ jsx(
                ArrowUpLeft,
                {
                  size: 14,
                  className: "transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                }
              )
            ] })
          ] })
        ]
      },
      n.title
    )) })
  ] }) });
}
function Testimonials() {
  return /* @__PURE__ */ jsxs("section", { className: "relative py-32", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-gradient-to-r from-primary/20 via-transparent to-gold/10 blur-3xl" }),
    /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
      /* @__PURE__ */ jsx(
        SectionHeading,
        {
          eyebrow: "أصوات الداعمين",
          title: "يؤمنون بهذه الرؤية",
          subtitle: "مواطنون من كل الولايات ومن مختلف الآفاق، يجمعهم أمل واحد نحو مستقبل أفضل."
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-6 md:grid-cols-2", children: testimonials.map((t, i) => /* @__PURE__ */ jsxs(
        motion.figure,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { delay: i * 0.1, duration: 0.7 },
          className: "relative rounded-3xl gradient-border glass p-8 md:p-10",
          children: [
            /* @__PURE__ */ jsx(Quote, { className: "mb-5 text-gold/60 -scale-x-100", size: 28 }),
            /* @__PURE__ */ jsxs("blockquote", { className: "font-display text-xl font-bold leading-relaxed text-foreground/90 md:text-2xl", children: [
              "«",
              t.quote,
              "»"
            ] }),
            /* @__PURE__ */ jsxs("figcaption", { className: "mt-6 flex items-center gap-4 border-t border-foreground/10 pt-5", children: [
              /* @__PURE__ */ jsx("div", { className: "grid h-11 w-11 place-items-center rounded-full gradient-gold font-display text-lg font-bold text-gold-foreground", children: t.name.charAt(0) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "font-bold text-lg", children: t.name }),
                /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground mt-1", children: t.role })
              ] })
            ] })
          ]
        },
        t.name
      )) })
    ] })
  ] });
}
function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const subscribe = (e) => {
    e.preventDefault();
    if (email.includes("@")) setDone(true);
  };
  return /* @__PURE__ */ jsx("footer", { className: "relative mt-20 border-t border-foreground/10 bg-gradient-to-b from-background to-secondary pt-24", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
    /* @__PURE__ */ jsx("div", { className: "relative overflow-hidden rounded-3xl gradient-border glass p-10 md:p-14", children: /* @__PURE__ */ jsxs("div", { className: "grid gap-8 md:grid-cols-2 md:items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "mb-3 text-xs font-bold uppercase tracking-wider text-gold", children: "النشرة البريدية" }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl font-bold leading-tight md:text-4xl", children: "ابقَ في قلب الحملة الانتخابية" }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground text-lg", children: "اشترك لتصلك بياناتنا، فعالياتنا، ومقترحاتنا حصرياً قبل الجميع." })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: subscribe, className: "flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 p-1.5 px-6", children: [
        /* @__PURE__ */ jsx(Mail, { size: 16, className: "text-gold" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            placeholder: "البريد_الإلكتروني@dz.com",
            className: "flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground/60 text-left",
            dir: "ltr"
          }
        ),
        /* @__PURE__ */ jsx(
          motion.button,
          {
            whileHover: { scale: 1.05 },
            whileTap: { scale: 0.95 },
            type: "submit",
            className: "inline-flex items-center gap-1.5 rounded-full gradient-gold px-5 py-2.5 text-sm font-bold text-gold-foreground",
            children: done ? "شكراً لك!" : /* @__PURE__ */ jsxs(Fragment, { children: [
              "اشتراك ",
              /* @__PURE__ */ jsx(ArrowLeft, { size: 14, className: "mr-1" })
            ] })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-20 grid gap-12 md:grid-cols-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "grid h-11 w-11 place-items-center rounded-full gradient-gold", children: /* @__PURE__ */ jsx("span", { className: "font-display text-xl font-bold text-gold-foreground", children: "ك" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-display text-xl font-bold", children: candidate.name }),
            /* @__PURE__ */ jsx("div", { className: "text-[10px] font-bold uppercase tracking-wider text-gold mt-1", children: "الرئاسيات الجزائرية 2025" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-md text-sm leading-relaxed text-muted-foreground", children: '"خدمة الوطن شرف، ومسؤولية نلتزم بها." معاً، نكتب الفصل القادم والأكثر إشراقاً من تاريخ الجزائر.' }),
        /* @__PURE__ */ jsx("div", { className: "mt-6 flex gap-3", children: [Facebook, Instagram, Twitter, Youtube].map((Icon, i) => /* @__PURE__ */ jsx(
          "a",
          {
            href: "#",
            className: "grid h-10 w-10 place-items-center rounded-full border border-foreground/10 transition-all hover:border-gold hover:bg-gold/10 hover:text-gold",
            "aria-label": "وسيلة تواصل اجتماعي",
            children: /* @__PURE__ */ jsx(Icon, { size: 15 })
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-3", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-5 text-xs font-bold uppercase tracking-wider text-gold", children: "روابط سريعة" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: navLinks.map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: l.href, className: "text-sm font-semibold text-foreground/80 hover:text-gold", children: l.label }) }, l.href)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-4", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-5 text-xs font-bold uppercase tracking-wider text-gold", children: "المقر المركزي للحملة" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-sm font-semibold text-foreground/80", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(MapPin, { size: 16, className: "mt-0.5 text-gold shrink-0" }),
            "12 شارع محمد الخامس، الجزائر الوسطى، 16000"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", dir: "ltr", children: [
            /* @__PURE__ */ jsx(Phone, { size: 16, className: "mt-0.5 text-gold shrink-0" }),
            /* @__PURE__ */ jsx("span", { className: "w-full text-right", children: "+213 21 00 00 00" })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(Mail, { size: 16, className: "mt-0.5 text-gold shrink-0" }),
            " contact@belkacem2025.dz"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-16 flex flex-col items-center justify-between gap-4 border-t border-foreground/10 py-8 text-xs font-semibold text-muted-foreground md:flex-row", children: [
      /* @__PURE__ */ jsx("div", { children: "© 2025 لجنة دعم ومساندة كريم بلقاسم. جميع الحقوق محفوظة." }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-gold", children: "الشروط القانونية" }),
        /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-gold", children: "سياسة الخصوصية" })
      ] })
    ] })
  ] }) });
}
function Home() {
  return /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsx(Hero, {}),
      /* @__PURE__ */ jsx(About, {}),
      /* @__PURE__ */ jsx(Program, {}),
      /* @__PURE__ */ jsx(CitizensForm, {}),
      /* @__PURE__ */ jsx(News, {}),
      /* @__PURE__ */ jsx(Testimonials, {})
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Home as component
};

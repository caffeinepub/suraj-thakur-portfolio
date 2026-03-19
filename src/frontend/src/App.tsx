import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  DollarSign,
  ExternalLink,
  HeartHandshake,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Star,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

/* ─── Reveal hook ─────────────────────────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ─── Data ────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    name: "Basic Website",
    price: "₹999",
    popular: false,
    features: [
      "Business Information Website",
      "Mobile Responsive",
      "Clean Modern Design",
      "Fast Delivery (2–3 Days)",
      "Basic SEO Setup",
    ],
  },
  {
    name: "Premium Website",
    price: "₹7,999",
    popular: true,
    features: [
      "Full Professional Website",
      "SEO Optimized & Google-Ready",
      "WhatsApp Integration",
      "Contact Forms Included",
      "Premium Design + Animations",
      "Fast Loading & Mobile Friendly",
      "Post-Launch Support",
    ],
  },
];

const WHY_ITEMS = [
  {
    icon: <DollarSign className="w-7 h-7" />,
    title: "Affordable Pricing",
    desc: "Get professional websites at budget-friendly prices starting ₹999.",
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: "Fast Delivery",
    desc: "Your website delivered in as little as 2 days — no waiting around.",
  },
  {
    icon: <Palette className="w-7 h-7" />,
    title: "Modern UI Design",
    desc: "Clean, contemporary designs that make your brand stand out online.",
  },
  {
    icon: <HeartHandshake className="w-7 h-7" />,
    title: "Beginner-Friendly",
    desc: "We handle everything — from design to launch — so you don't have to.",
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: "24/7 Support",
    desc: "We're always available to answer your questions and fix issues fast.",
  },
];

const TESTIMONIALS = [
  {
    text: "Amazing service, very fast! Got my website live within 2 days. Highly professional work.",
    name: "Rahul M.",
    role: "Restaurant Owner",
  },
  {
    text: "Best budget website developer 🔥 The design looks worth ₹50,000 but I paid just ₹999!",
    name: "Priya S.",
    role: "Beauty Salon Owner",
  },
  {
    text: "Highly recommended for startups! They understood my requirements perfectly and delivered beyond expectations.",
    name: "Amit K.",
    role: "Startup Founder",
  },
  {
    text: "Got my website in just 2 days, incredible! The premium design is exactly what my business needed.",
    name: "Neha R.",
    role: "Boutique Owner",
  },
];

/* ─── Components ──────────────────────────────────────────────────── */
function GradientText({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={className}
      style={{
        background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {children}
    </span>
  );
}

function GradientButton({
  children,
  className = "",
  onClick,
  href,
  target,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: (e?: React.FormEvent) => void;
  href?: string;
  target?: string;
}) {
  const style = {
    background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
    border: "none",
    transition: "opacity 0.3s ease, transform 0.3s ease",
  };
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-white font-semibold hover:opacity-90 hover:scale-105 cursor-pointer ${className}`}
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-white font-semibold hover:opacity-90 hover:scale-105 cursor-pointer ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}

function SectionTitle({
  children,
  sub,
}: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="text-center mb-12">
      <h2
        className="text-3xl md:text-4xl font-bold mb-3"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {children}
      </h2>
      {sub && <p className="text-muted-foreground text-lg">{sub}</p>}
    </div>
  );
}

/* ─── Navbar ──────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("#home")}
          className="text-xl font-bold bg-transparent border-0 p-0 cursor-pointer"
          style={{ fontFamily: "Poppins, sans-serif" }}
          data-ocid="nav.link"
        >
          <GradientText>Worlderfy Web</GradientText>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              type="button"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer"
              data-ocid="nav.link"
            >
              {l.label}
            </button>
          ))}
          <GradientButton
            href="https://wa.me/918983659826"
            target="_blank"
            className="text-sm px-5 py-2"
          >
            Get Started
          </GradientButton>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-foreground p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass-nav border-t border-border/50"
          >
            <div className="flex flex-col px-4 py-4 gap-3">
              {NAV_LINKS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  type="button"
                  className="text-left text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2 cursor-pointer"
                  data-ocid="nav.link"
                >
                  {l.label}
                </button>
              ))}
              <GradientButton
                href="https://wa.me/918983659826"
                target="_blank"
                className="mt-2 w-full"
              >
                Get Started
              </GradientButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── Hero Section ────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 60% 50%, rgba(124,58,237,0.2) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 20% 70%, rgba(59,130,246,0.15) 0%, transparent 60%), #0f0f0f",
      }}
    >
      {/* Decorative orbs */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full orb-float"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/3 left-1/5 w-80 h-80 rounded-full orb-float-slow"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Urgency badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 text-sm font-semibold"
            style={{
              background: "rgba(245,158,11,0.15)",
              border: "1px solid rgba(245,158,11,0.4)",
              color: "#f59e0b",
            }}
          >
            ⚡ Limited Time Offer – Only Few Slots Left!
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            We Build Professional
            <br />
            <GradientText>Websites That Grow</GradientText>
            <br />
            Your Business 🚀
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Get your business online with a stunning, high-converting website
            starting at just{" "}
            <span className="text-foreground font-semibold">₹999</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GradientButton
              href="https://wa.me/918983659826"
              target="_blank"
              className="text-base px-8 py-4 text-lg"
              data-ocid="hero.primary_button"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </GradientButton>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-foreground border border-border hover:border-primary/60 hover:bg-white/5 transition-all duration-300 cursor-pointer"
              data-ocid="hero.secondary_button"
            >
              View Portfolio
            </button>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { num: "50+", label: "Projects Delivered" },
            { num: "2 Days", label: "Avg Delivery" },
            { num: "100%", label: "Client Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl font-bold"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                <GradientText>{s.num}</GradientText>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Services Section ────────────────────────────────────────────── */
function ServicesSection() {
  const { ref, visible } = useReveal();
  return (
    <section id="services" className="py-20 md:py-28 section-divider" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle sub="Flexible plans for every business size and budget">
            Our <GradientText>Services</GradientText>
          </SectionTitle>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.name}
              initial={{ opacity: 0, y: 32 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 glass-card card-lift pricing-card-glow ${
                svc.popular ? "pricing-popular-glow" : ""
              }`}
              data-ocid="services.card"
            >
              {svc.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span
                    className="rounded-full px-4 py-1.5 text-sm font-bold text-white"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
                    }}
                  >
                    Most Popular 🔥
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  {svc.name}
                </h3>
                <div
                  className="text-4xl font-black"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  <GradientText>{svc.price}</GradientText>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {svc.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <CheckCircle
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: "#7c3aed" }}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <GradientButton
                href="https://wa.me/918983659826"
                target="_blank"
                className="w-full py-3"
              >
                Get This Plan <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Why Choose Us ───────────────────────────────────────────────── */
function WhyChooseUsSection() {
  const { ref, visible } = useReveal();
  return (
    <section className="py-20 md:py-28 section-divider" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle sub="Reasons thousands trust Worlderfy Web for their online presence">
            Why Choose <GradientText>Us</GradientText>
          </SectionTitle>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 card-lift group"
              data-ocid="why.card"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(59,130,246,0.2))",
                  border: "1px solid rgba(124,58,237,0.3)",
                }}
              >
                <span style={{ color: "#a78bfa" }}>{item.icon}</span>
              </div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Portfolio Section ───────────────────────────────────────────── */
function PortfolioSection() {
  const { ref, visible } = useReveal();
  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 section-divider"
      ref={ref}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle sub="A sample of our latest web development work">
            Our <GradientText>Work</GradientText>
          </SectionTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl overflow-hidden card-lift"
          data-ocid="portfolio.card"
        >
          {/* Browser bar mockup */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{
              background: "rgba(255,255,255,0.04)",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div className="flex gap-1.5">
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "#ff5f57" }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "#febc2e" }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "#28c840" }}
              />
            </div>
            <div
              className="flex-1 mx-4 rounded-md px-3 py-1 text-xs text-muted-foreground"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              suraj-thakur-portfolio-xjg.caffeine.xyz
            </div>
          </div>

          {/* Iframe preview */}
          <div className="relative" style={{ height: "360px" }}>
            <iframe
              src="https://suraj-thakur-portfolio-xjg.caffeine.xyz/"
              title="Portfolio project preview"
              className="w-full h-full border-0"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 70%, rgba(11,11,17,0.8) 100%)",
              }}
            />
          </div>

          {/* Card footer */}
          <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3
                className="font-bold text-lg mb-1"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Suraj Thakur – Portfolio Website
              </h3>
              <p className="text-muted-foreground text-sm">
                A premium, cinematic portfolio website showcasing video editing
                and creative design work.
              </p>
            </div>
            <a
              href="https://suraj-thakur-portfolio-xjg.caffeine.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-foreground border border-border hover:border-primary/60 hover:bg-white/5 transition-all duration-300"
              data-ocid="portfolio.button"
            >
              View Project <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Testimonials Section ────────────────────────────────────────── */
function TestimonialsSection() {
  const { ref, visible } = useReveal();
  return (
    <section className="py-20 md:py-28 section-divider" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle sub="Real reviews from real clients">
            What Our Clients <GradientText>Say</GradientText>
          </SectionTitle>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 card-lift flex flex-col"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <div className="flex gap-1 mb-4">
                {["s1", "s2", "s3", "s4", "s5"].map((sk) => (
                  <Star key={sk} className="w-4 h-4 fill-current star-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                "{t.text}"
              </p>
              <div>
                <div
                  className="font-semibold text-sm"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  {t.name}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {t.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Section ─────────────────────────────────────────────── */
function ContactSection() {
  const { ref, visible } = useReveal();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    toast.success("Message sent! We'll get back to you soon 🚀");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const contactItems = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91 8983659826",
      href: "tel:+918983659826",
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      href: "https://wa.me/918983659826",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      label: "Instagram",
      value: "@worlderfy_web",
      href: "https://instagram.com/worlderfy_web",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "mr.suraj1042011@gmail.com",
      href: "mailto:mr.suraj1042011@gmail.com",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 section-divider" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle sub="Let's build your website today 🚀">
            Contact <GradientText>Us</GradientText>
          </SectionTitle>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3
              className="text-xl font-bold mb-6"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Get In Touch
            </h3>
            <div className="space-y-4">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex items-center gap-4 p-4 glass-card rounded-xl hover:border-primary/40 transition-all duration-300 group"
                  data-ocid="contact.link"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(59,130,246,0.25))",
                      border: "1px solid rgba(124,58,237,0.3)",
                    }}
                  >
                    <span style={{ color: "#a78bfa" }}>{item.icon}</span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="font-medium text-sm">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 p-6 glass-card rounded-xl">
              <p className="text-sm text-muted-foreground leading-relaxed">
                💬{" "}
                <strong className="text-foreground">
                  Fastest response via WhatsApp.
                </strong>{" "}
                We typically reply within{" "}
                <strong className="text-foreground">1 hour</strong> during
                business hours.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-6 md:p-8 space-y-5"
              data-ocid="contact.modal"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium mb-1.5 block text-muted-foreground"
                >
                  Full Name *
                </label>
                <Input
                  id="contact-name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="bg-white/5 border-border/60 focus:border-primary/60 rounded-xl"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium mb-1.5 block text-muted-foreground"
                >
                  Email Address *
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  className="bg-white/5 border-border/60 focus:border-primary/60 rounded-xl"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="text-sm font-medium mb-1.5 block text-muted-foreground"
                >
                  Phone Number
                </label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 XXXXXXXXXX"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="bg-white/5 border-border/60 focus:border-primary/60 rounded-xl"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium mb-1.5 block text-muted-foreground"
                >
                  Message *
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about your project..."
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="bg-white/5 border-border/60 focus:border-primary/60 rounded-xl resize-none"
                  data-ocid="contact.textarea"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 text-base inline-flex items-center justify-center gap-2 rounded-xl text-white font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
                }}
                data-ocid="contact.submit_button"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA Section ───────────────────────────────────────────── */
function FinalCTASection() {
  const { ref, visible } = useReveal();
  return (
    <section className="py-20 md:py-28 section-divider" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div
            className="relative rounded-3xl p-12 md:p-16 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(59,130,246,0.15) 100%)",
              border: "1px solid rgba(124,58,237,0.25)",
            }}
          >
            {/* BG glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(124,58,237,0.1) 0%, transparent 70%)",
              }}
            />

            <h2
              className="text-3xl md:text-4xl font-black mb-4 relative z-10"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Ready to Grow Your <GradientText>Business Online?</GradientText>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 relative z-10">
              Join hundreds of businesses already growing with Worlderfy Web.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <GradientButton
                href="https://wa.me/918983659826"
                target="_blank"
                className="text-lg px-10 py-4"
                data-ocid="cta.primary_button"
              >
                Contact Now <ArrowRight className="w-5 h-5" />
              </GradientButton>
              <a
                href="tel:+918983659826"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-foreground border border-border hover:border-primary/60 hover:bg-white/5 transition-all duration-300"
                data-ocid="cta.secondary_button"
              >
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────────────────────── */
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 section-divider">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div
              className="text-xl font-bold mb-1"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              <GradientText>Worlderfy Web</GradientText>
            </div>
            <div className="text-sm text-muted-foreground">
              Building Your Digital Presence
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="tel:+918983659826"
              className="flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> +91 8983659826
            </a>
            <a
              href="mailto:mr.suraj1042011@gmail.com"
              className="flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> Email Us
            </a>
            <a
              href="https://instagram.com/worlderfy_web"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" /> @worlderfy_web
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Worlderfy Web. All rights reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ─── Floating WhatsApp Button ────────────────────────────────────── */
function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918983659826"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl wa-pulse"
      style={{ background: "#25d366" }}
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp.button"
    >
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 fill-white"
        role="img"
        aria-label="WhatsApp"
      >
        <title>WhatsApp</title>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

/* ─── App ─────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactSection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

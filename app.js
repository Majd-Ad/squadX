import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Mail, Phone, Shield, Clock, Crown, Users, ShoppingBag, Sparkles, ArrowRight, CheckCircle2, X as XIcon } from "lucide-react";

// =============================
// SquadX – Single-File Website
// - TailwindCSS styling (no extra setup needed in Canvas)
// - Framer Motion for micro-animations
// - Responsive, mobile-first
// - Waitlist form (stores to localStorage + lets you export CSV)
// - Countdown to next drop
// =============================

export default function SquadXSite() {
  // ======== CONFIG ========
  const BRAND = {
    name: "SquadX",
    insta: "https://www.instagram.com/squadx.ma/",
    email: "team@squadx.ma",
    phone: "+212 6 00 00 00 00",
    tagline: "Squad is family. X is forever.",
    sub: "Street armor for kings and rebels.",
  };

  // Set next drop date (adjust as you like)
  const nextDrop = useMemo(() => new Date("2025-09-15T18:00:00Z"), []);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(nextDrop));

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft(nextDrop)), 1000);
    return () => clearInterval(t);
  }, [nextDrop]);

  // ======== WAITLIST ========
  const [form, setForm] = useState({ name: "", email: "", phone: "", agree: true });
  const [status, setStatus] = useState({ ok: false, msg: "" });
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    // hydrate entries from localStorage
    const saved = localStorage.getItem("squadx_waitlist");
    if (!saved) localStorage.setItem("squadx_waitlist", JSON.stringify([]));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setStatus({ ok: false, msg: "Please enter a valid email." });
    }
    const row = { ...form, createdAt: new Date().toISOString() };
    const current = JSON.parse(localStorage.getItem("squadx_waitlist") || "[]");
    // avoid duplicates by email
    const exists = current.some((r) => r.email.toLowerCase() === form.email.toLowerCase());
    if (exists) {
      setStatus({ ok: false, msg: "This email is already on the list." });
      setShowForm(false);
      return;
    }
    const next = [...current, row];
    localStorage.setItem("squadx_waitlist", JSON.stringify(next));
    setStatus({ ok: true, msg: "You're in. Welcome to the Squad." });
    setShowForm(false);
  }

  function exportCSV() {
    const rows = JSON.parse(localStorage.getItem("squadx_waitlist") || "[]");
    const header = ["name", "email", "phone", "agree", "createdAt"]; 
    const csv = [header.join(",")]
      .concat(
        rows.map((r) => header.map((h) => String(r[h] ?? "").replaceAll(",", ";")).join(","))
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `squadx-waitlist-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-amber-400/30">
      <Header BRAND={BRAND} onJoinClick={() => setShowForm(true)} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,215,0,0.08),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_40%)]" />
        <div className="relative container mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-amber-300/90">
              <Crown className="w-4 h-4" /> Limited Relic Drop
            </span>
            <h1 className="mt-3 text-4xl md:text-6xl font-black leading-tight">
              {BRAND.name}: <span className="text-amber-300">Street Armor</span> for Kings & Rebels
            </h1>
            <p className="mt-4 text-neutral-300 text-lg max-w-xl">
              {BRAND.tagline} — {BRAND.sub}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#waitlist"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-300 text-neutral-900 font-semibold px-5 py-3 hover:opacity-90 transition">
                Join the Waitlist <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={BRAND.insta}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-neutral-700 px-5 py-3 hover:bg-neutral-900/60 transition"
              >
                <Instagram className="w-4 h-4" /> @squadx.ma
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 sm:w-[420px] rounded-2xl border border-neutral-800 bg-neutral-900/30 p-4 text-center text-sm">
              <CountdownItem label="Days" value={timeLeft.days} />
              <CountdownItem label="Hours" value={timeLeft.hours} />
              <CountdownItem label="Min" value={timeLeft.minutes} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
            <MockHoodieCard />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container mx-auto px-4 py-16" id="features">
        <div className="grid md:grid-cols-3 gap-6">
          <Feature icon={<Shield className="w-5 h-5" />} title="Premium Build" desc="Oversized, heavyweight fleece. Built to last drops & seasons." />
          <Feature icon={<Sparkles className="w-5 h-5" />} title="Limited Relics" desc="Small-batch, numbered releases. Once gone, gone forever." />
          <Feature icon={<Users className="w-5 h-5" />} title="Tribe Energy" desc="Designed for the squad. Belonging, rebellion, legacy." />
        </div>
      </section>

      {/* COLLECTION */}
      <section className="container mx-auto px-4 py-12" id="collection">
        <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2"><ShoppingBag className="w-6 h-6"/> Artifact I – Mask of X</h2>
        <p className="mt-2 text-neutral-300 max-w-2xl">Khamen-inspired graphic with gilded accents. Black/gold, bone/black, and desert-sand colorways.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProducts.map((p) => (
            <motion.div key={p.id} whileHover={{ y: -4 }} className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
              <div className="aspect-[4/5] bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                <span className="text-6xl font-black tracking-tight">{p.badge}</span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{p.name}</h3>
                  <span className="text-amber-300 font-bold">{p.price}</span>
                </div>
                <p className="text-sm text-neutral-400 mt-1">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WAITLIST */}
      <section className="container mx-auto px-4 py-16" id="waitlist">
        <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 md:p-10">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-300" />
            <h3 className="text-xl md:text-2xl font-extrabold">Reserve your place for the next drop</h3>
          </div>
          <p className="mt-2 text-neutral-300">Join the waitlist for early access, private perks, and secret colorways.</p>

          {showForm ? (
            <form onSubmit={handleSubmit} className="mt-6 grid md:grid-cols-3 gap-4">
              <Input label="Name" placeholder="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Input label="Email*" required placeholder="name@email.com" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
              <Input label="Phone" placeholder="WhatsApp (optional)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />

              <label className="md:col-span-3 flex items-start gap-3 text-sm text-neutral-300 mt-2">
                <input type="checkbox" className="mt-1" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} />
                <span>
                  I agree to receive SquadX drop alerts via email or WhatsApp. No spam.
                </span>
              </label>

              <div className="md:col-span-3 flex flex-wrap items-center gap-3 mt-2">
                <button className="rounded-2xl bg-amber-300 text-neutral-900 font-semibold px-6 py-3 hover:opacity-90 transition" type="submit">
                  Join Waitlist
                </button>
                <button type="button" onClick={exportCSV} className="rounded-2xl border border-neutral-700 px-6 py-3 hover:bg-neutral-900/60 transition">
                  Export CSV
                </button>
                {status.msg && (
                  <span className={`${status.ok ? "text-emerald-400" : "text-rose-400"} text-sm`}>{status.msg}</span>
                )}
              </div>
            </form>
          ) : (
            <div className="mt-6 flex items-center gap-3 text-emerald-400 font-medium">
              <CheckCircle2 className="w-5 h-5" /> You're in. We'll email when the relic drops.
              <button onClick={() => setShowForm(true)} className="ml-auto text-neutral-300 hover:text-white inline-flex items-center gap-1">
                Edit info <XIcon className="w-4 h-4"/>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="container mx-auto px-4 pb-12">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Premium Feel", text: "Heavyweight fleece, clean prints, no compromises." },
            { title: "Limited & Numbered", text: "Each relic is small-batch. Miss it and it’s history." },
            { title: "Built by the Squad", text: "Community-first design: belonging, rebellion, legacy." },
          ].map((b, i) => (
            <div key={i} className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6">
              <h4 className="font-semibold text-lg">{b.title}</h4>
              <p className="text-neutral-300 mt-2 text-sm">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer BRAND={BRAND} />
    </div>
  );
}

// ============ helpers ============
function getTimeLeft(target) {
  const now = new Date();
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function CountdownItem({ label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl font-black">{String(value).padStart(2, "0")}</span>
      <span className="text-[11px] tracking-widest uppercase text-neutral-400">{label}</span>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6">
      <div className="w-10 h-10 rounded-xl bg-neutral-800/70 flex items-center justify-center mb-3">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-neutral-300 text-sm mt-1">{desc}</p>
    </div>
  );
}

function Header({ BRAND, onJoinClick }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-neutral-950/70 backdrop-blur border-b border-neutral-900">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="font-black tracking-tight text-xl">{BRAND.name}<span className="text-amber-300">X</span></a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#features" className="hover:text-white text-neutral-300">Features</a>
          <a href="#collection" className="hover:text-white text-neutral-300">Collection</a>
          <a href="#waitlist" className="hover:text-white text-neutral-300">Waitlist</a>
          <a href={BRAND.insta} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-neutral-200">
            <Instagram className="w-4 h-4"/> @squadx.ma
          </a>
          <button onClick={onJoinClick} className="rounded-xl bg-amber-300 text-neutral-900 font-semibold px-4 py-2">
            Join
          </button>
        </nav>
        <button className="md:hidden" onClick={() => setOpen((s) => !s)}>
          <span className="sr-only">Toggle menu</span>
          <div className="w-6 h-[2px] bg-neutral-200 mb-1"/>
          <div className="w-6 h-[2px] bg-neutral-200"/>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-neutral-900 px-4 pb-4">
          <a href="#features" className="block py-3 text-neutral-300">Features</a>
          <a href="#collection" className="block py-3 text-neutral-300">Collection</a>
          <a href="#waitlist" className="block py-3 text-neutral-300">Waitlist</a>
          <a href={BRAND.insta} target="_blank" rel="noreferrer" className="block py-3 text-neutral-300">Instagram</a>
        </div>
      )}
    </header>
  );
}

function Footer({ BRAND }) {
  return (
    <footer className="border-t border-neutral-900 mt-10">
      <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="text-xl font-black">{BRAND.name}<span className="text-amber-300">X</span></div>
          <p className="text-neutral-400 text-sm mt-2 max-w-sm">{BRAND.tagline} — {BRAND.sub}</p>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">Contact</div>
          <a className="flex items-center gap-2 text-neutral-300" href={`mailto:${BRAND.email}`}><Mail className="w-4 h-4"/> {BRAND.email}</a>
          <a className="flex items-center gap-2 text-neutral-300 mt-2" href={`tel:${BRAND.phone}`}><Phone className="w-4 h-4"/> {BRAND.phone}</a>
        </div>
        <div className="text-sm">
          <div className="font-semibold mb-2">Links</div>
          <a className="block text-neutral-300" href="#features">Features</a>
          <a className="block text-neutral-300" href="#collection">Collection</a>
          <a className="block text-neutral-300" href="#waitlist">Waitlist</a>
        </div>
      </div>
      <div className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-500">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
    </footer>
  );
}

function Input({ label, required, placeholder, value, onChange }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm text-neutral-300">{label} {required && <span className="text-rose-400">*</span>}</span>
      <input
        className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-300/40"
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function MockHoodieCard() {
  return (
    <div className="relative rounded-[32px] overflow-hidden border border-neutral-800 bg-neutral-900/60 shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.06),transparent_45%)]" />
      <div className="p-6">
        <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl font-black tracking-tighter">X</div>
            <div className="mt-3 text-sm uppercase tracking-[.3em] text-neutral-300">LIVE FREE</div>
            <div className="text-[10px] uppercase tracking-[.35em] text-neutral-400">or die trying</div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="font-semibold">Relic: Mask of X</div>
            <div className="text-xs text-neutral-400">Drop 001 • Limited</div>
          </div>
          <div className="text-amber-300 font-bold">$79</div>
        </div>
      </div>
    </div>
  );
}

const mockProducts = [
  { id: 1, badge: "X", name: "Khamen // Black-Gold", price: "$79", desc: "Heavyweight. Pharaoh gold ink on matte black." },
  { id: 2, badge: "XI", name: "Khamen // Bone-Black", price: "$79", desc: "Bone white fleece, stealth black print." },
  { id: 3, badge: "XII", name: "Khamen // Desert Sand", price: "$79", desc: "Sand body, obsidian ink, vintage wash." },
];

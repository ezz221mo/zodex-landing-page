import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { T, META } from "./i18n";
import { contact, services, tech, projects, Cat } from "./data";
import { BlurText, ShinyText, SpotlightCard, Marquee, Typewriter } from "./bits";
import Icon from "./icons";
import Hero3D from "./Hero3D";
import logo from "./logo.jpg";

const ICONS = {
  github: "M12 .5A11.5 11.5 0 0 0 .5 12c0 5.100 3.300 9.400 7.900 10.900.600.100.800-.300.800-.600v-2c-3.200.700-3.900-1.500-3.900-1.500-.500-1.300-1.300-1.700-1.300-1.700-1-.700.100-.700.100-.700 1.200.100 1.800 1.200 1.800 1.200 1 1.800 2.800 1.300 3.500 1 .100-.800.400-1.300.800-1.600-2.600-.300-5.300-1.300-5.300-5.700 0-1.300.500-2.300 1.200-3.100-.100-.300-.500-1.500.100-3.100 0 0 1-.300 3.200 1.200a11 11 0 0 1 5.800 0C17 5.700 18 6 18 6c.600 1.600.200 2.800.100 3.100.800.800 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.400.400.800 1.100.800 2.200v3.200c0 .300.200.700.800.600A11.500 11.500 0 0 0 12 .5z",
  facebook: "M13.500 22v-8.200h2.800l.4-3.300h-3.200V8.400c0-.9.300-1.600 1.600-1.600h1.700V3.900c-.3 0-1.300-.1-2.500-.1-2.500 0-4.200 1.500-4.200 4.300v2.400H7.300v3.300h2.800V22h3.400z",
  linkedin: "M4.900 3.500a2.400 2.400 0 1 1 0 4.800 2.400 2.400 0 0 1 0-4.800zM3 9.500h3.900V21H3V9.500zm6.300 0H13v1.600c.6-1 1.900-1.900 3.800-1.900 4 0 4.700 2.600 4.700 6V21h-3.900v-5c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V21H9.300V9.500z",
  whatsapp: "M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.800 14.100c-.2.700-1.400 1.300-1.900 1.300-.5.100-1.100.100-3.600-.9-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .5-.1.7.5l1 2.400c.1.200.1.400 0 .6l-.4.600c-.2.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.300 2.500 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2.200 1c.3.200.5.200.6.300.1.200.1.800-.1 1.500z",
  instagram: "M7.800 2h8.400A5.800 5.800 0 0 1 22 7.800v8.400a5.800 5.800 0 0 1-5.800 5.800H7.800A5.800 5.800 0 0 1 2 16.200V7.800A5.800 5.800 0 0 1 7.800 2zm0 1.800A4 4 0 0 0 3.800 7.800v8.400a4 4 0 0 0 4 4h8.400a4 4 0 0 0 4-4V7.800a4 4 0 0 0-4-4H7.800zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.800a3.200 3.200 0 1 0 0 6.400 3.200 3.200 0 0 0 0-6.400zM17.300 5.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7L4 7.500V9l8 4.500L20 9V7.500L12 12z",
};
const SOCIALS = [["facebook", contact.facebook, "Facebook"], ["linkedin", contact.linkedin, "LinkedIn"], ["instagram", contact.instagram, "Instagram"], ["github", contact.github, "GitHub"], ["whatsapp", contact.whatsapp, "WhatsApp"], ["mail", "mailto:" + contact.email, "Email"]];


const NAV = ["about", "projects", "services", "founder", "contact"];
const btnBase = "inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full font-bold text-[17px] transition active:scale-95 text-center";
const BtnPrimary = (p) => <a {...p} className={`${btnBase} grad-bg text-cream-100 shadow-[0_10px_30px_-10px_rgba(200,116,42,.6)] hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(200,116,42,.8)] ${p.className || ""}`} />;
const BtnGhost = (p) => <a {...p} className={`${btnBase} text-cream-100 ring-[1.5px] ring-green-300/50 hover:bg-green-500/20 hover:-translate-y-1 ${p.className || ""}`} />;
const Kicker = ({ children }) => <span className="inline-block mb-3 px-4 py-1.5 rounded-full bg-gradient-to-br from-green-600/35 to-orange-600/30 text-orange-300 font-bold text-sm ring-1 ring-orange-300/25">{children}</span>;
const fade = { initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, ease: "easeOut" as const } };
const Section = ({ id, children, className = "" }: any) => <section id={id} className={`scroll-mt-20 mx-auto max-w-[1180px] px-4 sm:px-8 py-14 md:py-20 ${className}`}>{children}</section>;
const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

function ProjectCard({ p, lang }) {
  const t = T[lang];
  const badge = p.status === "build" ? ["bg-orange-600/95 text-[#1b1208]", t.st_build] : p.status === "dev" ? ["bg-green-300/95 text-[#0f2418]", t.st_dev] : p.status === "trial" ? ["bg-orange-300/95 text-[#1b1208]", t.st_trial] : p.status === "soon" ? ["bg-cream-200/95 text-[#1b1208]", t.st_soon] : null;
  return (
    <motion.article layout {...fade} whileHover={{ y: -8 }} className="h-full">
      <SpotlightCard className="card-surface rounded-[22px] h-full flex flex-col hover:border-orange-300/40 transition-colors">
        <div className="relative aspect-[3/2] overflow-hidden bg-ink-700">
          <img src={p.image} alt={p.title[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          {badge && <span className={`absolute top-3.5 start-3.5 px-3.5 py-1.5 rounded-full text-[13px] font-extrabold ${badge[0]}`}>{badge[1]}</span>}
          <span className="absolute bottom-3 end-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-bold text-green-300 backdrop-blur">{t["cat_" + p.cat]}</span>
        </div>
        <div className="relative flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
          <h3 className="text-xl font-bold leading-snug">{p.title[lang]}{p.isNew && <span className="ms-2 whitespace-nowrap text-base font-extrabold text-orange-300">{t.new_tag}</span>}</h3>
          <p className="flex-1 text-[15.5px] text-cream-400">{p.desc[lang]}</p>
          {p.link && <BtnPrimary href={p.link} target="_blank" rel="noopener" className="!min-h-[46px] !px-5 !text-[15px] self-start mt-2">{p.cta[lang]}</BtnPrimary>}
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "ar");
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState<"all" | Cat>("all");
  const t = T[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
    const [title, desc] = META[lang];
    document.title = title;
    const set = (sel: string, attr: string, val: string) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", desc);
    set('meta[property="og:locale"]', "content", lang === "ar" ? "ar_EG" : "en_US");
  }, [lang]);

  const Brand = () => (
    <a href="#top" onClick={go("top")} className="flex items-center gap-2.5 font-extrabold">
      <img src={logo} alt="Zodex" width="40" height="40" className="h-10 w-10 rounded-xl object-cover ring-1 ring-orange-300/30" /><span className="text-lg tracking-wide">{t.brand}</span>
    </a>
  );
  const cats: ("all" | Cat)[] = ["all", "websites", "apps", "ai", "systems"];
  const list = projects.filter((p) => cat === "all" || p.cat === cat);
  const send = (e) => { e.preventDefault(); const f = new FormData(e.target); window.open(contact.whatsapp + "?text=" + encodeURIComponent(`${f.get("name")}: ${f.get("msg")}`), "_blank"); };
  const inp = "w-full min-h-[52px] rounded-2xl border border-cream-100/15 bg-ink-800 px-4 py-3 text-cream-100 outline-none focus:ring-2 focus:ring-orange-600";
  const Row = ({ icon, label, children }) => (
    <div className="flex items-start gap-3.5 border-b border-cream-100/10 py-4 last:border-0">
      <div className="grid h-11 w-11 flex-none place-items-center rounded-2xl grad-bg">{icon}</div>
      <div><b className="block">{label}</b><span className="text-cream-400">{children}</span></div>
    </div>
  );

  return (
    <div id="top" className="min-h-screen" style={{ background: "radial-gradient(900px 500px at 85% -10%,rgba(47,107,74,.35),transparent 60%),radial-gradient(800px 500px at 0% 40%,rgba(200,116,42,.16),transparent 60%),#11130d" }}>
      <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-cream-100/10 bg-ink-900/80 px-4 py-3 backdrop-blur-xl sm:px-10">
        <Brand />
        <nav className="hidden gap-1.5 md:flex">{NAV.map((k) => <a key={k} href={"#" + k} onClick={go(k)} className="rounded-full px-4 py-2.5 font-semibold text-cream-200 transition hover:bg-cream-100/10">{t["nav_" + k]}</a>)}</nav>
        <div className="flex items-center gap-2.5">
          <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="min-h-[44px] min-w-[52px] rounded-full border border-cream-100/20 px-4 font-bold transition hover:border-orange-500 hover:text-orange-300" aria-label="Language">{lang === "ar" ? "EN" : "عربي"}</button>
          <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-xl border border-cream-100/20 md:hidden" aria-label="Menu">{open ? "✕" : "☰"}</button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute inset-x-3 top-[68px] flex flex-col gap-1 rounded-2xl border border-cream-100/10 bg-ink-800/97 p-3 md:hidden">
              {NAV.map((k) => <a key={k} href={"#" + k} onClick={(e) => { go(k)(e); setOpen(false); }} className="rounded-full px-4 py-3.5 text-lg font-semibold text-cream-200 hover:bg-cream-100/10">{t["nav_" + k]}</a>)}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <Hero3D />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-900/30 via-ink-900/55 to-ink-900/80 md:bg-gradient-to-l md:from-ink-900/75 md:via-ink-900/30 md:to-transparent" />
          <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-10 px-4 py-14 sm:px-8 md:min-h-[calc(100vh-76px)] md:grid-cols-[1.2fr_.8fr]">
            <div className="order-2 md:order-1">
              <Kicker>{t.hero_kicker}</Kicker>
              <h1 className="text-[clamp(52px,10vw,110px)] font-black leading-[1.1]"><BlurText key={lang} text={t.hero_name} wordClass="grad-text" /></h1>
              <div className="my-3 min-h-[1.7em] text-[clamp(24px,3.6vw,38px)] font-bold text-orange-300"><Typewriter key={lang} words={t.type} /></div>
              <p className="max-w-[60ch] text-cream-200"><ShinyText>{t.hero_text}</ShinyText></p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <BtnPrimary href="#projects" onClick={go("projects")} className="max-sm:w-full">{t.btn_projects}</BtnPrimary>
                <BtnGhost href={contact.whatsapp} target="_blank" rel="noopener" className="max-sm:w-full">{t.btn_wa}</BtnGhost>
              </div>
              <div className="mt-9 flex flex-wrap gap-8">
                {[[String(projects.length), t.stat1], ["4", t.stat2], ["2026", t.stat3]].map(([b, s]) => (
                  <div key={s}><b className="block text-3xl font-black">{b}</b><span className="text-sm text-cream-400">{s}</span></div>
                ))}
              </div>
            </div>
            <motion.div className="relative order-1 justify-self-center w-[min(230px,60%)] md:order-2 md:w-[min(360px,100%)]" initial={{ opacity: 0, scale: 0.9, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
              <div className="absolute -inset-5 rounded-[48px] grad-bg opacity-30 blur-3xl" />
              <img src={logo} alt="Zodex logo" width="512" height="512" className="relative w-full rounded-[36px] shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] ring-1 ring-cream-100/10 transition duration-500 hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_40px_90px_-30px_rgba(200,116,42,.55)]" />
            </motion.div>
          </div>
        </section>
        <div className="py-4"><Marquee items={tech} /></div>

        <Section id="about">
          <motion.div {...fade}><Kicker>{t.about_k}</Kicker><h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.about_t}</h2></motion.div>
          <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_.6fr]">
            <motion.div {...fade} className="card-surface space-y-4 rounded-[22px] p-7"><p>{t.about_p1}</p><p>{t.about_p2}</p><p>{t.about_p3}</p></motion.div>
            <motion.div {...fade} className="card-surface flex flex-col justify-center gap-5 rounded-[22px] p-7">
              <div><span className="text-sm text-cream-400">{t.stat3}</span><b className="block text-2xl font-black grad-text">{t.founded}</b></div>
              <div><span className="text-sm text-cream-400">{t.address}</span><b className="block text-2xl font-black grad-text">{t.where}</b></div>
            </motion.div>
          </div>
        </Section>

        <Section id="projects">
          <motion.div {...fade}><Kicker>{t.featured}</Kicker><h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.featured}</h2><p className="mt-2 text-cream-400">{t.featured_sub}</p></motion.div>
          <div className="mt-7 flex flex-wrap gap-2.5" role="tablist">
            {cats.map((c) => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`min-h-[44px] rounded-full px-5 font-bold transition ${cat === c ? "grad-bg text-cream-100" : "border border-cream-100/20 text-cream-200 hover:border-orange-500"}`}>{t["cat_" + c]}</button>)}
          </div>
          <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">{list.map((p) => <ProjectCard key={p.id} p={p} lang={lang} />)}</AnimatePresence>
          </motion.div>
          <div className="mt-11 flex justify-center"><BtnPrimary href={contact.githubProjects} target="_blank" rel="noopener" className="max-sm:w-full">{t.more} ↗</BtnPrimary></div>
        </Section>

        <Section id="services">
          <motion.div {...fade}><Kicker>{t.services_k}</Kicker><h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.services_t}</h2><p className="mt-2 max-w-[60ch] text-cream-400">{t.services_sub}</p></motion.div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <motion.div key={i} {...fade} transition={{ duration: 0.6, delay: i * 0.06 }} whileHover={{ y: -8 }}>
                <SpotlightCard className="card-surface h-full rounded-[22px] p-7 transition-colors hover:border-orange-300/40"><div className="relative">
                  <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl grad-bg text-cream-100"><Icon name={s.icon} size={28} /></div>
                  <h3 className="text-xl font-bold">{s.title[lang]}</h3><p className="mt-2 text-cream-400">{s.desc[lang]}</p></div></SpotlightCard>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="founder">
          <motion.div {...fade} className="card-surface relative overflow-hidden rounded-[28px] p-7 sm:p-10">
            <div className="pointer-events-none absolute -top-20 -end-20 h-72 w-72 rounded-full grad-bg opacity-20 blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
              <img src={logo} alt="Zodex" width="128" height="128" className="h-32 w-32 rounded-[28px] object-cover shadow-[0_20px_50px_-20px_rgba(200,116,42,.7)] ring-1 ring-orange-300/30" />
              <div>
                <Kicker>{t.founder_k}</Kicker>
                <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.founder_t}</h2>
                <p className="mt-1 font-bold text-orange-300">{t.founder_role}</p>
                <p className="mt-3 max-w-[70ch] text-cream-200">{t.founder_p1}</p><p className="mt-2 max-w-[70ch] text-cream-400">{t.founder_p2}</p>
                <div className="mt-5 flex flex-wrap gap-3"><BtnPrimary href={contact.portfolio} target="_blank" rel="noopener" className="!min-h-[46px] !px-5 !text-[15px]">{t.founder_btn} ↗</BtnPrimary><BtnGhost href={contact.founderLinkedin} target="_blank" rel="noopener" className="!min-h-[46px] !px-5 !text-[15px]">LinkedIn ↗</BtnGhost></div>
              </div>
            </div>
          </motion.div>
        </Section>

        <Section id="contact">
          <motion.div {...fade}><Kicker>{t.contact_k}</Kicker><h2 className="text-[clamp(28px,4vw,42px)] font-extrabold">{t.contact_t}</h2><p className="mt-2 text-cream-400">{t.contact_sub}</p></motion.div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <motion.div {...fade} className="card-surface rounded-[22px] p-7">
              <Row icon={<Icon name="pin" />} label={t.address}>{t.address_v}</Row>
              <Row icon={<Icon name="phone" />} label={t.phone}><a dir="ltr" href="tel:+201044960460" className="hover:text-orange-300">{contact.phone}</a></Row>
              <Row icon={<Icon name="mail" />} label={t.email}><a href={"mailto:" + contact.email} className="hover:text-orange-300">{contact.email}</a></Row>
              <BtnPrimary href={contact.whatsapp} target="_blank" rel="noopener" className="!min-h-[46px] !px-5 !text-[15px] mt-3">{t.btn_wa}</BtnPrimary>
            </motion.div>
            <motion.form {...fade} onSubmit={send} className="card-surface grid gap-3.5 rounded-[22px] p-7">
              <input name="name" required placeholder={t.f_name} className={inp} />
              <textarea name="msg" required placeholder={t.f_msg} className={inp + " min-h-[140px] resize-y"} />
              <button type="submit" className={`${btnBase} grad-bg text-cream-100 hover:-translate-y-1`}>{t.f_send}</button>
              <small className="text-cream-400">{t.f_note}</small>
            </motion.form>
          </div>
        </Section>
      </main>

      <footer className="mt-10 border-t border-cream-100/10 bg-ink-800 px-4 pb-6 pt-12 sm:px-10">
        <div className="mx-auto grid max-w-[1180px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><Brand /><p className="mt-3 text-[15px] text-cream-400">{t.foot_blurb}</p></div>
          <div className="flex flex-col"><h4 className="mb-2 font-bold text-orange-300">{t.foot_links}</h4>{NAV.map((k) => <a key={k} href={"#" + k} onClick={go(k)} className="py-1 text-cream-200 hover:text-green-300">{t["nav_" + k]}</a>)}</div>
          <div className="flex flex-col"><h4 className="mb-2 font-bold text-orange-300">{t.foot_contact}</h4>
            <a dir="ltr" href="tel:+201044960460" className="py-1 text-start text-cream-200 hover:text-green-300">{contact.phone}</a>
            <a href={"mailto:" + contact.email} className="py-1 text-cream-200 hover:text-green-300">{contact.email}</a>
            <span className="py-1 text-cream-400">{t.address_v}</span></div>
          <div><h4 className="mb-2 font-bold text-orange-300">{t.foot_social}</h4>
            <div className="flex flex-wrap gap-2.5">{SOCIALS.map(([k, u, n]) => (
              <a key={k} href={u} target="_blank" rel="noopener" aria-label={n} className="grid h-11 w-11 place-items-center rounded-xl bg-cream-100/10 transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-green-600 hover:to-orange-600">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d={ICONS[k]} /></svg></a>))}</div></div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[1180px] flex-wrap justify-between gap-3 border-t border-cream-100/10 pt-5 text-[15px]">
          <span className="font-bold text-green-300">{t.salawat}</span><span className="text-cream-400">© 2026 Zodex</span>
        </div>
      </footer>
    </div>
  );
}

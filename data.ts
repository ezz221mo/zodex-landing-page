import salamtak from "./img-salamtak.jpg";
import nabd from "./img-nabd.jpg";
import products from "./img-products.jpg";
import zedflow from "./img-zedflow.svg";
import grocery from "./img-grocery.svg";
import zedmotion from "./img-zedmotion.svg";
import agent from "./img-agent.svg";
import hanlaab from "./img-hanlaab.svg";
import dental from "./img-dental.jpg";
import portfolio from "./img-portfolio.svg";

export type Lang = "ar" | "en";
export type Localized = Record<Lang, string>;
export type Cat = "websites" | "apps" | "ai" | "systems";
// status: live (has a public link), build (under construction), dev (in development), trial (early trial), soon (no public link yet)
export interface Project {
  id: string; cat: Cat; image: string; status: "live" | "build" | "dev" | "trial" | "soon";
  title: Localized; desc: Localized; link?: string; cta?: Localized; isNew?: boolean;
}

export const contact = {
  phone: "+20 104 496 0460",
  whatsapp: "https://wa.me/201044960460",
  email: "ezz78356@gmail.com",
  github: "https://github.com/ezz221mo",
  githubProjects: "https://github.com/ezz221mo?tab=repositories",
  facebook: "https://www.facebook.com/Ezz.Zodex",
  linkedin: "https://www.linkedin.com/in/team-zodex-a4356341b/",
  instagram: "https://www.instagram.com/teamzodex1/",
  founderLinkedin: "https://www.linkedin.com/in/%D8%B9%D8%B2%D8%A7%D9%84%D8%AF%D9%8A%D9%86-%D9%85%D8%AD%D9%85%D8%AF-816759353/",
  portfolio: "https://ezz-eldin-elsadat.vercel.app/",
};
const APK = "https://github.com/ezz221mo/ezz-elsadat-portfolio/releases/download/apps/";
const dl = { ar: "تحميل التطبيق (APK)", en: "Download APK" };

export const projects: Project[] = [
  { id: "store", cat: "websites", image: products, status: "live",
    title: { ar: "المتجر الإلكتروني «منتجات عز الدين»", en: "Online Store: \"Ezzedine Products\"" },
    desc: { ar: "متجر رقمي لعرض وبيع المنتجات الرقمية: أنظمة، لوحات تحكم، قوالب، صفحات هبوط، تطبيقات وألعاب.", en: "A digital store for apps, systems, dashboards, templates, landing pages and games." },
    link: "https://ezzedine-products.vercel.app/", cta: { ar: "زيارة المتجر", en: "Visit store" } },
  { id: "portfolio", cat: "websites", image: portfolio, status: "live",
    title: { ar: "موقع عز الدين السادات الشخصي", en: "Founder's Personal Portfolio" },
    desc: { ar: "موقع شخصي بـ React وTypeScript وThree.js بتصميم متجاوب وحركات سلسة.", en: "A personal site built with React, TypeScript and Three.js, with a responsive layout and smooth motion." },
    link: "https://ezz-eldin-elsadat.vercel.app/", cta: { ar: "فتح الموقع", en: "Open site" } },
  { id: "salamtak", cat: "apps", image: salamtak, status: "live",
    title: { ar: "تطبيق سلامتك", en: "Salamtak App" },
    desc: { ar: "تطبيق لإدارة الأمراض المزمنة: مساعد ذكي، مواعيد وتنبيهات الأدوية، حفظ المستندات الطبية، ومجتمع للمستخدمين.", en: "A chronic-disease care app: AI assistant, medication reminders, medical document storage and a user community." },
    link: APK + "Salamtak.apk", cta: dl },
  { id: "grocery", cat: "apps", image: grocery, status: "live", isNew: true,
    title: { ar: "برنامج البقالة", en: "Grocery Management App" },
    desc: { ar: "تطبيق أندرويد يعمل بدون إنترنت لإدارة البقالة: نقطة بيع، مخزون، مشتريات، مصروفات، ديون العملاء وتقارير PDF.", en: "An offline-first Android app for grocery shops: point of sale, inventory, purchases, expenses, customer debts and PDF reports." },
    link: APK + "Grocery-App.apk", cta: dl },
  { id: "hanlaab", cat: "apps", image: hanlaab, status: "soon",
    title: { ar: "هنلعب إيه؟ لعبة جماعية", en: "Hanlaab Eh? Party Game" },
    desc: { ar: "لعبة جماعية تفاعلية بجولات ونقاط وأسئلة وتحديات متنوعة.", en: "An interactive multiplayer party game with rounds, scoring, questions and challenges." } },
  { id: "zedflow", cat: "ai", image: zedflow, status: "build",
    title: { ar: "ZedFlow", en: "ZedFlow" },
    desc: { ar: "منصة عربية لاكتشاف أدوات الذكاء الاصطناعي والمواقع المفيدة، مع شروحات عملية خطوة بخطوة.", en: "An Arabic platform to discover useful AI tools and websites, with practical step-by-step guides." } },
  { id: "zedmotion", cat: "ai", image: zedmotion, status: "trial",
    title: { ar: "زد موشن ZedMotion", en: "ZedMotion" },
    desc: { ar: "تطبيق أندرويد يحوّل فكرة أو أمرًا نصيًا أو صوتك إلى فيديو عمودي جاهز بالعربية بتعليقات متزامنة مع الصوت.", en: "An Android app that turns an idea, a prompt or your voice into a ready vertical Arabic video with word-synced captions." } },
  { id: "agent", cat: "ai", image: agent, status: "dev",
    title: { ar: "Zodex Agent", en: "Zodex Agent" },
    desc: { ar: "وكيل برمجة بالذكاء الاصطناعي لويندوز يقرأ ويعدل ملفات المشروع وينفذ الأوامر ويعرض معاينة مباشرة.", en: "An AI coding agent for Windows that reads and edits project files, runs commands and shows a live preview." } },
  { id: "clinics", cat: "systems", image: nabd, status: "live",
    title: { ar: "نظام إدارة العيادات «نبض الحياة»", en: "Clinic Management System \"Nabd Al-Hayat\"" },
    desc: { ar: "حجز المواعيد، إدارة العيادة، متابعة الدور لحظيًا وتقدير وقت الانتظار.", en: "Appointment booking, clinic management, real-time queue tracking and waiting-time estimates." },
    link: "https://nabd-amber.vercel.app/", cta: { ar: "فتح النظام", en: "Open system" } },
  { id: "dental", cat: "systems", image: dental, status: "live",
    title: { ar: "موقع عيادة أسنان (ستوديو لوميرا)", en: "Dental Clinic Website (LUMERA Dental Studio)" },
    desc: { ar: "موقع لعيادة أسنان: العلاجات والتجميل وبروتوكول التقويم وتجارب المرضى والموقع وحجز استشارة.", en: "A dental clinic website: treatments and cosmetic care, the orthodontics protocol, patient stories, location and consultation booking." },
    link: "https://white-pearl-dental-clinic.vercel.app/", cta: { ar: "فتح الموقع", en: "Open site" } },
];

export const services = [
  { icon: "web", title: { ar: "تصميم وتطوير المواقع والمتاجر", en: "Websites & Online Stores" }, desc: { ar: "مواقع شركات وصفحات هبوط ومتاجر إلكترونية سريعة وتعمل على كل الشاشات.", en: "Company sites, landing pages and online stores that are fast and work on every screen." } },
  { icon: "app", title: { ar: "تطبيقات وألعاب", en: "Apps & Games" }, desc: { ar: "تطبيقات أندرويد وألعاب بتجربة استخدام واضحة.", en: "Android apps and games with a clear user experience." } },
  { icon: "ai", title: { ar: "أدوات وحلول بالذكاء الاصطناعي", en: "AI Tools & Solutions" }, desc: { ar: "أدوات وأتمتة تعتمد على الذكاء الاصطناعي لتوفير الوقت والجهد.", en: "AI-based tools and automation that save time and effort." } },
  { icon: "mgmt", title: { ar: "أنظمة إدارة مخصصة", en: "Custom Management Systems" }, desc: { ar: "أنظمة للعيادات والمحلات ولوحات تحكم حسب احتياج كل عميل.", en: "Systems for clinics and shops, and dashboards built around each client." } },
];
export const tech = ["React.js", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "Node.js", "Kotlin", "Firebase", "AI Workflows"];

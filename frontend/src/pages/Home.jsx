import chef from "../assets/chef.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";




const GREEN = "#00c57a";
const GREEN_GLOW = "rgba(0,197,122,0.4)";
const DARK = "#111827";
const TEXT = "#374151";
const MUTED = "#6b7280";

const STATS = [
  { id: 1, number: "28K",    label: "عدد السكان",  icon: "people"   },
  { id: 2, number: "7K",     label: "عدد الأسر",   icon: "family"   },
  { id: 3, number: "9.2KM²", label: "مساحة مدينة", icon: "map"      },
  { id: 4, number: "10+",    label: "الأحياء",     icon: "building" },
];

const COUNCIL = [
  { name: "محمد أمغار",  role: "النائب الأول"  },
  { name: "محمد بوزردة", role: "النائب الثاني" },
  { name: "الحسين فليو", role: "النائب الثالث" },
];

/* ─── Icons ─────────────────────────────────────────────────────── */

function IcoPeople() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}
function IcoFamily() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}
function IcoMap() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
      <line x1="9" y1="3" x2="9" y2="18"/>
      <line x1="15" y1="6" x2="15" y2="21"/>
    </svg>
  );
}
function IcoBuilding() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="9" height="14"/>
      <rect x="11" y="3" width="11" height="18"/>
      <path d="M5 10h1M5 13h1M5 16h1M14 7h1M14 10h1M14 13h1M14 16h1M18 7h1M18 10h1M18 13h1M18 16h1"/>
    </svg>
  );
}
function IcoFb() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function IcoMail() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}
function IcoAvatar() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none"
      stroke="#adb5bd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}

const ICON_MAP = { people: IcoPeople, family: IcoFamily, map: IcoMap, building: IcoBuilding };

/* ─── Injected CSS ───────────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.cp-root {
  direction: rtl;
  font-family: 'Cairo', -apple-system, sans-serif;
  background: #fff;
  color: ${DARK};
  overflow-x: hidden;
}

/* ── Hero ────────────────────────────────────────────── */

.cp-hero {
  position: relative;
  min-height: 490px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 0 0 22px 22px;
}

.cp-hero-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.75) 100%),
    url('https://images.unsplash.com/photo-1539020140153-e479b8b9c15d?w=1600&q=80');
  background-size: cover;
  background-position: center 35%;
  filter: blur(0.6px) brightness(0.55);
  transform: scale(1.04);
}

.cp-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%);
}

.cp-hero-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1080px;
  padding: 52px 40px;
  text-align: center;
  animation: cp-fade-up 0.9s ease both;
}

.cp-star {
  font-size: 20px;
  color: ${GREEN};
  display: block;
  margin-bottom: 10px;
  filter: drop-shadow(0 0 10px ${GREEN_GLOW});
}

.cp-hero-title {
  font-size: clamp(26px, 4vw, 44px);
  font-weight: 800;
  color: #fff;
  margin-bottom: 14px;
  text-shadow: 0 2px 20px rgba(0,0,0,0.6);
  letter-spacing: 0.01em;
}

.cp-hero-divider {
  width: 130px;
  height: 2px;
  background: linear-gradient(90deg, transparent, ${GREEN}, transparent);
  margin: 0 auto 38px;
}

.cp-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.cp-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 24px 16px;
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  backdrop-filter: blur(6px);
  transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.cp-stat:hover {
  transform: translateY(-7px);
  background: rgba(255,255,255,0.1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.cp-stat-ico {
  color: ${GREEN};
  display: flex;
  filter: drop-shadow(0 0 8px ${GREEN_GLOW});
  line-height: 1;
}

.cp-stat-num {
  font-size: clamp(26px, 3.5vw, 40px);
  font-weight: 900;
  color: ${GREEN};
  line-height: 1;
  text-shadow: 0 0 24px ${GREEN_GLOW};
  letter-spacing: -0.01em;
}

.cp-stat-lbl {
  font-size: 15px;
  font-weight: 500;
  color: rgba(255,255,255,0.92);
  text-align: center;
}

/* ── President ───────────────────────────────────────── */

.cp-pres-section {
  background: #fff;
  padding: 76px 40px;
  animation: cp-fade-up 0.8s ease 0.15s both;
}

.cp-pres-grid {
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 305px;
  gap: 58px;
  align-items: start;
}

.cp-pres-text {
  text-align: right;
}

.cp-pres-heading {
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 800;
  color: ${DARK};
  margin-bottom: 14px;
  line-height: 1.4;
}

.cp-green-bar {
  width: 54px;
  height: 3px;
  background: ${GREEN};
  border-radius: 2px;
  margin-bottom: 28px;
}

.cp-green-bar-c {
  width: 54px;
  height: 3px;
  background: ${GREEN};
  border-radius: 2px;
  margin: 0 auto;
}

.cp-para {
  font-size: 14.5px;
  font-weight: 400;
  color: ${TEXT};
  line-height: 2.05;
  margin-bottom: 16px;
  text-align: justify;
}

.cp-para:last-child { margin-bottom: 0; }

.cp-hl {
  color: ${GREEN};
  font-weight: 600;
  direction: ltr;
  display: inline;
}

.cp-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 28px rgba(0,0,0,0.09);
  padding: 34px 24px;
  text-align: center;
  position: sticky;
  top: 24px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.cp-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 44px rgba(0,0,0,0.14);
}

.cp-img-ring {
  width: 136px;
  height: 136px;
  border-radius: 50%;
  margin: 0 auto 18px;
  overflow: hidden;
  border: 4px solid ${GREEN};
  box-shadow: 0 0 0 6px rgba(0,197,122,0.15);
  background: #e9ecef;
}

.cp-img-ring img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cp-pres-name {
  font-size: 19px;
  font-weight: 700;
  color: ${DARK};
  margin-bottom: 4px;
}

.cp-pres-role {
  font-size: 14px;
  font-weight: 500;
  color: ${GREEN};
  margin-bottom: 20px;
}

.cp-socials {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.cp-soc {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid #dee2e6;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${MUTED};
  transition: all 0.25s ease;
  padding: 0;
  font-size: 0;
}

.cp-soc:hover {
  background: ${GREEN};
  border-color: ${GREEN};
  color: #fff;
}

/* ── Council ──────────────────────────────────────────── */

.cp-council-section {
  background: #f3f4f7;
  padding: 76px 40px;
  animation: cp-fade-up 0.8s ease 0.3s both;
}

.cp-council-inner {
  max-width: 1080px;
  margin: 0 auto;
}

.cp-sec-head {
  text-align: center;
  margin-bottom: 46px;
}

.cp-sec-title {
  font-size: clamp(20px, 3vw, 28px);
  font-weight: 800;
  color: ${DARK};
  margin-bottom: 14px;
}

.cp-council-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.cp-member {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 14px rgba(0,0,0,0.07);
  padding: 20px 22px;
  display: flex;
  align-items: center;
  gap: 18px;
  border-bottom: 3px solid ${GREEN};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.cp-member:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.13);
}

.cp-avatar {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cp-member-info { flex: 1; text-align: right; }

.cp-member-name {
  font-size: 16px;
  font-weight: 700;
  color: ${DARK};
  margin-bottom: 3px;
}

.cp-member-role {
  font-size: 13px;
  color: ${MUTED};
  font-weight: 400;
}

/* ── Animation ──────────────────────────────────────────── */

@keyframes cp-fade-up {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Responsive ─────────────────────────────────────────── */

@media (max-width: 900px) {
  .cp-stats        { grid-template-columns: repeat(2, 1fr); }
  .cp-pres-grid    { grid-template-columns: 1fr; gap: 32px; }
  .cp-card         { position: static; max-width: 320px; margin: 0 auto; }
  .cp-council-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .cp-hero         { min-height: auto; border-radius: 0 0 14px 14px; }
  .cp-hero-content { padding: 38px 16px; }
  .cp-stats        { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .cp-stat         { padding: 18px 12px; }
  .cp-stat-num     { font-size: 28px; }
  .cp-pres-section { padding: 52px 16px; }
  .cp-council-section { padding: 52px 16px; }
  .cp-council-grid { grid-template-columns: 1fr; }
  .cp-para         { font-size: 14px; }
}

@media (max-width: 400px) {
  .cp-stat-num { font-size: 24px; }
  .cp-stat-lbl { font-size: 13px; }
}
`;

/* ─── Sections ───────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="cp-hero">
      <div className="cp-hero-bg" />
      <div className="cp-hero-overlay" />
      <div className="cp-hero-content">
        <span className="cp-star">★</span>
        <h1 className="cp-hero-title">المدينة بالأرقام</h1>
        <div className="cp-hero-divider" />
        <div className="cp-stats">
          {STATS.map(({ id, number, label, icon }) => {
            const Ico = ICON_MAP[icon];
            return (
              <div key={id} className="cp-stat">
                <div className="cp-stat-ico"><Ico /></div>
                <div className="cp-stat-num">{number}</div>
                <div className="cp-stat-lbl">{label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PresidentSection() {
  return (
    <section className="cp-pres-section">
      <div className="cp-pres-grid">

        {/* Content — right column in RTL */}
        <div className="cp-pres-text">
          <h2 className="cp-pres-heading">باسم الله الرحمن الرحيم</h2>
          <div className="cp-green-bar" />

          <p className="cp-para">
            إيمانا بالمسؤولية والثقة التي يضعونها ساكنة في المجلس الجماعي لتسيير
            ... أنه وحرصا مني على التواصل المسؤول مع الساكنة وإطلاعها على سير عمل
            المجلس والمشاريع التي تم إنجازها والتي هي في طور الإنجاز، بشرفي بسلوك
            المساطر المطلوبة، أن أعلن أن أعلن عن إحداث المجلس للموقع الإلكتروني
            الرسمي لجماعة تاهلة{" "}
            <span className="cp-hl">Commune-tahla.ma</span>.
          </p>

          <p className="cp-para">
            وبأتي إحداث هذا الموقع لتعزيز التواصل الشفاف والانفتاح على المعلومات
            والمواطنين وفعاليات المجتمع المدني لتمكينهم من الإطلاع على ما له
            بإشارات المحلي والوصول إلى المعلومة.
          </p>

          <p className="cp-para">
            ولا يفوتني بهذه المناسبة أن أتوجه بالشكر لكل من ساهم أو قريب أو بعيد
            في تقديم الدعم والمساندة للجماعة من أجل إحداث وإخراج مجموعة من
            المشاريع إلى حيز الوجود، والشكر موصول كذلك لكل من قام بتقديم الخدمات
            للساكنة بكل تفان وإخلاص.
          </p>

          <p className="cp-para">
            وفقنا الله جميعا لما فيه خير للبلاد والعباد تحت القيادة الرشيدة
            لصاحب الجلالة الملك محمد السادس نصره الله وأيده.
          </p>

          <p className="cp-para">
            "إن يعلم الله في قلوبكم خيرا يؤتكم خيرا" صدق الله العظيم.
          </p>
        </div>

        {/* President card — left column in RTL */}
        <div className="cp-card">
          <div className="cp-img-ring">
            <img
              src={chef}
              alt="الرئيس محمد أمغار"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.style.background = "#dee2e6";
              }}
            />
          </div>
          <div className="cp-pres-name">محمد أمغار</div>
          <div className="cp-pres-role">الرئيس</div>
          <div className="cp-socials">
            <button className="cp-soc" aria-label="فيسبوك">
              <IcoFb />
            </button>
            <button className="cp-soc" aria-label="البريد الإلكتروني">
              <IcoMail />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

function CouncilSection() {
  return (
    <section className="cp-council-section">
      <div className="cp-council-inner">

        <div className="cp-sec-head">
          <h2 className="cp-sec-title">تعرف على أعضاء مجلس المدينة</h2>
          <div className="cp-green-bar-c" />
        </div>

        <div className="cp-council-grid">
          {COUNCIL.map((m, i) => (
            <div key={i} className="cp-member">
              <div className="cp-avatar">
                <IcoAvatar />
              </div>
              <div className="cp-member-info">
                <div className="cp-member-name">{m.name}</div>
                <div className="cp-member-role">{m.role}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ─── Root export ─────────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Navbar />

      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="cp-root">
        <HeroSection />
        <PresidentSection />
        <CouncilSection />
      </div>

      <Footer />
    </>
  );
}
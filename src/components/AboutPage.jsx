import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image1 from "./Shop/components/imgs/BACK.jpg";
import { IoMdStar } from "react-icons/io";
import people from './Shop/components/imgs/people1.jpg'
import people2 from './Shop/components/imgs/people2.jpg'
import people3 from './Shop/components/imgs/people3.jpg'
import {
  IoHammerOutline,
  IoLeafOutline,
  IoColorPaletteOutline,
  IoHeartOutline,
} from "react-icons/io5";

const HeroData = [
  {
    id: 1,
    img: Image1,
    subtitle: "Welcome to our modern home shop! We are dedicated to providing you with the latest trends and designs in home decor and furnishings. Whether you're looking to revamp your living room, update your kitchen, or add a touch of elegance to your bedroom, we have everything you need to transform your space into a modern masterpiece.",
    subtitle1: "About Us",
  },
];

const StatsData = [
  { id: 1, value: "12", suffix: "", label: "Years shaping homes" },
  { id: 2, value: "3,400", suffix: "+", label: "Pieces delivered this year" },
  { id: 3, value: "98", suffix: "%", label: "Customers who order again" },
  { id: 4, value: "6", suffix: "", label: "Showroom cities" },
];

const ValuesData = [
  {
    id: 1,
    icon: <IoHammerOutline />,
    title: "Honest Craft",
    text: "Solid wood joints, full-grain leather, and stitching built to be repaired, not replaced.",
  },
  {
    id: 2,
    icon: <IoLeafOutline />,
    title: "Responsible Materials",
    text: "Every timber piece is traced back to certified, sustainably managed forests.",
  },
  {
    id: 3,
    icon: <IoColorPaletteOutline />,
    title: "Considered Design",
    text: "We edit each collection down to what earns its place in a room, nothing added for show.",
  },
  {
    id: 4,
    icon: <IoHeartOutline />,
    title: "Care After The Sale",
    text: "A scratched leg or a loose hinge gets a real answer from a real person, not a ticket number.",
  },
];

const JourneyData = [
  {
    id: 1,
    year: "2014",
    title: "One showroom, one street corner",
    text: "Maison Elite opened as a single 80m² showroom, furnished entirely with pieces from local ateliers.",
  },
  {
    id: 2,
    year: "2017",
    title: "The shop goes online",
    text: "We brought the showroom catalog online so clients outside the city could furnish with us too.",
  },
  {
    id: 3,
    year: "2020",
    title: "A network of 40 makers",
    text: "We formalized partnerships with independent workshops to keep production small-batch and traceable.",
  },
  {
    id: 4,
    year: "2023",
    title: "50,000 homes furnished",
    text: "Six showrooms later, we reached a milestone we still measure ourselves against every quarter.",
  },
  {
    id: 5,
    year: "2026",
    title: "Today",
    text: "We're phasing in a fully reclaimed-wood line and expanding our repair program to every city we serve.",
  },
];

const TestimonialsData = [
  {
    id: 1,
    name: "Sofia R.",
    role: "Casablanca",
    img: people,
    rating: 5,
    quote:
      "The oak dresser arrived exactly as pictured, and the delivery team assembled it in twenty minutes flat.",
  },
  {
    id: 2,
    name: "Marcus D.",
    role: "Rabat",
    img: people2,
    rating: 5,
    quote:
      "I called about a scratched table leg and had a replacement part on my doorstep within the week.",
  },
  {
    id: 3,
    name: "Aline K.",
    role: "Marrakech",
    img: people3,
    rating: 4,
    quote:
      "Three seasons of toddlers and naps later, our sofa still holds its shape. Worth the wait for it.",
  },
];

const JoineryDivider = ({ tone = "wood", flip = false }) => (
  <svg
    viewBox="0 0 1200 32"
    preserveAspectRatio="none"
    className={`joinery-divider joinery-${tone}${flip ? " joinery-flip" : ""}`}
    aria-hidden="true"
  >
    <path d="M0,0 L30,32 L60,0 L90,32 L120,0 L150,32 L180,0 L210,32 L240,0 L270,32 L300,0 L330,32 L360,0 L390,32 L420,0 L450,32 L480,0 L510,32 L540,0 L570,32 L600,0 L630,32 L660,0 L690,32 L720,0 L750,32 L780,0 L810,32 L840,0 L870,32 L900,0 L930,32 L960,0 L990,32 L1020,0 L1050,32 L1080,0 L1110,32 L1140,0 L1170,32 L1200,0 L1200,32 L0,32 Z" />
  </svg>
);

const Hero = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
    adaptiveHeight: true,
  };

  return (
    <>
      {/* ============ HERO / OUR STORY ============ */}
      <div className="container">
        <div className="about-panel relative overflow-hidden mt-5 mb-5 rounded-[20px] min-h-[420px] sm:min-h-[380px] flex items-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="about-glow absolute -top-16 -left-10 w-[240px] h-[240px] rounded-full blur-[80px]" />
            <div
              className="about-glow absolute -bottom-20 -right-14 w-[260px] h-[260px] rounded-full blur-[90px]"
              style={{ animationDelay: "1.5s" }}
            />
            <div className="about-dots absolute inset-0" />
          </div>
          <div className="about-frame absolute inset-[6px] rounded-[15px] pointer-events-none" />

          <div className="container relative z-10 py-8 sm:py-0">
            <Slider {...settings}>
              {HeroData.map((data) => (
                <div key={data.id} className="outline-none">
                  <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-8">
                    <div className="order-2 sm:order-1 flex justify-center">
                      <div
                        className="relative w-64 sm:w-72"
                        data-aos="zoom-in"
                        data-aos-duration="700"
                        data-aos-once="true"
                      >
                        <div className="about-frame-offset absolute -top-3 -left-3 w-full h-full rounded-2xl" />
                        <img
                          src={data.img}
                          alt="About our showroom"
                          className="w-full relative z-10 rounded-2xl"
                          style={{ boxShadow: "var(--shadow-card)" }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 sm:pl-4 text-center sm:text-left order-1 sm:order-2 relative z-10">
                      <div className="flex items-center gap-3 justify-center sm:justify-start">
                        <span className="about-accent-bar" />
                        <span
                          className="font-sans-alt text-xs font-semibold uppercase tracking-[0.3em]"
                          style={{ color: "var(--color-accent)" }}
                        >
                          Our Story
                        </span>
                      </div>

                      <h1
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-once="true"
                        className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
                        style={{ color: "var(--color-text)" }}
                      >
                        {data.subtitle1}
                      </h1>

                      <p
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-delay="100"
                        data-aos-once="true"
                        className="text-sm sm:text-base leading-relaxed max-w-xl mx-auto sm:mx-0"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {data.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* ============ STATS STRIP ============ */}
      <div className="container">
        <JoineryDivider tone="deep" />
        <div className="stats-strip rounded-b-[15px]">
          <div className="stats-grid">
            {StatsData.map((stat, i) => (
              <div
                key={stat.id}
                className="stat-item"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay={i * 80}
                data-aos-once="true"
              >
                <div className="font-display stat-num">
                  {stat.value}
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <div className="font-sans-alt stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ VALUES ============ */}
      <div className="container">
        <div className="section-head text-center">
          <span className="about-accent-bar mx-auto" />
          <span className="font-sans-alt eyebrow">What We Stand For</span>
          <h2 className="font-display section-title">
            Furniture worth keeping
          </h2>
        </div>

        <div className="values-grid">
          {ValuesData.map((v, i) => (
            <div
              key={v.id}
              className="value-card"
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay={i * 100}
              data-aos-once="true"
            >
              <div className="value-icon">{v.icon}</div>
              <h3 className="font-display value-title">{v.title}</h3>
              <p className="font-sans-alt value-text">{v.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ============ JOURNEY / TIMELINE ============ */}
      <div className="container">
        <div className="section-head text-center">
          <span className="about-accent-bar mx-auto" />
          <span className="font-sans-alt eyebrow">Our Journey</span>
          <h2 className="font-display section-title">
            Twelve years, one street corner at a time
          </h2>
        </div>

        <div className="journey-rail">
          {JourneyData.map((step, i) => (
            <div
              key={step.id}
              className="journey-item"
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay={i * 90}
              data-aos-once="true"
            >
              <div className="journey-marker">
                <span className="journey-dot" />
                <span className="journey-leg journey-leg-l" />
                <span className="journey-leg journey-leg-r" />
              </div>
              <div className="journey-content">
                <span className="font-display journey-year">{step.year}</span>
                <h3 className="font-display journey-title">{step.title}</h3>
                <p className="font-sans-alt journey-text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============ TESTIMONIALS ============ */}
      <div className="container">
        <div className="testimonials-panel rounded-[20px]  mt-8 mb-4">
          <div className="section-head text-center">
            <span className="about-accent-bar mx-auto" />
            <span className="font-sans-alt eyebrow">Voices From Home</span>
            <h2 className="font-display section-title">
              What people say after the delivery truck leaves
            </h2>
          </div>

          <div className="testimonial-grid">
            {TestimonialsData.map((t, i) => (
              <div
                key={t.id}
                className="testimonial-card"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay={i * 100}
                data-aos-once="true"
              >
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <IoMdStar
                      key={idx}
                      className={idx < t.rating ? "star-on" : "star-off"}
                    />
                  ))}
                </div>
                <p className="font-sans-alt testimonial-quote">
                  &quot;{t.quote}&quot;
                </p>
                <div className="testimonial-person">
                  <img src={t.img} alt={t.name} className="testimonial-avatar" />
                  <div>
                    <div className="font-display testimonial-name">{t.name}</div>
                    <div className="font-sans-alt testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>





      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;0,700;1,600&family=Manrope:wght@400;500;600;700;800&display=swap');

        .font-display { font-family: 'Fraunces', serif; }
        .font-sans-alt { font-family: 'Manrope', sans-serif; }

        .about-panel {
          background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-muted) 100%);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow-soft);
        }
        .about-frame { border: 1px solid var(--color-border); opacity: 0.5; }
        .about-frame-offset { border: 2px solid var(--color-accent); opacity: 0.35; }
        .about-glow { background: var(--color-accent); opacity: 0.12; animation: aboutFloat 9s ease-in-out infinite; }
        .about-dots {
          background-image: radial-gradient(var(--color-border) 1px, transparent 1.5px);
          background-size: 20px 20px;
          opacity: 0.3;
        }
        .about-accent-bar { display: inline-block; width: 28px; height: 2px; background: var(--color-accent); }

        @keyframes aboutFloat {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(12px, -10px); }
        }

        /* ---- shared section head ---- */
        .section-head { display: flex; flex-direction: column; align-items: center; gap: 10px; margin: 64px 0 32px; }
        .section-head .about-accent-bar { margin: 0 auto; }
        .eyebrow {
          font-size: 12px; font-weight: 700; letter-spacing: 0.3em; text-transform: uppercase;
          color: var(--color-accent);
        }
        .section-title {
          font-size: clamp(24px, 3vw, 34px); font-weight: 700; color: var(--color-text); max-width: 640px;
        }

        /* ---- joinery divider signature ---- */
        .joinery-divider { width: 100%; height: 18px; display: block; }
        .joinery-deep { color: #0f172a; }
        .joinery-wood { color: #c99a52; }
        .joinery-flip { transform: scaleY(-1); }

        /* ---- stats strip ---- */
        .stats-strip { background: #0f172a; padding: 40px 24px; }
        .stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px 16px; max-width: 1000px; margin: 0 auto; text-align: center; }
        @media (min-width: 768px) { .stats-grid { grid-template-columns: repeat(4, 1fr); } }
        .stat-num { font-size: clamp(30px, 4vw, 44px); font-weight: 700; color: #f4efe4; line-height: 1; }
        .stat-suffix { color: #2f8f5b; }
        .stat-label { margin-top: 8px; font-size: 13px; color: #9aa5b1; letter-spacing: 0.02em; }

        /* ---- values ---- */
        .values-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 640px) { .values-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .values-grid { grid-template-columns: repeat(4, 1fr); } }
        .value-card {
          background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 16px;
          padding: 28px 22px; box-shadow: var(--shadow-card); text-align: left;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .value-card:hover { transform: translateY(-4px); }
        .value-icon {
          width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center;
          background: color-mix(in srgb, var(--color-accent) 14%, transparent);
          color: var(--color-accent); font-size: 22px; margin-bottom: 16px;
        }
        .value-title { font-size: 19px; font-weight: 700; color: var(--color-text); margin-bottom: 8px; }
        .value-text { font-size: 14px; line-height: 1.6; color: var(--color-text-muted); }

        /* ---- journey / timeline ---- */
        .journey-rail { position: relative; max-width: 720px; margin: 0 auto; padding-left: 36px; }
        .journey-rail::before {
          content: ""; position: absolute; left: 9px; top: 6px; bottom: 6px; width: 2px;
          background: var(--color-border);
        }
        .journey-item { position: relative; padding-bottom: 40px; }
        .journey-item:last-child { padding-bottom: 0; }
        .journey-marker { position: absolute; left: -36px; top: 2px; width: 20px; }
        .journey-dot {
          display: block; width: 20px; height: 20px; border-radius: 50%; background: var(--color-accent);
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-accent) 18%, transparent);
        }
        .journey-leg { position: absolute; top: 20px; width: 2px; height: 10px; background: #c99a52; }
        .journey-leg-l { left: 5px; transform: rotate(12deg); transform-origin: top; }
        .journey-leg-r { left: 13px; transform: rotate(-12deg); transform-origin: top; }
        .journey-year { display: block; font-size: 13px; font-weight: 700; color: var(--color-accent); letter-spacing: 0.06em; margin-bottom: 4px; }
        .journey-title { font-size: 19px; font-weight: 700; color: var(--color-text); margin-bottom: 6px; }
        .journey-text { font-size: 14px; line-height: 1.6; color: var(--color-text-muted); max-width: 520px; }

        /* ---- testimonials ---- */
        .testimonials-panel {
          background: var(--color-surface-muted); border: 1px solid var(--color-border); padding: 8px 20px 48px;
        }
        .testimonial-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 768px) { .testimonial-grid { grid-template-columns: repeat(3, 1fr); } }
        .testimonial-card {
          background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 16px;
          padding: 24px; box-shadow: var(--shadow-card);
        }
        .stars { display: flex; gap: 2px; margin-bottom: 12px; font-size: 15px; }
        .star-on { color: #c99a52; }
        .star-off { color: var(--color-border); }
        .testimonial-quote { font-size: 14px; line-height: 1.6; color: var(--color-text); margin-bottom: 18px; }
        .testimonial-person { display: flex; align-items: center; gap: 12px; }
        .testimonial-avatar { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; }
        .testimonial-name { font-size: 15px; font-weight: 700; color: var(--color-text); }
        .testimonial-role { font-size: 12px; color: var(--color-text-muted); }

        /* ---- CTA / visit ---- */
        .cta-banner { background: #103322; padding: 48px 24px 36px; text-align: center; }
        .cta-title { font-size: clamp(26px, 3.4vw, 38px); font-weight: 700; color: #f4efe4; margin-bottom: 10px; }
        .cta-text { font-size: 15px; color: #cfe3d6; max-width: 480px; margin: 0 auto 22px; line-height: 1.6; }
        .cta-contact-grid {
          display: grid; grid-template-columns: 1fr; gap: 18px; max-width: 760px; margin: 40px auto 0; text-align: left;
        }
        @media (min-width: 768px) { .cta-contact-grid { grid-template-columns: repeat(3, 1fr); } }
        .cta-contact-item { display: flex; align-items: flex-start; gap: 12px; }
        .cta-contact-icon { color: #2f8f5b; font-size: 20px; margin-top: 3px; flex-shrink: 0; }
        .cta-contact-label { font-size: 12px; color: #9fb3a7; text-transform: uppercase; letter-spacing: 0.05em; }
        .cta-contact-value { font-size: 14px; color: #f4efe4; font-weight: 600; }
        .cta-socials { display: flex; justify-content: center; gap: 14px; margin-top: 32px; }
        .social-icon {
          width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: rgba(244,239,228,0.08); color: #f4efe4; font-size: 16px; transition: background 0.2s ease;
        }
        .social-icon:hover { background: #2f8f5b; }

        .slick-slide { outline: none; }
        .slick-list, .slick-track { height: auto !important; }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
    </>
  );
};

export default Hero;
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image1 from "../../assets/imgs/img1X.png";
import Image2 from "../../assets/imgs/img3.png";
import Image3 from "../../assets/imgs/img4.png";

const HeroData = [
  { id: 1, img: Image1, subtitle: "Modern", title: "Home", title2: "Shop" },
  { id: 2, img: Image2, subtitle: "Curated", title: "Living", title2: "Spaces" },
  { id: 3, img: Image3, subtitle: "Timeless", title: "Crafted", title2: "Comfort" },
];

const Hero = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: !isHovering,
    autoplaySpeed: 5000,
    cssEase: "cubic-bezier(0.65, 0, 0.35, 1)",
    pauseOnHover: false,
    pauseOnFocus: true,
    adaptiveHeight: true,
    beforeChange: (_, next) => setCurrentSlide(next),
  };

  const handlePrev = () => sliderRef.current?.slickPrev();
  const handleNext = () => sliderRef.current?.slickNext();
  const goToSlide = (i) => sliderRef.current?.slickGoTo(i);

  return (
    <div className="container">
      <div
        className="hero-panel relative overflow-hidden rounded-[20px] min-h-[420px] sm:min-h-[260px] flex items-center"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* decorative background - built purely from theme variables */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="hero-glow absolute -top-16 -right-8 w-[260px] h-[260px] rounded-full blur-[80px]" />
          <div className="hero-glow absolute -bottom-16 -left-12 w-[220px] h-[220px] rounded-full blur-[80px]" style={{ animationDelay: "2s" }} />
          <div className="hero-dots absolute inset-0" />
        </div>

        <div className="hero-frame absolute inset-[6px] rounded-[15px] pointer-events-none" />

        <div className="container relative z-10 py-3">
          <Slider ref={sliderRef} {...settings}>
            {HeroData.map((data) => (
              <div key={data.id} className="outline-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
                  {/* Image + reflection (reflection is absolute, adds ZERO layout height) */}
                  <div className="order-2 sm:order-1 flex justify-center">
                    <div
                      className="relative w-40 sm:w-48"
                      data-aos="zoom-in"
                      data-aos-duration="800"
                      data-aos-once="true"
                    >
                      <div className="hero-stage absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-8 rounded-full blur-2xl" />
                      <img
                        src={data.img}
                        alt={data.title}
                        className="w-full relative z-10"
                        style={{ filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.25))" }}
                      />
                      {/* floor reflection - out of flow, cannot inflate height */}
                      <div
                        className="absolute left-0 right-0 top-full opacity-[0.18] pointer-events-none"
                        style={{
                          transform: "scaleY(-1)",
                          filter: "blur(2px)",
                          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 65%)",
                          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 65%)",
                        }}
                      >
                        <img src={data.img} alt="" aria-hidden="true" className="w-full" />
                      </div>
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="flex flex-col gap-2.5 sm:pl-6 text-center sm:text-left order-1 sm:order-2">
                    <div>
                      <h2
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-once="true"
                        className="font-sans-alt text-xs font-semibold uppercase tracking-[0.25em]"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {data.subtitle}
                      </h2>
                      <div className="h-[2px] w-10 mt-2 mx-auto sm:mx-0" style={{ background: "var(--color-accent)" }} />
                    </div>

                    <h1
                      data-aos="fade-up"
                      data-aos-duration="700"
                      data-aos-delay="100"
                      data-aos-once="true"
                      className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.1]"
                      style={{ color: "var(--color-text)" }}
                    >
                      {data.title}
                    </h1>

                    <h1
                      data-aos="fade-up"
                      data-aos-duration="700"
                      data-aos-delay="200"
                      data-aos-once="true"
                      className="font-display text-3xl sm:text-4xl lg:text-5xl italic leading-[1]"
                      style={{ color: "var(--color-accent)", textShadow: "0 0 30px var(--color-accent)" }}
                    >
                      {data.title2}
                    </h1>

                    <div
                      data-aos="fade-up"
                      data-aos-duration="700"
                      data-aos-delay="300"
                      data-aos-once="true"
                      className="pt-1"
                    >
                      <Link to="/shop">
                        <button className="hero-cta font-sans-alt px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] rounded-full transition-all duration-300">
                          Shop by Category
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>

          {/* Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hero-arrow absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full flex items-center justify-center text-sm"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hero-arrow absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full flex items-center justify-center text-sm"
          >
            <FaChevronRight />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {HeroData.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`hero-dot transition-all duration-300 rounded-full ${
                  i === currentSlide ? "w-6 h-2 active" : "w-2 h-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;1,600&family=Manrope:wght@500;600;700&display=swap');

        .font-display { font-family: 'Fraunces', serif; }
        .font-sans-alt { font-family: 'Manrope', sans-serif; }

        .hero-panel {
          background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-muted) 100%);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow-soft);
        }

        .hero-frame {
          border: 1px solid var(--color-border);
          opacity: 0.5;
        }

        .hero-glow {
          background: var(--color-accent);
          opacity: 0.14;
          animation: float 8s ease-in-out infinite;
        }

        .hero-dots {
          background-image: radial-gradient(var(--color-border) 1px, transparent 1.5px);
          background-size: 20px 20px;
          opacity: 0.35;
        }

        .hero-stage {
          background: radial-gradient(ellipse at center, var(--color-accent), transparent 70%);
          opacity: 0.22;
        }

        .hero-cta {
          background: var(--color-accent);
          color: var(--color-primary-contrast);
          box-shadow: var(--shadow-card);
        }
        .hero-cta:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
        }
        .hero-cta:focus-visible {
          outline: 3px solid var(--color-accent);
          outline-offset: 3px;
        }

        .hero-arrow {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          color: var(--color-text);
          opacity: 0.6;
          transition: opacity 0.3s ease, transform 0.3s ease, background 0.3s ease, color 0.3s ease;
        }
        .hero-panel:hover .hero-arrow { opacity: 1; }
        .hero-arrow:hover {
          background: var(--color-accent);
          color: var(--color-primary-contrast);
          transform: translateY(-50%) scale(1.08);
        }
        .hero-arrow:focus-visible {
          outline: 3px solid var(--color-accent);
          outline-offset: 3px;
        }

        .hero-dot { background: var(--color-border); }
        .hero-dot.active { background: var(--color-accent); }
        .hero-dot:focus-visible {
          outline: 3px solid var(--color-accent);
          outline-offset: 3px;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(14px, -10px); }
        }

        .slick-slide { outline: none; }
        .slick-list, .slick-track { height: auto !important; }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
    </div>
  );
};

export default Hero;
import { Link } from "react-router-dom";
import { FaMobileAlt } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
} from "react-icons/fa6";
import { IoHome } from "react-icons/io5";
import { ROUTES } from "../../constants";
import SiteLogo from "../Shared/SiteLogo";

const footerLinks = [
  { title: "Home", link: ROUTES.home },
  { title: "Shop", link: ROUTES.shop },
  { title: "About", link: ROUTES.about },
];

const JoineryDivider = ({ tone = "wood" }) => (
  <svg
    viewBox="0 0 1200 32"
    preserveAspectRatio="none"
    className={`joinery-divider joinery-${tone}`}
    aria-hidden="true"
  >
    <path d="M0,0 L30,32 L60,0 L90,32 L120,0 L150,32 L180,0 L210,32 L240,0 L270,32 L300,0 L330,32 L360,0 L390,32 L420,0 L450,32 L480,0 L510,32 L540,0 L570,32 L600,0 L630,32 L660,0 L690,32 L720,0 L750,32 L780,0 L810,32 L840,0 L870,32 L900,0 L930,32 L960,0 L990,32 L1020,0 L1050,32 L1080,0 L1110,32 L1140,0 L1170,32 L1200,0 L1200,32 L0,32 Z" />
  </svg>
);

const Footer = () => {
  return (
    <footer>
      <div className="w-full">
        <JoineryDivider tone="wood" />

        <div className="site-footer">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <SiteLogo />
              <p className="font-sans-alt footer-tagline">
                Furniture and home decor made to be lived in, built to be
                repaired instead of replaced.
              </p>
              <div className="footer-socials">
                <a href="#" aria-label="Facebook" className="social-icon">
                  <FaFacebook />
                </a>
                <a href="#" aria-label="Instagram" className="social-icon">
                  <FaInstagram />
                </a>
                <a href="#" aria-label="LinkedIn" className="social-icon">
                  <FaLinkedin />
                </a>
              </div>
            </div>

            {/* Explore */}
            <div className="footer-col">
              <h4 className="font-display footer-col-title">Explore</h4>
              <ul className="footer-links">
                {footerLinks.map((link) => (
                  <li key={link.title}>
                    <Link to={link.link} className="footer-link">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit us */}
            <div className="footer-col">
              <h4 className="font-display footer-col-title">Visit Us</h4>
              <div className="footer-contact-item">
                <IoHome className="footer-contact-icon" />
                <span className="font-sans-alt">
                  Casablanca, Morocco
                </span>
              </div>
              <div className="footer-contact-item">
                <FaMobileAlt className="footer-contact-icon" />
                <span className="font-sans-alt">Contact us</span>
              </div>
              <div className="footer-contact-item">
                <FaLocationArrow className="footer-contact-icon" />
                <span className="font-sans-alt">Open daily, 9:00 — 19:00</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="font-sans-alt footer-copy">
              &copy; {new Date().getFullYear()} Maison Elite. All rights
              reserved.
            </div>
            <div className="footer-legal">
              <a href="#" className="footer-legal-link">Privacy</a>
              <span className="footer-legal-dot">·</span>
              <a href="#" className="footer-legal-link">Terms</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;0,700;1,600&family=Manrope:wght@400;500;600;700;800&display=swap');

        .font-display { font-family: 'Fraunces', serif; }
        .font-sans-alt { font-family: 'Manrope', sans-serif; }

        /* ---- joinery divider signature (matches About page) ---- */
        .joinery-divider { width: 100%; height: 18px; display: block; }
        .joinery-wood { color: #c99a52; }
        .joinery-deep { color: #0f172a; }

        .site-footer { background: #080d1a; padding: 48px 28px 20px; }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
         width: 100%;
          margin: 0 auto;
          padding-bottom: 36px;
          border-bottom: 1px solid rgba(244,239,228,0.1);
        }
        @media (min-width: 768px) {
          .footer-grid { grid-template-columns: 1.4fr 1fr 1.2fr; gap: 24px; }
        }

        .footer-brand { display: flex; flex-direction: column; gap: 16px; }
        .footer-tagline { font-size: 14px; line-height: 1.6; color: #9aa5b1; max-width: 320px; }
        .footer-socials { display: flex; gap: 12px; }
        .social-icon {
          width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: rgba(244,239,228,0.08); color: #f4efe4; font-size: 15px; transition: background 0.2s ease;
        }
        .social-icon:hover { background: #2f8f5b; }

        .footer-col-title {
          font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.16em;
          color: #f4efe4; margin-bottom: 18px;
        }
        .footer-links { display: flex; flex-direction: column; gap: 12px; list-style: none; padding: 0; margin: 0; }
        .footer-link { font-size: 14px; color: #9aa5b1; text-decoration: none; transition: color 0.2s ease; }
        .footer-link:hover { color: #2f8f5b; }

        .footer-contact-item { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 14px; font-size: 14px; color: #9aa5b1; }
        .footer-contact-icon { color: #2f8f5b; font-size: 16px; margin-top: 2px; flex-shrink: 0; }

        .footer-bottom {
          width: 100%; margin: 0 auto; padding-top: 20px;
          display: flex; flex-direction: column; gap: 10px; align-items: center; text-align: center;
        }
        @media (min-width: 640px) {
          .footer-bottom { flex-direction: row; justify-content: space-between; text-align: left; }
        }
        .footer-copy { font-size: 13px; color: #7c8794; }
        .footer-legal { display: flex; align-items: center; gap: 8px; font-size: 13px; }
        .footer-legal-link { color: #7c8794; text-decoration: none; }
        .footer-legal-link:hover { color: #2f8f5b; }
        .footer-legal-dot { color: #4b5563; }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
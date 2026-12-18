import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;

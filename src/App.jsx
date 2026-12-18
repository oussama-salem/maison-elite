import { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Hero from "./components/Hero/Hero";
import Category from "./components/Category/Category";
import Category2 from "./components/Category/Category2";
import Services from "./components/Services/Services";
import Banner from "./components/Banner/Banner";
import Banner2 from "./components/Banner/Banner2";
import Products from "./components/Products/Products";
import Popup from "./components/Popup/Popup";
import PageLayout from "./components/Layout/PageLayout";
import ScrollToTop from "./components/ScrollToTop";
import ShopPage from "./components/Shop/ShopPage";
import ShoppingCartProvider from "./components/Shop/context/ShoppingCartContext";
import AboutPage from "./components/AboutPage";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import NotFound from "./pages/NotFound";
import { ROUTES } from "./constants";

const bannerData = {
  discount: "-15%",
  title: "Offre chambre",
  date: "Selection valid this week",
  title2: "Literie et decoration douce",
  title3: "Donnez du calme a votre chambre",
  title4:
    "Choisissez des pieces pratiques et elegantes pour rendre vos soirees plus confortables.",
};

const bannerData2 = {
  discount: "-20%",
  title: "Cuisine simple",
  date: "Fast delivery subject to availability",
  title2: "Appareils utiles au quotidien",
  title3: "Cuisinez mieux, plus vite",
  title4:
    "Des appareils fiables pour preparer les repas de famille sans compliquer votre routine.",
};

const HomePage = () => (
  <>
  <Category />
    <Hero />
    <Category2 />
    <Services />
    <Banner data={bannerData} />
    <Products />
    <Banner2 data={bannerData2} />
  </>
);

const App = () => {
  const [orderPopup, setOrderPopup] = useState(false);
  const handleOrderPopup = () => setOrderPopup((isOpen) => !isOpen);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      offset: 100,
      once: true,
    });
    AOS.refresh();
  }, []);

  const withLayout = (element) => (
    <PageLayout onContactClick={handleOrderPopup}>{element}</PageLayout>
  );

  return (
    <Router>
      <ShoppingCartProvider>
        <ScrollToTop />
        <Routes>
          <Route path={ROUTES.home} element={withLayout(<HomePage />)} />
          <Route path={ROUTES.shop} element={withLayout(<ShopPage />)} />
          <Route path={ROUTES.cart} element={withLayout(<CartPage />)} />
          <Route path={ROUTES.about} element={withLayout(<AboutPage />)} />
          <Route path={`${ROUTES.product}/:id`} element={withLayout(<ProductDetail />)} />
          <Route path="*" element={withLayout(<NotFound />)} />
        </Routes>
        <Popup orderPopup={orderPopup} handleOrderPopup={handleOrderPopup} />
      </ShoppingCartProvider>
    </Router>
  );
};

export default App;

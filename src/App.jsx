import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Facilities from "./components/Facilities";
import Leadership from "./components/Leadership";
import Gallery from "./components/Gallery";
import NotificationPopup from "./components/NotificationPopup";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <NotificationPopup />

      <Navbar />
      <Hero />
      <About />
      <Facilities />
      <Leadership />
      <Gallery />
      <Contact />
      <Footer />

      {/* More sections will be added here */}
    </>
  );
};

export default App;

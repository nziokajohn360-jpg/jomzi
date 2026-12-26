import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ContactForm from "./components/ContactForm";
import About from "./components/About";
import Products from "./components/Products";
import Cta from "./components/Cta";
import Pricing from "./components/Pricing";
import { Routes, Route } from "react-router-dom";
import PricingPage from "./components/PricingPage";
import './App.css'

function HomePage() {
  return (
    <>

      <Navbar brandName="JOMZI" tagLine="Technology that moves businesses forward." />

      <Hero />

      <Services />

      <About />

      <Products />

      <Pricing />

      <Cta />

      <ContactForm />

    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pricing" element={<PricingPage />} />
    </Routes>
  );
}

export default App;

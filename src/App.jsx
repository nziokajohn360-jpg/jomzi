import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ProductStatus from "./components/ProductStatus";
import ContactForm from "./components/ContactForm";
import About from "./components/About";
import Products from "./components/Products";
import Cta from "./components/Cta";
import './App.css'

function App() {

 return (
    <div>

      <Navbar brandName="JOMZI" tagLine="Technology that moves businesses forward."/>

      <Hero />

      <Services />

      <About />

      <Products />

      <Cta />

      <ContactForm />

    </div>
  );

}

export default App

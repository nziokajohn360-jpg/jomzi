import WebsitePricing from "./WebsitePricing";

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-container">
        <span>OUR PRICING</span>

        <h2>Solutions for every stage of growth.</h2>

        <p>
          Whether you're starting with a simple website or building
          a complex software solution, we have options to help you
          move forward.
        </p>

        <WebsitePricing />

        <div className="other-solutions">
          <h3>Looking for something more?</h3>

          <p>
            We also develop e-commerce platforms and custom software
            solutions tailored to your business.
          </p>

          <a href="/pricing">Explore all pricing →</a>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
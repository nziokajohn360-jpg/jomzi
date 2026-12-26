import WebsitePricing from "./WebsitePricing";
import EcommercePricing from "./EcommercePricing";
import SoftwarePricing from "./SoftwarePricing";
import MaintenancePricing from "./MaintenancePricing";

function PricingPage() {
  return (
    <section className="pricing-section">
      <div className="pricing-container">

        <span>JOMZI / INVESTMENT</span>

        <h1>Pricing built around your needs.</h1>

        <p>
          Explore our pricing for website development,
          e-commerce solutions, custom software and
          ongoing technical support.
        </p>

        <WebsitePricing />

        <EcommercePricing />

        <SoftwarePricing />

        <MaintenancePricing />

      </div>
    </section>
  );
}

export default PricingPage;
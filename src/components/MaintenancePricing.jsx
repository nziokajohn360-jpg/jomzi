function MaintenancePricing() {
  const maintenancePlans = [
    {
      name: "Essential Care",
      price: "KSh 3,000",
      description: "Basic maintenance for small websites.",
      features: [
        "Website health monitoring",
        "Security updates",
        "Minor content updates",
        "Up to 30 minutes of support",
      ],
    },
    {
      name: "Business Care",
      price: "KSh 7,500",
      description: "Ongoing support for growing businesses.",
      features: [
        "Everything in Essential Care",
        "Regular website updates",
        "Performance monitoring",
        "Up to 2 hours of support",
        "Priority support",
      ],
    },
    {
      name: "Priority Care",
      price: "KSh 15,000",
      description: "Dedicated maintenance for business-critical websites.",
      features: [
        "Everything in Business Care",
        "Advanced monitoring",
        "Priority issue handling",
        "Up to 5 hours of support",
        "Monthly maintenance report",
      ],
    },
  ];

  return (
    <section className="maintenance-pricing">
      <div className="maintenance-heading">
        <span>04 / MAINTENANCE & SUPPORT</span>

        <h2>Reliable support beyond launch.</h2>

        <p>
          Keep your website secure, updated and performing
          with ongoing maintenance and technical support.
        </p>
      </div>

      <div className="pricing-grid">
        {maintenancePlans.map((plan) => (
          <div className="pricing-card" key={plan.name}>
            <h3>{plan.name}</h3>

            <h4>{plan.price}</h4>

            <span>/ month</span>

            <p>{plan.description}</p>

            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <a href="#contact">Choose Plan</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MaintenancePricing;
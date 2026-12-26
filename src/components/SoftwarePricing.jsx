function SoftwarePricing() {
  const softwareServices = [
        {
            name: "Custom Web Applications",
            price: "From KSh 100,000",
            description: "Web-based platforms designed around your business operations.",
        },
        {
            name: "Business Management Systems",
            price: "From KSh 150,000",
            description: "Systems that help businesses manage their daily operations.",
        },
        {
            name: "POS & Inventory Systems",
            price: "From KSh 120,000",
            description: "Manage sales, stock, branches and business performance.",
        },
        {
            name: "CRM Development",
            price: "From KSh 150,000",
            description: "Manage customer relationships, leads and sales processes.",
        },
        {
            name: "Booking & Reservation Systems",
            price: "From KSh 100,000",
            description: "Manage appointments, reservations and scheduling.",
        },
        {
            name: "SaaS Platform Development",
            price: "From KSh 250,000",
            description: "Build scalable software products with subscription-based access.",
        },
    ];


  return (
    <section className="software-pricing">
      <div className="software-heading">
        <span>03 / CUSTOM SOFTWARE DEVELOPMENT</span>

        <h2>Software engineered around your business.</h2>

        <p>
          We build tailored software solutions that solve operational
          challenges and help businesses work smarter.
        </p>
      </div>

      <div className="software-grid">
        {softwareServices.map((service) => (
          <div className="software-card" key={service.name}>
            <h3>{service.name}</h3>

            <h4>{service.price}</h4>

            <p>{service.description}</p>

            <a href="#contact">Discuss your project →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SoftwarePricing;
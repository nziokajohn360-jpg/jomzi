function EcommercePricing() {
    const ecommercePackages = [
        {
            name: "Starter Commerce",
            price: "KSh 65,000+",
            description: "A professional online store for small retailers ready to sell online.",
            features: [
            "Product catalogue and categories",
            "Shopping cart",
            "Checkout functionality",
            "Order management",
            "Mobile-responsive design",
            "WhatsApp integration",
            "Basic SEO setup",
            "Website deployment",
            ],
        },
        {
            name: "Business Commerce",
            price: "KSh 120,000+",
            description: "Advanced e-commerce functionality for growing businesses.",
            features: [
            "Everything in Starter Commerce",
            "Inventory management",
            "Customer accounts",
            "Payment integration",
            "Order status tracking",
            "Discounts and coupons",
            "Sales dashboard",
            "Product filters and analytics",
            ],
        },
        {
            name: "Advanced Commerce",
            price: "KSh 200,000+",
            description: "Custom e-commerce platforms for businesses with complex requirements.",
            features: [
            "Advanced inventory management",
            "Multiple user roles",
            "Advanced reporting",
            "Delivery and fulfilment integrations",
            "Custom business workflows",
            "Third-party integrations",
            "Custom functionality",
            ],
        },
    ];

  return (
    <section className="ecommerce-pricing">
      <div className="ecommerce-heading">
        <span>02 / E-COMMERCE DEVELOPMENT</span>

        <h2>Turn your business into an online store.</h2>

        <p>
          E-commerce solutions designed to help businesses sell,
          manage orders and grow online.
        </p>
      </div>

      <div className="pricing-grid">
        {ecommercePackages.map((item) => (
          <div className="pricing-card" key={item.name}>
            <h3>{item.name}</h3>

            <h4>{item.price}</h4>

            <p>{item.description}</p>

            <ul>
              {item.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <a href="#contact">Get Started</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EcommercePricing;
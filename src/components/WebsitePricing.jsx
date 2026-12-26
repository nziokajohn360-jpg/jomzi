function WebsitePricing() {
  const websitePackages = [
    {
      name: "Personal & Landing Page",
      price: "KSh 10,000",
      description: "Perfect for individuals, portfolios and simple landing pages.",
      features: [
        "Single-page static website",
        "Mobile-responsive design",
        "About and services sections",
        "WhatsApp contact button",
        "Social media links",
        "Basic SEO setup",
        "Website deployment",
        "1 revision round",
      ],
    },
    {
      name: "Business Website",
      price: "KSh 25,000+",
      description: "A professional website to establish and grow your business online.",
      features: [
        "Up to 5 website pages",
        "Custom responsive design",
        "Home, About, Services and Contact pages",
        "Functional contact/inquiry form",
        "WhatsApp and social media integration",
        "Basic SEO setup",
        "Google Analytics integration",
        "Website deployment",
        "2 revision rounds",
      ],
    },
    {
      name: "Business Plus",
      price: "KSh 45,000+",
      description: "Advanced websites with more pages and business functionality.",
      recommended: true,
      features: [
        "Up to 10 website pages",
        "Custom UI and branding",
        "Blog or news functionality",
        "Advanced forms",
        "Content management system (CMS)",
        "SEO and performance optimisation",
        "Analytics integration",
        "Third-party integrations",
        "Website deployment",
        "3 revision rounds",
      ],
    },
    {
      name: "Corporate Website",
      price: "KSh 85,000+",
      description: "Tailored digital experiences for established organisations.",
      features: [
        "Custom website architecture",
        "Multiple pages and content sections",
        "Advanced content management system",
        "Custom forms and integrations",
        "Advanced SEO optimisation",
        "Performance optimisation",
        "Security implementation",
        "Analytics and reporting",
        "Testing and deployment",
        "3 revision rounds",
      ],
    },
  ];

  return (
    <div className="website-pricing">
      <div className="pricing-grid">
        {websitePackages.map((item) => (
          <div className="pricing-card" key={item.name}>
            {item.recommended && (
              <span className="recommended-badge">
                RECOMMENDED
              </span>
            )}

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
    </div>
  );
}

export default WebsitePricing;
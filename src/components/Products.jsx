function Products() {

    const products = [
        {
            name: "AvantaDrive",
            category: "Automotive Marketplace",
            description: "A vehicle marketplace connecting car buyers, sellers, dealers and brokers across Kenya.",
            status: "Live",
            image: `${import.meta.env.BASE_URL}images/avantadrive-homepage.png`,
            link: "https://avantadrive.com",
            features: [
                "Vehicle Listings",
                "Dealer Storefronts",
                "Seller Profiles"
            ]
        }
    ];

    return (
        <section className="products-section" id="products">

            <div className="products-container">

                <div className="products-header">
                    <span>OUR PRODUCTS</span>

                    <h2>
                        Technology designed to make a difference.
                    </h2>

                    <p>
                        We build digital products that address
                        real-world challenges and create
                        meaningful opportunities.
                    </p>
                </div>

                <div className="products-grid">

                    {products.map((product) => (
                        <div className="product-card" key={product.name}>

                            <div className="product-image">
                                <img
                                    src={product.image}
                                    alt={`${product.name} platform preview`}
                                />
                            </div>

                            <div className="product-details">

                                <div className="product-card-header">
                                    <div>
                                        <span className="product-category">
                                            {product.category}
                                        </span>

                                        <h3>{product.name}</h3>
                                    </div>

                                    <span className="product-status">
                                        {product.status}
                                    </span>
                                </div>

                                <p>{product.description}</p>

                                <div className="product-features">
                                    {product.features.map((feature) => (
                                        <span key={feature}>
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={product.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Explore product →
                                </a>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Products;
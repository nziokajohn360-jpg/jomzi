function Services(){

    const services = [
        {
            title: "Custom Software Development",
            description: "Tailored software solutions designed around your business needs."
        },
        {
            title: "Web Applications",
            description: "Modern web applications that improve how businesses operate."
        },
        {
            title: "E-commerce Solutions",
            description: "Scalable online stores that help businesses sell and grow."
        }
    ];

    return(
        <section className="services-section" id="services">
            <div className="services-header">

                <span>WHAT WE DO</span>
                <h2>Technology solutions built around your needs.</h2>
                <p>
                    We help businesses turn ideas into practical digital solutions.
                </p>

            </div>

            <div className="services-grid">

                {services.map((service) => (

                    <div className="service-card" key={service.title}>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>

                ))}

            </div>

        </section>
    )
}

export default Services;
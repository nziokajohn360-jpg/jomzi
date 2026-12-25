const About = () => {

    const purposeDetails = [
        {
            title:"03 / OUR MISSION",
            subTitle:"Simplify. Create. Empower.",
            description:"Our mission is to engineer technology solutions that simplify operations, solve meaningful problems, create opportunities and empower businesses to grow."
        },
        {
            title:"04 / OUR VISION",
            subTitle:"A smarter digital future.",
            description:"Our vision is to build a future where practical, accessible and innovative technology enables businesses and individuals to achieve more."
        }
    ]

    const coreValues =[
        {
            title:"Innovation",
            description:"Thinking beyond conventional solutions."
        },
        {
            title:"Reliability",
            description:"Building dependable technology."
        },
        {
            title:"Impact",
            description:"Creating solutions that matter."
        },
    ]

    return (
        <section className="about-section" id="about">
            <div className="about-container">

                <div className="about-intro">
                <span>01 / ABOUT JOMZI</span>

                <h2>
                    Technology should move
                    businesses forward.
                </h2>

                <p>
                    We believe technology should do more than solve
                    today's problems. It should create opportunities
                    for tomorrow.
                </p>

                </div>

            </div>

            <div className="about-story">

                <div className="story-heading">
                    <span>02 / OUR STORY</span>

                    <h3>Built around solving real problems.</h3>
                </div>

                <div className="story-content">
                    <p>
                        At JOMZI, we believe technology is most valuable
                        when it solves meaningful problems. We started
                        with a simple idea: businesses and individuals
                        deserve access to practical, reliable and
                        thoughtfully built technology.
                    </p>

                    <p>
                        Our approach goes beyond writing code. We focus
                        on understanding challenges, identifying
                        opportunities and developing solutions that make
                        everyday operations simpler, create new
                        possibilities and support long-term growth.
                    </p>

                    <p>
                        We see every project as an opportunity to turn
                        an idea into something useful.
                    </p>
                </div>

            </div>

            <div className="about-purpose">

                    {purposeDetails.map((detail) => (
                        <div className="purpose-card" key={detail.title}>
                            <span>{detail.title}</span>
                            <h3>{detail.subTitle}</h3>
                            <p>{detail.description}</p>
                        </div>
                    ))}

            </div>

            <div className="about-values">

                <div className="values-header">
                    <span>05 / OUR VALUES</span>
                    <h3>What guides everything we build.</h3>
                </div>

                <div className="values-grid">

                    {coreValues.map((value) => (
                        <div className="value-card" key={value.title}>
                            <h4>{value.title}</h4>
                            <p>{value.description}</p>
                        </div>
                    ))}

                </div>
            </div>

        </section>

    );

}

export default About;
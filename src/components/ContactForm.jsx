import { useState } from "react";

function ContactForm(){
    const [name, setName] = useState("");
    const [email,setEmail] = useState("");
    const [message,setMessage] = useState("");
    const [formError,setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("")

     function handleSubmit(event) {

        event.preventDefault();

        if (name.trim() === "" || email.trim() === "" || message.trim() === ""){
            
                setFormError("Please Fill all the fields!");

                setTimeout(() => {
                    setFormError('');
                },2000)
            
            return
        }


        const formData = {name, email, message};

        if(formData){
            setSuccessMessage("Message submitted successfully");

            setTimeout(() => {
                setSuccessMessage("");
            },3000);

            setName("");
            setEmail("");
            setMessage("");

        }

        console.log(formData)

     }

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">

                <div className="contact-header">

                    <span>GET IN TOUCH</span>
                    <h2>Let's build something meaningful.</h2>
                    <p>
                        Have a project in mind? Tell us what you're looking to build
                        and let's discuss how we can help.
                    </p>

                </div>

                <form className="contact-form" onSubmit={handleSubmit}>

                    <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your Name"
                    />

                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Your Email"
                    />

                    <textarea
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Tell us about your project"
                        rows="6"
                    />

                    {formError && (
                        <p className="form-error">{formError}</p>
                    )}

                    <button type="submit">Send Message</button>

                </form>

            </div>

            {successMessage && (
                <p className="success-message">{successMessage}</p>
            )}

        </section>
);

}

export default ContactForm;
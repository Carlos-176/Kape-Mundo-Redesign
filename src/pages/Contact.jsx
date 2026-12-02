function Contact() {
    return (
        <main className="container py-4 py-lg-5">
            <h1 className="text-center fw-bold mb-5">Contact Us</h1>

            <div className="row g-4">
                <div className="col-lg-6">
                    <h2>Get in Touch</h2>
                    <p>Angeles City, Pampanga, Philippines</p>
                    <p>Email: info@kapemundo.com</p>
                    <p>Website: kapemundo.com</p>
                </div>

                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4">
                        <h2 className="mb-4">Send a Message</h2>

                        <form onSubmit={(e) => {
                            e.preventDefault()
                            alert('Demo only. No message was sent.')
                        }}>
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" className="form-control mb-3" required />

                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" className="form-control mb-3" required />

                            <label htmlFor="message">Message</label>
                            <textarea id="message" className="form-control mb-3" rows="5" required />

                            <button type="submit" className="btn btn-dark w-100">
                                Send Message
                            </button>

                            <p className="small text-muted mt-3 mb-0">
                                Demonstration form only.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Contact
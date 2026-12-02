import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import services from '../data/services.js'
import serviceImage from '../assets/images/coffee-service.png'

function Services() {
    return (
        <main>
            <section className="container py-4 py-lg-5">
                <h1 className="display-4 fw-bold text-center mb-3">
                    Our Coffee Services
                </h1>

                <p className="text-center mb-4">
                    Discover what Kape Mundo has to offer.
                </p>

                <img
                    src={serviceImage}
                    alt="Coffee preparation"
                    className="img-fluid rounded-4 w-100 mb-5"
                />

                <div className="row g-4">
                    {services.map((service) => (
                        <div className="col-md-4" key={service.id}>
                            <ServiceCard
                                name={service.name}
                                description={service.description}
                            />
                        </div>
                    ))}
                </div>

                <div className="text-center mt-5">
                    <h2>Interested in Our Services?</h2>
                    <p>Contact us to learn more about our coffee services.</p>

                    <Link to="/contact" className="btn btn-dark px-4">
                        Contact Us
                    </Link>
                </div>
            </section>
        </main>
    )
}

export default Services
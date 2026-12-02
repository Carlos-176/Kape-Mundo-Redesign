import { Link } from 'react-router-dom'
import heroImage from '../assets/images/coffee-hero.png'
import farmImage from '../assets/images/coffee-farm.png'
import serviceImage from '../assets/images/coffee-service.png'
import foundersImage from '../assets/images/founders.png'

function Home() {
    return (
        <main>
            <section className="container py-4 py-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <h5>100% Philippine Coffee</h5>
                        <h1 className="display-5 fw-bold">
                            Discover Philippine Coffee
                        </h1>
                        <p className="lead">
                            Locally grown and carefully roasted coffee.
                        </p>
                        <Link to="/products" className="btn btn-dark px-4 py-3">
                            Shop Coffee
                        </Link> 
                    </div>

                    <div className="col-lg-6 text-center text-lg-start">
                        <img
                            src={heroImage}
                            alt="Cup of Philippine coffee"
                            className="img-fluid rounded-4"
                        />
                    </div>
                </div>
            </section>

            <section className="container py-4 py-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <img
                            src={farmImage}
                            alt="Coffee farm"
                            className="img-fluid rounded-4"
                        />
                    </div>

                    <div className="col-lg-6">
                        <h2 className="display-6 fw-bold">About Kape Mundo</h2>
                        <p>
                            Kape Mundo is a coffee brand based in Angeles City,
                            Pampanga, specializing in 100% Philippine-grown coffee.
                            The company supports local farmers and promotes
                            sustainable farming while providing high-quality,
                            locally roasted coffee.
                        </p>
                        <Link to="/about" className="btn btn-dark">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            <section className="container py-4 py-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <h2 className="display-6 fw-bold">Our Coffee Services</h2>
                        <p>
                            We offer specialty and premium Philippine coffee,
                            custom coffee blends, and coffee roasting services.
                        </p>
                        <Link to="/services" className="btn btn-dark">
                            View Services
                        </Link>
                    </div>

                    <div className="col-lg-6">
                        <img
                            src={serviceImage}
                            alt="Coffee preparation"
                            className="img-fluid rounded-4"
                        />
                    </div>
                </div>
            </section>

            <section className="container py-4 py-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <img
                            src={foundersImage}
                            alt="Kape Mundo founders"
                            className="img-fluid rounded-4"
                        />
                    </div>

                    <div className="col-lg-6">
                        <h2 className="display-6 fw-bold">Meet Our Founders</h2>
                        <h4>Roy Hill and Jon Marshall</h4>
                        <p>
                            After working in the technology industry, Roy Hill and Jon
                            Marshall decided to pursue their passion for Philippine coffee.
                            Their goal is to share the quality of locally grown coffee
                            while supporting Filipino farmers.
                        </p>
                        <Link to="/about" className="btn btn-dark">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Home
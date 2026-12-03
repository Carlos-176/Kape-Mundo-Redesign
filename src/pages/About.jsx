import farmImage from '../assets/images/coffee-farm.png'
import foundersImage from '../assets/images/founders.png'

function About() {
    return (
        <main>
            <section className="container py-4 py-lg-5">
                <h1 className="display-4 fw-bold text-center mb-5">
                    About Kape Mundo
                </h1>

                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <img
                            src={farmImage}
                            alt="Coffee farm"
                            className="img-fluid rounded-4"
                        />
                    </div>

                    <div className="col-lg-6">
                        <h2 className="fw-bold">Our Story</h2>
                        <p>
                            Kape Mundo is a coffee brand based in Angeles City,
                            Pampanga, specializing in 100% Philippine-grown coffee.
                            The company supports local farmers and promotes
                            sustainable farming while providing high-quality,
                            locally roasted coffee.
                        </p>
                    </div>
                </div>
            </section>

            <section className="container py-4 py-lg-5">
                <h2 className="text-center fw-bold mb-4">Our Values</h2>

                <div className="row g-4 text-center">
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                <h4>Local Farmers</h4>
                                <p>Supporting Filipino coffee growers.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                <h4>Sustainability</h4>
                                <p>Promoting responsible coffee farming.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <div className="card-body p-4">
                                <h4>Quality Coffee</h4>
                                <p>Providing locally grown and roasted coffee.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container py-4 py-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <h2 className="fw-bold">Our Founders</h2>
                        <h4>Roy Hill and Jon Marshall</h4>
                        <p>
                            After working in the technology industry, Roy Hill and Jon
                            Marshall decided to pursue their passion for Philippine coffee.
                            Their goal is to share the quality of locally grown coffee
                            while supporting Filipino farmers.
                        </p>
                    </div>

                    <div className="col-lg-6">
                        <img
                            src={foundersImage}
                            alt="Kape Mundo founders"
                            className="img-fluid rounded-4"
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}

export default About
import ProductCard from '../components/ProductCard'
import products from '../data/products.js'

function Products() {
    return (
        <main>
            <section className="container py-4 py-lg-5">
                <h1 className="display-4 fw-bold text-center mb-3">
                    Shop Coffee
                </h1>

                <p className="text-center mb-5">
                    Explore our selection of Philippine coffee.
                </p>

                <div className="row g-4">
                    {products.map((product) => (
                        <div className="col-md-4" key={product.id}>
                            <ProductCard
                                name={product.name}
                                description={product.description}
                                price={product.price}
                                weight={product.weight}
                                roastLevel={product.roastLevel}
                                image={product.image}
                            />
                        </div>
                    ))}
                </div>

                <p className="text-center text-muted mt-4">
                    Sample products and prices for demonstration purposes.
                </p>
            </section>
        </main>
    )
}

export default Products
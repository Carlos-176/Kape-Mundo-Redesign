
function ProductCard({ name, description, price, weight, roastLevel, image }) {
    return (
        <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
            <img src={image} alt={name} className="card-img-top" />

            <div className="card-body p-4">
                <h3 className="h4 fw-bold">{name}</h3>
                <p>{description}</p>
                <p className="text-muted">{roastLevel} | {weight}</p>
                <h4 className="fw-bold">₱{price}</h4>
            </div>
        </div>
    )
}

export default ProductCard
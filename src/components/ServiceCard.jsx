function ServiceCard({ name, description }) {
    return (
        <div className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
                <h3 className="h4 fw-bold">{name}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default ServiceCard
import "./Card.css"

export default function Card({title, description, priceOld, priceNew, imgSrc}) {
    return (
            <div className="card">
                <h2>{title}</h2>
                <img src={imgSrc} alt="hero" className="card--image" />
                <p>{description}</p>
                <div className="card-price">
                    <span className="price-old">{priceOld}</span>
                    <span className="price-new">{priceNew}</span>
                </div>
            </div>
    )
}
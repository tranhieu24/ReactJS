import "./ProductCard.css";

export default function ProductCard({ image, name, price }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />

      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">
          {price.toLocaleString()}
        </p>

        <button className="add-btn">Add to cart</button>
      </div>
    </div>
  );
}

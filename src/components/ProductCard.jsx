import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title.slice(0, 20)}...</h3>

      <p>${product.price}</p>

      <div className="buttons">
        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>

        <Link to={`/product/${product.id}`}>Details</Link>
      </div>
    </div>
  );
}

export default ProductCard;

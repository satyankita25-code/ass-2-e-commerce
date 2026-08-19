import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { cart, dispatch } = useCart();

  const isInCart = cart.some(
    (item) => item.id === product.id
  );

  const handleAddToCart = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  const handleRemove = (e) => {
    e.preventDefault();

    dispatch({
      type: "REMOVE_FROM_CART",
      payload: product.id,
    });
  };

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-link"
      >
        <img
          src={product.image}
          alt={product.title}
        />

        <h3>{product.title}</h3>

        <p>
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <p>⭐ {product.rating.rate}</p>
      </Link>

      {isInCart ? (
        <button onClick={handleRemove}>
          Remove from Cart
        </button>
      ) : (
        <button onClick={handleAddToCart}>
          Add to Cart
        </button>
      )}
    </article>
  );
};

export default ProductCard;
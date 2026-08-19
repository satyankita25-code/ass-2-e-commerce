import useFetch from "../Hooks/useFetch";
import ProductList from "../components/ProductList";

const Home = () => {
  const {
    data: products,
    loading,
    error,
  } = useFetch("https://fakestoreapi.com/products");

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Products</h1>

      <ProductList products={products} />
    </div>
  );
};

export default Home;
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(null);
  const navigate = useNavigate();
  const getProduct = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4001/products/${productId}`
      );
      setProduct(response.data.data);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [productId]);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  if (isError) {
    return <h1>Error: {isError.message}</h1>;
  }
  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
      <h2>Product name: {product.name}</h2>
      <h3>Product price: {product.price}</h3>
      <p>Product description: {product.description}</p>
      </div>
      <button onClick={() => navigate("/")}>
       Back to Home
       </button>
    </div>
  );
}

export default ViewProductPage;

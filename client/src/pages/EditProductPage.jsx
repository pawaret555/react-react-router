import EditProductForm from "../components/EditProductForm";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EditProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(null);
  const navigate = useNavigate();

  const getProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:4001/products/${productId}`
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
    return <h1>Request failed</h1>;
  }

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm product={product} />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;

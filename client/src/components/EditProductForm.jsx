
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditProductForm({ product }) {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [updatedProduct, setUpdatedProduct] = useState({
    name: product.name,
    image: product.image,
    price: product.price,
    description: product.description,
  });

  // จัดการการเปลี่ยนแปลงข้อมูลใน Input
  const handleChange = (event) => {
    setUpdatedProduct({
      ...updatedProduct,
      [event.target.name]: event.target.value,
    });
  };

  // ส่งข้อมูลที่แก้ไขไปยัง Server
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.put(
        `http://localhost:4001/products/${productId}`,
        updatedProduct
      );

      navigate("/");
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>

      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={updatedProduct.name}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={updatedProduct.image}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="input-container">
        <label>
          Price
          name="price"
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={updatedProduct.price}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={updatedProduct.description}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;

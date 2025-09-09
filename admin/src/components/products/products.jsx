import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "../modal/modal.jsx";
import AddProduct from "./addPRoduct.jsx";

export default function Products() {
  const [getProducts, setGetProducts] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [addProduct, setAddProduct] = useState(false);

  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    stock: "",
    price: ""
  });
  const API_BASE_URL = "https://pos-sys-backend.vercel.app";

  // fetch products
  useEffect(() => {
    async function getProduct() {
     try {
        const token = localStorage.getItem("token"); 
        const response = await axios.get(`${API_BASE_URL}/api/customer/getproducts`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Received products:", response.data);
        setGetProducts(response.data);
      } catch (err) {
        console.error("Error fetching products:", err.response?.data || err.message);
      }
    }
    getProduct();
  }, []);

  // delete product
  async function deleteProduct(id) {
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/api/admin/delete/${id}`
      );
      console.log(response.data);
      setGetProducts(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  async function updateProduct(id) {
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/api/admin/update/${id}`,
        formData
      );
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  }


  // form change
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  // enter edit mode
  function handleEdit(product) {
    setEditId(product.id);
    setFormData({
      name: product.name,
      stock: product.stock,
      price: product.price
    });
  }

  // exit edit mode + update state
  function handleDone(id) {
    setGetProducts(prev =>
      prev.map(p =>
        p.id === editId ? { ...p, ...formData } : p
      )
    );
    setEditId(null);
    updateProduct(id)
  }

  return (
    <div className="p-4 bg-gray-100 h-screen w-[95%] flex flex-col">
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Product</h2>
        <button onClick={()=> setAddProduct(true)} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
          + Add Product
        </button>
      </header>
      { addProduct &&  <AddProduct setAddProduct={setAddProduct} />}
      <Modal
        openModal={openModal}
        setGetProducts={setGetProducts}
        setOpenModal={setOpenModal}
        setProductToDelete={setProductToDelete}
        productToDelete={productToDelete}
        deleteProduct={deleteProduct}
      />

      <div className="flex-1 overflow-y-auto bg-white shadow-md rounded-lg">
        <div className="grid grid-cols-5 font-bold bg-gray-200 p-3">
          <div>Product</div>
          <div>Status</div>
          <div>ID</div>
          <div>Price</div>
          <div>Action</div>
        </div>

        {getProducts.map(product => (
          <div
            key={product.id}
            className="grid grid-cols-5 items-center border-b p-3 hover:bg-gray-50 transition"
          >
            {/* NAME */}
            <div className="flex items-center space-x-2">
              <img
                src={product.images}
                alt={product.name}
                className="w-12 h-12 rounded"
              />
              {editId === product.id ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border p-1 rounded w-24"
                />
              ) : (
                <span>{product.name}</span>
              )}
            </div>

            {/* STOCK */}
            <div>
              {editId === product.id ? (
                <input
                  type="text"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="border p-1 rounded w-20"
                />
              ) : (
                <span className="text-green-600">{product.stock}</span>
              )}
            </div>

            {/* ID */}
            <div className="text-gray-600">{product.id}</div>

            {/* PRICE */}
            <div>
              {editId === product.id ? (
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="border p-1 rounded w-20"
                />
              ) : (
                <span>${product.price}</span>
              )}
            </div>

            {/* ACTION */}
            <div className="flex space-x-3">
              {editId === product.id ? (
                <button
                  onClick={()=> handleDone(product.id)}
                  className="bg-green-700 rounded cursor-pointer px-4 py-2 text-white font-medium"
                >
                  DONE
                </button>
              ) : (
                <button
                  onClick={() => handleEdit(product)}
                  className="bg-blue-600 rounded cursor-pointer px-4 py-2 text-white font-medium"
                >
                  EDIT
                </button>
              )}

              <button
                onClick={() => {
                  setOpenModal(true);
                  setProductToDelete(product.id);
                }}
                className="bg-red-700 rounded cursor-pointer px-4 py-2 text-white font-medium"
              >
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

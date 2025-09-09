  import { useState } from "react"
  import axios from 'axios'


  export default function AddProduct({setAddProduct}) {

    const [imageFile, setImageFile] = useState(null);
    const file = imageFile ? URL.createObjectURL(imageFile) : null;
    const [formData, setFormData] = useState({
      name: '',
      category: '',
      type: '',
      price: '',
      status: '',
      image: null
    }); 


    function handleChange(e) {
      const {name, value} = e.target;
      setFormData(prev=> ({...prev, [name]: value}))
    }

    function handleFileChange(e) {
    const file = e.target.files[0];
    setImageFile(file);
    setFormData((prev) => ({ ...prev, image: file }));
  }

  async function newProduct() {
    try {
      const data = new FormData()
      data.append('name', formData.name)
      data.append("category", formData.category)
      data.append("type", formData.type)
      data.append("price", formData.price)
      data.append("status", formData.status)
      if (imageFile) {
        data.append("image", imageFile)
      }

      const response = await axios.post('http://localhost:3000/api/admin/addproduct', data, {
        headers: {"Content-Type": "multipart/form-data"},
      })

      console.log("Saved product:", response.data);
      setAddProduct(false);
    } catch (error) {
      console.error("Error saving product:", error)
    }

  }

      return (
          <>
          <div className="max-w-md h-full mx-auto p-6 bg-white shadow-md rounded-lg">
            <div className="flex items-center mb-3">
              <button className="text-orange-500 mr-2">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-7H6v-2h3V6h2v3h3v2h-3v3h-2v-3z" clipRule="evenodd" />
                </svg>
              </button>
              <h2 className="text-xl font-semibold">Add Product</h2>
            </div>
            <div className="flex justify-center mb-6">
              <label style={{ backgroundImage: imageFile ? `url(${file})` : "none" }} className="w-[80%] h-32 bg-center bg-cover bg-gray-200 flex items-center justify-center rounded-lg cursor-pointer">
                  <span className="text-gray-600">Upload</span>
                  <input 
                      type="file" 
                      accept=".jpg,image/jpeg"
                      onChange={handleFileChange}
                      className="hidden"
                  />
              </label>
            </div>
            <label className="mb-4 text-center">Upload Image</label>
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">Product Name:</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 p-2 w-full border rounded-lg" placeholder="Enter Product Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Category:</label>
                <input type="text" maxLength={1} required name="category" value={formData.category} onChange={handleChange} className="mt-1 p-2 w-full border rounded-lg" placeholder="Enter Category" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type:</label>
                <select required name="type" onChange={handleChange} className="mt-1 p-2 w-full border rounded-lg" value={formData.type}>
                  <option>Select Type</option>
                  <option value='Desserts'>Desserts</option>
                  <option value='Drinks'>Drinks</option>
                  <option value='Main Course'>Main Course</option>
                  <option value='Starters'>Starters</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Price:</label>
                <input type="number" required name="price" value={formData.price} onChange={handleChange} className="mt-1 p-2 w-full border rounded-lg" placeholder="Enter Price" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status:</label>
                <select required name="status" onChange={handleChange} className="mt-1 p-2 w-full border rounded-lg" value={formData.status}>
                  <option>Select Status</option>
                  <option value='In Stock'>In Stock</option>
                  <option value='Out of Stock'>Out of Stock</option>
                </select>
              </div>
            </div>
            <button onClick={newProduct} className="w-full bg-orange-500 text-white p-2 rounded-lg">Save Product</button>
            <button onClick={()=> setAddProduct(false)} className="w-full bg-black text-white mt-2 p-2 rounded-lg">Cancel</button>
          </div>
          </>
      )
  }
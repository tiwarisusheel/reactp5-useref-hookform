import { useRef, useState } from "react";

const CreateProduct = () => {
console.log("form rendring.....")
const [products, setProduct] = useState({});
console.log("products:",products);

const formRef = useRef({});


const handleSubmit = (e) =>{
    e.preventDefault();

    let obj = {
        pName: formRef.current.ProductName.value,
        pPrice: formRef.current.ProductPrice.value,
        pCat: formRef.current.ProductCat.value,
        pImage: formRef.current.ProductImg.value,
    }
   setProduct(obj);
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Create Product
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          Add a new product to your store.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Product Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Product Name
            </label>
            <input
            ref={(e)=> formRef.current.ProductName = e}
            // onChange={(e)=> setFormData({...formData, ProductName:e.target.value})}
            // onChange={(e)=> console.log(e)} react SyntheticBaseEvent 
            //   onChange={(e)=> setFormData(e.target.value)} rendring problem
            //   ref={(e)=>{console.log(e)}} real dom element
              type="text"
              placeholder="Enter product name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Price */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Price
            </label>

            <input
            ref={(e)=> formRef.current.ProductPrice = e}
            //   onChange={(e)=> setFormData({...formData, ProductPrice:e.target.value})}
              type="number"
              placeholder="Enter price"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Category
            </label>

            <select
            ref={(e)=> formRef.current.ProductCat = e}
            //   onChange={(e)=> setFormData({...formData, ProductCategory:e.target.value})}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-black"
            >
              <option value="">Select category</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="kids">Kids</option>
            </select>
          </div>

          {/* Image URL */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Image URL
            </label>

            <input
            ref={(e)=> formRef.current.ProductImg = e}
            //   onChange={(e)=> setFormData({...formData, ProductImage:e.target.value})}
              type="url"
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Create Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-black py-3 font-medium text-white transition hover:bg-gray-800"
          >
            Create Product
          </button>
          <div>{products.pName}</div>
      <div>{products.pPrice}</div>
      <div>{products.pCat}</div>
      {/* <div>{products.pImage}</div> */}
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
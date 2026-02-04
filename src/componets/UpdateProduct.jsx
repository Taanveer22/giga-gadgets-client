import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UpdateProduct = () => {
  const { id } = useParams();
  // console.log(id);
  const [oneProduct, setOneProduct] = useState({});
  useEffect(() => {
    const getOneProduct = async () => {
      const response = await fetch(`http://localhost:5000/product/${id}`);
      const data = await response.json();
      // console.log(data);
      setOneProduct(data);
    };
    getOneProduct();
  }, [id]);
  // console.log(oneProduct);

  const handleUpdateProduct = (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <div className="gadgetContainer pt-10">
        <div className="shadow-lg p-5 border">
          {/* Heading */}
          <div className="mt-5 mb-8">
            <p className="text-center text-3xl font-semibold">
              <span className="mr-3 text-[#167c5a]">
                <i className="bx bxs-alarm-add"></i>
              </span>

              <span>
                <span className="text-[#0e9e39]">Update </span>
                Your Product
              </span>
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleUpdateProduct}>
            <div className="flex gap-8">
              {/* Left Side */}
              <div className="flex-1">
                <label className="block mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  value={oneProduct?.name}
                  className="w-full p-2 border rounded-md focus:outline-[#FF497C]"
                  type="text"
                  placeholder="Name"
                  id="name"
                  name="name"
                />

                <label className="block mt-4 mb-2" htmlFor="brand">
                  Brand Name
                </label>
                <select
                  value={oneProduct?.brand}
                  name="brand"
                  id="brand"
                  className="w-full p-2 border rounded-md focus:outline-[#FF497C]"
                >
                  <option value="Test">Test</option>
                  <option value="Test2">Test2</option>
                  <option value="Test3">Test3</option>
                </select>

                <label className="block mt-4 mb-2" htmlFor="price">
                  Price
                </label>
                <input
                  value={oneProduct?.price}
                  className="w-full p-2 border rounded-md focus:outline-[#FF497C]"
                  type="text"
                  placeholder="Enter Price"
                  id="price"
                  name="price"
                />
              </div>

              {/* Right Side */}
              <div className="flex-1">
                <label className="block mb-2" htmlFor="image">
                  Image
                </label>
                <input
                  value={oneProduct?.image}
                  className="w-full p-2 border rounded-md focus:outline-[#FF497C]"
                  type="text"
                  placeholder="Enter Image URL"
                  id="image"
                  name="image"
                />

                <label className="block mb-2 mt-4" htmlFor="type">
                  Type
                </label>
                <input
                  value={oneProduct?.type}
                  className="w-full p-2 border rounded-md focus:outline-[#FF497C]"
                  type="text"
                  placeholder="Enter type"
                  id="type"
                  name="type"
                />

                <label className="block mt-4 mb-2" htmlFor="rating">
                  Rating
                </label>
                <input
                  value={oneProduct?.rating}
                  className="w-full p-2 border rounded-md focus:outline-[#FF497C]"
                  maxLength={5}
                  max={5}
                  min={0}
                  type="number"
                  placeholder="Enter Rating"
                  id="rating"
                  name="rating"
                />
              </div>
            </div>

            {/* Submit Button */}
            <input
              className="px-4 w-full py-2 mt-4 rounded hover:bg-[#067a40] bg-[#0d7151] duration-200 text-white cursor-pointer font-semibold"
              type="submit"
              value="Update Product"
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;

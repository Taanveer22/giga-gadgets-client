import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import ProductCard from "../componets/ProductCard";
import toast from "react-hot-toast";

const MyCart = () => {
  const { user } = useAuth() || {};
  // console.log(user?.email);
  const [products, setProducts] = useState([]);
  useEffect(() => {
    if (!user?.email) return;
    //  Define the async function inside
    const getProducts = async () => {
      const response = await fetch(
        `http://localhost:5000/products/${user?.email}`,
      );

      const data = await response.json();
      setProducts(data);
      // console.log(data);
    };
    // Execute it
    getProducts();
  }, [user?.email]);

  const handleDeleteProduct = async (id) => {
    const response = await fetch(`http://localhost:5000/deleteProduct/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    // console.log(data);
    if (data.deletedCount > 0) {
      toast.success("delete product successfully");
    }
    const remainingProducts = products.filter((item) => item._id !== id);
    setProducts(remainingProducts);
  };

  return (
    <div className="gadgetContainer pt-10">
      <h1 className="text-3xl font-medium text-center mb-4">
        Products Available : {products.length}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <ProductCard
            key={item._id}
            item={item}
            handleDeleteProduct={handleDeleteProduct}
          ></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default MyCart;

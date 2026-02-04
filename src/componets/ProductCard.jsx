import { Link } from "react-router-dom";

const ProductCard = ({ item, handleDeleteProduct }) => {
  // console.log(item);
  return (
    <div>
      <div className="card bg-base-300 shadow-sm">
        <figure className="px-10 pt-10">
          <img src={item?.image} className="rounded-lg h-48" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{item?.name}</h2>
          <p className="text-base">{item?.price} $</p>
          <div className="card-actions">
            <button className="btn btn-primary">Details</button>
            <Link
              to={`/updateProduct/${item?._id}`}
              className="btn btn-success"
            >
              Update
            </Link>
            <button
              onClick={() => handleDeleteProduct(item?._id)}
              className="btn btn-error"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import { useNavigate } from "react-router-dom";
import type { Product } from "../../context/product/ProductContext.types";
import { useProducts } from "../../context/product/ProductProvider";
import scss from "./adminCard.module.scss";

interface AdminCardProps {
  product: Product;
}

const AdminCard = ({ product }: AdminCardProps) => {
  const navigate = useNavigate();
  const { deleteProduct } = useProducts();
  return (
    <div className={scss.card}>
      <img src={product.mainImage} alt="" />
      <div className={scss.title}>
        <h4>{product.name}</h4>
        <p>${product.price}.00</p>
      </div>
      <div className={scss.btns}>
        <button onClick={() => deleteProduct(product._id)}>Delete</button>
        <button onClick={() => navigate(`edit/${product._id}`)}>Edit</button>
      </div>
    </div>
  );
};

export default AdminCard;

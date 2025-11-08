import { useNavigate } from "react-router-dom";
import scss from "./card.module.scss";

interface CardProps {
  product: Product;
}
interface Product {
  mainImage: string;
  name: string;
  _id: number;
  price: string;
  backImage: string;
}

const Card = ({ product }: CardProps) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/product/${product._id}`)}
      className={scss.card}
    >
      <img src={product.mainImage} alt="" />
      <div className={scss.title}>
        <h4>{product.name}</h4>
        <p>${product.price}</p>
      </div>
    </div>
  );
};

export default Card;

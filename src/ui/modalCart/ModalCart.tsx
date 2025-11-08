import { Link } from "react-router-dom";
import scss from "./modalCart.module.scss";
import { FaCheck } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
import type { Product } from "../../context/product/ProductContext.types";

interface ModalProps {
  product: Product | null;
  setIsCart: (value: boolean) => void;
}

const ModalCart = ({ product, setIsCart }: ModalProps) => {
  return (
    <div className={scss.modal}>
      <span onClick={() => setIsCart(false)} className={scss.close}>
        <IoMdClose />
      </span>
      <span>
        <FaCheck /> Item added to your cart
      </span>
      <div className={scss.title}>
        <img src={product.mainImage} alt="" />
        <h5>{product.name}</h5>
      </div>
      <div className={scss.btns}>
        <button>View my cart</button>
        <button>Check out</button>
        <Link to="/">Continue to shopping</Link>
      </div>
    </div>
  );
};

export default ModalCart;

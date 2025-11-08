import { useParams } from "react-router-dom";
import { useProducts } from "../../../context/product/ProductProvider";
import Quantity from "../../../shared/quantity/Quantity";
import scss from "./product.module.scss";
import { useEffect, useState } from "react";
import ModalCart from "../../../ui/modalCart/ModalCart";

export default function Product() {
  const [isCart, setIsCart] = useState(false);
  const { id } = useParams();
  const { getOneProduct, isLoading, product } = useProducts();

  useEffect(() => {
    getOneProduct(id);
  }, [id]);

  if (isLoading) {
    return (
      <center>
        <h1>Loading...</h1>
      </center>
    );
  }

  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          {isCart && (
            <div className={scss.cartModal}>
              <ModalCart setIsCart={setIsCart} product={product} />
            </div>
          )}
          <div className={scss.images}>
            <img src={product?.mainImage} alt="" />
            <img src={product?.backImage} alt="" />
          </div>
          <div className={scss.main}>
            <h1>{product?.name}</h1>
            <p>${product?.price}.00 CAD</p>
            <Quantity />
            <div className={scss.checkout}>
              <button onClick={() => setIsCart(true)}>Add to Cart</button>
              <button>Buy it now</button>
            </div>
            <p>{product?.description}</p>
            <a href="#">Share</a>
          </div>
        </div>
      </div>
    </div>
  );
}

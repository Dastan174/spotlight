import { useEffect } from "react";
import { useProducts } from "../../../context/product/ProductProvider";
import Card from "../../../ui/card/Card";
import scss from "./home.module.scss";
import ModalCart from "../../../ui/modalCart/ModalCart";

export default function Home() {
  const { products, isLoading, getProducts } = useProducts();

  useEffect(() => {
    getProducts();
  }, []);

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
          {products.map((item) => (
            <Card product={item} key={item._id} />
          ))}
        </div>
      </div>
    </div>
  );
}

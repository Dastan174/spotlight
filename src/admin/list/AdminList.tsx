import { useEffect } from "react";
import { useProducts } from "../../context/product/ProductProvider";
import scss from "./adminList.module.scss";
import AdminCard from "../../ui/adminCard/AdminCard";

export default function AdminList() {
  const { isLoading, getProducts, products } = useProducts();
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
    <div className={scss.mainContainer}>
      {products.length === 0 ? (
        <h1>Products is not available</h1>
      ) : (
        products.map((item) => <AdminCard product={item} />)
      )}
    </div>
  );
}

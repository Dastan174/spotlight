import { useParams } from "react-router-dom";
import scss from "./adminEdit.module.scss";
import { useEffect, useState } from "react";
import { useProducts } from "../../context/product/ProductProvider";

const AdminEdit = () => {
  const [editName, setEditName] = useState("");
  const [editMainImage, setEditMainImage] = useState("");
  const [editBackImage, setEditBackImage] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const { id } = useParams();
  const { getOneProduct, product, isLoading } = useProducts();
  useEffect(() => {
    getOneProduct(id);
  }, [id]);

  if (isLoading) {
    <h1>Loading...</h1>;
  }

  return (
    <div className={scss.main}>
      <input defaultValue={product?.name} type="text" placeholder="" />
      <input defaultValue={product?.mainImage} type="text" placeholder="" />
      <input defaultValue={product?.backImage} type="text" placeholder="" />
      <input defaultValue={product?.price} type="text" placeholder="" />
      <input defaultValue={product?.description} type="text" placeholder="" />
    </div>
  );
};

export default AdminEdit;

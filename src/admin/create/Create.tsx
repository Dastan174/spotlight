import { useState } from "react";
import scss from "./create.module.scss";
import { useProducts } from "../../context/product/ProductProvider";
import { Link, useParams } from "react-router-dom";

export default function Create() {
  const { isPending, createProduct } = useProducts();

  const [name, setName] = useState<string>("");
  const [mainImage, setMainImage] = useState<string>("");
  const [backImage, setBackImage] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  function handleCreate() {
    createProduct({
      name,
      mainImage,
      backImage,
      price,
      description,
    });
  }

  return (
    <>
      <Link></Link>
      <div className={scss.mainContainer}>
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="name"
        />
        <input
          onChange={(e) => setMainImage(e.target.value)}
          type="text"
          placeholder="mainImage"
        />
        <input
          onChange={(e) => setBackImage(e.target.value)}
          type="text"
          placeholder="backImage"
        />
        <input
          onChange={(e) => setPrice(e.target.value)}
          type="text"
          placeholder="price"
        />
        <input
          onChange={(e) => setDescription(e.target.value)}
          type="text"
          placeholder="description"
        />
        <button onClick={handleCreate}>
          {isPending ? "Creating..." : "Create"}
        </button>
      </div>
    </>
  );
}

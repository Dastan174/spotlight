import { useState } from "react";
import type { ChildrenProps } from "../../types/common";
import type {
  GetResponse,
  IProductContext,
  Product,
} from "./ProductContext.types";
import { productContext } from "./ProductProvider";
import axios from "axios";
import { API } from "../../constants/api";

const ProductContext = ({ children }: ChildrenProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);
  // !!!!!!!!!!!!!!!!!!11

  const createProduct = async (body: Partial<Product>) => {
    setIsPending(true);
    try {
      await axios.post(API, body);
      setIsPending(false);
    } catch (error) {
      console.log(error);
    }
  };

  const getProducts = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get<GetResponse>(API);
      setProducts(response.data.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const getOneProduct = async (id: string | undefined) => {
    setIsLoading(true);
    try {
      const response = await axios.get<Product>(`${API}/${id}`);
      setProduct(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      await axios.delete(`${API}/${id}`);
    } catch (error) {
      console.log(error);
    }
  };

  // !!!!!!!!!!!!!!!!!!11

  const values: IProductContext | undefined = {
    isLoading,
    product,
    isPending,
    products,
    createProduct,
    deleteProduct,
    getOneProduct,
    getProducts,
  };
  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default ProductContext;

import { createContext, useContext } from "react";
import type { IProductContext } from "./ProductContext.types";

export const productContext = createContext<IProductContext | undefined>(
  undefined
);
export const useProducts = (): IProductContext => {
  const context = useContext(productContext);
  if (!context) {
    throw new Error("error");
  }
  return context;
};

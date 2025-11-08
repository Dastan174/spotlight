export interface IProductContext {
  products: Product[];
  product: Product | null;
  isLoading: boolean;
  isPending: boolean;
  createProduct: (body: Partial<Product>) => Promise<void>;
  getProducts: () => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  getOneProduct: (id: string | undefined) => Promise<void>;
}

export interface Product {
  name: string;
  mainImage: string;
  backImage: string;
  price: string;
  description: string;
  _id: number;
}

export interface GetResponse {
  success: boolean;
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  data: Product[];
}

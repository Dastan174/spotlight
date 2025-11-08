import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App.tsx";
import Layout from "./components/layout/Layout.tsx";
import { BrowserRouter } from "react-router-dom";
import ProductContext from "./context/product/ProductContext.tsx";

createRoot(document.getElementById("root")!).render(
  <ProductContext>
    <BrowserRouter>
      <Layout>
        <App />
      </Layout>
    </BrowserRouter>
  </ProductContext>
);

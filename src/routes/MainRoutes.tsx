import { Route, Routes } from "react-router-dom";
import Create from "../admin/create/Create";
import Home from "../components/pages/home/Home";
import Product from "../components/pages/product/Product";
import AdminLayout from "../admin/adminLayout/AdminLayout";
import AdminOrders from "../admin/orders/AdminOrders";
import AdminList from "../admin/list/AdminList";
import AdminEdit from "../admin/edit/AdminEdit";

const MainRoutes = () => {
  const routes = [
    { link: "/", element: <Home /> },
    { link: "/cart", element: "" },
    { link: "/product/:id", element: <Product /> },
  ];
  return (
    <Routes>
      {routes.map((el, idx) => (
        <Route path={el.link} element={el.element} key={idx} />
      ))}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="create" element={<Create />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="list" element={<AdminList />} />
        <Route path="list/edit/:id" element={<AdminEdit />} />
      </Route>
    </Routes>
  );
};

export default MainRoutes;

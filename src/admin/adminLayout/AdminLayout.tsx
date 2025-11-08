import { Outlet } from "react-router-dom";
import AdminHeader from "./adminHeader/AdminHeader";
import scss from "./adminLayout.module.scss";

export default function AdminLayout() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <AdminHeader />
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

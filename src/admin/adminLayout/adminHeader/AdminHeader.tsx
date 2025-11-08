import { Link } from "react-router-dom";
import scss from "./adminHeader.module.scss";
const AdminHeader = () => {
  return (
    <div className={scss.main}>
      <Link to="create">Create</Link>
      <Link to="list">List</Link>
      <Link to="orders">Orders</Link>
    </div>
  );
};

export default AdminHeader;

import scss from "./header.module.scss";
import { CiSearch } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <img onClick={() => navigate("/")} src="/logo.webp" alt="" />
          <nav>
            <span>
              <CiSearch />
            </span>
            <span>
              <IoBagHandleOutline />
            </span>
          </nav>
        </div>
      </div>
    </div>
  );
}

import type { ChildrenProps } from "../../types/common";
import BrandLogo from "./brandLogo/BrandLogo";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import scss from "./layout.module.scss";

const Layout = ({ children }: ChildrenProps) => {
  return (
    <div className={scss.layout}>
      <Header />
      <main>{children}</main>
      <BrandLogo />
      <Footer />
    </div>
  );
};
export default Layout;

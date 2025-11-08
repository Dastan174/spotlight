import scss from "./brandLogo.module.scss";
import { FaFacebookSquare } from "react-icons/fa";

export default function BrandLogo() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <img src="/brand.avif" alt="" />
          <h4>
            A brand that strives to inspire and push creative culture forward.
          </h4>
          <p>
            We approach our work with the mentality that every product made is a
            learning experience to improve our craft. We are practitioners and
            purveyors of creative culture and are inspired by its various forms
            from art, design, fashion, music, film, food, and more.
          </p>
          <div className={scss.icons}>
            <span>
              <FaFacebookSquare />
            </span>
            <span>
              <FaFacebookSquare />
            </span>
            <span>
              <FaFacebookSquare />
            </span>
            <span>
              <FaFacebookSquare />
            </span>
            <span>
              <FaFacebookSquare />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

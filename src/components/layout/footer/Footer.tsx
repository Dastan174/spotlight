import scss from "./footer.module.scss";

export default function Footer() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.top}>
            <div className={scss.curr}>
              <p>Country/region</p>
              <select>
                <option value="#">Canada (CAD $)</option>
              </select>
            </div>
            <img
              src="https://cdn.myshoptet.com/usr/www.led-grower.eu/user/documents/upload/img/logo-platebni-karty.png"
              alt=""
            />
          </div>
          <p>© 2025, theme-spotlight-demo Powered by Shopify</p>
        </div>
      </div>
    </div>
  );
}

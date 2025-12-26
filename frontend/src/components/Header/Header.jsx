import React from "react";
import "./Header.css";
const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Delicious Food, Delivered Fast</h2>
        <p>
          Experience the finest selection of fast food delivered right to your door.
          Fresh ingredients, bold flavors, and lightning-fast delivery - that's the Meles promise.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;

import React from "react";
import SubCategoryNavLinks from "./SubCategoryNavLinks";
import TopNavbar from "./TopNavbar";

const Navbar = () => {
  return (
    <nav className="Navbar">
      <div className="container">
        <TopNavbar />
      </div>
      <div className="sub-category-nav bg-black py-2">
        <div className="container">
          <SubCategoryNavLinks />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

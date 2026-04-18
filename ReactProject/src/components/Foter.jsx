import React from "react";
import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
} from "flowbite-react";
const Foter = () => {
  return (
    <Footer container className="mt-10 dark:bg-blue-400 rounded-none">
      <div className="text-center w-full">
        <FooterBrand href="#" name="My App" />
      </div>
      <FooterDivider />
      <div className="w-full text-center">
        <FooterCopyright
          className="dark:text-white"
          href="#"
          by="My App"
          year={new Date().toLocaleDateString()}
        />
      </div>
    </Footer>
  );
};

export default Foter;

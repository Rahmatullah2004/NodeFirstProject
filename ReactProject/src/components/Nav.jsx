import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

const Nav = () => {
  return (
    <Navbar fluid className="dark:bg-blue-400 h-20 p-6">
      <NavbarBrand className="">My App</NavbarBrand>
      <NavbarToggle className="bg-white" />
      <NavbarCollapse className="m-auto">
        <NavbarLink className="dark:text-black text-lg" href="/">
          Home
        </NavbarLink>
        <NavbarLink className="dark:text-black text-lg" href="login">
          login
        </NavbarLink>
        <NavbarLink className="dark:text-black text-lg" href="dashboard">
          Dashboard
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
};

export default Nav;

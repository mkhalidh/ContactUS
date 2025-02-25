import logo from "../assets/logo.png";
const Navbar = () => {
  return (
    <nav className=" flex w-auto h-[72px] items-center justify-between px-8">
      <div className=" ">
        <img src={logo} alt="logo" />
      </div>
      <li className="list-none flex space-x-6 font-bold">
        <ul>Home</ul>
        <ul>About</ul>
        <ul>Hero Section</ul>
      </li>
    </nav>
  );
};

export default Navbar;

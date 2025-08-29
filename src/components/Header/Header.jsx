
import CartIcon from "../CartIcon/CartIcon";
import Navbar from "../NavBar/NavBar";

const Header = () => {
    return ( <>
    <div dir="rtl" className=" flex flex-row ">
    <img src="src/images/header.png" className="h-33 w-33 mr-4 mt-4" />


<div className="flex justify-center mt-28 w-full">
  <input
    type="text"
    placeholder="جستجو محصولات"
    className="border border-gray-300 rounded-2xl h-8 w-80 max-w-full px-4"
  />
</div>

    <Navbar/>
    <CartIcon/>

    
    </div>
    </> );
}
 
export default Header;
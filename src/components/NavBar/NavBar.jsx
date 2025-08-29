const NavBar = () => {
  return ( <div className="flex flex-row mt-5 ml-45">
  <ul className="flex flex-row gap-3 text-emerald-300">
    <li>      <a href="/" className="hover:text-emerald-700">خانه</a></li>
        <li> <a href="#footer" className="hover:text-emerald-700">تماس با ما</a>
 </li>
            <li> <a href="#footer" className="hover:text-emerald-700">ادرس</a></li>
     
  </ul>
  
  
  </div> );
}
 
export default NavBar;
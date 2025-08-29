import End from "../End/End";
import Full from "../Full/Full";
import Header from "../Header/Header";
import ProductSwiper from "../ProductSwiper/ProductSwiper";

import SimpleSwiper from "../SimpleSwiper/SimpleSwiper";
import Tozihat from "../Tozihat/Tozihat";

const App = () => {
    return ( <>
  <Header/>
  <div className="mt-6"></div>
  <Full/>

  <ProductSwiper/>
   <div className="mt-6"></div>
  <Tozihat/>
   <div className="mt-6"></div>
   <End/>
  
    </> );
}
 
export default App;
import { useEffect, useState } from "react";
import Footer from "./Components/Footer";
import Box from "@mui/material/Box";
import NavbarIndex from "./Components/Navbar/NavbarIndex";
import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./Components/Pages/ScrollToTop";
import HomeIndex from "./Components/Pages/Home/HomeIndex";
import CleaningHome from "./Components/Pages/CleaningAccessories/CleaningHome";
import Poojaitems from "./Components/Pages/PoojaItems/Poojaitems";
import Electrical from "./Components/Pages/Electrical/Electrical";
import BathAccessories from "./Components/Pages/BathroomAccessories/Bathaccessories";
import Kitchenaccess from "./Components/Pages/Kitchen/Kitchenaccess"
import ProductDetails from "./Components/Pages/ProductDetails";
import KitchenPage from "./Components/Pages/More/KitchenAppliances/KitchenPage";
import Index from "./Components/Pages/Contactus/Index";
import HomeFurniturepage from "./Components/Pages/More/HomeFurniture/HomeFurniturepage";
import OfficeFurniturepage from "./Components/Pages/More/OfficeFurniture/OfficeFurniturepage";
import TraditionalFurniturepage from "./Components/Pages/More/TraditionalFurniture/TraditionalFurniturepage";

const App = () => {

  const [cartItems, setCartItems] = useState(() => {
      const savedCart = localStorage.getItem("cartItems");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);


  
    const handleAddToCart = (product) => {

    setCartItems((prev) => {

      const existingProduct = prev.find((item) => item.id === product.id );

      if (existingProduct) {

        return prev.map((item) => item.id === product.id  ? {  ...item, quantity: item.quantity + 1  }  : item  );

      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1
        }
      ];

    });
  };



  const increaseQuantity = (id) => {
  setCartItems((prev) =>
    prev.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    )
  );
};

const decreaseQuantity = (id) => {
  setCartItems((prev) =>
    prev
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

const removeFromCart = (id) => {
  setCartItems((prev) =>
    prev.filter((item) => item.id !== id)
  );
};


  return (
    <>
      
      <NavbarIndex cartItems={cartItems} 
                   increaseQuantity={increaseQuantity}
                   decreaseQuantity={decreaseQuantity}
                    removeFromCart={removeFromCart} />
        


      <Box sx={{ width: "100%" }}>

        <ScrollToTop />


        <Routes>

          <Route  path="/" element= {<HomeIndex handleAddToCart={handleAddToCart} />} />
          <Route path="/product/:id" element={<ProductDetails handleAddToCart={handleAddToCart}/>} />
            <Route path="/cleaningaccessories" element={<CleaningHome handleAddToCart={handleAddToCart}/>} />
          <Route path='/poojaitems' element={<Poojaitems handleAddToCart={handleAddToCart}/>} />
          <Route path='/electricalappliances' element={<Electrical handleAddToCart={handleAddToCart}/>} />
          <Route path='/bathroomaccessories' element={<BathAccessories handleAddToCart={handleAddToCart}/>} />
          <Route path='/kitchenutensils' element={<Kitchenaccess handleAddToCart={handleAddToCart}/>} />
          <Route path='/kitchenappliances' element={<KitchenPage/>} />
          <Route path='/contactus' element={<Index/>} />
          <Route path='/homefurniture' element={<HomeFurniturepage/>} />
          <Route path='/officefurniture' element={<OfficeFurniturepage/>} />
          <Route path="/traditionalfurniture" element={<TraditionalFurniturepage/>} />
          {/* <Route path="/loginmodal" element={<LoginModal/>} /> */}

        </Routes>

      </Box>

      <Footer />

    </>
  );
};

export default App;
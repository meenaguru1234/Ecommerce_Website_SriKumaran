// import React from 'react'
import { useLocation } from "react-router-dom"
import DesktopNavbar from "./DesktopNavbar"
import MobileNavbar from "./MobileNavbar"
import { useState } from "react"

const NavbarIndex = ({cartItems,   increaseQuantity,  decreaseQuantity,  removeFromCart,}) => {

  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [openMenu, setMenuOpen] = useState(null)
  const [desktopMenu, setDesktopMenu] = useState(null)

  

     const handleDesktopMenu = (index) => {
        setDesktopMenu(desktopMenu === index ? null : index);
    };

  const menuArray = [
    {
      name: "Home",
      path:"/",
      subMenu:null,
    },
     {
      name: "Cleaning Accessories",
      path:"/cleaningaccessories",
      subMenu:null,
    },
     {
      name: "Pooja Items",
      path:"/poojaitems",
      subMenu:null,
    },
     {
      name: "Electrical Appliances",
      path:"/electricalappliances",
      subMenu:null,
    },
     {
      name: "Bathroom Accessories",
      path:"/bathroomaccessories",
      subMenu:null,
    },
     {
      name: "Kitchen Utensils",
      path:"/kitchenutensils",
      subMenu:null,
    },
     {
      name: "More",
      subMenu:[
        {name:"Kitchen Appliances", path:"/kitchenappliances"},
        {name:"Home Furniture", path:"/homefurniture"},
        {name:"Traditional Furniture", path:"/traditionalfurniture"},
        {name:"Office Furniture", path:"/officefurniture"},

      ]
    },
     {
      name: "Contact Us",
      path:"/contactus",
      subMenu:null,
    },

  ]



  return (
   <>
   

   <DesktopNavbar 
        menuArray={menuArray}
        location={location}
        desktopMenu = {desktopMenu}
        setDesktopMenu={setDesktopMenu}
        handleDesktopMenu={handleDesktopMenu}
        cartItems={cartItems}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        
        
   />
   <MobileNavbar 
        menuArray={menuArray}
        location={location}
        open={open}
        setOpen={setOpen}
        openMenu={openMenu}
        setMenuOpen={setMenuOpen}
   />
   
   
   
   
   </>
 
  )
}

export default NavbarIndex
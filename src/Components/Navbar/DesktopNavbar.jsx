import Box from '@mui/material/Box';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import companyLogo from "../../assets/images/companylogo.png";
import { CommonButton } from '../StyledComponents/CommonButton';
import { NavLink, useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useState } from 'react';
import { Drawer, TextField } from '@mui/material';
import Badge from "@mui/material/Badge";
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import cartemptyimg from "../../assets/images/product/cartemptyimg.png"
import LoginModal from '../Pages/LoginModal';

const DesktopNavbar = ({ menuArray, location, desktopMenu, setDesktopMenu, handleDesktopMenu, cartItems,   increaseQuantity,
                            decreaseQuantity,  removeFromCart, }) => {


  const [cardOpen, setCardOpen] = useState(false)
const [openLogin, setOpenLogin] = useState(false)
 const navigate = useNavigate();
 const [searchOpen, setSearchOpen] = useState(false);
  

  const handleCardOpen = () =>{
    setCardOpen(true)
  }

    const handleCardClose = () =>{
    setCardOpen(false)
  }

  const cartTotal = cartItems.reduce(
  (total, item) =>
    total + item.amount * item.quantity,
  0
);

// const handleProceedToCheckout = ()=>{
//   navigate("/loginmodal")
// }



  return (
   <>

  
   
    <ClickAwayListener onClickAway={() => setDesktopMenu(null)}>
      <Box
        sx={{
         
          display: { xs: "none", md: "flex" },
          justifyContent: "space-between",
          alignItems: "center",
          height: "13vh",
          px: { md: 0.5, sm: 2, xs: 1, lg: 3 },
          boxShadow: "0 2px 5px rgba(0,0,0,.2)",
          position: "sticky",
          top: 0,
          background: "#fff",
          zIndex: 1000,
        width:'100%', maxWidth:1470,
        margin:'0 auto'
        }}
      >
        <Box component="img" src={companyLogo} sx={{ width: 200, height: 70 }} />

        <Box sx={{ display: "flex", gap: "30px", alignItems: "center", justifyContent: "center" , flexWrap:'wrap', mt:2, mb:1}}>
          {menuArray.map((item, index) => {
            const parentActive =
              item.subMenu && item.subMenu.some((sub) => sub.path === location.pathname);

            return (
              <Box
                key={index}
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                {item.subMenu ? (
                  <Box
                    onClick={() => handleDesktopMenu(index)}
                    sx={{display: "flex",alignItems: "center", gap: 0.3,  cursor: "pointer",pb: "6px",borderBottom: "2px solid",
                      borderColor: parentActive ? "#1976d2" : "transparent","&:hover": { borderColor: "#1976d2" }, }}>
                    <Typography
                      sx={{
                        fontSize: { md: "0.8rem", nd: "0.7rem", lg: "0.8rem" },
                        color: parentActive ? "#1976d2" : "#071B52",
                        fontWeight: parentActive ? 700 : 550,
                      }}
                    >
                      {item.name}
                    </Typography>
                    <KeyboardArrowDownIcon
                      sx={{fontSize: 20,
                        color: parentActive ? "#1976d2" : "#071B52",
                        transition: "transform 0.25s ease",
                        transform: desktopMenu === index ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </Box>
                ) : (
                  <Typography
                    component={NavLink}
                    to={item.path}
                    onClick={() => setDesktopMenu(null)}
                    sx={{
                      textDecoration: "none",
                      fontSize: { md: "0.8rem", nd: "0.7rem", lg: "0.8rem" },
                      color: "#071B52",
                      fontWeight: 550,
                      pb: "6px",
                      borderBottom: "2px solid transparent",
                      "&:hover": { borderColor: "#1976d2" },
                      "&.active": {
                        color: "#1976d2",
                        fontWeight: 700,
                        borderColor: "#1976d2",
                      },
                    }}
                  >
                    {item.name}
                  </Typography>
                )}

                {item.subMenu && desktopMenu === index && (
                  <Paper
                    elevation={4}
                    sx={{
                      position: "absolute",
                      top: "calc(100% + 15px)",
                      left: 0,
                      minWidth: 280,
                      zIndex: 1000,
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <List disablePadding>
                      {item.subMenu.map((subItem, subIndex) => (
                        <ListItemButton
                          key={subIndex}
                          component={NavLink}
                          to={subItem.path}
                          onClick={() => setDesktopMenu(null)}
                          sx={{
                            "&.active": {
                              backgroundColor: "#1976d2",
                              color: "white",
                            },
                          }}
                        >
                          <ListItemText primary={subItem.name} />
                        </ListItemButton>
                      ))}
                    </List>
                  </Paper>
                )}
              </Box>
            );
          })}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center",}}>
          <Box sx={{ display: "flex", alignItems: "center" ,}}>
                
              <CommonButton onClick={()=>setSearchOpen(true)}  sx={{color:'black'}}><SearchIcon/></CommonButton>
              <CommonButton sx={{ color: "black" }} onClick={handleCardOpen}>
                 <Badge badgeContent={cartItems.reduce((total, item) => total + item.quantity, 0 )}  color="error" >
                <ShoppingCartOutlinedIcon />
              </Badge>
            </CommonButton>
              <CommonButton onClick={() => setOpenLogin(true)}  sx={{color:'black'}}>Sign In</CommonButton>
               <LoginModal open={openLogin} handleClose={() => setOpenLogin(false)} />
        
          </Box>
        </Box>
      </Box>
    </ClickAwayListener>

      {/* Search Overlay */}
{searchOpen && (
  <Box
    sx={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100vh",
      zIndex: 2000,

      // Background blur
      backdropFilter: "blur(8px)",

      // Dark transparent background
      backgroundColor: "rgba(0, 0, 0, 0.45)",

      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      pt: "120px",
    }}
  >
    {/* Search Box */}
    <Box
      sx={{
        width: {
          xs: "90%",
          sm: "600px",
          md: "700px",
        },
        position: "relative",
      }}
    >
      <TextField
        autoFocus
        fullWidth
        placeholder="Search products..."
        variant="outlined"
        sx={{
          backgroundColor: "#fff",

          "& .MuiOutlinedInput-root": {
            height: "60px",
            borderRadius: "5px",
            fontSize: "18px",
          },
        }}
      />

      {/* Close Button */}
      <CommonButton
        onClick={() => setSearchOpen(false)}
        sx={{
          position: "absolute",
          right: "-45px",
          top: "8px",
          color: "#fff",
          fontSize: "28px",
          minWidth: "40px",
        }}
      >
        ×
      </CommonButton>
    </Box>
  </Box>
)}


{/* // Cart area */}
          <Drawer anchor='right' open={cardOpen} onClose={handleCardClose}>

          

            <Box   sx={{ width: { xs: "100vw", sm: 400,}, height: "100%", display: "flex", flexDirection: "column", }}>

              <Box   sx={{ display: "flex", justifyContent: "space-between",  alignItems: "center",px: 3,py: 2,borderBottom: "1px solid #ddd",}}>
                    <Typography sx={{fontSize: "20px", fontWeight: 600, }}> Shopping Cart</Typography>
                     <CommonButton onClick={handleCardClose} sx={{cursor: "pointer", fontSize: "24px",  color: "#555", }}> × </CommonButton>
              </Box>

            <Box sx={{ flex: 1, p: 3,  overflowY: "auto" }}>

              {cartItems.length === 0 ? (

                   <Box component="img"  src={cartemptyimg}  sx={{  width: 350, height: 400,  objectFit: "contain", }}/>

              ) : (

            cartItems.map((item) => (
            
              <Box  key={item.id}  sx={{ display: "flex",gap: 2, mb: 2,  pb: 2, borderBottom: "1px solid #ddd"  }}  >
              
                <Box   sx={{  display: "flex",    gap: 2,   }}>



          <Box  component="img" src={item.name}  sx={{  width: 70, height: 70,  objectFit: "contain",border: "1px solid #ddd",
                                                  borderRadius: 1  }} />

               <Box sx={{ flex: 1 }}>   
                <Typography  sx={{ fontSize: "14px", fontWeight: 600  }} >{item.title} </Typography>
                <Typography  sx={{color: "#0693f8",  fontWeight: 600, mt: 0.5  }}  > Rs. {item.amount} </Typography>
                {/* <Typography  sx={{fontSize: "14px", color: "#777" }} > Qty: {item.quantity} </Typography> */}
                <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between",  mt: 1.5, }}>
                  <Box sx={{ display: "flex",  alignItems: "center", border: "1px solid #ddd",  borderRadius: "5px",  overflow: "hidden",}}>
                     <CommonButton onClick={() => decreaseQuantity(item.id)}  
                            sx={{ minWidth: 32, width: 32, height: 30, color: "#333", borderRadius: 0, p: 0, }}  > <RemoveIcon sx={{ fontSize: 16 }} />
                      </CommonButton>
                       <Typography  sx={{ minWidth: 35, textAlign: "center", fontSize: "14px",fontWeight: 600, }}  >{item.quantity} </Typography>

                      <CommonButton onClick={() => increaseQuantity(item.id)} sx={{ minWidth: 32,  width: 32, height: 30,  color: "#333",
                           borderRadius: 0,  p: 0,}} >  <AddIcon sx={{ fontSize: 16 }} />
                      </CommonButton>
                  </Box>

                    <CommonButton onClick={() => removeFromCart(item.id)} sx={{  minWidth: 35,color: "#d32f2f", p: 0.5,  }} >
                      <DeleteOutlineOutlinedIcon />
                     </CommonButton>
                </Box>

          </Box>
       </Box>

       </Box>

        ))
      
      )}

    </Box>

              <Box  sx={{p: 3, borderTop: "1px solid #ddd", }}>
                <Box sx={{display: "flex", justifyContent: "space-between",  mb: 2,  }}>
                       <Typography fontWeight={600}>  Total  </Typography>
                       <Typography fontWeight={600}>Rs. {cartTotal.toFixed(2)}</Typography>

                </Box>

                  <CommonButton  sx={{ width: "100%",  backgroundColor: "#1976d2",  color: "#fff",
                     "&:hover": {  backgroundColor: "#125ea7",  },  }}  onClick={() => setOpenLogin(true)} > Proceed to Checkout  </CommonButton>

              </Box>
             

            </Box>
            
          </Drawer>
   
   </>

  );
};

export default DesktopNavbar;
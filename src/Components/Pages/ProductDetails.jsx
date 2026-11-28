import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Typography, Button, Divider } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import AllProducts from "./AllProducts";
import notFoundImage from "../../assets/images/product/notfoundimg.png";

const ProductDetails = ({ handleAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate()

  const product = AllProducts.find((item) => item.id === Number(id));

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <Box sx={{ p: 5, textAlign: "center" }}>
        <Box
          component="img"
          src={notFoundImage}
          sx={{ width: 350, height: 300, objectFit: "contain" }}
        />
      </Box>
    );
  }


  const relatedProducts = AllProducts.filter(
  (item) =>
    item.category === product?.category &&
    item.id !== product?.id
);
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      handleAddToCart(product);
    }
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      handleAddToCart(product);
    }

    // temporary-a cart page / checkout page later connect pannalam
  };

  return (
   <>
    <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, py: 5 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>

        <Link underline="hover" color="inherit" href="/">
          Products
        </Link>

        <Typography color="text.primary">{product.title}</Typography>
      </Breadcrumbs>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 5,
        }}
      >
        {/* PRODUCT IMAGE */}

        <Box
          sx={{
            border: "1px solid #e6e1e1",
            borderRadius: 3,
            p: 3,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 450,
          }}
        >
          <Box
            component="img"
            src={product.name}
            alt={product.title}
            sx={{
              width: "100%",
              maxWidth: 450,
              height: 400,
              objectFit: "contain",
            }}
          />
        </Box>

        {/* PRODUCT DETAILS */}

        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
            {" "}
            {product.title}{" "}
          </Typography>

          {/* PRICE */}

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <Typography
              sx={{ fontSize: "28px", fontWeight: 700, color: "#0693f8" }}
            >
              Rs. {product.amount}.00
            </Typography>

            <Typography
              sx={{
                fontSize: "17px",
                color: "#777",
                textDecoration: "line-through",
              }}
            >
              Rs. {product.oldAmount}.00
            </Typography>

            <Typography
              sx={{
                backgroundColor: "#d42421",
                color: "#fff",
                px: 1.5,
                py: 0.5,
                borderRadius: 1,
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              {Math.round(
                ((product.oldAmount - product.amount) / product.oldAmount) *
                  100,
              )}
              % OFF
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* DESCRIPTION */}

          <Typography
            sx={{
              fontSize: "18px",
              fontWeight: 600,
              mb: 1,
            }}
          >
            Description
          </Typography>

          <Typography
            sx={{
              color: "#666",
              lineHeight: 1.8,
              mb: 3,
            }}
          >
            {product.description}
          </Typography>

          {/* FEATURES */}

          <Typography
            sx={{
              fontSize: "18px",
              fontWeight: 600,
              mb: 1,
            }}
          >
            Features
          </Typography>

          <Box sx={{ mb: 3 }}>
            {product.features.map((feature, index) => (
              <Typography
                key={index}
                sx={{
                  color: "#555",
                  mb: 0.8,
                }}
              >
                ✓ {feature}
              </Typography>
            ))}
          </Box>

          {/* QUANTITY */}

          <Typography
            sx={{
              fontWeight: 600,
              mb: 1,
            }}
          >
            Quantity
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #ddd",
              borderRadius: 1,
              width: "fit-content",
              mb: 3,
            }}
          >
            <Button
              onClick={decreaseQuantity}
              sx={{
                minWidth: 40,
                color: "#333",
              }}
            >
              <RemoveIcon />
            </Button>

            <Typography
              sx={{
                minWidth: 40,
                textAlign: "center",
                fontWeight: 600,
              }}
            >
              {quantity}
            </Typography>

            <Button
              onClick={increaseQuantity}
              sx={{
                minWidth: 40,
                color: "#333",
              }}
            >
              <AddIcon />
            </Button>
          </Box>

          {/* BUTTONS */}

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexDirection: {
                xs: "column",
                sm: "row",
              },
            }}
          >
            <Button
              variant="outlined"
              onClick={handleAdd}
              sx={{
                flex: 1,
                py: 1.5,
                borderColor: "#0693f8",
                color: "#0693f8",
                fontWeight: 600,
                "&:hover": {
                  borderColor: "#0693f8",
                },
              }}
            >
              Add to Cart
            </Button>

            <Button
              variant="contained"
              onClick={handleBuyNow}
              sx={{
                flex: 1,
                py: 1.5,
                backgroundColor: "#0693f8",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#057dcc",
                },
              }}
            >
              Buy Now
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>

    <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Related Products</Typography>
          <Box sx={{ display: "grid",  gridTemplateColumns: {  xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)",  }, gap: 2, }}>
            {
            relatedProducts.map((item, index)=>{
                 
              return(
          
                     <Box  key={index}  sx={{ position:'relative',   border: "1px solid #e6e1e1", borderRadius: 2,  p: 2, minWidth: 0 }}>
                        <Box sx={{ position: "absolute",   top: 25,  left: 22,  backgroundColor: "#d42421",   color: "#fff", px: 1.2,
                              py: 0.5,  borderRadius: "10px",  fontSize: "12px",  fontWeight: 600,  zIndex: 1, }} >
                             {Math.round(
                                ((item.oldAmount - item.amount) / item.oldAmount) * 100
                              )}
                              % OFF
                            </Box>
                <Box   component="img"   src={item.name}  alt={`Category ${index + 1}`}
                onClick={()=>{navigate(`/product/${item.id}`)}}
             sx={{  width: "200px",   height: "220px", objectFit: "contain", borderRadius: 2,   flexShrink: 0,border:'10px solid #e6e1e1' }} />
          
                 <Typography sx={{fontWeight:500, mt:1.5, height:48, overflow:'hidden'}}>{item.title}</Typography>
                <Box component={'span'} sx={{display:'flex', flexDirection:'row', justifyContent:'center', gap:1}}>
                   <Typography sx={{fontWeight:600,  alignItems:'left', color:'#0693f8', mt:1,}}>Rs. {item.amount}.00  </Typography>
                 <Typography sx={{ fontSize: "14px",  color: "#777", textDecoration: "line-through", mt:1 }} > Rs. {item.oldAmount}.00 </Typography>
                 </Box>
                 {/* <CommonButton sx={{border:'1px solid #0693f8', width:'100%',mt:2, borderradius:"5px",}} onClick={()=>{handleAddToCart(item)}}>Add</CommonButton> */}

             </Box>
             
        
              )
               
            })
        }

          </Box>
      </Box>
   
   
   </>
  );
};

export default ProductDetails;

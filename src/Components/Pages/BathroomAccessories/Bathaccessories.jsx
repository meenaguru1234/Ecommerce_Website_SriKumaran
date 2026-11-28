
import { Box,  Typography,  } from "@mui/material";
import CommonButton from "@mui/material/Button"
import { useNavigate } from "react-router-dom";
import bathaccessories from "./BathData"


const BathAccessories = ( {handleAddToCart} ) => {

  const navigate = useNavigate()

// const bathaccessories = [

//   {
//     id:1,
//     name:bathimg1,
//     title:'Toothbrush Holder',
//     amount:144,
//     oldAmount: 179,
//   },
//   {
//     id:2,
//     name:bathimg2,
//     title:'Modern Wall Hooks',
//     amount:177,
//     oldAmount: 190,
//   },
//   {
//     id:3,
//     name:bathimg3,
//     title:'Wonderful Bathroom Shelves',
//     amount:157,
//     oldAmount: 168,
//   },
//   {
//     id:4,
//     name:bathimg4,
//     title:'Checkout This Trending Catalog ',
//     amount:153,
//     oldAmount: 193,
//   },
//    {
//     id:5,
//     name:bathimg5,
//     title:'Bathroom Shelves',
//     amount:156,
//     oldAmount: 199,
//   },  
//   {
//     id:6,
//     name:bathimg6,
//     title:'Designer Bathroom Shelves',
//     amount:207,
//     oldAmount: 289,
//   },
//   {
//     id:7,
//     name:bathimg7,
//     title:'Trendy New Bath Shelves',
//     amount:143,
//     oldAmount: 199,
//   },
//   {
//     id:8,
//     name:bathimg8,
//     title:'Check out this Trending Catalog',
//     amount:297,
//     oldAmount: 398,
//   },
//   {
//     id:9,
//     name:bathimg9,
//     title:'Bathroom Shelves',
//     amount:139,
//     oldAmount: 193,
//   },
//    {
//     id:10,
//     name:bathimg10,
//     title:'Toothbrush Holder',
//     amount:146,
//     oldAmount: 199,
//   },
//      {
//     id:11,
//     name:bathimg11,
//     title:'Bathroom Shelves',
//     amount:149,
//     oldAmount: 199,
//   },   
//   {
//     id:12,
//     name:bathimg12,
//     title:'Trendy New Bath Shelves',
//     amount:171,
//     oldAmount: 199,
//   },
//      {
//     id:13,
//     name:bathimg13,
//     title:'Bathroom Shelves',
//     amount:143,
//     oldAmount: 189,
//   },
//      {
//     id:14,
//     name:bathimg14,
//     title:'Check out this Trending Catalog',
//     amount:155,
//     oldAmount: 198,
//   },
//      {
//     id:15,
//     name:bathimg15,
//     title:'Bathroom Shelves',
//     amount:141,
//     oldAmount: 199,
//   },
// ];


  return (

    
  <>


  
     <Box sx={{   width: "100%", overflow: "hidden", mt:3,    maxWidth:1400,    mx: "auto", px: { xs: 2, md: 4 },  }}>

      <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Bathroom Accessories</Typography>
          <Box sx={{ display: "grid",  gridTemplateColumns: {  xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)",  }, gap: 2, }}>
            {
            bathaccessories.map((item, index)=>{
                 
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
                 <CommonButton sx={{border:'1px solid #0693f8', width:'100%',mt:2, borderradius:"5px",}} onClick={()=>{handleAddToCart(item)}}>Add</CommonButton>

             </Box>
             
        
              )
               
            })
        }

          </Box>
      </Box>
     </Box>
  
  </>
  )
}

export default BathAccessories
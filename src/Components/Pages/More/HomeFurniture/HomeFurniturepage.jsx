import HomeFurniData from "./HomeFurniData"
// import notFoundImage from "../../../../assets/images/product/notfoundimg.png"
import { Box,  Typography,  } from "@mui/material";
import CommonButton from "@mui/material/Button"
import { useNavigate } from "react-router-dom";

const HomeFurniturepage = ({handleAddToCart}) => {

    const navigate = useNavigate()

  return (
   <>
   
    <Box sx={{   width: "100%", overflow: "hidden", mt:3,    maxWidth:1400,    mx: "auto", px: { xs: 2, md: 4 },  }}>

      <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Home Furniture</Typography>
          <Box sx={{ display: "grid",  gridTemplateColumns: {  xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)",  }, gap: 2, }}>
            {
            HomeFurniData.map((item, index)=>{
                 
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

export default HomeFurniturepage
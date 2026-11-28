import { Box, Typography } from '@mui/material'
// import notFoundImage from "../../assets/images/product/notfoundimg.jpeg"
import notFoundImage from "../../../../assets/images/product/notfoundimg.png"


const TraditionalFurniturepage = () => {
  return (
   <>
   
     
       <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'3rem', fontWeight:600, mb:3}} >#   Home Furniture</Typography>
        
         <Box sx={{ p: 5, textAlign: "center" }}>
         <Box component="img"  src={notFoundImage} alt='Product Not Found' sx={{  width: 900,   height: 500,   objectFit: "contain", }}/>
      </Box></Box>
   
   
   </>
  )
}

export default TraditionalFurniturepage
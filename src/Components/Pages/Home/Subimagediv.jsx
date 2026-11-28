import img1 from "../../../assets/images/Home/img1.webp"
import img2 from "../../../assets/images/Home/img2.webp"
import img3 from "../../../assets/images/Home/img3.webp"
import img4 from "../../../assets/images/Home/img4.webp"
import { Box } from "@mui/material";


const Subimagediv = () => {

    const subimages =[
   img1,img2,img3,img4
]
  return (
     <Box sx={{     position: "relative",
        width: "100%",
        overflow: "hidden", mt:3,
        maxWidth:1500}}>

      <Box>
          {
            subimages.map((item, index)=>{
                 
              return(
                  <Box  key={index}    component="img"   src={item}  alt={`Category ${index + 1}`}
             sx={{  width: "375px",   height: "280px", objectFit: "cover", borderRadius: "8px",   flexShrink: 0, }} />
          
              )
               
            })
        }

      </Box>
     </Box>
  )
}

export default Subimagediv
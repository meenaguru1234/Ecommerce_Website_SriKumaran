import offer1 from "../../../assets/images/Home/offercard/offer1.jfif"
import offer2 from "../../../assets/images/Home/offercard/offer2.jfif"
import offer3 from "../../../assets/images/Home/offercard/offer3.jfif"
import offer4 from "../../../assets/images/Home/offercard/offer4.jfif"
import { Box } from "@mui/material";


const OfferCardimage = () => {

    const subimages =[
   offer1, offer2, offer3, offer4
]
  return (
     <Box sx={{     position: "relative",
        width: "100%",
        overflow: "hidden", mt:3,
        maxWidth:1500, }}>

      <Box sx={{}} >
          {
            subimages.map((item, index)=>{
                 
              return(
                  <Box  key={index}    component="img"   src={item}  alt={`Category ${index + 1}`}
             sx={{  width: "370px",   height: "280px", objectFit: "cover", borderRadius: "8px", px:0.3,  flexShrink: 0, }} />
          
              )
               
            })
        }

      </Box>
     </Box>
  )
}

export default OfferCardimage
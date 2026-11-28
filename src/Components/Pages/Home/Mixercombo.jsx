import mixer1 from "../../../assets/images/Home/mixercombo/mixer1.jfif"
import mixer2 from "../../../assets/images/Home/mixercombo/mixer2.jfif"
import mixer3 from "../../../assets/images/Home/mixercombo/mixer3.jfif"
import { Box } from "@mui/material";


const Mixercombo = () => {

    const subimages =[
  mixer1, mixer2, mixer3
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
             sx={{  width: "470px",   height: "380px", objectFit: "contain", borderRadius: "8px", px:0.3,  flexShrink: 0, }} />
          
              )
               
            })
        }

      </Box>
     </Box>
  )
}

export default Mixercombo
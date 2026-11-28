

import { Box, Grid } from "@mui/material"
import contactusimg from "../../../assets/images/contactus/contactusimg.jpeg"



const ContactPage = () => {
  return (
   
    <>
    
       <Box sx={{ width:'100%'}}>
    
        <Grid container >
            <Grid size={{xs:12}}>
    
                        <Box sx={{width:"100%",display:"flex",flexDirection:"center", p:1}}>
    
                            <Box component="img" src={contactusimg} alt="notfound" sx={{maxWidth:1500,width:'100%', height:350, objectFit: "cover",
                                display: "block", }}/>
    
                        </Box>
    
    
            </Grid>
    
           
    
        </Grid>
    
    
    
    
       </Box>
    
    </>
  )
}

export default ContactPage
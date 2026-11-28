// import React from 'react'

import { Box, Grid } from "@mui/material"
import heroimg from "../../../assets/images/Home/heroimg.jpeg"

const Hero = () => {
  return (
   <Box sx={{position:'relative', background:'black'}}>

    <Grid container >
        <Grid size={{xs:12}}>

                    <Box sx={{height:"100%",display:"flex",flexDirection:"column", p:1}}>

                        <Box component="img" src={heroimg} sx={{maxHeight:350, objectFit: "cover",display: "block", }}/>

                    </Box>


        </Grid>

       

    </Grid>




   </Box>
  )
}

export default Hero
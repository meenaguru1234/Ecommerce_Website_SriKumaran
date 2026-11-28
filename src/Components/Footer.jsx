import Box from '@mui/material/Box';
import KitKatLogo from "../assets/Images/companylogo.png"
import Typography from '@mui/material/Typography';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import AddIcCallOutlinedIcon from '@mui/icons-material/AddIcCallOutlined';
import DownloadingOutlinedIcon from '@mui/icons-material/DownloadingOutlined';
import SubscriptionsOutlinedIcon from '@mui/icons-material/SubscriptionsOutlined';
import CopyrightOutlinedIcon from '@mui/icons-material/CopyrightOutlined';
import Grid from '@mui/material/Grid';
import { CommonButton } from './StyledComponents/CommonButton';
import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
     <Box sx={{backgroundColor:"white",mt:4,p:3,pb:1}}>
        <hr/>
            <Grid container spacing={{xs:6,lg:0}} sx={{display:"flex",borderBottom:"1px solid white",pb:1, gap:'10px', mb:2,justifyContent:'space-around' }}>
                <Grid size={{xs:12,sm:6,md:5,lg:2.4}} sx={{display:"flex",flexDirection:"column",alignItems:{xs:'center',md:"start"},gap:2,px:3}}>
                    <Box component={'img'} src={KitKatLogo} sx={{height:"70px"}}/>
                    <Typography component={'p'} sx={{color:"black",fontSize:"13px",textAlign:{xs:"center",md:"center"}}}>
                        Quality furniture for modern living.</Typography>
                  
                </Grid>
                <Grid size={{xs:12,sm:6,md:3,lg:2}} sx={{}}>
                    <Typography component={'h1'} variant='h6' sx={{fontSize:"16px",fontWeight:600,textAlign:{xs:"center",md:"start"}, color:'black'}}>Policies</Typography>
                    <Box sx={{display:"flex",flexDirection:"column",alignItems:{xs:"center",md:'start'},gap:1,mt:2}}>
                        <Typography   component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>Privacy Policy</Typography>
                        <Typography  component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>Terms & Conditions</Typography>
                          <Typography component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>Return Policy</Typography>
                    </Box>
                </Grid>

                 <Grid size={{xs:12,sm:6,md:3,lg:2}} sx={{}}>
                    <Typography component={'h1'} variant='h6' sx={{fontSize:"16px",fontWeight:600,textAlign:{xs:"center",md:"start"}, color:'black'}}>Support</Typography>
                    <Box sx={{display:"flex",flexDirection:"column",alignItems:{xs:"center",md:'start'},gap:1,mt:2}}>
                        <Typography   component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>Contact Us</Typography>
                        <Typography  component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>About Us</Typography>
                    </Box>
                </Grid>

                <Grid size={{xs:12,sm:6,md:3,lg:2}} sx={{}}>
                    <Typography component={'h1'} variant='h6' sx={{fontSize:"16px",fontWeight:600,textAlign:{xs:"center",md:"start"}, color:'black'}}>Company</Typography>
                    <Box sx={{display:"flex",flexDirection:"column",alignItems:{xs:"center",md:'start'},gap:1,mt:2}}>
                        <Typography   component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>About Company</Typography>
                        <Typography  component={Link} to="/#" sx={{fontSize:"12px",color: "black",textDecoration: "none",
                         "&:hover": {  color: "#FA761E", },}}>Get in Touch</Typography>
                    </Box>
                </Grid>             
          
            
              
            </Grid>
              
                    <Box sx={{display:"flex", justifyContent:'center',alignItems:{xs:"center",md:'center'},gap:4,mt:2, }}>
                     <FaFacebook size={25} color='blue'/>
                     <FaInstagram size={25} color='#f60c52'/>
                     <FaYoutube size={25} color='#f80505'/>
                    </Box>
                    <Box sx={{display:"flex", justifyContent:'center',alignItems:{xs:"center",md:'center'},gap:4,mt:2, }}>
                   <Typography>© 2026 Sri Kumaran Furniture. All rights reserved</Typography>
                    </Box>
              
          
            
        </Box>
  )
}

export default Footer
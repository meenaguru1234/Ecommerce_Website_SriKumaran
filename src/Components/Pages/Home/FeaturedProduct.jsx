
import { Box,  Typography,  } from "@mui/material";
import CommonButton from "@mui/material/Button"
import product1 from "../../../assets/images/Home/featuredproduct/product1.jfif"
import product2 from "../../../assets/images/Home/featuredproduct/product2.jfif"
import product3 from "../../../assets/images/Home/featuredproduct/product3.jpg"
import product4 from "../../../assets/images/Home/featuredproduct/product4.jfif"
import product5 from "../../../assets/images/Home/featuredproduct/product5.jfif"

const FeaturedProduct = () => {

const flashsale = [
  {
    name:product1,
    title:'Kleeno by Cello Cyclone  Deluxe  Spin Mop Bucket',
    amount: 1227,
    oldAmount: 1594,
  },
  {
    name:product2,
    title:'Kleeno by Cello 2 in 1 Window Cleaner with Wiper',
    amount:524,
    oldAmount: 699,
  },
  {
    name:product3,
    title:'Kleeno by Cello Ultra Microfiber Cloth',
    amount:149,
    oldAmount: 199,
  },
  {
    name:product4,
    title:'Kleeno by Cello Ultra Floor Wiper With Pipe',
    amount:226,
    oldAmount: 281,
  },
  {
    name:product5,
    title:'Kleeno by Cello  Tile Scrubber Plastic Brush',
    amount:178,
    oldAmount: 231,
  },

];
  return (
     <Box sx={{   width: "100%", overflow: "hidden", mt:3,    maxWidth:1400,    mx: "auto", px: { xs: 2, md: 4 },  }}>

      <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Featured Products</Typography>

          <Box sx={{ display: "grid",  gridTemplateColumns: {  sm: "1fr",  md: "repeat(5, 1fr)",  },  
          gridTemplateRows: {  xs: "auto",  md: "repeat(2, 250px)",}, gap: 2, }}>

            {
            flashsale.slice(0, 5).map((item, index)=>{
                 
              return(
          
                     <Box  key={index}  sx={{      gridColumn: index === 0 ? "span 3" : "span 1",  gridRow: index === 0 ? "span 2" : "span 1",
                                    border: "1px solid #ddd",  borderRadius: 2, overflow: "hidden",}}>

                        <Box sx={{ position: "absolute",   top: 25,  left: 22,  backgroundColor: "#d42421",   color: "#fff", px: 1.2,
                              py: 0.5,  borderRadius: "10px",  fontSize: "12px",  fontWeight: 600,  zIndex: 1, }} >
                             {Math.round(
                                ((item.oldAmount - item.amount) / item.oldAmount) * 100
                              )}
                              % OFF
                            </Box>
                <Box   component="img"   src={item.name}  alt={`Category ${index + 1}`}
             sx={{  width: "100%",   height: "100%", objectFit: "contain", borderRadius: 2,   flexShrink: 0,border:'10px solid #e6e1e1' }} />
          
                 <Typography sx={{fontWeight:500, mt:1.5, height:48, overflow:'hidden'}}>{flashsale[0].title}</Typography>
                <Box component={'span'} sx={{display:'flex', flexDirection:'row', justifyContent:'center', gap:1}}>
                   <Typography sx={{fontWeight:600,  alignItems:'left', color:'#0693f8', mt:1,}}>Rs. {flashsale[0].amount}.00  </Typography>
                 <Typography sx={{ fontSize: "14px",  color: "#777", textDecoration: "line-through", mt:1 }} > Rs. {flashsale[0].oldAmount}.00 </Typography>
                 </Box>
                 <CommonButton sx={{border:'1px solid #0693f8', width:'100%',mt:2, borderradius:"5px",}}>Add</CommonButton>

             </Box>
             
        
              )
               
            })
        }

          </Box>
      </Box>
     </Box>
  )
}

export default FeaturedProduct
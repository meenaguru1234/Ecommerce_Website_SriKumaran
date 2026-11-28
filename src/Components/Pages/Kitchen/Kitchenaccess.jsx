
import { Box,  Typography,  } from "@mui/material";
import CommonButton from "@mui/material/Button"
import { useNavigate } from "react-router-dom";
import kitchenaccessories from "./KitchenData"


const kitchenaccess = ( {handleAddToCart} ) => {

  const navigate = useNavigate()

// const kitchenaccessories = [

//   {
//     id:1,
//     name:kitimg1,
//     title:'Attractive Whisks',
//     amount:180,
//     oldAmount: 198,
//   },
//   {
//     id:2,
//     name:kitimg2,
//     title:'Graceful Spoons',
//     amount:181,
//     oldAmount: 190,
//   },
//   {
//     id:3,
//     name:kitimg3,
//     title:'Classic Tadka pans',
//     amount:144,
//     oldAmount: 168,
//   },
//   {
//     id:4,
//     name:kitimg4,
//     title:'Everyday Spoons ',
//     amount:121,
//     oldAmount: 143,
//   },
//    {
//     id:5,
//     name:kitimg5,
//     title:'Designer Whisks',
//     amount:156,
//     oldAmount: 199,
//   },  
//   {
//     id:6,
//     name:kitimg6,
//     title:'Classic Other Kitchen Tools',
//     amount:237,
//     oldAmount: 289,
//   },
//   {
//     id:7,
//     name:kitimg7,
//     title:'Stylo Spoons',
//     amount:93,
//     oldAmount: 99,
//   },
//   {
//     id:8,
//     name:kitimg8,
//     title:'Unique Spatulas',
//     amount:116,
//     oldAmount: 152,
//   },
//   {
//     id:9,
//     name:kitimg9,
//     title:'Unique Spoons',
//     amount:129,
//     oldAmount: 193,
//   },
//    {
//     id:10,
//     name:kitimg10,
//     title:'Fancy Whisks',
//     amount:146,
//     oldAmount: 199,
//   },
//      {
//     id:11,
//     name:kitimg11,
//     title:'Elite Spoons',
//     amount:205,
//     oldAmount: 299,
//   },   
//   {
//     id:12,
//     name:kitimg12,
//     title:'Fancy Spoons',
//     amount:56,
//     oldAmount: 88,
//   },
//      {
//     id:13,
//     name:kitimg13,
//     title:'Copper Bottom Handi Pot 5 pieces',
//     amount:567,
//     oldAmount: 589,
//   },
//      {
//     id:14,
//     name:kitimg14,
//     title:'Essential Spoons',
//     amount:203,
//     oldAmount: 298,
//   },
//      {
//     id:15,
//     name:kitimg15,
//     title:'Fancy Spoons',
//     amount:86,
//     oldAmount: 99,
//   },
// ];


  return (

    
  <>


  
     <Box sx={{   width: "100%", overflow: "hidden", mt:3,    maxWidth:1400,    mx: "auto", px: { xs: 2, md: 4 },  }}>

      <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Kitchen Accessories</Typography>
          <Box sx={{ display: "grid",  gridTemplateColumns: {  xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)",  }, gap: 2, }}>
            {
            kitchenaccessories.map((item, index)=>{
                 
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

export default kitchenaccess
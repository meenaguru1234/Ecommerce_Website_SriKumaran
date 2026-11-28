
import { Box,  Typography,  } from "@mui/material";
import CommonButton from "@mui/material/Button"
import cleaningaccessories from "./CleaningAccessoriesData"
import { useNavigate } from "react-router-dom";


const CleaningHome = ( {handleAddToCart} ) => {

  const navigate = useNavigate()

// const cleaningaccessories = [
//   {
//     id:1,
//     name:cleanimg1,
//     title:'TrendingCleaning Gloves',
//     amount: 167,
//     oldAmount: 194,
//   },
//   {
//     id:2,
//     name:cleanimg2,
//     title:'Bathroom Brushes',
//     amount:94,
//     oldAmount: 99,
//   },
//   {
//     id:3,
//     name:cleanimg3,
//     title:'New Collection of Cleaning Products',
//     amount:189,
//     oldAmount: 199,
//   },
//   {
//     id:4,
//     name:cleanimg4,
//     title:'Useful Scrubes & Sponges',
//     amount:149,
//     oldAmount: 281,
//   },
//   {
//     id:5,
//     name:cleanimg5,
//     title:'Modern Cleaning Gloves',
//     amount:155,
//     oldAmount: 231,
//   },
//   {
//     id:6,
//     name:cleanimg6,
//     title:'Desinger Cleaning Set',
//     amount:150,
//     oldAmount: 189,
//   },
//   {
//     id:7,
//     name:cleanimg7,
//     title:'Plastic Toilet Brushes',
//     amount:98,
//     oldAmount: 99,
//   },
//   {
//     id:8,
//     name:cleanimg8,
//     title:'Modern Feather Dusters',
//     amount:143,
//     oldAmount: 198,
//   },
//   {
//     id:9,
//     name:cleanimg9,
//     title:'Mop Sticks',
//     amount:114,
//     oldAmount: 193,
//   },
//    {
//     id:10,
//     name:cleanimg10,
//     title:'Useful Cleaning Gloves',
//     amount:114,
//     oldAmount: 199,
//   },
//      {
//     id:11,
//     name:cleanimg11,
//     title:'Wonderful Scrubs & Sponges',
//     amount:149,
//     oldAmount: 199,
//   },   
//   {
//     id:12,
//     name:cleanimg12,
//     title:'Unique Scrubs & Sponges',
//     amount:119,
//     oldAmount: 149,
//   },
//      {
//     id:13,
//     name:cleanimg13,
//     title:'Wonderful Cleaning Sets',
//     amount:99,
//     oldAmount: 129,
//   },
//      {
//     id:14,
//     name:cleanimg14,
//     title:'Designer Cleaning Gloves',
//     amount:129,
//     oldAmount: 159,
//   },
//      {
//     id:15,
//     name:cleanimg15,
//     title:'Classy Scrubes & Sponges',
//     amount:99,
//     oldAmount: 199,
//   },
// ];


  return (

    
  <>


  
     <Box sx={{   width: "100%", overflow: "hidden", mt:3,    maxWidth:1400,    mx: "auto", px: { xs: 2, md: 4 },  }}>

      <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Cleaning Accessories</Typography>
          <Box sx={{ display: "grid",  gridTemplateColumns: {  xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)",  }, gap: 2, }}>
            {
            cleaningaccessories.map((item, index)=>{
                 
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

export default CleaningHome
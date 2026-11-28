
import { Box,  Typography,  } from "@mui/material";
import CommonButton from "@mui/material/Button"
import poojaitems from "./PoojaDatas"
import { useNavigate } from "react-router-dom";


const Poojaitems = ( {handleAddToCart} ) => {

  const navigate = useNavigate()

// const poojaitems = [
//   {
//     id:1,
//     name:poojaimg1,
//     title:'Classic Pooja Articles',
//     amount: 187,
//     oldAmount: 194,
//   },
//   {
//     id:2,
//     name:poojaimg2,
//     title:'Trendy Pooja Articles',
//     amount:134,
//     oldAmount: 199,
//   },
//   {
//     id:3,
//     name:poojaimg3,
//     title:'Alluring Pooja Articles',
//     amount:121,
//     oldAmount: 199,
//   },
//   {
//     id:4,
//     name:poojaimg4,
//     title:'Elegant Pooja Articles',
//     amount:139,
//     oldAmount: 181,
//   },
//   {
//     id:5,
//     name:poojaimg5,
//     title:'Royal Incense Sticks',
//     amount:105,
//     oldAmount: 131,
//   },
//   {
//     id:6,
//     name:poojaimg6,
//     title:'Classy Idols & Figurines',
//     amount:292,
//     oldAmount: 389,
//   },
//   {
//     id:7,
//     name:poojaimg7,
//     title:'Elite Idols & Figuriness',
//     amount:120,
//     oldAmount: 199,
//   },
//   {
//     id:8,
//     name:poojaimg8,
//     title:'Elite Pooja Ariticles',
//     amount:143,
//     oldAmount: 198,
//   },
//   {
//     id:9,
//     name:poojaimg9,
//     title:'Trendy Pooja Articles',
//     amount:114,
//     oldAmount: 193,
//   },
//    {
//     id:10,
//     name:poojaimg10,
//     title:'Graceful Puja Articles',
//     amount:144,
//     oldAmount: 199,
//   },
//      {
//     id:11,
//     name:poojaimg11,
//     title:'Attractive Pooja Articles',
//     amount:149,
//     oldAmount: 199,
//   },   
//   {
//     id:12,
//     name:poojaimg12,
//     title:'Fashionable Puja Articles',
//     amount:169,
//     oldAmount: 199,
//   },
//      {
//     id:13,
//     name:poojaimg13,
//     title:'Alluring Pooja Articles',
//     amount:143,
//     oldAmount: 189,
//   },
//      {
//     id:14,
//     name:poojaimg14,
//     title:'Elegant Pooja Articles',
//     amount:141,
//     oldAmount: 159,
//   },
//      {
//     id:15,
//     name:poojaimg15,
//     title:'Classy  Pooja Articles',
//     amount:199,
//     oldAmount: 299,
//   },
// ];


  return (

    
  <>


  
     <Box sx={{   width: "100%", overflow: "hidden", mt:3,    maxWidth:1400,    mx: "auto", px: { xs: 2, md: 4 },  }}>

      <Box sx={{border:'1px solid #e6e1e1',    borderRadius: 3,    p: { xs: 2, md: 4 },}}>
        <Typography sx={{fontSize:'2rem', fontWeight:600, mb:3}}>Pooja Items</Typography>
          <Box sx={{ display: "grid",  gridTemplateColumns: {  xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(5, 1fr)",  }, gap: 2, }}>
            {
            poojaitems.map((item, index)=>{
                 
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

export default Poojaitems
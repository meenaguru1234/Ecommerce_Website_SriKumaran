import { useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import bathroomacc from "../../../assets/images/Home/bathroomacc.avif";
import cleaningaccessories from "../../../assets/images/Home/cleaningaccessories.jpg";
import electricalaccessfories from "../../../assets/images/Home/electricalaccessfories.avif";
import homefurniture from "../../../assets/images/Home/homefurniture.jpg";
import kitchenappliances from "../../../assets/images/Home/kitchenappliances.jpg";
import kitchenutensils from "../../../assets/images/Home/kitchenutensils.webp";
import officefurniture from "../../../assets/images/Home/officefurniture.jfif";
import poojaitems from "../../../assets/images/Home/poojaitems.jfif";
import traditionalfurrniture from "../../../assets/images/Home/traditionalfurrniture.jfif";



const images = [
  {
    name:bathroomacc,
    title:'Bathroom Accessories'
  },
  {
    name:cleaningaccessories,
    title:'Cleaning Accessories'
  },
  {
    name:electricalaccessfories,
    title:'Electrical Accessfories'
  },

  {
    name:homefurniture,
    title:'Home Furniture'
  },
  {
    name:kitchenappliances,
    title:'Kitchen Appliances'
  },
  {
    name:kitchenutensils,
    title:'Kitchen Utensils'
  },
  {
    name:officefurniture,
    title:'Office Furniture'
  },
  {
    name:poojaitems,
    title:'Pooja Items'
  },
  {
    name:traditionalfurrniture,
    title:'Traditional Furrniture'
  },
];



const Category = () => {
  const sliderRef = useRef(null);

  // Duplicate images
  const sliderImages = [...images, ...images];

  const imageWidth = 250;
  const gap = 1;
  const moveWidth = imageWidth + gap;

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      const slider = sliderRef.current;

      if (!slider) return;

      slider.scrollLeft += moveWidth;

      // 10 images mudinjathum first 10 images-ku reset
      if (slider.scrollLeft >= images.length * moveWidth) {
        slider.scrollLeft = 0;
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);


  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden", mt:3,
        maxWidth:1500
      }}
    >

   
           <Typography sx={{fontSize:'2rem', fontWeight:700}}>Shop by Category</Typography>
   

      {/* SLIDER */}
      <Box ref={sliderRef}  sx={{   display: "flex",    gap: "16px",   overflowX: "hidden",    px: 1,   scrollBehavior: "smooth",
        }} >
        {sliderImages.map((image, index) => (
             <Box  key={index}  >
                <Box   component="img"   src={image.name}  alt={`Category ${index + 1}`}
             sx={{  width: "220px",   height: "180px", objectFit: "cover", borderRadius: "8px",   flexShrink: 0, }} />
          
                 <Typography sx={{textAlign:'center', fontWeight:'bold'}}>{image.title}</Typography>
             </Box>
             
            
        ))}
  
     </Box>

  

  
    </Box>
  );
};

export default Category;
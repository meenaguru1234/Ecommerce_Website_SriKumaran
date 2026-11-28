import { Box } from '@mui/material'

import Hero from './Hero'
import Category from './Category'
import Subimagediv from './Subimagediv'
import Flashsale from './Flashsale'
import OfferCardimage from './OfferCardimage'
import NewArrival from './NewArrival'
import Mixercombo from './Mixercombo'
import FeaturedProduct from './FeaturedProduct'

const HomeIndex = ( {handleAddToCart}) => {
  return (
    
    <Box>

        <Hero/>
        <Category/>
        <Subimagediv/>
        <Flashsale handleAddToCart={handleAddToCart} />
        <OfferCardimage/>
        <FeaturedProduct/>
        <Mixercombo/>
        <NewArrival handleAddToCart={handleAddToCart}/>




    </Box>
  )
}

export default HomeIndex
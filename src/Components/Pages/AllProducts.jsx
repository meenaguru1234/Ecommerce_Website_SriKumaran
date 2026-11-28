import flashsale from "./Home/FlashSaleData";
import cleaningaccessories from "./CleaningAccessories/CleaningAccessoriesData"
import poojaitems from "./PoojaItems/PoojaDatas";
import electricalaccessories from "./Electrical/ElectricalData";
import bathaccessories from "./BathroomAccessories/BathData";
import kitchenaccessories from "./Kitchen/KitchenData";
import kitaccData from "./More/KitchenAppliances/KitAccData";
import HomeFurniData from "./More/HomeFurniture/HomeFurniData";
import NewArrivalDatas from "./Home/NewArrivalDatas";



  const AllProducts = [

    ...flashsale,
    ...cleaningaccessories,
    ...poojaitems,
    ...electricalaccessories,
    ...bathaccessories,
    ...kitchenaccessories,
    ...kitaccData,
    ...HomeFurniData,
    ...NewArrivalDatas
    

    ]


    export default AllProducts
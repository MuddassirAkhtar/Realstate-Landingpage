import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import { VscTriangleRight } from "react-icons/vsc";
import { VscTriangleLeft } from "react-icons/vsc";




import styles from "./gallary.module.css"
import gallayr1 from "../../assets/Images/gallary1.png"
import gallayr2 from "../../assets/Images/gallary2.png"
import gallayr3 from "../../assets/Images/gallary3.png"
import gallayr4 from "../../assets/Images/gallary4.png"
import gallayr5 from "../../assets/Images/gallary5.png"


import { EffectCoverflow, Navigation  } from 'swiper/modules';


const Gallary = () => {
  
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Gallery</h1>
      <div className={styles.swipwrCnt}>
        <Swiper
        effect={'coverflow'}
        grabCursor={true}
        slidesPerView={'auto'}
        loop={true}    
        initialSlide={5}
        // spaceBetween={20}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 300,
          modifier: 1,
          slideShadows: false,
        }}
navigation={{
  nextEl: '.custom-next',
  prevEl: '.custom-prev',
}}modules={[EffectCoverflow, Navigation]}
 
        className="mySwiper"
      >
        <SwiperSlide>
        <img src={gallayr1} />
        </SwiperSlide>
        <SwiperSlide>
        <img src={gallayr2} />
        </SwiperSlide>
        <SwiperSlide>
        <img src={gallayr3} />
        </SwiperSlide>
        <SwiperSlide>
        <img src={gallayr4} />
        </SwiperSlide>
        <SwiperSlide>
        <img src={gallayr5} />
        </SwiperSlide>
        <SwiperSlide>
        <img src={gallayr5} />
        </SwiperSlide>
        
        
      </Swiper>
      
      </div>
      <div className={styles.btnCnt}> 
             <VscTriangleLeft className={`custom-prev ${styles.navBtn}`} />
  <VscTriangleRight className={`custom-next ${styles.navBtn}`} />

      </div>

      <p className={styles.para}>The accolades I have received, underscore our unwavering commitment to the highest standards of craftsmanship.</p>
    </div>
  )
}

export default Gallary

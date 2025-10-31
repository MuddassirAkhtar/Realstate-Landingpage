import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import styles from "./gallary.module.css"
import gallayr1 from "../../assets/Images/gallary1.png"
import gallayr2 from "../../assets/Images/gallary2.png"
import gallayr3 from "../../assets/Images/gallary3.png"
import gallayr4 from "../../assets/Images/gallary4.png"
import gallayr5 from "../../assets/Images/gallary5.png"


import { EffectCoverflow, Pagination } from 'swiper/modules';


const Gallary = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Gallary</h1>
      <div className={styles.swipwrCnt}>
        <Swiper
        effect={'coverflow'}
        grabCursor={true}
        slidesPerView={'auto'}
        loop={true}    
        initialSlide={3}
        spaceBetween={20}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 2,
          slideShadows: false,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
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
        
      </Swiper>
      </div>

      <p className={styles.para}>The accolades I have received, underscore our unwavering commitment to the highest standards of craftsmanship.</p>
    </div>
  )
}

export default Gallary

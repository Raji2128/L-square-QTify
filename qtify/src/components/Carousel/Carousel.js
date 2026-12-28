import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Virtual } from "swiper/modules";
import "swiper/css";
import LeftNavigationButton from "./LeftNavigationButton";
import RightNavigationButton from "./RightNavigationButton";
import styles from "./Carousel.module.css";

export default function Carousel({ data = [], renderItem }) {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncState = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  // Changing the key remounts Swiper whenever the data changes,
  // so the virtual slides are rebuilt from the loaded items.
  const swiperKey = data.map((item, index) => item.id ?? index).join("-");

  return (
    <div className={styles.carousel}>
      {!isBeginning && (
        <LeftNavigationButton onClick={() => swiperRef.current?.slidePrev()} />
      )}

      <Swiper
        key={swiperKey}
        modules={[Virtual]}
        virtual={{ addSlidesBefore: 0, addSlidesAfter: data.length }}
        slidesPerView={2}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncState(swiper);
        }}
        onSlideChange={syncState}
        className={styles.swiper}
      >
        {data.map((item, index) => (
          <SwiperSlide key={item.id ?? index} virtualIndex={index}>
            {renderItem(item)}
          </SwiperSlide>
        ))}
      </Swiper>

      {!isEnd && (
        <RightNavigationButton onClick={() => swiperRef.current?.slideNext()} />
      )}
    </div>
  );
}
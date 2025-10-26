import React from 'react';
import 'swiper/css';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, Navigation, Pagination} from 'swiper/modules';
import {YEARS_EVENTS} from '@/shared/api';
import {useSlider} from '@/features/slider-navigation';
import {ArrowLeftIcon, ArrowRightIcon} from '@/shared/ui/icons';
import {useIsMobile} from "@/shared/lib/hooks/useIsMobile.ts";
import {Slide} from "@/shared/ui/Slide/Slide.tsx";

export const Slider: React.FC = () => {
    const hook = useSlider();
    const isMobile = useIsMobile();

    const swiperNavigation = {
        nextEl: '.swiper_button_right',
        prevEl: '.swiper_button_left',
    }
 
    const swiperPagination = {
        el: '.pagination',
        clickable: true,
        renderBullet: (index: number, className: string) => {
            return `<span class="${className}"></span>`;
        },
    }

    return (
        <div className="swiper_wrapper">
            <div className="anim_wrapper active" ref={hook.slider}>
                <Swiper
                    ref={hook.sliderRef}
                    loop={false}
                    spaceBetween={0}
                    allowTouchMove={true}
                    slidesPerView={'auto'}
                    speed={1000}
                    draggable={true}
                    navigation={swiperNavigation}
                    pagination={swiperPagination}
                    modules={[Navigation, Autoplay, Pagination]}
                    className="slider"
                >
                    {YEARS_EVENTS[hook.key]?.length ? (
                        YEARS_EVENTS[hook.key]?.map((el, i) => (
                            <SwiperSlide key={i}>
                                <Slide sliderItem={el}/>
                            </SwiperSlide>
                        ))
                    ) : (
                        <SwiperSlide>
                            <div>Нет данных</div>
                        </SwiperSlide>
                    )}
                </Swiper>
                <div className="swiper_button_left swiper_button">
                    <ArrowLeftIcon width={7} height={11} strokeColor="#3877EE"/>
                </div>
                <div className="swiper_button_right swiper_button">
                    <ArrowRightIcon width={7} height={11} strokeColor="#3877EE"/>
                </div>
            </div>
            {isMobile && <div className="pagination"></div>}
        </div>
    );
};

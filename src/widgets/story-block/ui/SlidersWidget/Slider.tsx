import React from 'react';
import 'swiper/css';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, Navigation, Pagination} from 'swiper/modules';
import {YEARS_EVENTS} from '@/shared/api';
import {useSlider} from '@/features/slider-navigation';

export const Slider: React.FC = () => {
    const hook = useSlider();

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
                    navigation={{
                        nextEl: '.swiper_button_right',
                        prevEl: '.swiper_button_left'
                    }}
                    pagination={{
                        el: '.pagination',
                        clickable: true,
                        renderBullet: (index, className) => {
                            return `<span class="${className}"></span>`;
                        }
                    }}
                    modules={[Navigation, Autoplay, Pagination]}
                    className='slider'
                >
                    {YEARS_EVENTS[hook.key]?.length ?
                        YEARS_EVENTS[hook.key]?.map((el, i) => (
                            <SwiperSlide key={i}>
                                <div className="year">{el.year}</div>
                                <div className="description">{el.text}</div>
                            </SwiperSlide>
                        ))
                        : <div>Нет данных</div>}
                </Swiper>
                <div className="swiper_button_left swiper_button">
                    <svg width="7" height="11" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.49988 0.750001L2.24988 7L8.49988 13.25" stroke="#3877EE" strokeWidth="2"/>
                    </svg>
                </div>
                <div className="swiper_button_right swiper_button">
                    <svg width="7" height="11" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.50012 0.750001L7.75012 7L1.50012 13.25" stroke="#3877EE" strokeWidth="2"/>
                    </svg>
                </div>
            </div>
            <div className="pagination"></div>
        </div>
    );
};

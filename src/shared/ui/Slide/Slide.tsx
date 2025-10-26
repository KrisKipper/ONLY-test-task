import React from "react";
import type {SliderItem} from "@/entities/slider/model/types";
import './index.scss';

type Props = {
    sliderItem: SliderItem,
}

export const Slide = ({sliderItem}: Props) => {
    return (
        <div className="swiper-slide">
            <div className="year">{sliderItem.year}</div>
            <div className="description">{sliderItem.text}</div>
        </div>
    )
}

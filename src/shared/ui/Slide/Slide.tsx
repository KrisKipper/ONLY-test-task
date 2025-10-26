import React from "react";
import './index.scss';
import type {SliderItem} from "@/shared/lib/types/slider.ts";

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

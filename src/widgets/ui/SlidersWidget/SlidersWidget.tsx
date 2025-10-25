import React from 'react';
import {ButtonsBlock} from './ButtonsBlock.tsx';
import {Slider} from './Slider.tsx';
import './SlidersWidget.scss';

export const SlidersWidget: React.FC = () => {
    return (
        <div className="sliders_container">
            <ButtonsBlock/>
            <Slider/>
        </div>
    );
};

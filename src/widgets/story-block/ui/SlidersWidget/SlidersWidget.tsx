import React from 'react';
import { ButtonsBlock } from './ButtonsBlock';
import { Slider } from './Slider';
import './SlidersWidget.scss';

export const SlidersWidget: React.FC = () => {
    return (
        <div className='sliders_container'>
            <ButtonsBlock />
            <Slider />
        </div>
    );
};

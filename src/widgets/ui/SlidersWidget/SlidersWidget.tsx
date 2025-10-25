import React from 'react';
import {YearsSwitcher} from '@/features/YearsSwitcher/YearsSwitcher.tsx';
import {Slider} from './Slider.tsx';
import './SlidersWidget.scss';

export const SlidersWidget: React.FC = () => {
    return (
        <div className="sliders_container">
            <YearsSwitcher/>
            <Slider/>
        </div>
    );
};

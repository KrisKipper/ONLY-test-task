import React from 'react';
import {YearsSwitcher} from '@/features/YearsSwitcher/YearsSwitcher';
import {Slider} from './Slider';
import './SlidersWidget.scss';

export const SlidersWidget: React.FC = () => {
    return (
        <div className="sliders_container">
            <YearsSwitcher/>
            <Slider/>
        </div>
    );
};

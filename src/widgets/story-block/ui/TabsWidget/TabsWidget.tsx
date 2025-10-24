import React from 'react';
import { Circle } from './Circle';
import { Title } from '@/shared/ui';
import { Years } from './Years';
import './TabsWidget.scss';

export const TabsWidget: React.FC = () => {
    return (
        <div className='tabs_container'>
            <Title />
            <div className="circle_wrapper">
                <Circle />
                <Years />
            </div>
        </div>
    );
};

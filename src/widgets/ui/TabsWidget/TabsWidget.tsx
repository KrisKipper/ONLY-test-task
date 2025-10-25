import React from 'react';
import {Circle} from '@/features/Circle/Circle.tsx';
import {Years} from './Years.tsx';
import './TabsWidget.scss';

export const TabsWidget: React.FC = () => {
    return (
        <div className="tabs_container">
            <h1>Исторические даты</h1>
            <div className="circle_wrapper">
                <Circle/>
                <Years/>
            </div>
        </div>
    );
};

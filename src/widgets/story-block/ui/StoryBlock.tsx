import React from 'react';
import { TabsWidget } from './TabsWidget';
import { SlidersWidget } from './SlidersWidget';

export const StoryBlock: React.FC = () => {
    return (
        <div className="wrapper">
            <TabsWidget />
            <SlidersWidget />
        </div>
    );
};

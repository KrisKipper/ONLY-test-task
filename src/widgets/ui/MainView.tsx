import React from 'react';
import { TabsWidget } from './TabsWidget/TabsWidget';
import { SlidersWidget } from './SlidersWidget/SlidersWidget';

export const MainView: React.FC = () => {
  return (
    <div className="wrapper">
      <TabsWidget />
      <SlidersWidget />
    </div>
  );
};

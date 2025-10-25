import React from 'react';
import {YEARS_TABS} from '@/shared/api';
import type {CirclePosition} from '@/entities/tab';
import {CirclePoint} from '@/shared/ui/CirclePoint/CirclePoint.tsx';
import {useCircle} from "@/features/Circle/model/useCircle.ts";
import './Circle.scss'


interface NavigationPoint {
    position: CirclePosition;
}

export const Circle: React.FC = () => {
    const {currentTab, switchToTab, rotationAngle, navigationPoints} =
        useCircle();

    return (
        <div
            className="circle"
            style={{
                transform: `translate(-50%, -50%) rotate(${rotationAngle}deg)`,
            }}
        >
            {navigationPoints.map((point: NavigationPoint, index: number) => (
                <CirclePoint
                    key={`tab-year-${index}`}
                    index={index}
                    position={point.position}
                    isActive={currentTab === index + 1}
                    onSelect={() => switchToTab(index + 1)}
                    label={YEARS_TABS[index + 1]?.name || ''}
                    rotationOffset={rotationAngle}
                />
            ))}
        </div>
    );
};

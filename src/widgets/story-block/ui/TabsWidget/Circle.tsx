import React, {useMemo} from 'react';
import {YEARS_TABS} from '@/shared/api';
import {useCircle} from '@/features/tab-switching';
import type {CirclePosition} from '@/entities/tab';
import {CirclePoint} from "@/shared/ui/CirclePoint/CirclePoint.tsx";

interface NavigationPoint {
    position: CirclePosition;
}


export const Circle: React.FC = () => {
    const {currentTab, switchToTab, getNavigationPoints, rotationAngle} = useCircle();

    const navigationPoints = useMemo(() => getNavigationPoints, [getNavigationPoints]);

    return (
        <div
            className="circle"
            style={{
                transform: `translate(-50%, -50%) rotate(${rotationAngle}deg)`
            }}
        >
            {navigationPoints.map((point: NavigationPoint, index: number) => (
                <CirclePoint
                    key={`nav-point-${index}`}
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

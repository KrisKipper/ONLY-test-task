import React from 'react';
import {YEARS_TABS} from '@/shared/api/data';
import {CirclePoint} from '@/shared/ui/CirclePoint/CirclePoint';
import {useCircle} from "@/features/Circle/model/useCircle";
import './Circle.scss'
import type {CirclePosition} from "@/shared/lib/types/circle.ts";
import {useIsMobile} from "@/shared/lib/hooks/useIsMobile.ts";


interface NavigationPoint {
    position: CirclePosition;
}

export const Circle: React.FC = () => {
    const {currentTab, switchToTab, rotationAngle, navigationPoints} = useCircle();
    const isMobile = useIsMobile();

    return (
        <>
            {!isMobile && (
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
            )}
        </>
    );
};

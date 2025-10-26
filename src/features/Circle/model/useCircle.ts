import {YEARS_TABS} from '@/shared/api/data';
import {setTab} from '@/entities/tab/model/slice';
import {useMemo} from 'react';
import {CIRCLE_CONFIG} from '@/shared/config/constants.ts';
import {useAppDispatch, useAppSelector} from "@/shared/lib/hooks/redux.ts";
import type {CirclePosition} from "@/shared/lib/types/circle.ts";
import {selectCurrentTab} from "@/entities/tab/model/selectors.ts";

interface NavigationPoint {
    position: CirclePosition;
}

export const useCircle = () => {
    const currentTab = useAppSelector(selectCurrentTab);
    const dispatch = useAppDispatch();

    const totalSections = Object.keys(YEARS_TABS)?.length;
    const angleIncrement = (2 * Math.PI) / totalSections;
    const rotationAngle =
        CIRCLE_CONFIG.BASE_ROTATION -
        (currentTab - 1) * (CIRCLE_CONFIG.FULL_CIRCLE / totalSections);

    const navigationPoints = useMemo((): NavigationPoint[] => {
        return Array.from({length: totalSections}).map((_, index) => {
            const currentAngle = index * angleIncrement;
            const xCoordinate =
                CIRCLE_CONFIG.RADIUS + CIRCLE_CONFIG.RADIUS * Math.cos(currentAngle);
            const yCoordinate =
                CIRCLE_CONFIG.RADIUS + CIRCLE_CONFIG.RADIUS * Math.sin(currentAngle);

            return {
                position: {
                    left: `${xCoordinate}px`,
                    top: `${yCoordinate}px`,
                },
            };
        });
    }, [totalSections, angleIncrement]);

    const switchToTab = (tabNumber: number) => {
        dispatch(setTab(tabNumber));
    };


    return {
        currentTab,
        rotationAngle,
        switchToTab,
        navigationPoints
    };
};

import {YEARS_TABS} from "@/shared/api";
import {useAppDispatch, useAppSelector} from "@/shared/lib";
import type {CirclePosition} from "@/entities/tab";
import {setTab} from "@/entities/tab";

export function useCircle() {
    const tab = useAppSelector((state) => state.tab.currentTab);
    const dispatch = useAppDispatch();
    const length = Object.keys(YEARS_TABS)?.length; // Кол-во табов
    const radius = 265; // Радиус окружности
    const angleStep = (2 * Math.PI) / length; // Шаг
    const rotationAngle = 300 - (tab - 1) * (360 / length); // угол наклона при выборе

    const pagination = (): CirclePosition[] => {
        // Расчет координат для точек пагинации
        return Array.from({length: length}).map((_, i) => {
            const angle = i * (angleStep);
            const x = radius + radius * Math.cos(angle);
            const y = radius + radius * Math.sin(angle);

            return {
                left: `${x}px`,
                top: `${y}px`,
            };
        });
    };

    return {
        tab,
        rotationAngle,
        toTab: (tabNumber: number) => dispatch(setTab(tabNumber)),
        pagination,
    };
}

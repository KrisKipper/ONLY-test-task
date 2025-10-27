import {useEffect, useState} from 'react';
import {gsap} from 'gsap';
import {YEARS_TABS} from '@/shared/api/data.ts';
import {useAppSelector} from '@/shared/lib/hooks/redux.ts';
import {selectCurrentTab} from '@/entities/tab/model/selectors.ts';

export function useYears(type: 'from' | 'to') {
    const tab = useAppSelector(selectCurrentTab);
    const new_value: number = Number(YEARS_TABS[tab]?.[type]);
    const [current, setCurrent] = useState<number>(new_value);

    useEffect(() => {
        const obj = {value: current};

        gsap.to(obj, {
            value: new_value,
            duration: 1,
            onUpdate: () => {
                setCurrent(Math.round(obj.value));
            },
        });
    }, [new_value]);

    return {
        current,
    };
}

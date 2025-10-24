import {useEffect, useState} from "react";
import {gsap} from "gsap";
import {YEARS_TABS} from "@/shared/api";
import {useAppSelector} from "@/shared/lib";

export function useYears(type: "from" | "to") {
    const tab = useAppSelector((state) => state.tab.currentTab);
    const new_value: number = Number(YEARS_TABS[tab]?.[type]);
    const [current, setCurrent] = useState<number>(new_value);

    useEffect(() => {
        const obj = {value: current};

        gsap.to(obj, {
            value: new_value,
            duration: 1,
            ease: "power2.out",
            onUpdate: () => {
                setCurrent(Math.round(obj.value));
            }
        });
    }, [new_value]);

    return {
        current
    };
}

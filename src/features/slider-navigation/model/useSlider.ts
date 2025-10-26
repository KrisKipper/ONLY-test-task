import {useEffect, useRef, useState} from 'react';
import type {SwiperRef} from 'swiper/react';
import {gsap} from 'gsap';
import {useAppSelector} from "@/shared/lib/hooks/redux.ts";
import {selectCurrentTab} from "@/entities/tab/model/selectors.ts";

export function useSlider() {
    const [key, setKey] = useState<number>(1);
    const slider = useRef<HTMLDivElement | null>(null);
    const sliderRef = useRef<SwiperRef | null>(null);
    const timeout = useRef<NodeJS.Timeout | null>(null);
    const tab = useAppSelector(selectCurrentTab);

    const anim = () => {
        if (key === tab) return;

        if (timeout.current) {
            clearTimeout(timeout?.current);
        }

        if (slider.current) {
            gsap.to(slider.current, {
                opacity: 0,
                scale: 0.8,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    setKey(tab);
                    sliderRef.current?.swiper.slideTo(0, 0);

                    gsap.to(slider.current, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out',
                    });
                },
            });
        }
    };

    useEffect(() => {
        anim();

        return () => {
            if (timeout.current) {
                clearTimeout(timeout?.current);
            }
        };
    }, [tab]);

    return {
        key,
        slider,
        sliderRef,
    };
}

import React from 'react';
import {YEARS_TABS} from '@/shared/api';
import {useCircle} from '@/features/tab-switching';

export const Circle: React.FC = () => {
    const {tab, toTab, pagination, rotationAngle} = useCircle();

    return (
        <div className="circle" style={{transform: `translate(-50%, -50%) rotate(${rotationAngle}deg)`}}>
            {pagination().map((pos, i) => (
                <div key={i} className="point_container" style={{...pos, transform: `rotate(${-rotationAngle}deg)`}}>
                    <div className={`point ${tab == i + 1 ? 'active' : ''}`} onClick={() => toTab(i + 1)}>
                        <p>{i + 1}</p>
                    </div>
                    <div className={`label ${tab == i + 1 ? 'active' : ''}`}>{YEARS_TABS[i + 1]?.name}</div>
                </div>
            ))}
        </div>
    );
};

import React from 'react';
import {useYears} from '@/features/tab-switching/model/useYears';
import './index.scss';

interface YearItemProps {
    type: 'from' | 'to';
}

export const YearItem: React.FC<YearItemProps> = ({type}) => {
    const {current} = useYears(type);

    return <div className={`year_item ${type}`}>{current}</div>;
};

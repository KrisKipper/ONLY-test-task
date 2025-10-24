import React from 'react';
import {YearItem} from '@/shared/ui';

export const Years: React.FC = () => {
    return (
        <div className='tab_years'>
            <YearItem type='from'/>
            <YearItem type='to'/>
        </div>
    );
};

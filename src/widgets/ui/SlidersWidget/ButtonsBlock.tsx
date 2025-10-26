import React from 'react';
import {YEARS_TABS} from '@/shared/api';
import {useAppDispatch, useAppSelector} from '@/shared/lib';
import {nextTab, prevTab} from '@/entities/tab';
import {ArrowLeftIcon, ArrowRightIcon} from '@/shared/ui/icons';

export const ButtonsBlock: React.FC = () => {
    const tab = useAppSelector(state => state.tab.currentTab);
    const dispatch = useAppDispatch();
    const length = Object.keys(YEARS_TABS).length || 0;

    return (
        <div className="buttons_block">
            <div className="tabs">
                {tab.toString().padStart(2, '0')} / {length.toString().padStart(2, '0')}
            </div>
            <div className="flex">
                <button
                    onClick={() => dispatch(prevTab())}
                    className={`prev ${tab <= 1 ? 'disable' : ''}`}
                >
                    <ArrowLeftIcon />
                </button>
                <button
                    onClick={() => dispatch(nextTab(length))}
                    className={`next ${tab >= length ? 'disable' : ''}`}
                >
                    <ArrowRightIcon />
                </button>
            </div>
        </div>
    );
};

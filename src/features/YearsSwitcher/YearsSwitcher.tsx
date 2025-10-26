import React from 'react';
import {ArrowLeftIcon, ArrowRightIcon} from '@/shared/ui/icons';
import {useYearsSwitcher} from "@/features/YearsSwitcher/model/useYearsSwitcher.ts";
import './index.scss';

export const YearsSwitcher: React.FC = () => {
    const {
        showPrevTab,
        showNextTab,
        isDisabledNextButton,
        isDisabledPrevButton,
        currentTab,
        summaryTabs
    } = useYearsSwitcher();

    return (
        <div className="container">
            <div className="tabs">
                {currentTab} / {summaryTabs}
            </div>
            <div className="flex">
                <button
                    disabled={isDisabledPrevButton}
                    onClick={showPrevTab}
                    className={`prev ${isDisabledPrevButton ? 'disable' : ''}`}
                >
                    <ArrowLeftIcon/>
                </button>
                <button
                    disabled={isDisabledNextButton}
                    onClick={showNextTab}
                    className={`next ${isDisabledNextButton ? 'disable' : ''}`}
                >
                    <ArrowRightIcon/>
                </button>
            </div>
        </div>
    );
};

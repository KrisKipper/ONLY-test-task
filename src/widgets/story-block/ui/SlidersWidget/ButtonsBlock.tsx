import React from 'react';
import { YEARS_TABS } from '@/shared/api';
import { useAppDispatch, useAppSelector } from '@/shared/lib';
import { nextTab, prevTab } from '@/entities/tab';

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
          <svg
            width="10"
            height="14"
            viewBox="0 0 10 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.49988 0.750001L2.24988 7L8.49988 13.25"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>
        <button
          onClick={() => dispatch(nextTab(length))}
          className={`next ${tab >= length ? 'disable' : ''}`}
        >
          <svg
            width="10"
            height="14"
            viewBox="0 0 10 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.50012 0.750001L7.75012 7L1.50012 13.25"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

import type { RootState } from '@/app/providers/store-provider';

export const selectCurrentTab = (state: RootState) => state.tab.currentTab;

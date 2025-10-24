import {createSlice, type PayloadAction} from '@reduxjs/toolkit';

interface TabState {
    currentTab: number;
}

const initialState: TabState = {
    currentTab: 1,
};

const tabSlice = createSlice({
    name: 'tab',
    initialState,
    reducers: {
        setTab: (state, action: PayloadAction<number>) => {
            state.currentTab = action.payload;
        },
        nextTab: (state, action: PayloadAction<number>) => {
            const maxTab = action.payload;
            state.currentTab = state.currentTab < maxTab ? state.currentTab + 1 : 1;
        },
        prevTab: (state) => {
            state.currentTab = state.currentTab > 1 ? state.currentTab - 1 : 1;
        },
    },
});

export const {setTab, nextTab, prevTab} = tabSlice.actions;
export const tabReducer = tabSlice.reducer;

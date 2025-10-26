import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from '@/app/providers/store-provider.ts';

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAppSelector = <T>(selector: (state: RootState) => T) =>
    useSelector(selector);



import {YEARS_TABS} from "@/shared/api/data";
import {nextTab, prevTab} from "@/entities/tab/model/slice";
import {useAppDispatch, useAppSelector} from "@/shared/lib/hooks/redux.ts";
import {selectCurrentTab} from "@/entities/tab/model/selectors.ts";

export const useYearsSwitcher = () => {
    const tab = useAppSelector(selectCurrentTab);
    const dispatch = useAppDispatch();
    const length = Object.keys(YEARS_TABS).length || 0;

    const isDisabledPrevButton = tab <= 1;
    const isDisabledNextButton = tab >= length;

    const currentTab = tab.toString().padStart(2, '0');
    const summaryTabs = length.toString().padStart(2, '0');

    const showPrevTab = () => dispatch(prevTab());
    const showNextTab = () => dispatch(nextTab(length));

    return {
        showPrevTab,
        showNextTab,
        isDisabledNextButton,
        isDisabledPrevButton,
        currentTab,
        summaryTabs
    }
}

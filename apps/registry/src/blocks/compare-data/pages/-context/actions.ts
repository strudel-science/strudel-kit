/* eslint-disable @typescript-eslint/no-explicit-any */
import { CompareDataState } from './ContextProvider';

export const CompareDataActionType = {
  SET_DATA: 'SET_DATA',
  SET_SELECTED_ROWS: 'SET_SELECTED_ROWS',
  SET_COMPARISON_DATA: 'SET_COMPARISON_DATA',
  SET_COMPARING: 'SET_COMPARING',
} as const;

export type CompareDataActionTypeValue =
  (typeof CompareDataActionType)[keyof typeof CompareDataActionType];

export interface CompareDataAction {
  type: CompareDataActionTypeValue;
  payload?: any;
}

export const setData = (data: CompareDataState['data']): CompareDataAction => ({
  type: CompareDataActionType.SET_DATA,
  payload: data,
});

export const setSelectedRows = (
  rows: CompareDataState['selectedRows']
): CompareDataAction => ({
  type: CompareDataActionType.SET_SELECTED_ROWS,
  payload: rows,
});

export const setComparisonData = (
  data: CompareDataState['comparisonData'],
  columns: CompareDataState['comparisonColumns']
): CompareDataAction => ({
  type: CompareDataActionType.SET_COMPARISON_DATA,
  payload: { data, columns },
});

export const setComparing = (
  comparing: CompareDataState['comparing']
): CompareDataAction => ({
  type: CompareDataActionType.SET_COMPARING,
  payload: comparing,
});

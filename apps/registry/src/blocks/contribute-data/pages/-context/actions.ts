/* eslint-disable @typescript-eslint/no-explicit-any */
export const ContributeDataActionType = {
  RUN_CHECKS: 'RUN_CHECKS',
  FINISH_CHECKS: 'FINISH_CHECKS',
} as const;

export type ContributeDataActionTypeValue =
  (typeof ContributeDataActionType)[keyof typeof ContributeDataActionType];

export interface ContributeDataAction {
  type: ContributeDataActionTypeValue;
  payload?: any;
}

export const runChecks = (): ContributeDataAction => ({
  type: ContributeDataActionType.RUN_CHECKS,
});

export const finishChecks = (): ContributeDataAction => ({
  type: ContributeDataActionType.FINISH_CHECKS,
});

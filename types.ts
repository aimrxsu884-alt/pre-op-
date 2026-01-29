
export enum DrugType {
  DABIGATRAN = 'Dabigatran',
  FXA_INHIBITORS = 'Apixaban - Edoxaban - Rivaroxaban'
}

export enum ProcedureRisk {
  MINOR = 'Minor Risk',
  LOW = 'Low Risk',
  HIGH = 'High Risk',
  UNCERTAIN = 'Uncertain Risk'
}

export enum CrClRange {
  GE80 = '≥ 80 ml/min',
  C50_79 = '50-79 ml/min',
  C30_49 = '30-49 ml/min',
  C15_29 = '15-29 ml/min',
  LT15 = '< 15 ml/min'
}

export interface Procedure {
  name: string;
  specialty: string;
  risk: ProcedureRisk;
}

export interface EvaluationResult {
  interruptionTime: string;
  recommendation: string;
  resumeInstruction: string;
  status: 'success' | 'warning' | 'error';
}

export type NOACLogicMap = {
  [key in DrugType]: {
    [key in ProcedureRisk]: {
      [key in CrClRange]: EvaluationResult;
    };
  };
};


import { DrugType, ProcedureRisk, CrClRange, Procedure, EvaluationResult, NOACLogicMap } from './types';

export const PROCEDURES: Procedure[] = [
  { name: "Lead extraction, mechanical/laser assisted", specialty: "Electrophysiology", risk: ProcedureRisk.HIGH },
  { name: "Ablation, epicardial VT", specialty: "Electrophysiology", risk: ProcedureRisk.HIGH },
  { name: "LAAO (Watchman/Lariat)", specialty: "Electrophysiology", risk: ProcedureRisk.HIGH },
  { name: "Ablation, atrial fibrillation", specialty: "Electrophysiology", risk: ProcedureRisk.LOW },
  { name: "Implant CIED (Pacemaker/ICD)", specialty: "Electrophysiology", risk: ProcedureRisk.LOW },
  { name: "Ablation, SVT", specialty: "Electrophysiology", risk: ProcedureRisk.LOW },
  { name: "TAVR (transaortic valve replacement)", specialty: "Interventional", risk: ProcedureRisk.HIGH },
  { name: "PCI, transradial", specialty: "Interventional", risk: ProcedureRisk.MINOR },
  { name: "PCI, transfemoral", specialty: "Interventional", risk: ProcedureRisk.LOW },
  { name: "Pericardiocentesis", specialty: "Interventional", risk: ProcedureRisk.LOW },
  { name: "Tracheostomy", specialty: "Surgery", risk: ProcedureRisk.LOW },
  { name: "Pneumonectomy / Lobectomy", specialty: "Surgery", risk: ProcedureRisk.LOW },
  { name: "Decortication, partial or complete", specialty: "Surgery", risk: ProcedureRisk.HIGH },
  { name: "Thoracentesis", specialty: "Surgery", risk: ProcedureRisk.LOW },
  { name: "Cataract Surgery", specialty: "Ophthalmology", risk: ProcedureRisk.MINOR },
  { name: "Intravitreal injection", specialty: "Ophthalmology", risk: ProcedureRisk.MINOR },
  { name: "Major elective lower extremity surgery (THA/TKA)", specialty: "Orthopaedic", risk: ProcedureRisk.HIGH },
  { name: "Spine surgeries (all)", specialty: "Orthopaedic", risk: ProcedureRisk.HIGH },
  { name: "Craniotomy", specialty: "Neurosurgery", risk: ProcedureRisk.HIGH },
  { name: "Laminectomy / Discectomy", specialty: "Neurosurgery", risk: ProcedureRisk.HIGH },
  { name: "Hysterectomy (all types)", specialty: "OB-GYN", risk: ProcedureRisk.LOW },
  { name: "Cesarean delivery", specialty: "OB-GYN", risk: ProcedureRisk.HIGH },
  { name: "TURBT", specialty: "Urology", risk: ProcedureRisk.HIGH }
];

const UNCERTAIN_RESULT: EvaluationResult = {
  interruptionTime: 'ปรึกษาแพทย์ผู้เชี่ยวชาญ',
  recommendation: 'ระดับความเสี่ยงไม่ชัดเจน โปรดหารือร่วมกันระหว่างทีมผ่าตัดและอายุรแพทย์ หรือพิจารณาหยุดยาตามเกณฑ์ความเสี่ยงสูงหากไม่สามารถระบุได้',
  resumeInstruction: 'เริ่มยาใหม่ตามดุลยพินิจของแพทย์ผู้ผ่าตัด เมื่อตรวจสอบแล้วว่าไม่มีภาวะเลือดออกผิดปกติ',
  status: 'warning'
};

const createUncertainMap = () => ({
  [CrClRange.GE80]: UNCERTAIN_RESULT,
  [CrClRange.C50_79]: UNCERTAIN_RESULT,
  [CrClRange.C30_49]: UNCERTAIN_RESULT,
  [CrClRange.C15_29]: UNCERTAIN_RESULT,
  [CrClRange.LT15]: UNCERTAIN_RESULT,
});

export const NOAC_LOGIC: NOACLogicMap = {
  [DrugType.DABIGATRAN]: {
    [ProcedureRisk.MINOR]: {
      [CrClRange.GE80]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.C50_79]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.C30_49]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.C15_29]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อบ่งชี้การใช้ในระดับการทำงานของไตนี้', resumeInstruction: 'N/A', status: 'error' },
      [CrClRange.LT15]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อมูลรองรับการใช้งาน (ทางการ)', resumeInstruction: 'N/A', status: 'error' },
    },
    [ProcedureRisk.LOW]: {
      [CrClRange.GE80]: { interruptionTime: '≥ 24 ชม.', recommendation: 'หยุดยาตามมาตรฐานก่อนทำหัตถการ', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'success' },
      [CrClRange.C50_79]: { interruptionTime: '≥ 36 ชม.', recommendation: 'ขยายเวลาหยุดยาเนื่องจากการขับออกทางไตลดลง', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'warning' },
      [CrClRange.C30_49]: { interruptionTime: '≥ 48 ชม.', recommendation: 'ขยายเวลาหยุดยาอย่างมีนัยสำคัญเนื่องจากไตทำงานบกพร่อง', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'warning' },
      [CrClRange.C15_29]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อบ่งชี้การใช้ในระดับการทำงานของไตนี้', resumeInstruction: 'N/A', status: 'error' },
      [CrClRange.LT15]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อมูลรองรับการใช้งาน (ทางการ)', resumeInstruction: 'N/A', status: 'error' },
    },
    [ProcedureRisk.HIGH]: {
      [CrClRange.GE80]: { interruptionTime: '≥ 48 ชม.', recommendation: 'หัตถการมีความเสี่ยงสูง หยุดยาอย่างน้อย 48 ชม.', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.C50_79]: { interruptionTime: '≥ 72 ชม.', recommendation: 'ความเสี่ยงสูง + ไตทำงานบกพร่องปานกลาง', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.C30_49]: { interruptionTime: '≥ 96 ชม.', recommendation: 'ความเสี่ยงสูง + ไตทำงานบกพร่องรุนแรง', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.C15_29]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อบ่งชี้การใช้ในระดับการทำงานของไตนี้', resumeInstruction: 'N/A', status: 'error' },
      [CrClRange.LT15]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อมูลรองรับการใช้งาน (ทางการ)', resumeInstruction: 'N/A', status: 'error' },
    },
    [ProcedureRisk.UNCERTAIN]: createUncertainMap()
  },
  [DrugType.FXA_INHIBITORS]: {
    [ProcedureRisk.MINOR]: {
      [CrClRange.GE80]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.C50_79]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.C30_49]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.C15_29]: { interruptionTime: '12 - 24 ชม.', recommendation: 'ทำหัตถการเมื่อระดับยาต่ำสุด (trough level)', resumeInstruction: 'เริ่มยาใหม่ได้ในวันเดียวกัน หรืออย่างช้าที่สุดวันถัดไป', status: 'success' },
      [CrClRange.LT15]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อมูลรองรับการใช้งาน (ทางการ)', resumeInstruction: 'N/A', status: 'error' },
    },
    [ProcedureRisk.LOW]: {
      [CrClRange.GE80]: { interruptionTime: '≥ 24 ชม.', recommendation: 'หยุดยาตามมาตรฐานก่อนทำหัตถการ', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'success' },
      [CrClRange.C50_79]: { interruptionTime: '≥ 24 ชม.', recommendation: 'หยุดยาตามมาตรฐานก่อนทำหัตถการ', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'success' },
      [CrClRange.C30_49]: { interruptionTime: '≥ 24 ชม.', recommendation: 'หยุดยาตามมาตรฐานก่อนทำหัตถการ', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'success' },
      [CrClRange.C15_29]: { interruptionTime: '≥ 36 ชม.', recommendation: 'ขยายเวลาหยุดยาเนื่องจากการขับออกทางไตลดลง', resumeInstruction: 'เริ่มยาใหม่ได้หลังทำหัตถการ 24 ชม.', status: 'warning' },
      [CrClRange.LT15]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อมูลรองรับการใช้งาน (ทางการ)', resumeInstruction: 'N/A', status: 'error' },
    },
    [ProcedureRisk.HIGH]: {
      [CrClRange.GE80]: { interruptionTime: '≥ 48 ชม.', recommendation: 'หัตถการมีความเสี่ยงสูง หยุดยาอย่างน้อย 48 ชม.', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.C50_79]: { interruptionTime: '≥ 48 ชม.', recommendation: 'หัตถการมีความเสี่ยงสูง หยุดยาอย่างน้อย 48 ชม.', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.C30_49]: { interruptionTime: '≥ 48 ชม.', recommendation: 'หัตถการมีความเสี่ยงสูง หยุดยาอย่างน้อย 48 ชม.', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.C15_29]: { interruptionTime: '≥ 48 ชม.', recommendation: 'หัตถการมีความเสี่ยงสูง หยุดยาอย่างน้อย 48 ชม.', resumeInstruction: 'เริ่มยาใหม่หลังทำหัตถการ 48-72 ชม.', status: 'warning' },
      [CrClRange.LT15]: { interruptionTime: 'N/A', recommendation: 'ไม่มีข้อมูลรองรับการใช้งาน (ทางการ)', resumeInstruction: 'N/A', status: 'error' },
    },
    [ProcedureRisk.UNCERTAIN]: createUncertainMap()
  }
};

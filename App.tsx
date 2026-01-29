
import React, { useState, useMemo, useEffect } from 'react';
import { DrugType, ProcedureRisk, CrClRange, Procedure } from './types';
import { PROCEDURES, NOAC_LOGIC } from './constants';

const App: React.FC = () => {
  const [selectedDrug, setSelectedDrug] = useState<DrugType | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<ProcedureRisk | null>(null);
  const [selectedCrCl, setSelectedCrCl] = useState<CrClRange | null>(null);
  const [useCalculator, setUseCalculator] = useState(true);
  const [step2Mode, setStep2Mode] = useState<'search' | 'manual'>('search');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProc, setSelectedProc] = useState<Procedure | null>(null);

  // Calculator State
  const [age, setAge] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [creatinine, setCreatinine] = useState<string>('');

  const filteredProcedures = useMemo(() => {
    if (searchTerm.length < 2) return [];
    return PROCEDURES.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [searchTerm]);

  const calculatedCrClValue = useMemo(() => {
    const a = parseFloat(age);
    const w = parseFloat(weight);
    const c = parseFloat(creatinine);
    if (isNaN(a) || isNaN(w) || isNaN(c) || c === 0) return null;
    let crcl = ((140 - a) * w) / (72 * c);
    if (sex === 'female') crcl *= 0.85;
    return Math.round(crcl * 10) / 10;
  }, [age, weight, sex, creatinine]);

  useEffect(() => {
    if (useCalculator && calculatedCrClValue !== null) {
      if (calculatedCrClValue >= 80) setSelectedCrCl(CrClRange.GE80);
      else if (calculatedCrClValue >= 50) setSelectedCrCl(CrClRange.C50_79);
      else if (calculatedCrClValue >= 30) setSelectedCrCl(CrClRange.C30_49);
      else if (calculatedCrClValue >= 15) setSelectedCrCl(CrClRange.C15_29);
      else setSelectedCrCl(CrClRange.LT15);
    }
  }, [calculatedCrClValue, useCalculator]);

  const result = useMemo(() => {
    if (selectedDrug && selectedRisk && selectedCrCl) {
      return NOAC_LOGIC[selectedDrug][selectedRisk][selectedCrCl];
    }
    return null;
  }, [selectedDrug, selectedRisk, selectedCrCl]);

  const handleSelectProcedure = (p: Procedure) => {
    setSelectedProc(p);
    setSelectedRisk(p.risk);
    setSearchTerm(p.name);
  };

  const resetAll = () => {
    setSelectedDrug(null);
    setSelectedRisk(null);
    setSelectedCrCl(null);
    setSelectedProc(null);
    setSearchTerm('');
    setAge('');
    setWeight('');
    setCreatinine('');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="inline-block bg-blue-600 text-white px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-4 shadow-sm">
            Chaophrayayomraj Hospital
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            NOAC <span className="text-blue-600">Pre-Op</span> Evaluator
          </h1>
          <p className="mt-3 text-slate-500 font-medium">
            โปรแกรมช่วยตัดสินใจในการจัดการยาต้านการแข็งตัวของเลือดก่อนผ่าตัด
          </p>
        </header>

        <div className="space-y-6">
          {/* Step 1: Drug Selection */}
          <section className="bg-white shadow-sm rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px]">1</span>
              เลือกชนิดของยา (NOAC)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.values(DrugType).map((drug) => (
                <button
                  key={drug}
                  onClick={() => setSelectedDrug(drug)}
                  className={`px-5 py-4 rounded-xl border-2 text-left transition-all ${
                    selectedDrug === drug
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-blue-200'
                  }`}
                >
                  <span className="font-bold text-sm">{drug}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: Procedure Risk */}
          <section className={`bg-white shadow-sm rounded-2xl border border-slate-200 p-6 transition-all ${!selectedDrug ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px]">2</span>
                ความเสี่ยงหัตถการ
              </h2>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setStep2Mode('search')}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black ${step2Mode === 'search' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
                >
                  ค้นหา
                </button>
                <button
                  onClick={() => setStep2Mode('manual')}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-black ${step2Mode === 'manual' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
                >
                  ระบุเอง
                </button>
              </div>
            </div>

            {step2Mode === 'search' ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-5 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none font-medium"
                  placeholder="พิมพ์ชื่อหัตถการ (ภาษาอังกฤษ)..."
                />
                {searchTerm.length >= 2 && !selectedProc && filteredProcedures.length > 0 && (
                  <div className="bg-white shadow-xl rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                    {filteredProcedures.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectProcedure(p)}
                        className="w-full px-5 py-4 text-left hover:bg-blue-50 transition-colors flex justify-between items-center"
                      >
                        <div>
                          <div className="font-bold text-slate-800">{p.name}</div>
                          <div className="text-[10px] text-slate-400 uppercase">{p.specialty}</div>
                        </div>
                        <div className="text-[9px] font-black px-2 py-1 rounded bg-slate-100">
                          {p.risk}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {selectedProc && (
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex justify-between items-center">
                    <div>
                      <div className="text-blue-900 font-black">{selectedProc.name}</div>
                      <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">{selectedProc.risk}</div>
                    </div>
                    <button onClick={() => { setSelectedProc(null); setSearchTerm(''); }} className="text-blue-300 hover:text-blue-600 text-lg">
                      ✕
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {Object.values(ProcedureRisk).map((risk) => (
                  <button
                    key={risk}
                    onClick={() => setSelectedRisk(risk)}
                    className={`px-3 py-4 rounded-xl border-2 text-center transition-all ${
                      selectedRisk === risk
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-100 bg-slate-50 text-slate-400'
                    }`}
                  >
                    <div className="text-xs font-black">{risk}</div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Step 3: Renal Function */}
          <section className={`bg-white shadow-sm rounded-2xl border border-slate-200 p-6 transition-all ${!selectedRisk ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px]">3</span>
                การทำงานของไต (CrCl)
              </h2>
              <button
                onClick={() => setUseCalculator(!useCalculator)}
                className="text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg"
              >
                {useCalculator ? 'กรอกช่วงเอง' : 'ใช้เครื่องคำนวณ'}
              </button>
            </div>

            {useCalculator ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Age</label>
                    <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full p-2 rounded-lg border text-sm font-bold" placeholder="ปี" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Weight (kg)</label>
                    <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full p-2 rounded-lg border text-sm font-bold" placeholder="กก." />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Sex</label>
                    <select value={sex} onChange={(e) => setSex(e.target.value as 'male' | 'female')} className="w-full p-2 rounded-lg border text-sm font-bold">
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase">SCr (mg/dL)</label>
                    <input type="number" step="0.01" value={creatinine} onChange={(e) => setCreatinine(e.target.value)} className="w-full p-2 rounded-lg border text-sm font-bold" placeholder="0.00" />
                  </div>
                </div>
                {calculatedCrClValue !== null && (
                  <div className="text-center p-3 bg-blue-600 text-white rounded-xl shadow-lg">
                    <div className="text-[10px] font-bold uppercase opacity-80">Calculated CrCl (Cockcroft-Gault)</div>
                    <div className="text-2xl font-black">{calculatedCrClValue} <span className="text-sm font-normal">ml/min</span></div>
                    <div className="text-[10px] font-bold mt-1 opacity-90">ช่วงที่เลือก: {selectedCrCl}</div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {Object.values(CrClRange).map((crcl) => (
                  <button
                    key={crcl}
                    onClick={() => setSelectedCrCl(crcl)}
                    className={`px-4 py-2 rounded-lg border-2 text-[10px] font-black transition-all ${
                      selectedCrCl === crcl
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-400 border-slate-100 hover:border-blue-200'
                    }`}
                  >
                    {crcl}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Result Card */}
          {result && (
            <div className={`p-8 rounded-[2rem] border-2 shadow-2xl transition-all animate-in fade-in duration-500 ${
              result.status === 'success'
                ? 'bg-emerald-50 border-emerald-100'
                : result.status === 'warning'
                ? 'bg-amber-50 border-amber-100'
                : 'bg-rose-50 border-rose-100'
            }`}>
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 leading-tight">คำแนะนำทางคลินิก</h2>
                  <p className="text-slate-500 text-xs font-bold mt-1 uppercase tracking-widest">
                    Based on EHRA/ESC Guidelines
                  </p>
                </div>
                <button
                  onClick={resetAll}
                  className="p-3 bg-white text-slate-400 rounded-2xl shadow-sm hover:text-blue-600 hover:shadow-md transition-all group"
                  title="เริ่มใหม่"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    หยุดยาก่อนหัตถการ
                  </div>
                  <div className={`text-4xl font-black ${result.status === 'error' ? 'text-rose-600' : 'text-blue-700'}`}>
                    {result.interruptionTime}
                  </div>
                  <div className="mt-4 text-sm font-bold text-slate-600 leading-relaxed italic border-l-4 border-blue-200 pl-4">
                    "{result.recommendation}"
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    การเริ่มยาใหม่
                  </div>
                  <div className="text-xl font-black text-slate-800 leading-tight">
                    {result.resumeInstruction}
                  </div>
                  <div className="mt-4 text-[10px] font-medium text-slate-400">
                    *ขึ้นอยู่กับดุลยพินิจของแพทย์ผู้ผ่าตัดและภาวะเลือดออกของผู้ป่วย
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
                 <div className="flex gap-2">
                   <span className="px-2 py-1 bg-slate-100 text-[9px] font-black rounded uppercase">{selectedDrug}</span>
                   <span className="px-2 py-1 bg-slate-100 text-[9px] font-black rounded uppercase">{selectedRisk}</span>
                   <span className="px-2 py-1 bg-slate-100 text-[9px] font-black rounded uppercase">CrCl {selectedCrCl}</span>
                 </div>
                 <div className="text-[9px] text-slate-400 font-medium">
                   โรงพยาบาลเจ้าพระยายมราช | คณะกรรมการอายุรศาสตร์
                 </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <footer className="mt-12 text-center">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-[0.2em] leading-relaxed">
            Clinical tool for professional use only.<br/>
            Always correlate with the latest clinical guidelines and patient status.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;

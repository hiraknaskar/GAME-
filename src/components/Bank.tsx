import React, { useState, useEffect } from 'react';
import { useGame } from '../GameContext';
import { LOANS, formatCurrency } from '../data';
import { Landmark, CreditCard, AlertTriangle, CalendarDays, Coins, CheckCircle, Info, Wallet, DollarSign, Sparkles, Award } from 'lucide-react';
import { BankLoan } from '../types';

export const Bank = () => {
  const { state, takeLoan, repayLoanEarly, repayDebt } = useGame();
  
  // Modal & Input states
  const [applyingLoan, setApplyingLoan] = useState<BankLoan | null>(null);
  const [customAmount, setCustomAmount] = useState<number>(0);
  
  // Custom Repay State
  const [customRepayInput, setCustomRepayInput] = useState<string>('');
  
  // Confirmation Modal state
  const [confirmRepayAmount, setConfirmRepayAmount] = useState<number | null>(null);

  // Success Modal state for Debt-Free achievement
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [prevDebt, setPrevDebt] = useState<number>(state.debt);

  // Trigger success popup if debt transitions to 0
  useEffect(() => {
    if (prevDebt > 0 && state.debt === 0) {
      setShowSuccessModal(true);
    }
    setPrevDebt(state.debt);
  }, [state.debt, prevDebt]);

  const totalEMI = state.activeLoans.reduce((sum, l) => sum + l.emiPerDay, 0);
  const activeLoansRemainingTotal = state.activeLoans.reduce((sum, l) => sum + l.remainingAmount, 0);

  const handleOpenApplyModal = (loan: BankLoan) => {
    setApplyingLoan(loan);
    setCustomAmount(loan.maxAmount);
  };

  const handleConfirmLoan = () => {
    if (!applyingLoan || customAmount <= 0) return;
    takeLoan(applyingLoan, customAmount);
    setApplyingLoan(null);
  };

  const handleQuickRepay = (amount: number) => {
    const repayable = Math.min(amount, state.cash, state.debt);
    if (repayable <= 0) return;
    setConfirmRepayAmount(repayable);
  };

  const handleCustomRepaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(customRepayInput, 10);
    if (isNaN(amount) || amount <= 0) return;
    
    const repayable = Math.min(amount, state.cash, state.debt);
    if (repayable <= 0) return;
    setConfirmRepayAmount(repayable);
  };

  const handleConfirmRepayment = () => {
    if (confirmRepayAmount === null) return;
    repayDebt(confirmRepayAmount);
    setConfirmRepayAmount(null);
    setCustomRepayInput('');
  };

  const handleClearFullDebt = () => {
    const repayable = Math.min(state.debt, state.cash);
    if (repayable <= 0) return;
    setConfirmRepayAmount(repayable);
  };

  return (
    <div id="village-bank-section" className="flex flex-col gap-6 pb-24">
      {/* Overview Block */}
      <div id="bank-overview-card" className="bg-white border border-stone-200 text-stone-800 p-5 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-[#FFF7ED] rounded-xl border border-orange-100">
            <Landmark size={24} className="text-[#C2410C]" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-[#C2410C]">Village Cooperative Bank</h2>
            <p className="text-stone-500 text-xs leading-relaxed">Secure microfinance loans for your rural projects and manually repay familial or active bank liabilities.</p>
          </div>
        </div>
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {/* Debt Breakdown */}
          <div className="bg-[#FFF1F1] border border-red-100 p-4 rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase text-red-700 font-bold tracking-wider block mb-1">Total Outstanding Debt</span>
              <span className="font-extrabold text-[#991B1B] font-mono text-2xl">{formatCurrency(state.debt)}</span>
            </div>
            
            {/* Separate breakdowns */}
            <div className="mt-3 pt-3 border-t border-red-200/50 flex flex-col gap-1.5 text-xs text-red-800 font-sans">
              <div className="flex justify-between">
                <span>Starting Family Debt:</span>
                <span className="font-mono font-bold">{formatCurrency(state.familyDebt !== undefined ? state.familyDebt : 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Active Bank Loans:</span>
                <span className="font-mono font-bold">{formatCurrency(activeLoansRemainingTotal)}</span>
              </div>
            </div>
          </div>

          {/* EMI & Financial Capacity */}
          <div className="bg-[#FAFAF9] border border-stone-200 p-4 rounded-xl flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] uppercase text-stone-500 font-bold block mb-1 flex items-center gap-1">
                  <Coins size={12} className="text-stone-400" /> Daily EMI
                </span>
                <span className="font-bold text-stone-800 font-mono text-lg">{formatCurrency(totalEMI)}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-stone-500 font-bold block mb-1 flex items-center gap-1">
                  <Wallet size={12} className="text-stone-400" /> Available Cash
                </span>
                <span className="font-bold text-green-700 font-mono text-lg">{formatCurrency(state.cash)}</span>
              </div>
            </div>
            <div className="mt-3 text-[11px] text-stone-500 leading-relaxed bg-[#F5F5F4] p-2.5 rounded-lg border border-stone-200/50">
              {totalEMI > 0 ? (
                <span className="flex items-center gap-1 text-[#C2410C] font-semibold">
                  <AlertTriangle size={12} /> Auto-deducting ₹{totalEMI} every dawn.
                </span>
              ) : (
                <span className="text-stone-500 flex items-center gap-1">
                  <Info size={12} /> No active daily EMI schedule.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Repay Debt Manual Section */}
      <div id="repay-debt-section" className="bg-white border border-stone-200 p-5 rounded-2xl shadow-sm">
        <h3 className="text-sm font-bold text-stone-800 mb-2 flex items-center gap-2">
          <Coins size={18} className="text-green-600" /> Repay Outstanding Debt
        </h3>
        <p className="text-stone-500 text-xs mb-4">
          Manually pay off your liabilities using your liquid cash reserves to reduce total debt, lower subsequent daily risk, and earn reputation.
        </p>

        {state.debt === 0 ? (
          <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl text-center flex flex-col items-center justify-center gap-2 text-xs">
            <Sparkles size={24} className="text-green-600 animate-pulse" />
            <div>
              <p className="font-bold text-base">You are completely debt free!</p>
              <p className="opacity-80 mt-1">Excellent financial management. No further action needed.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Quick Repay Options */}
            <div>
              <span className="text-[10px] uppercase text-stone-400 font-bold tracking-wider block mb-2">Quick Repay Buttons</span>
              <div className="grid grid-cols-3 gap-2">
                {[500, 1000, 5000].map(amount => {
                  const cannotPay = state.cash < amount || state.debt < amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      disabled={cannotPay}
                      onClick={() => handleQuickRepay(amount)}
                      className={`py-2 rounded-xl text-xs font-bold font-mono transition-all border flex items-center justify-center gap-1 ${
                        cannotPay
                          ? 'bg-stone-50 text-stone-400 border-stone-100 cursor-not-allowed'
                          : 'bg-white text-green-700 border-green-200 hover:bg-green-50 active:scale-95'
                      }`}
                    >
                      Pay {formatCurrency(amount)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Repay Option */}
            <form onSubmit={handleCustomRepaySubmit} className="flex flex-col gap-1.5">
              <label htmlFor="custom-repay-amount" className="text-[10px] uppercase text-stone-400 font-bold tracking-wider">Custom Repay Amount</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-2.5 text-stone-500 font-mono text-sm font-bold">₹</span>
                  <input
                    id="custom-repay-amount"
                    type="number"
                    placeholder="Enter amount..."
                    min={1}
                    max={Math.min(state.cash, state.debt)}
                    value={customRepayInput}
                    onChange={(e) => setCustomRepayInput(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 text-sm text-stone-800 font-mono border border-stone-200 rounded-xl focus:ring-1 focus:ring-green-500 focus:outline-none"
                    disabled={state.cash <= 0}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!customRepayInput || parseInt(customRepayInput, 10) <= 0 || parseInt(customRepayInput, 10) > state.cash || parseInt(customRepayInput, 10) > state.debt}
                  className="px-4 bg-green-700 text-white font-bold rounded-xl text-xs hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center gap-1.5"
                >
                  Apply Payment
                </button>
              </div>
            </form>

            {/* Clear Entire Debt Option */}
            <div className="pt-3 border-t border-stone-100">
              <button
                type="button"
                onClick={handleClearFullDebt}
                disabled={state.cash < state.debt}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                  state.cash >= state.debt
                    ? 'bg-green-800 text-white hover:bg-green-900 shadow-sm active:scale-[0.98]'
                    : 'bg-stone-50 text-stone-400 border-stone-200 cursor-not-allowed'
                }`}
              >
                <CheckCircle size={14} />
                Clear Full Debt ({formatCurrency(state.debt)})
              </button>
              {state.cash < state.debt && (
                <p className="text-[10px] text-stone-400 text-center mt-1.5 font-sans">
                  * You need {formatCurrency(state.debt)} cash to clear your entire debt immediately.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Active Loans Section */}
      <div id="active-loans-section" className="mb-2">
        <h3 className="text-[11px] font-bold uppercase text-stone-500 mb-3 ml-1 flex items-center gap-1.5">
          <CreditCard size={14} className="text-stone-400" /> Active Loans ({state.activeLoans.length})
        </h3>
        {state.activeLoans.length === 0 ? (
          <div className="bg-stone-50 border border-dashed border-stone-200 rounded-xl p-6 text-center text-stone-400 text-xs">
            No active cooperative loans. All lines of credit are currently clear!
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {state.activeLoans.map(loan => {
              const canRepay = state.cash >= loan.remainingAmount;
              return (
                <div key={loan.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
                  <div className="flex justify-between items-center mb-3 pb-3 border-b border-stone-100">
                    <div>
                      <h4 className="font-bold text-stone-800 flex items-center gap-1.5 text-sm">
                        <CreditCard size={15} className="text-stone-500"/>
                        {loan.name}
                      </h4>
                      <p className="text-[10px] text-stone-400 font-mono mt-0.5">Loan ID: {loan.id}</p>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg border border-orange-100 flex items-center gap-1">
                      <CalendarDays size={12} /> {loan.remainingDays} days left
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 text-xs font-mono">
                    <div className="flex flex-col bg-stone-50 p-2 rounded-lg">
                      <span className="text-[9px] text-stone-400 font-sans font-bold uppercase mb-0.5">Principal Amount</span>
                      <span className="font-bold text-stone-700">{formatCurrency(loan.principalAmount)}</span>
                    </div>
                    <div className="flex flex-col bg-stone-50 p-2 rounded-lg">
                      <span className="text-[9px] text-stone-400 font-sans font-bold uppercase mb-0.5">Total Repayable</span>
                      <span className="font-bold text-stone-700">{formatCurrency(loan.totalPayable)}</span>
                    </div>
                    <div className="flex flex-col bg-stone-50 p-2 rounded-lg">
                      <span className="text-[9px] text-stone-400 font-sans font-bold uppercase mb-0.5">Daily EMI (Deducted)</span>
                      <span className="font-bold text-red-600">{formatCurrency(loan.emiPerDay)}</span>
                    </div>
                    <div className="flex flex-col bg-[#FFF7ED] p-2 rounded-lg border border-orange-100/50">
                      <span className="text-[9px] text-orange-700 font-sans font-bold uppercase mb-0.5">Remaining Payoff</span>
                      <span className="font-bold text-[#C2410C]">{formatCurrency(loan.remainingAmount)}</span>
                    </div>
                  </div>

                  {loan.missedPayments > 0 && (
                    <div className="mb-4 text-[10px] bg-[#FFF1F1] text-red-600 p-2.5 rounded-lg border border-red-100 font-bold flex items-center gap-2 uppercase">
                      <AlertTriangle size={14} className="animate-bounce" /> Warning: Missed {loan.missedPayments} payments (Reputation reduced by {loan.missedPayments * 5})
                    </div>
                  )}

                  <button
                    onClick={() => repayLoanEarly(loan.id)}
                    disabled={!canRepay}
                    className={`w-full py-2.5 rounded-xl font-bold font-sans text-xs transition-all shadow-sm flex items-center justify-center gap-1.5 ${
                      canRepay
                        ? 'bg-stone-800 text-white hover:bg-stone-900 active:scale-[0.98]'
                        : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'
                    }`}
                  >
                    <CheckCircle size={14} />
                    {canRepay ? `Repay Loan Early (Pay ${formatCurrency(loan.remainingAmount)})` : `Insufficient Cash to Pay Off (${formatCurrency(loan.remainingAmount)} needed)`}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Offers Section */}
      <div id="loan-offers-section">
        <h3 className="text-[11px] font-bold uppercase text-stone-500 mb-3 ml-1 flex items-center gap-1.5">
          <Landmark size={14} className="text-stone-400" /> Cooperative Loan Offers
        </h3>
        <div className="flex flex-col gap-3">
          {LOANS.map(loan => {
            const isAlreadyActive = state.activeLoans.some(l => l.name === loan.name);
            const isReputationTooLow = state.reputation < loan.reqReputation;
            
            // Checking if debt is too high based on scale of the loan
            const isDebtTooHigh = (loan.id === 'loan_small' && state.debt > 25000) ||
                                  (loan.id === 'loan_vehicle' && state.debt > 250000) ||
                                  (loan.id === 'loan_prop' && state.debt > 6000000);

            const isLocked = isReputationTooLow || isAlreadyActive || isDebtTooHigh;
            
            // Standard pre-calculated EMI for max amount
            const maxInterest = Math.ceil(loan.maxAmount * loan.interestRate);
            const maxPayable = loan.maxAmount + maxInterest;
            const maxEMI = Math.ceil(maxPayable / loan.durationDays);

            // Fetch disabling label
            let disableReason = "";
            if (isAlreadyActive) disableReason = "Active Loan in Progress";
            else if (isReputationTooLow) disableReason = `Requires ${loan.reqReputation} Reputation`;
            else if (isDebtTooHigh) disableReason = "Current Debt load is too high";

            return (
              <div key={loan.id} className={`bg-white p-4 rounded-2xl shadow-sm border border-stone-200 transition-all ${isLocked ? 'bg-stone-50' : 'hover:border-stone-300'}`}>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-stone-800 text-base flex items-center gap-2">
                    <Landmark size={18} className={isLocked ? "text-stone-400" : "text-[#C2410C]"} />
                    {loan.name}
                  </h4>
                  {isAlreadyActive && (
                    <span className="text-[9px] uppercase font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                      Currently Active
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-stone-400 mb-0.5">Maximum Amount</span>
                    <span className="font-bold text-stone-800 font-mono text-sm">{formatCurrency(loan.maxAmount)}</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-stone-400 mb-0.5">Interest Charge</span>
                    <span className="font-bold text-stone-800 font-mono text-sm">{(loan.interestRate * 100).toFixed(0)}% total interest</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-stone-400 mb-0.5">Term Length</span>
                    <span className="font-bold text-stone-800 font-mono text-sm flex items-center gap-1"><CalendarDays size={13} className="text-stone-400"/> {loan.durationDays} Days</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col">
                    <span className="text-[9px] font-bold uppercase text-stone-400 mb-0.5">Estimated Daily EMI</span>
                    <span className="font-semibold text-stone-800 font-mono text-sm">{formatCurrency(maxEMI)}/day</span>
                  </div>
                </div>

                {isLocked ? (
                  <div className="w-full bg-stone-100 text-stone-400 font-bold py-2.5 rounded-xl text-center flex items-center justify-center gap-1.5 text-xs border border-stone-200/50">
                    <Info size={14} className="text-stone-400" />
                    {disableReason}
                  </div>
                ) : (
                  <button
                    onClick={() => handleOpenApplyModal(loan)}
                    className="w-full bg-[#C2410C] text-white font-bold py-3 rounded-xl shadow-sm hover:bg-[#A1340A] active:scale-[0.98] transition-all text-sm"
                  >
                    Apply for Loan
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Repay Confirmation Popup Modal */}
      {confirmRepayAmount !== null && (
        <div id="repay-confirmation-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl border border-stone-200 animate-slide-up">
            <h3 className="text-lg font-serif font-bold text-green-700 flex items-center gap-2 mb-2 pb-3 border-b border-stone-100">
              <Sparkles size={20} className="text-green-600" /> Repayment Confirmation
            </h3>
            
            <p className="text-stone-600 text-sm mb-4 leading-relaxed font-sans text-center">
              Are you sure you want to repay <strong className="text-green-700 font-mono">{formatCurrency(confirmRepayAmount)}</strong> towards your outstanding debt?
            </p>

            <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 mb-5 text-xs font-mono flex flex-col gap-1.5">
              <div className="flex justify-between">
                <span>Current Debt:</span>
                <span className="font-bold text-red-600">{formatCurrency(state.debt)}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Amount:</span>
                <span className="font-bold text-green-600">-{formatCurrency(confirmRepayAmount)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-dashed border-stone-200">
                <span>New Outstanding Debt:</span>
                <span className="font-bold text-stone-800">{formatCurrency(state.debt - confirmRepayAmount)}</span>
              </div>
              <div className="flex justify-between pt-1 text-stone-500 font-sans">
                <span>Your Remaining Cash:</span>
                <span className="font-mono font-bold text-stone-700">{formatCurrency(state.cash - confirmRepayAmount)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmRepayAmount(null)}
                className="flex-1 bg-stone-100 text-stone-600 font-bold py-2.5 rounded-xl border border-stone-200 text-sm hover:bg-stone-200 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRepayment}
                className="flex-1 bg-green-700 text-white font-bold py-2.5 rounded-xl text-sm hover:bg-green-800 transition-all"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal / Banner on completely Debt Free status */}
      {showSuccessModal && (
        <div id="debt-free-success-modal" className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl border-2 border-green-500 text-center animate-bounce-short">
            <div className="mx-auto w-16 h-16 bg-green-100 border border-green-200 rounded-full flex items-center justify-center mb-4 text-green-600">
              <Award size={36} className="animate-spin-slow" />
            </div>
            
            <h3 className="text-2xl font-serif font-extrabold text-green-800 mb-1">
              Debt Cleared! 🎉
            </h3>
            <p className="text-stone-500 text-xs uppercase font-extrabold tracking-wider mb-3">
              Achievement Unlocked: <span className="text-green-700 font-bold font-mono">"Debt Free"</span>
            </p>

            <p className="text-stone-600 text-sm leading-relaxed mb-5">
              Congratulations! You have completely cleared all your financial liabilities. Your village reputation is boosted significantly and your future dawn earnings are unhindered!
            </p>

            <div className="bg-green-50 text-green-800 font-bold text-xs p-3 rounded-2xl border border-green-150 mb-5 font-mono flex items-center justify-center gap-1.5 uppercase">
              <Sparkles size={16} /> Reputed citizen boost: +15 Reputation
            </div>

            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-green-700 text-white font-bold py-3 rounded-xl hover:bg-green-800 transition-all text-sm shadow-sm active:scale-95"
            >
              Let's Go!
            </button>
          </div>
        </div>
      )}

      {/* Confirmation & Application Modal */}
      {applyingLoan && (
        <div id="loan-application-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl border border-stone-200 animate-slide-up">
            <h3 className="text-lg font-serif font-bold text-[#C2410C] flex items-center gap-2 mb-2 pb-3 border-b border-stone-100">
              <Landmark size={20} className="text-[#C2410C]" /> Apply for {applyingLoan.name}
            </h3>

            <div className="bg-[#FFF7ED] p-3 rounded-xl border border-orange-100 text-xs text-[#C2410C] mb-4 flex gap-2">
              <Info size={16} className="shrink-0 mt-0.5" />
              <div>
                Each day, the daily installment (EMI) will be auto-deducted from your cash reserve. Missing payments decreases reputation by 5.
              </div>
            </div>

            {/* Custom Amount inputs */}
            <div className="mb-4">
              <label className="text-xs font-bold text-stone-500 uppercase block mb-1">Enter Principal Amount (Max: {formatCurrency(applyingLoan.maxAmount)})</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-stone-500 font-mono text-sm font-bold">₹</span>
                <input
                  type="number"
                  min={1000}
                  max={applyingLoan.maxAmount}
                  value={customAmount}
                  onChange={(e) => {
                    const val = Math.min(applyingLoan.maxAmount, Math.max(0, Number(e.target.value)));
                    setCustomAmount(val);
                  }}
                  className="w-full pl-7 pr-3 py-2 text-sm text-stone-800 font-mono border border-stone-200 rounded-lg focus:ring-1 focus:ring-orange-500 focus:outline-none"
                />
              </div>
              
              {/* Slider controls */}
              <input
                type="range"
                min={applyingLoan.id === 'loan_prop' ? 100000 : 5000}
                max={applyingLoan.maxAmount}
                step={applyingLoan.id === 'loan_prop' ? 50000 : 1000}
                value={customAmount}
                onChange={(e) => setCustomAmount(Number(e.target.value))}
                className="w-full accent-[#C2410C] h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer mt-3"
              />
              <div className="flex justify-between text-[11px] text-stone-400 mt-1 font-mono">
                <span>{formatCurrency(applyingLoan.id === 'loan_prop' ? 100000 : 5000)}</span>
                <span>{formatCurrency(applyingLoan.maxAmount)}</span>
              </div>
            </div>

            {/* Confirmation Calculation Panel */}
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 mb-5 text-sm font-sans flex flex-col gap-2">
              <div className="flex justify-between text-xs text-stone-500">
                <span>Principal Amount</span>
                <span className="font-mono text-stone-800 font-semibold">{formatCurrency(customAmount)}</span>
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <span>Interest Rate</span>
                <span className="font-mono text-stone-800 font-semibold">{(applyingLoan.interestRate * 100).toFixed(0)}% total</span>
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <span>Interest Charge</span>
                <span className="font-mono text-stone-800 font-semibold">{formatCurrency(Math.ceil(customAmount * applyingLoan.interestRate))}</span>
              </div>
              <div className="flex justify-between text-xs text-stone-400 pt-1 pb-1 border-b border-dashed border-stone-200">
                <span>Total Repayable</span>
                <span className="font-mono text-stone-800 font-semibold">{formatCurrency(customAmount + Math.ceil(customAmount * applyingLoan.interestRate))}</span>
              </div>
              <div className="flex justify-between font-bold text-stone-800 mt-1">
                <span>Calculated Daily EMI</span>
                <span className="font-mono text-[#C2410C] font-extrabold text-base">
                  {formatCurrency(Math.ceil((customAmount + Math.ceil(customAmount * applyingLoan.interestRate)) / applyingLoan.durationDays))}/day
                </span>
              </div>
            </div>

            {/* Absolute constraint statement */}
            <p className="text-stone-500 text-xs text-center italic mb-5 leading-relaxed bg-stone-50/70 p-3 rounded-lg border border-stone-100">
              "Take {formatCurrency(customAmount)} loan? Daily EMI {formatCurrency(Math.ceil((customAmount + Math.ceil(customAmount * applyingLoan.interestRate)) / applyingLoan.durationDays))} for {applyingLoan.durationDays} days."
            </p>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setApplyingLoan(null)}
                className="flex-1 bg-stone-100 text-stone-600 font-bold py-2.5 rounded-xl border border-stone-200 text-sm hover:bg-stone-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLoan}
                disabled={customAmount <= 0}
                className="flex-1 bg-[#C2410C] text-white font-bold py-2.5 rounded-xl text-sm hover:bg-[#A1340A] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Take Loan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

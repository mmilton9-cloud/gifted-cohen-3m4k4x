import { create } from "zustand";
import { calculateProjection } from "./utils/calculationEngine";

const initialInputs = {
  // Person 1 Inputs
  person1: {
    currentAge: 55,
    retirementAge: 65,
    lifeExpectancy: 95,
    ssStartAge: 67,
    annualGrossIncome: 100000,
    annualSocialSecurity: 50000,
    initialIRABalance: 1000000,
    iraAppreciationRate: 5,
    healthcareExpenseWorking: 1500,
    healthcareExpenseRetired: 8000,
  },
  // Person 2 Inputs
  person2: {
    currentAge: 55,
    retirementAge: 65,
    lifeExpectancy: 95,
    ssStartAge: 67,
    annualGrossIncome: 100000,
    annualSocialSecurity: 50000,
    initialIRABalance: 1000000,
    iraAppreciationRate: 5,
    healthcareExpenseWorking: 1500,
    healthcareExpenseRetired: 8000,
  },
  // General Financial Inputs
  filingStatus: "Married Filing Jointly",
  stateTaxRate: 4.5,
  initialLiquidAssets: 1000000,
  liquidAssetsGrowth: 3,
  generalInflationRate: 2.5,
  allOtherLivingExpenses: 30000,
  reinvestDiscretionaryIncome: 70,
  fixedAssets: [
    {
      description: "Primary Home",
      currentValue: 1000000,
      liability: 600000,
      appreciation: 3.0,
      propertyTax: 12000,
      propertyTaxGrowth: 2.0,
      isPrimaryResidence: true,
    },
  ],
};

const useStore = create((set) => ({
  inputs: initialInputs,
  projection: calculateProjection(initialInputs),
  setInputs: (newInputs) => {
    set({
      inputs: newInputs,
      projection: calculateProjection(newInputs),
    });
  },
}));

export default useStore;

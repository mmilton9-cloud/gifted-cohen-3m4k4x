export const calculateProjection = (inputs) => {
  if (!inputs || !inputs.person1) return []; // Guard against incomplete inputs
  const projection = [];
  const startYear = new Date().getFullYear();

  let currentIRA =
    (inputs.person1.initialIRABalance || 0) +
    (inputs.person2.initialIRABalance || 0);
  let currentLiquidAssets = inputs.initialLiquidAssets || 0;

  for (let i = 0; i < 40; i++) {
    const year = startYear + i;
    const p1Age = inputs.person1.currentAge + i;
    const p2Age = inputs.person2.currentAge + i;

    // Simplified income and expenses for now
    let totalIncome = 0;
    if (p1Age < inputs.person1.retirementAge)
      totalIncome += inputs.person1.annualGrossIncome;
    if (p2Age < inputs.person2.retirementAge)
      totalIncome += inputs.person2.annualGrossIncome;

    const inflationMultiplier = Math.pow(
      1 + inputs.generalInflationRate / 100,
      i
    );
    const totalExpenses =
      (inputs.allOtherLivingExpenses || 0) * inflationMultiplier;

    const netCashFlow = totalIncome - totalExpenses;

    // Grow assets
    const iraGrowth = currentIRA * (inputs.person1.iraAppreciationRate / 100);
    const liquidGrowth =
      currentLiquidAssets * (inputs.liquidAssetsGrowth / 100);

    currentIRA += iraGrowth;
    currentLiquidAssets += liquidGrowth + netCashFlow;

    const endOfYearNetWorth = currentIRA + currentLiquidAssets;

    projection.push({
      year: year,
      ages: `${p1Age} / ${p2Age}`,
      netWorth: Math.round(endOfYearNetWorth),
      netWorthToday: Math.round(endOfYearNetWorth / inflationMultiplier),
      discretionary: Math.round(netCashFlow),
      totalIRA: Math.round(currentIRA),
      liquidAssets: Math.round(currentLiquidAssets),
    });
  }
  return projection;
};

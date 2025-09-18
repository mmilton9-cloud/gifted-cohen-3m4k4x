import React, { useCallback } from "react";
import useStore from "../store";
import "./InputForm.css";

const InputForm = () => {
  const { inputs, setInputs } = useStore((state) => ({
    inputs: state.inputs,
    setInputs: state.setInputs,
  }));

  const handleChange = useCallback(
    (path, value) => {
      const newInputs = JSON.parse(JSON.stringify(inputs));
      let currentLevel = newInputs;
      const parts = path.split(".");
      parts.forEach((part, index) => {
        if (index === parts.length - 1) {
          currentLevel[part] = Number(value) || 0;
        } else {
          currentLevel = currentLevel[part];
        }
      });
      setInputs(newInputs);
    },
    [inputs, setInputs]
  );

  return (
    <section className="input-form-container">
      <h2>Inputs & Assumptions</h2>
      <div className="form-section-grid">
        <div className="form-section">
          <h3>Person 1</h3>
          <div className="input-grid single-column">
            <div className="input-group" title="Person 1's current age.">
              <label>Current Age</label>
              <input
                type="number"
                value={inputs.person1.currentAge}
                onChange={(e) =>
                  handleChange("person1.currentAge", e.target.value)
                }
              />
            </div>
            <div
              className="input-group"
              title="The age Person 1 plans to fully retire."
            >
              <label>Retirement Age</label>
              <input
                type="number"
                value={inputs.person1.retirementAge}
                onChange={(e) =>
                  handleChange("person1.retirementAge", e.target.value)
                }
              />
            </div>
          </div>
        </div>
        <div className="form-section">
          <h3>Person 2</h3>
          <div className="input-grid single-column">
            <div className="input-group" title="Person 2's current age.">
              <label>Current Age</label>
              <input
                type="number"
                value={inputs.person2.currentAge}
                onChange={(e) =>
                  handleChange("person2.currentAge", e.target.value)
                }
              />
            </div>
            <div
              className="input-group"
              title="The age Person 2 plans to fully retire."
            >
              <label>Retirement Age</label>
              <input
                type="number"
                value={inputs.person2.retirementAge}
                onChange={(e) =>
                  handleChange("person2.retirementAge", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>
      <div className="form-section">
        <h3>Assets & Growth</h3>
        <div className="input-grid">
          <div
            className="input-group"
            title="The combined starting balance of all of Person 1's retirement accounts (401k, IRA, etc.)."
          >
            <label>P1 Initial IRA Balance ($)</label>
            <input
              type="number"
              value={inputs.person1.initialIRABalance}
              onChange={(e) =>
                handleChange("person1.initialIRABalance", e.target.value)
              }
            />
          </div>
          <div
            className="input-group"
            title="The combined starting balance of all of Person 2's retirement accounts (401k, IRA, etc.)."
          >
            <label>P2 Initial IRA Balance ($)</label>
            <input
              type="number"
              value={inputs.person2.initialIRABalance}
              onChange={(e) =>
                handleChange("person2.initialIRABalance", e.target.value)
              }
            />
          </div>
          <div
            className="input-group"
            title="The combined starting balance of all taxable accounts (brokerage, savings, checking)."
          >
            <label>Initial Liquid Assets ($)</label>
            <input
              type="number"
              value={inputs.initialLiquidAssets}
              onChange={(e) =>
                handleChange("initialLiquidAssets", e.target.value)
              }
            />
          </div>
          <div
            className="input-group"
            title="The assumed average rate of long-term inflation."
          >
            <label>General Inflation Rate (%)</label>
            <input
              type="number"
              value={inputs.generalInflationRate}
              onChange={(e) =>
                handleChange("generalInflationRate", e.target.value)
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default InputForm;

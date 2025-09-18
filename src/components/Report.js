import React, { useState } from "react";
import useStore from "../store";
import DetailsView from "./DetailsView";

const Report = () => {
  const projection = useStore((state) => state.projection);
  const [selectedYear, setSelectedYear] = useState(null);

  if (!projection || projection.length === 0)
    return <p>Loading projection...</p>;

  const formatCurrency = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

  return (
    <section>
      <h2>Year-by-Year Projection</h2>
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Ages</th>
              <th>Net Worth</th>
              <th>Net Worth (Today's $)</th>
              <th>Discretionary</th>
              <th>Total IRA</th>
              <th>Liquid Assets</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {projection.map((year, index) => (
              <tr key={index}>
                <td>{year.ages}</td>
                <td>{formatCurrency(year.netWorth)}</td>
                <td>{formatCurrency(year.netWorthToday)}</td>
                <td
                  style={{ color: year.discretionary >= 0 ? "green" : "red" }}
                >
                  {formatCurrency(year.discretionary)}
                </td>
                <td>{formatCurrency(year.totalIRA)}</td>
                <td>{formatCurrency(year.liquidAssets)}</td>
                <td>
                  <button onClick={() => setSelectedYear(year)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedYear && (
        <DetailsView
          yearData={selectedYear}
          onClose={() => setSelectedYear(null)}
        />
      )}
    </section>
  );
};
export default Report;

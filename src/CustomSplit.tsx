import { useState, useRef } from 'react';
import './BillSplit.css'

interface Transaction {
  from: string;
  to: string;
  amount: number;
}

interface SplitResults {
  paidPerPerson: number[];
  grandTotal: number;
  transactions: Transaction[];
}

function CustomSplit() {
  const [numberOfLocations, setNumberOfLocations] = useState<string>('');
  const [numberOfPeople, setNumberOfPeople] = useState<string>('');
  const [amounts, setAmounts] = useState<string[][]>([]);
  const [error, setError] = useState<string>('');
  const resultsRef = useRef<HTMLDivElement>(null);

  // Step 1: Generate the input grid when "Next" is clicked
  const handleNext = () => {
    const locations = parseInt(numberOfLocations, 10);
    const people = parseInt(numberOfPeople, 10);

    if (!locations || locations <= 0 || !people || people <= 0) {
      setError('Please enter a number greater than 0 for both locations and people.');
      setAmounts([]);
      return;
    }

    setError('');
    const newGrid = Array.from({ length: locations }, (_, locIndex) =>
      Array.from(
        { length: people },
        (_, personIndex) => amounts[locIndex]?.[personIndex] ?? ''
      )
    );
    setAmounts(newGrid);
  };

  // Step 2: Update a specific person's input at a specific location
  const handleAmountChange = (
    locIndex: number,
    personIndex: number,
    value: string
  ) => {
    setAmounts((prev) =>
      prev.map((row, rIdx) =>
        rIdx === locIndex
          ? row.map((cell, cIdx) => (cIdx === personIndex ? value : cell))
          : row
      )
    );
  };

  const formatAmount = (num: number): string => {
    return Number.isInteger(num) ? num.toString() : num.toFixed(2);
  };

  // Step 3: Calculate results live from the current amounts
  const calculateSplit = (): SplitResults | null => {
    const peopleCount = amounts[0]?.length || 0;
    if (amounts.length === 0 || peopleCount === 0) return null;

    const paidPerPerson = Array<number>(peopleCount).fill(0);

    amounts.forEach((locationRow) => {
      locationRow.forEach((val, personIndex) => {
        paidPerPerson[personIndex] += parseFloat(val) || 0;
      });
    });

    const grandTotal = paidPerPerson.reduce((sum, val) => sum + val, 0);
    const equalShare = grandTotal / peopleCount;

    const debtors: { personIndex: number; amount: number }[] = [];
    const creditors: { personIndex: number; amount: number }[] = [];

    paidPerPerson.forEach((paid, index) => {
      const balance = paid - equalShare;
      if (balance < -0.005) {
        debtors.push({ personIndex: index, amount: -balance });
      } else if (balance > 0.005) {
        creditors.push({ personIndex: index, amount: balance });
      }
    });

    const transactions: Transaction[] = [];
    let d = 0;
    let c = 0;

    while (d < debtors.length && c < creditors.length) {
      const payment = Math.min(debtors[d].amount, creditors[c].amount);

      if (payment > 0.005) {
        transactions.push({
          from: `person ${debtors[d].personIndex + 1}`,
          to: `person ${creditors[c].personIndex + 1}`,
          amount: payment,
        });
      }

      debtors[d].amount -= payment;
      creditors[c].amount -= payment;

      if (debtors[d].amount < 0.005) d++;
      if (creditors[c].amount < 0.005) c++;
    }

    return { paidPerPerson, grandTotal, transactions };
  };

  const handleReset = () => {
    setNumberOfLocations('');
    setNumberOfPeople('');
    setAmounts([]);
    setError('');
  };

  const results = calculateSplit();

  return (
    <div className="container">
      <div className="title">
        <h2>Custom Split</h2>
      </div>

      <div className="display">
        <label>Enter Number of locations: </label>
        <input
          type="number"
          min="1"
          value={numberOfLocations}
          onChange={(e) => setNumberOfLocations(e.target.value)}
        />
      </div>

      <div className="display">
        <label>Enter number of people: </label>
        <input
          type="number"
          min="1"
          value={numberOfPeople}
          onChange={(e) => setNumberOfPeople(e.target.value)}
        />
      </div>

      <div className="display" style={{ marginTop: '0.5rem' }}>
        <button type="button" onClick={handleNext}>
          Next
        </button>
        {amounts.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            style={{ marginLeft: '0.5rem' }}
          >
            Reset
          </button>
        )}
      </div>

      {error && (
        <div className="display" style={{ color: 'red', marginTop: '0.5rem' }}>
          {error}
        </div>
      )}

      {/* Dynamic Location & Person Input Fields */}
      {amounts.length > 0 && (
        <div className="display" style={{ marginTop: '1rem' }}>
          {amounts.map((peopleAtLocation, locIndex) => (
            <div key={locIndex} style={{ marginBottom: '1rem' }}>
              <h4>Location {locIndex + 1}:</h4>
              {peopleAtLocation.map((amount, personIndex) => (
                <div key={personIndex} style={{ marginBottom: '0.25rem' }}>
                  <label>Person {personIndex + 1}: </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={amount}
                    onChange={(e) =>
                      handleAmountChange(locIndex, personIndex, e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              resultsRef.current?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Calculate Split
          </button>
        </div>
      )}

      {/* Results Section (updates live) */}
      {results && (
        <div
          ref={resultsRef}
          className="display"
          style={{ marginTop: '1.5rem' }}
        >
          <div>
            <h4>total amount payed each:</h4>
            {results.paidPerPerson.map((total, index) => (
              <p key={index}>
                person {index + 1}: rs{formatAmount(total)}
              </p>
            ))}
          </div>

          <div>
            <h4>total of all:</h4>
            <p>rs{formatAmount(results.grandTotal)}</p>
          </div>

          <div>
            <h4>who pays who:</h4>
            {results.transactions.length === 0 ? (
              <p>Everyone is settled up!</p>
            ) : (
              results.transactions.map((t, index) => (
                <p key={index}>
                  {t.from} ----rs{formatAmount(t.amount)}----{t.to}
                </p>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomSplit;
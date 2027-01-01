import { useState } from 'react';

function CustomSplit() {
  const [numberOfLocations, setNumberOfLocations] = useState<string>('');
  const [numberOfPeople, setNumberOfPeople] = useState<string>('');
  
  // 2D array: amounts[locationIndex][personIndex]
  const [amounts, setAmounts] = useState<string[][]>([]);

  // Helper to safely resize the 2D array while keeping existing typed values
  const resizeGrid = (locationsStr: string, peopleStr: string) => {
    const locations = Math.max(0, parseInt(locationsStr, 10) || 0);
    const people = Math.max(0, parseInt(peopleStr, 10) || 0);

    setAmounts((prev) =>
      Array.from({ length: locations }, (_, locIndex) =>
        Array.from(
          { length: people },
          (_, personIndex) => prev[locIndex]?.[personIndex] ?? ''
        )
      )
    );
  };

  const handleLocationsChange = (value: string) => {
    setNumberOfLocations(value);
    resizeGrid(value, numberOfPeople);
  };

  const handlePeopleChange = (value: string) => {
    setNumberOfPeople(value);
    resizeGrid(numberOfLocations, value);
  };

  // Update a specific person's amount at a specific location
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

  // Example: Calculate total paid per person across all locations
  const handleCalculate = () => {
    const peopleCount = parseInt(numberOfPeople, 10) || 0;
    const totalsPerPerson = Array<number>(peopleCount).fill(0);

    amounts.forEach((locationRow) => {
      locationRow.forEach((val, personIndex) => {
        totalsPerPerson[personIndex] += parseFloat(val) || 0;
      });
    });

    console.log('Total paid by each person:', totalsPerPerson);
  };

  return (
    <div className="container">
      <div className="title">
        <h2>Custom Split</h2>
      </div>

      <div className="display">
        <label>Enter Number of locations:</label>
        <input
          type="number"
          min="0"
          value={numberOfLocations}
          onChange={(e) => handleLocationsChange(e.target.value)}
        />
      </div>

      <div className="display">
        <label>Enter number of people:</label>
        <input
          type="number"
          min="0"
          value={numberOfPeople}
          onChange={(e) => handlePeopleChange(e.target.value)}
        />
      </div>

      {/* Nested loop to render inputs for every Location and Person */}
      <div className="display">
        {amounts.map((peopleAtLocation, locIndex) => (
          <div key={locIndex} style={{ marginBottom: '1rem' }}>
            <h4>Location {locIndex + 1}</h4>

            {peopleAtLocation.map((amount, personIndex) => (
              <div key={personIndex}>
                <label>Person {personIndex + 1}: </label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) =>
                    handleAmountChange(locIndex, personIndex, e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {amounts.length > 0 && amounts[0]?.length > 0 && (
        <div className="display">
          <button type="button" onClick={handleCalculate}>
            Calculate Split
          </button>
        </div>
      )}
    </div>
  );
}

export default CustomSplit;
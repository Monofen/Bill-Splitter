import {useState} from 'react'

function CustomSplit() {
  const [numberOfPayments, setNumberOfPayments] = useState('')
  const [amountPaid, setAmountPaid] = useState('')
  const [numberOfPeople, setNumberOfPeople] = useState('')

  const peopleAndLocation = Array.from({ length: parseInt(numberOfPeople) }, (_, i) => ({
    person: `Person ${i + 1}`,
    location: '',
  }))

  const peopleAndAmounts = Array.from({ length: parseInt(numberOfPeople) }, (_, i) => ({
    person: `Person ${i + 1}`,
    amount: '',
  }))


  return (
    <>
      <div className="container">
        <div className="title">
            <h2>Custom Split</h2>
        </div>
        <div className="display">
            <label>Enter Number of locations:</label>
            <input type="text" value={numberOfPayments} onChange={(e) => setNumberOfPayments(e.target.value)} />
        </div>
        <div className="display">
            <label>Enter number of people:</label>
            <input type="text" value={numberOfPeople} onChange={(e) => setNumberOfPeople(e.target.value)} />
        </div>
        <div className="display">
            <button>Next</button>
        </div>
        <div className="display">
            {peopleAndLocation.map((person, index) => (
                <div key={index}>
                    <label>{person.person}:</label>
                    <input type="text" value={person.location} onChange={(e) => {
                        const newLocations = [...peopleAndLocation];
                        newLocations[index].location = e.target.value;
                        // Update the state with the modified array
                    }} />
                </div>
            ))}
        </div>
    </div>
    </>
  )
}

export default CustomSplit

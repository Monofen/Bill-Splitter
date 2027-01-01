import {useState} from 'react'

function CustomSplit() {
  const [numberOfPayments, setNumberOfPayments] = useState('')
  const [amountPaid, setAmountPaid] = useState('')
  const [numberOfPeople, setNumberOfPeople] = useState('')

  return (
    <>
      <div className="container">
        <div className="title">
            <h2>Custom Split</h2>
        </div>
        <div className="display">
            <label>Enter Number of payment:</label>
            <input type="text" value={numberOfPayments} onChange={(e) => setNumberOfPayments(e.target.value)} />
        </div>
        <div className="display">
            <label>Enter amount paid:</label>
            <input type="text" value={amountPaid} onChange={(e) => setAmountPaid(e.target.value)} />
        </div>
        <div className="display">
            <label>Enter number of people:</label>
            <input type="text" value={numberOfPeople} onChange={(e) => setNumberOfPeople(e.target.value)} />
        </div>
        
    </div>
    </>
  )
}

export default CustomSplit

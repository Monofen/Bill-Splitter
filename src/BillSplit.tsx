import {useState} from 'react'

function BillSplit() {
  const [numberOfPayments, setNumberOfPayments] = useState('')
  const [amountPaid, setAmountPaid] = useState('')
  const [numberOfPeople, setNumberOfPeople] = useState('')
  const [equalDivide, setEqualDivide] = useState(0)

  const handleEqualDivide = () => {
    setEqualDivide(parseFloat(amountPaid) / parseInt(numberOfPeople))
  }

  return (
    <>
      <div className="container">
        <div className="display">
            <button onClick={handleEqualDivide}>Equal divide</button>
            <button>Custom divide</button>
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
        
        <div className="display">
            <label>Equal division:</label>
            <input type="text" readOnly value={equalDivide} />
        </div>
    </div>
    </>
  )
}

export default BillSplit

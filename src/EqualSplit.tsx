import {useState} from 'react'
import './BillSplit.css'

function EqualSplit() {
  const [amountPaid, setAmountPaid] = useState('')
  const [numberOfPeople, setNumberOfPeople] = useState('')
  const [equalDivide, setEqualDivide] = useState(0)

  const handleEqualDivide = () => {
    setEqualDivide(parseFloat(amountPaid) / parseInt(numberOfPeople))
  }

  return (
    <>
      <div className="container">
        <div className="Title">
            <h2>Equal Split</h2>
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
            <button onClick={handleEqualDivide}>Equal divide</button>
        </div>
        <div className="display">
            <label>Equal division:</label>
            <input type="text" readOnly value={equalDivide} />
        </div>
    </div>
    </>
  )
}

export default EqualSplit

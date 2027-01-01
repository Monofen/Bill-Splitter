import {useState} from 'react'

function BillSplit() {
  const [ButtonPressValue, setButtonPressValue] = useState('')

  const handleButtonPress = (value: string) => {
    setButtonPressValue(prevValue => prevValue + value)
  } 

  return (
    <>
      <div className="container">
        <div className="display">
            <label>Enter amount paid:</label>
            <input type="text" />
        </div>
        <div className="display">
            <label>Enter number of people:</label>
            <input type="text" />
        </div>
        <div className="display">
            <button
        </div>
    </div>
    </>
  )
}

export default BillSplit

import { useState } from 'react'
import EqualSplit from './EqualSplit.tsx'
import CustomSplit from './CustomSplit.tsx'
import './BillSplit.css'

function BillSplit() {
  const [splitType, setSplitType] = useState<'equal' | 'custom' | null>(null)

  return (
    <>
      <div className="container">
        {splitType === null ? (
          <div className="display">
            <button type="button" onClick={() => setSplitType('equal')}>
              Equal divide
            </button>
            <button type="button" onClick={() => setSplitType('custom')}>
              Custom divide
            </button>
          </div>
        ) : (
          <>
            <button type="button" onClick={() => setSplitType(null)}>
              Back
            </button>
            {splitType === 'equal' && <EqualSplit />}
            {splitType === 'custom' && <CustomSplit />}
          </>
        )}
      </div>
    </>
  )
}

export default BillSplit

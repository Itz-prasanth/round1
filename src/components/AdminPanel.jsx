import React, { useMemo, useState } from 'react'
import Wheel from './Wheel.jsx'
import NumberInput from './NumberInput.jsx'

export default function AdminPanel({ isAdmin }) {
  const [pendingNumber, setPendingNumber] = useState(null)
  const [confirmedNumber, setConfirmedNumber] = useState(null)
  const [spinning, setSpinning] = useState(false)

  // New state for Team + Property form
  const [team, setTeam] = useState("")
  const [property, setProperty] = useState("")

  const displayNumber = useMemo(
    () => pendingNumber ?? confirmedNumber,
    [pendingNumber, confirmedNumber]
  )

  const status = useMemo(() => {
    if (spinning) return 'Spinning…'
    if (pendingNumber !== null) return `Pending: ${pendingNumber} (confirm or reroll)`
    if (confirmedNumber !== null) return `Last confirmed: ${confirmedNumber}`
    return 'No result yet'
  }, [spinning, pendingNumber, confirmedNumber])

  const spin = async () => {
    if (!isAdmin) return
    setSpinning(true)
    const end = Date.now() + 1000
    while (Date.now() < end) {
      setPendingNumber(Math.floor(Math.random() * 100) + 1)
      await new Promise(r => setTimeout(r, 60))
    }
    const n = Math.floor(Math.random() * 100) + 1
    setPendingNumber(n)
    setSpinning(false)
  }

  const confirm = () => {
    if (pendingNumber === null) return
    setConfirmedNumber(pendingNumber)
    setPendingNumber(null)
  }

  const reject = () => {
    setPendingNumber(null)
  }

  const confirmManual = (n) => {
    setConfirmedNumber(n)
    setPendingNumber(null)
  }

  // Handle submit of Team + Property
  const handleSubmit = () => {
    if (!team || !property) return
    alert(`Team: ${team}, Property Won: ${property}`)
    setTeam("")
    setProperty("")
  }

  return (
    <div className="panel">
      <Wheel displayNumber={displayNumber} status={status} />

      {isAdmin && (
        <>
          
          <div className="mt-4">
            <NumberInput onConfirm={confirmManual} />
          </div>

          {/* NEW FORM BELOW NumberInput */}
          <div className="mt-4 flex flex-col gap-3">
  <input
    type="text"
    placeholder="Enter Team Name"
    value={team}
    onChange={(e) => setTeam(e.target.value)}
    className="input"
  />
  <input
    type="text"
    placeholder="Enter Card Won"
    value={property}
    onChange={(e) => setProperty(e.target.value)}
    className="input"
  />
  <button
    onClick={handleSubmit}
    className="btn"
  >
    Save Entry
  </button>
</div>

        </>
      )}
    </div>
  )
}

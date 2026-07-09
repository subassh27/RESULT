import React, { useState } from 'react'
import LoginForm from './components/LoginForm'
import ResultTable from './components/ResultTable'

export default function App() {
  const [result, setResult] = useState(null)

  return (
    <div className="page-root">
      <div className="left-panel">
        <LoginForm onResult={setResult} />
      </div>
      <div className="right-panel">
        {result ? <ResultTable data={result} /> : <div className="empty">Enter credentials to view result</div>}
      </div>
    </div>
  )
}

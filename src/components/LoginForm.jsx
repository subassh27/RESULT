import React, { useState, useRef, useEffect } from 'react'
import logo from '../assets/logo.png'

export default function LoginForm({ onResult }) {
  const [rrn, setRrn] = useState('')
  const [dob, setDob] = useState('')
  const [captcha, setCaptcha] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [captchaText, setCaptchaText] = useState('IL7NOW')
  const canvasRef = useRef(null)

  function generateCaptcha(){
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    let txt = ''
    for(let i=0;i<6;i++) txt += chars.charAt(Math.floor(Math.random()*chars.length))
    setCaptchaText(txt)
  }

  useEffect(()=>{
    generateCaptcha()
  },[])

  useEffect(()=>{
    const canvas = canvasRef.current
    if(!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = 160; canvas.height = 36
    ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle = '#fff'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.font = 'italic 24px Georgia'
    ctx.fillStyle = '#1a8f43'
    ctx.setTransform(1, 0.1, -0.1, 1, 0, 0)
    ctx.fillText(captchaText, 10, 24)
    ctx.setTransform(1,0,0,1,0,0)
  },[captchaText])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
      try {
      const res = await fetch('/api/result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rrn, dob, captcha })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'No result')
      onResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-card">
      <div className="login-header">
        <img src={logo} alt="Crescent logo" className="card-logo" />
      </div>
      <h2>Online Result</h2>
      <form onSubmit={handleSubmit}>
        <label>RRN No.</label>
        <input value={rrn} onChange={e=>setRrn(e.target.value)} placeholder="Enter RRN" />

        <label>Date Of Birth</label>
        <input value={dob} onChange={e=>setDob(e.target.value)} placeholder="dd/mm/yyyy" />

        <label>Captcha</label>
        <input value={captcha} onChange={e=>setCaptcha(e.target.value)} placeholder="Enter Captcha" />
        <div style={{marginTop:8,display:'flex',alignItems:'center',gap:12}}>
          <canvas ref={canvasRef} style={{border:'1px solid #eee',borderRadius:4}} />
          <button type="button" className="btn" onClick={()=>generateCaptcha()}>Refresh</button>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="actions">
          <button type="submit" className="btn primary" disabled={loading}>{loading? 'Loading...':'Show Result'}</button>
          <button type="button" className="btn" onClick={()=>{setRrn(''); setDob(''); setCaptcha(''); onResult(null)}}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

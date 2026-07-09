const express = require('express')
const app = express()
app.use(express.json())

const sample = {
  rrn: '250051601115',
  name: 'SHAKKTHI PRIYAN K L',
  degree: 'Bachelor of Technology',
  branch: 'Electronics and Communication Engineering',
  publish_date: '24/01/2026',
  courses: [
    { name: 'Transforms and its Applications', type: 'Theory', credit: 4, semester: 'II', grade: 'E', gradepoint: '5.00', result: 'PASS' },
    { name: 'Chemistry for Engineering Applications', type: 'Laboratory Integrated Theory', credit: 4, semester: 'II', grade: 'E', gradepoint: '5.00', result: 'PASS' },
    { name: 'Electron Devices', type: 'Theory', credit: 3, semester: 'II', grade: 'C', gradepoint: '7.00', result: 'PASS' },
    { name: 'Circuit and Network Analysis', type: 'Theory', credit: 4, semester: 'II', grade: 'E', gradepoint: '5.00', result: 'PASS' },
    { name: 'Electron Devices Laboratory', type: 'Laboratory', credit: 1, semester: 'II', grade: 'D', gradepoint: '6.00', result: 'PASS' },
    { name: 'Basic Electrical & Instrumentation Engineering', type: 'Laboratory Integrated Theory', credit: 3, semester: 'II', grade: 'E', gradepoint: '5.00', result: 'PASS' },
    { name: 'Universal Human Values', type: 'Theory', credit: 2, semester: 'II', grade: 'D', gradepoint: '6.00', result: 'PASS' }
  ]
}

app.post('/api/result', (req, res) => {
  const { rrn, dob } = req.body
  if (!rrn || !dob) return res.status(400).json({ message: 'Missing fields' })

  const allowedUser = { rrn: '250051601115', dob: '21/07/2007' }
  if (!(String(rrn) === allowedUser.rrn && String(dob) === allowedUser.dob)) {
    return res.status(401).json({ message: 'Unauthorized: invalid credentials' })
  }

  return res.json(sample)
})

const port = 3001
app.listen(port, ()=> console.log('Mock API listening on', port))

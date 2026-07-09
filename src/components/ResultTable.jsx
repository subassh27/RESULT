import React from 'react'
import logo from '../assets/logo.png'

export default function ResultTable({ data }) {
  return (
    <div className="result-card">
      <div className="result-header-top">
        <img src={logo} alt="Crescent logo" className="result-logo" />
        <div className="result-top-details">
          <div className="detail-item">
            <span className="detail-label">RRN NO.</span>
            <span className="detail-value">{data.rrn}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">STUDENT NAME</span>
            <span className="detail-value">{data.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">DEGREE</span>
            <span className="detail-value">{data.degree}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">BRANCH</span>
            <span className="detail-value">{data.branch}</span>
          </div>
        </div>
      </div>

      <table className="result-table">
        <thead>
          <tr>
            <th>COURSE NAME</th>
            <th>COURSE TYPE</th>
            <th>CREDIT</th>
            <th>SEMESTER</th>
            <th>GRADE</th>
            <th>GRADEPOINT</th>
            <th>RESULT</th>
          </tr>
        </thead>
        <tbody>
          {data.courses.map((c, i) => (
            <tr key={i}>
              <td>{c.name}</td>
              <td>{c.type}</td>
              <td>{c.credit}</td>
              <td>{c.semester}</td>
              <td>{c.grade}</td>
              <td>{c.gradepoint}</td>
              <td>{c.result}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{marginTop:12,fontSize:13,color:'#333'}}>Publish Date : {data.publish_date || '-'}</div>
    </div>
  )
}

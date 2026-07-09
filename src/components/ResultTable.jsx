import React from 'react'
import logo from '../assets/logo.png'

export default function ResultTable({ data }) {
  return (
    <div className="result-card">
      <div className="result-header-top">
        <img src={logo} alt="Crescent logo" className="result-logo" />
        <table className="student-details-table">
          <tbody>
            <tr>
              <td><span className="detail-label">RRN No. : </span><span className="detail-value">{data.rrn}</span></td>
              <td><span className="detail-label">Degree : </span><span className="detail-value">{data.degree}</span></td>
            </tr>
            <tr>
              <td>
                <div className="detail-label">Student Name :</div>
                <div className="detail-value">{data.name}</div>
              </td>
              <td>
                <div className="detail-label">Branch :</div>
                <div className="detail-value">{data.branch}</div>
              </td>
            </tr>
          </tbody>
        </table>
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

      <div className="footer-text">
        Designed and Developed By: <span className="blue-text">MasterSoft</span> Copyright © 2022. All Rights Reserved.
      </div>
    </div>
  )
}

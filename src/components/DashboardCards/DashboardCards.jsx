import React, { useEffect, useState } from 'react'
import './DashboardCards.css'
import { Link } from 'react-router-dom'

const DashboardCards = () => {

  const [cardData, setCardData] = useState([])

  useEffect(() => {
    const dashboardCards = async () => {
      const response = await fetch("https://apis.ccbp.in/ipl")
      const data = await response.json()
      setCardData(data.teams)
      // console.log(data)
    }

    dashboardCards()

  }, [])

  


  return (
    <div className='dashboard-cards'>
      <div className='ipl-heading'>
        <img src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png" alt="" />
        <h1>IPL Dashboard</h1>
      </div>
      <ul>
        {
          cardData.map((item) => (

            <Link to={`/team-details/${item.id}`} className='team-card' key={item.id}>
              <li>
                <img src={item.team_image_url} alt="" />
                <p className='team-name'>{item.name}</p>
              </li>
            </Link>

          ))
        }
      </ul>
    </div>
  )
}

export default DashboardCards

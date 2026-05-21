import React, { useEffect, useState } from 'react'
import "./TeamDetails.css"
import { useParams } from 'react-router-dom'

const TeamDetails = () => {

  const { id } = useParams()
  const [bannerUrl, setBannerUrl] = useState("")
  const [latestMatchDetails, setLatestMatchDetails] = useState({})
  const [recentMatches, setRecentMatches] = useState([])

  useEffect(() => {
    const teamDetailsApi = async () => {
      const apiResponse = await fetch(`https://apis.ccbp.in/ipl/${id}`)
      const data = await (apiResponse.json())
      setBannerUrl(data.team_banner_url)
      setLatestMatchDetails(data.latest_match_details)
      setRecentMatches(data.recent_matches)
      console.log(data.team_banner_url)
      console.log(data.latest_match_details)
      console.log(data.recent_matches)
      console.log(data)
    }

    teamDetailsApi()
  }, [])

  const teamColors = {
    RCB: '#d91c1f',
    KKR: '#4c1d95',
    MI: '#045093',
    CSK: '#f7db00',
    DC: '#13418b',
    SRH: '#f26d22',
    RR: '#da237b',
    PBKS: '#a32a2a',
  }

  return (
    <div className='team-details' style={{ backgroundColor: teamColors[id] }}>
      <div className='banner-section'>
        <img src={bannerUrl} alt="" />
      </div>
      <h1 className='latest-heading'>Latest Matches</h1>

      <div className='latest-match'>
        <div className='latest-match-name'>
          <h1>{latestMatchDetails.competing_team}</h1>
          <p>{latestMatchDetails.date}</p>
          <p>{latestMatchDetails.venue}</p>
          <p>{latestMatchDetails.result}</p>
        </div>
        <div className='latest-match-img'>
          <img src={latestMatchDetails.competing_team_logo} alt="" />
        </div>
        <div className='latest-match-innings'>
          <p className='title'>First Inning</p>
          <p>{latestMatchDetails.first_innings}</p>
          <p className='title'>Second Innings</p>
          <p>{latestMatchDetails.second_innings}</p>
          <p className='title'>Man of the Match</p>
          <p>{latestMatchDetails.man_of_the_match}</p>
          <p className='title'>Umpires</p>
          <p>{latestMatchDetails.umpires}</p>
        </div>
      </div>

      <ul>
        {
          recentMatches.map((item) => (
            <li>
              <div className='competiting-team-logo'>
                <img src={item.competing_team_logo} alt="" />
              </div>
              <h2>{item.competing_team}</h2>
              <p>{item.result}</p>
              <p>{item.match_status}</p>
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default TeamDetails

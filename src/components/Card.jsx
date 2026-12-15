import React from 'react'
import { Link } from 'react-router-dom'

function Card(props) {
  return (
   <div className='card'>
          <h1>{props.data.name}</h1>
          <h4>{props.data.email}</h4>
          <h4>{props.data.gender}</h4>
          <h4>{props.data.salary}</h4>
          <h4>{props.data.spec}</h4>
          <Link to={`/doctor/${props.data.id}`}>
              <button>View Details</button>
          </Link>
    </div>
  )
}

export default Card

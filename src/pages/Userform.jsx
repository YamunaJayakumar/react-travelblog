import React from 'react'
import Bloginput from '../components/Bloginput'
import { useParams } from 'react-router-dom'


function Userform() {
  const { id } = useParams(); // edit mode when id exists
  return (
    <div>
      <div className="container mt-5">
        <div className="row">
          <Bloginput blogid={id} />
        </div>
      </div>
    </div>
  )
}

export default Userform
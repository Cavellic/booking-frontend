import React from 'react'
import './CreateEvent.css'

const CreateEvent = () => {
  return (
    <div className='create-event'>
      <h2 className='event-title'>Create Event</h2>

      <div className="create-form">
        <form action="" method="post">
            <div className="child">
                <label htmlFor="">Title</label>
                <input className='input' type="text" name='title' placeholder='Enter event title' />
            </div>

            <div className="child">
                <label htmlFor="">Description</label>
                <textarea className='input' name="description" id=""></textarea>
            </div>

            <div className="child">
                <label htmlFor="">Cover</label>
                <input style={{border: 'none'}} type="file" name='image' />
            </div>

            <div className="child">
                <button className='btn'>Create</button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default CreateEvent

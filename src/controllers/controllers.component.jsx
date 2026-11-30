import React, { useContext } from 'react'
import { transitionContext } from '../App'
import "./controllers.style.css"
function Controllers() {
    const{timing,setTiming,duration,setDuration}=useContext(transitionContext)
  return (
    <div>
               <div className="controlsContainer">
          <div className="controlItem">
            <label htmlFor="timingProperty">Timing Function</label>

            <select
              value={timing}
              onChange={(e) => setTiming(e.target.value)}
              name="timingProperty"
              id="timingProperty"
            >
              <option value="ease">ease</option>
              <option value="ease-in">ease-in</option>
              <option value="ease-out">ease-out</option>
              <option value="ease-in-out">ease-in-out</option>
              <option value="linear">linear</option>
            </select>
          </div>

          <div className="controlItem">
            <div className="rangeHeader">
              <label htmlFor="duration">Duration</label>
              <span>{duration}s</span>
            </div>

            <input
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="range"
              type="range"
              id="duration"
              name="duration"
              step="0.1"
              min={0}
              max={5}
            />
          </div>
        </div>
    </div>
  )
}

export default Controllers

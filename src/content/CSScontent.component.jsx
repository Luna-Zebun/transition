import React, { useContext } from 'react'
import { transitionContext } from '../App'

function CssContent() {
  const{duration,timing}=useContext(transitionContext)
  return (
    <div>
              <div className="contentContainer">
          <div className="codeItem">
            <h3>CSS Scale Transition</h3>
            <span>{`transform: scale(1.2); transition: transform ${duration}s ${timing}`}</span>
          </div>
          <div className="codeItem">
            <h3>CSS Rotate Transition</h3>
            <span>{`transform: rotate(360deg); transition: transform ${duration}s ${timing}`}</span>
          </div>
          <div className="codeItem">
            <h3>CSS Background Transition</h3>
            <span>{`background-color: rgb(0, 0, 0); transition: background-color ${duration}s ${timing}`}</span>
          </div>
          <div className="codeItem">
            <h3>CSS Translate Y Transition</h3>
            <span>{`transform: translateY(50px); transition: transform ${duration}s ${timing}`}</span>
          </div>
        </div>
    </div>
  )
}

export default CssContent

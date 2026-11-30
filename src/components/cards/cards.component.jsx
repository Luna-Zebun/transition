import React, { useContext } from "react";
import "./cards.style.css";
import { transitionContext } from "../../App";
function Cards() {
  const { duration, timing } = useContext(transitionContext);
  return (
    <div>
      <div className="title">
        <h1>CSS transition playground</h1>
      </div>
      <div className="cardContainer">
        <div
          className="scale"
          style={{ transition: ` ${duration}s ${timing} ` }}
        >
          scale
        </div>
        <div
          className="rotate"
          style={{ transition: ` ${duration}s ${timing} ` }}
        >
          rotate
        </div>
        <div
          className="background"
          style={{ transition: ` ${duration}s ${timing} ` }}
        >
          background
        </div>
        <div
          className="translateY"
          style={{ transition: ` ${duration}s ${timing} ` }}
        >
          translate y
        </div>
      </div>
    </div>
  );
}

export default Cards;

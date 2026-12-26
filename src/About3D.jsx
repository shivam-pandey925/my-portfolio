import React from "react";

export default function About3D() {
  return (
    <div className="holo-profile-scene">
      <div className="holo-aura"></div>
      <div className="holo-ring holo-ring-1"></div>
      <div className="holo-ring holo-ring-2"></div>
      <div className="holo-ring holo-ring-3"></div>

      <div className="holo-person">
        <div className="holo-head"></div>
        <div className="holo-neck"></div>
        <div className="holo-body"></div>
        <div className="holo-scan"></div>
      </div>

      <div className="holo-label holo-label-1">
        <span>01</span>
        <div>
          <b>CREATIVE MIND</b>
          <small>Ideas into reality</small>
        </div>
      </div>

      <div className="holo-label holo-label-2">
        <span>02</span>
        <div>
          <b>DEVELOPER</b>
          <small>Building digital worlds</small>
        </div>
      </div>

      <div className="holo-name">
        <span>IDENTITY VERIFIED</span>
        <h2>SKP<span>.</span></h2>
        <p>FUTURE SOFTWARE DEVELOPER</p>
      </div>
    </div>
  );
}
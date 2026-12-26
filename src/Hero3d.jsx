
export default function Hero3D() {
  return (
    <div className="holo-scene">
      <div className="holo-glow"></div>

      <div className="holo-orbit orbit-a"></div>
      <div className="holo-orbit orbit-b"></div>

      <div className="holo-monitor">
        <div className="holo-topbar">
          <div className="holo-dots">
            <i></i><i></i><i></i>
          </div>
          <span>SHIVAM.DEV — CODE EDITOR</span>
          <span className="holo-live">● ONLINE</span>
        </div>

        <div className="holo-content">
          <div className="holo-menu">
            <span>⌂</span>
            <span>⌘</span>
            <span>◇</span>
            <span>⚙</span>
          </div>

          <div className="holo-code-area">
            <div className="holo-tab">App.jsx ✕</div>

            <div className="holo-code">
              <p><em>01</em> <b>import</b> React <b>from</b> <strong>'react'</strong>;</p>
              <p><em>02</em></p>
              <p><em>03</em> <b>const</b> <span>Developer</span> = () =&gt; {"{"}</p>
              <p><em>04</em> &nbsp; <b>return</b> (</p>
              <p><em>05</em> &nbsp;&nbsp; <strong>"Building the future"</strong></p>
              <p><em>06</em> &nbsp; );</p>
              <p><em>07</em> {"};"}</p>
              <p><em>08</em></p>
              <p><em>09</em> <b>export default</b> Developer;</p>
            </div>

            <div className="holo-status">
              <span>✦ DEVELOPMENT MODE</span>
              <span>UTF-8&nbsp; | &nbsp;JSX</span>
            </div>
          </div>
        </div>
      </div>

      <div className="holo-tech tech-react">
        <span>⚛</span>
        <div><b>REACT</b><small>Frontend</small></div>
      </div>

      <div className="holo-tech tech-js">
        <span>JS</span>
        <div><b>JAVASCRIPT</b><small>Programming</small></div>
      </div>

      <div className="holo-tech tech-node">
        <span>⬡</span>
        <div><b>NODE.JS</b><small>Backend</small></div>
      </div>

      <div className="holo-bottom">
        <span>✦</span> CREATIVITY MEETS TECHNOLOGY
      </div>
    </div>
  );
}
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

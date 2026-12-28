// Built-in lightweight animated CSS visuals for STEM experiments + optional YouTube embed
function getExperimentAnimation(exp) {
  const id = exp.id;
  const videoSlot = exp.videoUrl
    ? `<div style="margin-top:0.75rem;"><iframe width="100%" height="260" style="border-radius:10px; border:0;" src="${exp.videoUrl}" allowfullscreen title="${exp.title} video"></iframe></div>`
    : "";

  let anim = "";
  if (id === "exp-01" || id === "exp-09" || id === "exp-13") {
    anim = `
      <div class="anim-stage">
        <div class="anim-cups">
          <div class="anim-cup"><div class="anim-fill fill-red"></div></div>
          <div class="anim-bridge"></div>
          <div class="anim-cup"><div class="anim-fill fill-orange"></div></div>
          <div class="anim-bridge"></div>
          <div class="anim-cup"><div class="anim-fill fill-blue"></div></div>
        </div>
        <div class="anim-caption">Animated concept: capillary action pulls colour between cups &amp; up stems.</div>
      </div>`;
  } else if (id === "exp-02" || id === "exp-10" || id === "exp-14") {
    anim = `
      <div class="anim-stage">
        <div class="anim-jar">
          <div class="bubble b1"></div><div class="bubble b2"></div><div class="bubble b3"></div><div class="bubble b4"></div>
          <div class="anim-liquid"></div>
        </div>
        <div class="anim-caption">Animated concept: CO₂ gas bubbles rise through the liquid and pop at the surface.</div>
      </div>`;
  } else if (id === "exp-03" || id === "exp-16") {
    anim = `
      <div class="anim-stage">
        <div class="anim-track">
          <div class="anim-rocket">🚀</div>
        </div>
        <div class="anim-caption">Animated concept: air rushing backward pushes the rocket forward (thrust).</div>
      </div>`;
  } else if (id === "exp-11" || id === "exp-18" || id === "exp-05") {
    anim = `
      <div class="anim-stage">
        <div class="anim-cloud">☁️</div>
        <div class="rain-row">
          <span class="drop d1">💧</span><span class="drop d2">💧</span><span class="drop d3">💧</span>
        </div>
        <div class="anim-caption">Animated concept: water vapour cools, collects, and falls back down as rain.</div>
      </div>`;
  } else if (id === "exp-20") {
    anim = `
      <div class="anim-stage">
        <div class="crater-wrap">
          <div class="meteor">🪨</div>
          <div class="ripple"></div>
        </div>
        <div class="anim-caption">Animated concept: impact energy pushes surface dust outward into a crater rim.</div>
      </div>`;
  } else {
    anim = `
      <div class="anim-stage">
        <div class="anim-pulse">🔬</div>
        <div class="anim-caption">Observe closely, test your hypothesis, and record what changes!</div>
      </div>`;
  }
  return anim + videoSlot;
}

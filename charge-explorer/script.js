const els = {
      current: document.getElementById('current'),
      width: document.getElementById('width'),
      pps: document.getElementById('pps'),
      duration: document.getElementById('duration')
    };
    const $ = id => document.getElementById(id);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationTimer = null;

    function fmt(n, digits=2) {
      return Number(n.toFixed(digits)).toLocaleString('en-IN');
    }

    function render() {
      const I = Number(els.current.value);
      const pw = Number(els.width.value);
      const pps = Number(els.pps.value);
      const duration = Number(els.duration.value);
      const pulses = pps * duration;

      // NIVIQURE-style charge convention: I(mA) × PW(ms) × PPS × duration(s) / 1000.
      // Pulse width is treated as the configured width used by the device's charge display.
      const chargeMc = I * pw * pps * duration / 1000;
      const cumulativeWidth = pw * pulses;
      const oneAmpMs = chargeMc; // 1 A = 1 mC/ms
      // Provisional energy estimate: ideal rectangular pulses at 220 ohm reference impedance.
      // E = I^2 * R * cumulative pulse-on time. Replace reference impedance if device data becomes available.
      const referenceImpedance = 220;
      const energyJ = (I / 1000) ** 2 * referenceImpedance * (cumulativeWidth / 1000);
      const bulbSeconds = energyJ / 9; // 9 W bulb: seconds = joules / watts


      $('currentOut').textContent = `${I} mA`;
      $('widthOut').textContent = `${pw.toFixed(1)} ms`;
      $('ppsOut').textContent = `${pps} PPS`;
      $('durationOut').textContent = `${duration} ${duration === 1 ? 'second' : 'seconds'}`;
      $('charge').textContent = fmt(chargeMc, chargeMc < 10 ? 2 : 1);
      $('formula').textContent = `${I} × ${pw.toFixed(1)} × ${pps} × ${duration} ÷ 1000 = ${fmt(chargeMc, 2)} mC`;
      $('pulseCount').textContent = pulses.toLocaleString('en-IN');
      $('cumulativeWidth').textContent = `${fmt(cumulativeWidth, 1)} ms`;
      $('oneAmpTime').textContent = `${fmt(oneAmpMs, oneAmpMs < 1 ? 3 : 1)} ms`;
      $('energyJ').textContent = `${fmt(energyJ, 1)} J`;
      $('bulbEquivalent').textContent = `About ${fmt(bulbSeconds, 2)} seconds of energy used by a 9 W LED bulb (220 Ω reference estimate).`;

      $('pulseCaption').textContent = `${pulses.toLocaleString('en-IN')} pulses over ${duration} ${duration === 1 ? 'second' : 'seconds'}. Each marker represents one pulse; animation is illustrative and not to scale.`;
      buildPulseTrain(pulses, duration);
    }

    function buildPulseTrain(count, duration) {
      clearInterval(animationTimer);
      const track = $('pulseTrack');
      track.replaceChildren();
      const fragment = document.createDocumentFragment();
      const dots = [];
      // Render every pulse up to 800 markers (the configured UI maximum).
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        dot.className = 'pulse';
        dot.setAttribute('aria-hidden', 'true');
        fragment.appendChild(dot);
        dots.push(dot);
      }
      track.appendChild(fragment);

      if (reducedMotion) {
        dots.forEach(dot => dot.classList.add('fired'));
        return;
      }
      const stepMs = Math.max(1, duration * 1000 / count);
      let index = 0;
      animationTimer = setInterval(() => {
        if (index >= dots.length) {
          clearInterval(animationTimer);
          return;
        }
        dots[index++].classList.add('fired');
      }, stepMs);
    }

    Object.values(els).forEach(input => input.addEventListener('input', render));
    $('replay').addEventListener('click', () => render());
    render();

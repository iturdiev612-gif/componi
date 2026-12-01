import { useEffect, useRef, useState } from 'react';
import { useStudio } from '../StudioContext.jsx';

// Spherical texture projection: the surface rotates in 3D while the brand stays readable.
export default function Planet() {
  const canvas = useRef(null);
  const longitude = useRef(0.4);
  const [paused, setPaused] = useState(false);
  const { language } = useStudio();
  const labels = {
    ru: ['Вращающаяся Земля со светящейся атмосферой и орбитами', 'Остановить вращение', 'Продолжить вращение'],
    en: ['Rotating Earth with a luminous atmosphere and orbits', 'Pause rotation', 'Resume rotation'],
    ky: ['Жаркыраган атмосферасы жана орбиталары бар айланган Жер', 'Айланууну токтотуу', 'Айланууну улантуу'],
  }[language];

  useEffect(() => {
    const element = canvas.current;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, frame = 0, visible = false, rotation = longitude.current, last = 0, texture;
    const small = matchMedia('(max-width: 600px)').matches;
    const size = small ? 240 : 340;
    const sphere = document.createElement('canvas');
    sphere.width = sphere.height = size;
    const sphereCtx = sphere.getContext('2d');
    const pixels = sphereCtx.createImageData(size, size);
    const coords = [];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const nx = (x + .5 - size / 2) / (size / 2), ny = (y + .5 - size / 2) / (size / 2);
      const d = nx * nx + ny * ny;
      if (d <= 1) {
        const nz = Math.sqrt(1 - d);
        coords.push([(y * size + x) * 4, Math.atan2(nx, nz), Math.asin(ny), Math.max(.08, -.4 * nx - .3 * ny + .8 * nz), nz]);
      }
    }
    const stars = Array.from({ length: 125 }, (_, i) => ({ x: ((i * 137.508) % 740) + 30, y: ((i * 83.23) % 650) + 30, r: i % 9 === 0 ? 1.7 : .7 }));
    function ring(front) {
      ctx.save();
      ctx.translate(400, 366); ctx.rotate(-.43);
      ctx.scale(1, .28);
      ctx.beginPath();
      ctx.ellipse(0, 0, 345, 300, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
      ctx.strokeStyle = front ? '#7aeaff' : '#288ce2';
      ctx.lineWidth = front ? 4 : 2;
      ctx.shadowColor = '#27cfff'; ctx.shadowBlur = 22;
      ctx.stroke();
      ctx.restore();
    }
    function draw(now = 0) {
      frame = 0;
      if (disposed) return;
      if (last && !paused && !motion.matches) rotation += Math.min(now - last, 80) * .000065;
      longitude.current = rotation;
      last = now;
      ctx.clearRect(0, 0, 800, 740);
      const halo = ctx.createRadialGradient(400, 365, 120, 400, 365, 355);
      halo.addColorStop(0, '#0b49b377'); halo.addColorStop(.7, '#088df525'); halo.addColorStop(1, '#157ce900');
      ctx.fillStyle = halo; ctx.fillRect(0, 0, 800, 740);
      stars.forEach((s, i) => { ctx.globalAlpha = .3 + .5 * (1 + Math.sin(rotation * 8 + i)) / 2; ctx.fillStyle = i % 3 ? '#98caff' : '#ffffff'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 1;
      ring(false);
      const globe = ctx.createRadialGradient(320, 250, 35, 400, 366, 247);
      globe.addColorStop(0, '#337aa1'); globe.addColorStop(.75, '#07356b'); globe.addColorStop(1, '#020e24');
      ctx.beginPath(); ctx.arc(400, 366, 247, 0, Math.PI * 2); ctx.fillStyle = globe; ctx.shadowColor = '#1bd6ff'; ctx.shadowBlur = 28; ctx.fill(); ctx.shadowBlur = 0;
      if (texture) {
        const { data, width, height } = texture;
        for (const [p, lon, lat, light, z] of coords) {
          const u = ((lon / (Math.PI * 2) + rotation) % 1 + 1) % 1;
          const tx = Math.floor(u * (width - 1)), ty = Math.floor((lat / Math.PI + .5) * (height - 1));
          const t = (ty * width + tx) * 4, rim = Math.pow(1 - z, 3);
          pixels.data[p] = Math.min(255, data[t] * light * .84 + rim * 18);
          pixels.data[p + 1] = Math.min(255, data[t + 1] * light + rim * 105);
          pixels.data[p + 2] = Math.min(255, data[t + 2] * light * 1.2 + 18 + rim * 140);
          pixels.data[p + 3] = 255;
        }
        sphereCtx.putImageData(pixels, 0, 0);
        ctx.drawImage(sphere, 153, 119, 494, 494);
      }
      ctx.save(); ctx.beginPath(); ctx.arc(400, 366, 247, 0, Math.PI * 2); ctx.clip();
      ctx.translate(400, 366); ctx.strokeStyle = '#8bdfff30'; ctx.lineWidth = .8;
      for(let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(0, i * 61, Math.sqrt(247 * 247 - (i * 61) ** 2), 22, 0, 0, Math.PI * 2); ctx.stroke(); }
      for(let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(0, 0, Math.abs(Math.sin(rotation * 2 + i * Math.PI / 6)) * 246 + .1, 247, 0, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
      ctx.beginPath(); ctx.arc(400, 366, 248, 0, Math.PI * 2); ctx.strokeStyle = '#8becff'; ctx.lineWidth = 1.6; ctx.shadowColor = '#20cfff'; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0;
      ring(true);
      const satelliteAngle = rotation * 5;
      const sx = 400 + Math.cos(satelliteAngle) * 310, sy = 366 + Math.sin(satelliteAngle) * 130;
      ctx.fillStyle = '#dcfbff'; ctx.shadowColor = '#39cbff'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      if (visible && !document.hidden && !paused && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame); frame = 0; last = 0;
      if (visible && !document.hidden) draw();
    }
    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      const map = document.createElement('canvas'); map.width = 1024; map.height = 512;
      const mapCtx = map.getContext('2d'); mapCtx.drawImage(image, 0, 0, 1024, 512);
      texture = mapCtx.getImageData(0, 0, 1024, 512); sync();
    };
    image.src = 'assets/earth-day.jpg';
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync); motion.addEventListener('change', sync);
    draw();
    return () => { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', sync); motion.removeEventListener('change', sync); image.onload = null; };
  }, [paused]);

  return <div className="planet-stage">
    <div className="planet-manifest" aria-hidden="true">DEVELOP <span>·</span> CREATE <span>·</span> SOLVE</div>
    <canvas ref={canvas} width="800" height="740" role="img" aria-label={labels[0]} />
    <div className="planet-brand" aria-hidden="true"><b>FORGE <em>KG</em></b><span>GLOBAL TECH COMMUNITY</span></div>
    <button className="planet-toggle" type="button" aria-label={paused ? labels[2] : labels[1]} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? '▶' : 'Ⅱ'}</button>
  </div>;
}

/** Procedurally drawn surfaces for the hero slabs (no image downloads). */
const make = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
};

const round = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) => {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
};

export function websiteTexture() {
  const [c, g] = make(1600, 896);
  g.fillStyle = "#f1e9dc";
  g.fillRect(0, 0, 1600, 896);
  // browser bar
  g.fillStyle = "#e2d5c1";
  g.fillRect(0, 0, 1600, 64);
  ["#ff5c2f", "#c9a46a", "#86bba8"].forEach((col, i) => round(g, 30 + i * 34, 23, 18, 18, 9, col));
  round(g, 520, 16, 560, 32, 16, "#f1e9dc");
  // nav
  g.fillStyle = "#100b0e";
  g.font = "700 34px Bricolage, sans-serif";
  g.fillText("maison—form", 60, 130);
  g.font = "600 21px Manrope, sans-serif";
  ["Objects", "Journal", "Studio"].forEach((t, i) => g.fillText(t, 1010 + i * 140, 126));
  round(g, 1440, 96, 110, 44, 22, "#100b0e");
  // headline
  g.fillStyle = "#100b0e";
  g.font = "600 112px Bricolage, sans-serif";
  g.fillText("Objects with", 56, 300);
  g.fillText("a point of", 56, 410);
  g.fillStyle = "#c93d17";
  g.font = "italic 124px 'Instrument Serif', serif";
  g.fillText("view.", 560, 412);
  g.fillStyle = "#6c5a55";
  g.font = "500 23px Manrope, sans-serif";
  g.fillText("A concept interface, assembled slab by slab.", 60, 480);
  round(g, 60, 520, 220, 66, 33, "#ff5c2f");
  g.fillStyle = "#100b0e";
  g.font = "700 22px Manrope, sans-serif";
  g.fillText("Explore  ↗", 112, 561);
  // art block
  const grad = g.createLinearGradient(840, 170, 1540, 620);
  grad.addColorStop(0, "#2a1621");
  grad.addColorStop(1, "#7a2b18");
  round(g, 840, 176, 704, 440, 26, grad as unknown as string);
  g.save();
  g.beginPath();
  g.roundRect(840, 176, 704, 440, 26);
  g.clip();
  const sun = g.createRadialGradient(1190, 360, 10, 1190, 360, 200);
  sun.addColorStop(0, "#ffd7a8");
  sun.addColorStop(1, "#ff5c2f");
  g.fillStyle = sun;
  g.beginPath();
  g.arc(1190, 350, 150, 0, 7);
  g.fill();
  g.fillStyle = "#12302a";
  g.beginPath();
  g.moveTo(840, 616);
  g.bezierCurveTo(1000, 420, 1140, 560, 1280, 470);
  g.bezierCurveTo(1400, 400, 1480, 500, 1544, 440);
  g.lineTo(1544, 616);
  g.fill();
  g.restore();
  // cards
  ["#86bba8", "#c9a46a", "#2a1621", "#ff5c2f"].forEach((col, i) => {
    const x = 56 + i * 378;
    round(g, x, 660, 354, 190, 20, col);
    round(g, x + 24, 800, 190, 12, 6, i === 2 ? "#f1e9dc" : "#100b0e");
    round(g, x + 24, 822, 110, 9, 5, i === 2 ? "#a8928f" : "#3d2a2a");
    g.strokeStyle = i === 2 ? "#f1e9dc" : "#100b0e";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(x + 290, 725, 30 + i * 3, 0, Math.PI * (1 + i * 0.3));
    g.stroke();
  });
  return c;
}

export function phoneTexture() {
  const [c, g] = make(420, 860);
  round(g, 0, 0, 420, 860, 56, "#100b0e");
  round(g, 14, 14, 392, 832, 44, "#2a1621");
  round(g, 150, 30, 120, 30, 15, "#100b0e");
  g.fillStyle = "#f1e9dc";
  g.font = "700 26px Bricolage, sans-serif";
  g.fillText("maison—form", 40, 112);
  const sun = g.createLinearGradient(0, 150, 420, 520);
  sun.addColorStop(0, "#ff5c2f");
  sun.addColorStop(1, "#c9a46a");
  round(g, 36, 144, 348, 380, 28, sun as unknown as string);
  g.fillStyle = "#100b0e";
  g.beginPath();
  g.arc(210, 420, 104, Math.PI, 0);
  g.fill();
  g.fillRect(106, 418, 208, 106);
  g.fillStyle = "#f1e9dc";
  g.font = "600 52px Bricolage, sans-serif";
  g.fillText("Objects with", 38, 600);
  g.fillStyle = "#ff8a66";
  g.font = "italic 60px 'Instrument Serif', serif";
  g.fillText("a point of view.", 38, 662);
  round(g, 36, 736, 348, 72, 36, "#f1e9dc");
  g.fillStyle = "#100b0e";
  g.font = "700 24px Manrope, sans-serif";
  g.fillText("Add to bag", 150, 780);
  return c;
}

export function codeTexture() {
  const [c, g] = make(1290, 300);
  g.fillStyle = "#170f14";
  g.fillRect(0, 0, 1290, 300);
  const lines: [string, string][][] = [
    [["const ", "#ff7a52"], ["experience", "#f1e9dc"], [" = studio.", "#8d7b80"], ["compose", "#86bba8"], ["({", "#8d7b80"]],
    [["  web", "#c9a46a"], [": layers.map(assemble),", "#d9ccbf"]],
    [["  code", "#c9a46a"], [": architecture(tokens),", "#d9ccbf"]],
    [["  motion", "#c9a46a"], [": timeline.to(story, { ease }),", "#d9ccbf"]],
    [["});  ", "#8d7b80"], ["// crafted, not templated", "#6f5e64"]],
    [["export default ", "#ff7a52"], ["experience", "#f1e9dc"]],
  ];
  g.font = "26px 'Plex Mono', monospace";
  for (let col = 0; col < 2; col++) {
    lines.forEach((parts, i) => {
      const line = col ? lines[(i + 3) % lines.length] : parts;
      let x = 30 + col * 660;
      line.forEach(([t, color]) => {
        g.fillStyle = color;
        g.fillText(t, x, 46 + i * 46);
        x += g.measureText(t).width;
      });
    });
  }
  return c;
}

export function filmTexture() {
  const [c, g] = make(2048, 400);
  const palettes = [
    ["#2a1621", "#ff5c2f", "#f1c59a"],
    ["#12302a", "#86bba8", "#f1e9dc"],
    ["#c93d17", "#c9a46a", "#100b0e"],
    ["#1d1420", "#6d4a63", "#ffb08a"],
  ];
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 8; i++) {
      const x = i * 256;
      const y = row * 200;
      const [a, b, d] = palettes[(i + row * 2) % 4];
      g.fillStyle = "#0b0709";
      g.fillRect(x, y, 256, 200);
      for (let h = 0; h < 8; h++) {
        round(g, x + 10 + h * 32, y + 7, 14, 10, 3, "#c9a46a");
        round(g, x + 10 + h * 32, y + 183, 14, 10, 3, "#c9a46a");
      }
      g.save();
      g.beginPath();
      g.roundRect(x + 8, y + 26, 240, 148, 8);
      g.clip();
      g.fillStyle = a;
      g.fillRect(x, y, 256, 200);
      g.fillStyle = b;
      g.beginPath();
      g.arc(x + 40 + i * 24, y + 110 - Math.sin(i) * 30, 46, 0, 7);
      g.fill();
      g.fillStyle = d;
      g.beginPath();
      g.moveTo(x, y + 174);
      g.quadraticCurveTo(x + 90 + i * 9, y + 80 + (i % 3) * 24, x + 256, y + 150);
      g.lineTo(x + 256, y + 174);
      g.fill();
      g.restore();
    }
  }
  return c;
}

export function shadowTexture() {
  const [c, g] = make(256, 256);
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, "rgba(0,0,0,0.75)");
  r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return c;
}

// SUNRISE MIMOSA — Nicholas Koulianos
// p5.js instance mode keeps the artwork inside its own container.
const mimosaContainer = document.getElementById('mimosa-container');
const mimosaStatus = document.getElementById('mimosa-status');

if (mimosaContainer && typeof p5 !== 'undefined') {
  new p5(function (p) {
    let insideRadius = 65;
    let outsideRadius = 150;
    let pointCount = 12;
    let label;

    p.setup = function () {
      const canvas = p.createCanvas(720, 400);
      canvas.parent(mimosaContainer);
      canvas.elt.setAttribute('aria-label', 'Rotating blue starburst');
      label = document.createElement('p');
      label.className = 'star-label';
      mimosaContainer.appendChild(label);
      if (mimosaStatus) mimosaStatus.remove();
      p.angleMode(p.DEGREES);
      p.colorMode(p.HSB, 360, 255, 255);
      p.noStroke();
    };

    p.draw = function () {
      // Dark teal background
      p.background(180, 190, 60);

      // Mouse controls number and depth of the points.
      if (p.mouseX >= 0 && p.mouseX <= p.width &&
          p.mouseY >= 0 && p.mouseY <= p.height) {
        pointCount = p.constrain(p.round(p.map(p.mouseX, 0, p.width, 5, 20)), 5, 20);
        insideRadius = p.constrain(p.map(p.mouseY, 0, p.height, 40, 110), 40, 110);
      }
      label.textContent = `Star Points: ${pointCount}`;

      p.push();
      p.translate(p.width / 2, p.height / 2);

      // Small decorative dots around the star
      for (let i = 0; i < 30; i++) {
        let angle = i * 12;
        p.fill(190, 120, 230);
        p.circle(p.cos(angle) * 180, p.sin(angle) * 180, 4);
      }

      // Slowly rotate and pulse the star.
      p.push();
      p.rotate(p.frameCount * 0.3);
      let pulse = p.sin(p.frameCount * 2) * 8;

      // Draw the same alternating-radius star as a fan of 2D triangles.
      // The 2D renderer avoids WebGL compatibility issues.
      for (let i = 0; i < pointCount * 2; i++) {
        let angle = i * 180 / pointCount - 90;
        let nextAngle = (i + 1) * 180 / pointCount - 90;
        let radius = i % 2 === 0 ? outsideRadius + pulse : insideRadius;
        let nextRadius = i % 2 === 0 ? insideRadius : outsideRadius + pulse;
        let blueHue = p.map(p.sin(angle), -1, 1, 190, 240);
        p.fill(blueHue, 200, 255);
        p.triangle(0, 0,
          p.cos(angle) * radius, p.sin(angle) * radius,
          p.cos(nextAngle) * nextRadius, p.sin(nextAngle) * nextRadius);
      }

      // Glowing center
      p.fill(190, 100, 255);
      p.circle(0, 0, 45);
      p.fill(210, 80, 255);
      p.circle(0, 0, 25);
      p.pop();
      p.pop();
    };
  }, mimosaContainer);
} else if (mimosaStatus) {
  mimosaStatus.textContent = 'Artwork could not load. Check that p5.js and sketch.js are both in this project.';
}

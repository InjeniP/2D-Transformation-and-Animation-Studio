// ============================================================
// 1. GET THE HTML ELEMENTS THAT JAVASCRIPT WILL CONTROL
// ============================================================
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shapeSelect");
const moveXInput = document.getElementById("moveX");
const moveYInput = document.getElementById("moveY");
const rotateInput = document.getElementById("rotate");
const scaleInput = document.getElementById("scale");

const moveXValue = document.getElementById("moveXValue");
const moveYValue = document.getElementById("moveYValue");
const rotateValue = document.getElementById("rotateValue");
const scaleValue = document.getElementById("scaleValue");

const flipXBtn = document.getElementById("flipXBtn");
const flipYBtn = document.getElementById("flipYBtn");
const resetBtn = document.getElementById("resetBtn");
const animateBtn = document.getElementById("animateBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");
const matrixOutput = document.getElementById("matrixOutput");

// ============================================================
// 2. STORE THE CURRENT TRANSFORMATION SETTINGS
// ============================================================
const state = {
  moveX: 0,
  moveY: 0,
  angle: 0,
  scale: 1,
  flipX: 1,
  flipY: 1,
  animationId: null
};

// The canvas centre is used as the shape's original centre.
const centreX = canvas.width / 2;
const centreY = canvas.height / 2;

// ============================================================
// 3. DEFINE THE ORIGINAL SHAPE POINTS
// Points are measured relative to the shape's centre.
// ============================================================
function getShapePoints(shapeName) {
  if (shapeName === "triangle") {
    return [
      { x: 0, y: -90 },
      { x: 85, y: 65 },
      { x: -85, y: 65 }
    ];
  }

  if (shapeName === "rectangle") {
    return [
      { x: -100, y: -65 },
      { x: 100, y: -65 },
      { x: 100, y: 65 },
      { x: -100, y: 65 }
    ];
  }

  if (shapeName === "pentagon") {
    return regularPolygonPoints(5, 95);
  }

  // The circle is drawn separately because it is not a polygon.
  return [];
}

// Generate equally spaced points around a circle to make a regular polygon.
function regularPolygonPoints(numberOfSides, radius) {
  const points = [];

  for (let i = 0; i < numberOfSides; i++) {
    const angle = (i * 2 * Math.PI / numberOfSides) - Math.PI / 2;

    points.push({
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle)
    });
  }

  return points;
}

// ============================================================
// 4. BUILD THE 3 x 3 HOMOGENEOUS TRANSFORMATION MATRIX
// Matrix order here is: Translation × Rotation × Scale/Reflection.
// ============================================================
function getTransformationMatrix() {
  const radians = state.angle * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);

  const sx = state.scale * state.flipX;
  const sy = state.scale * state.flipY;

  // First combine rotation with scaling/reflection.
  const a = cos * sx;
  const b = -sin * sy;
  const c = sin * sx;
  const d = cos * sy;

  // The final column represents translation.
  return [
    [a, b, state.moveX],
    [c, d, state.moveY],
    [0, 0, 1]
  ];
}

// Multiply a 3 x 3 matrix by a 3-element point [x, y, 1].
function transformPoint(point, matrix) {
  const x = point.x;
  const y = point.y;

  return {
    x: matrix[0][0] * x + matrix[0][1] * y + matrix[0][2],
    y: matrix[1][0] * x + matrix[1][1] * y + matrix[1][2]
  };
}

// ============================================================
// 5. DRAW A POLYGON ON THE CANVAS
// ============================================================
function drawPolygon(points, colour, lineColour, lineWidth = 3) {
  if (points.length === 0) return;

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = lineColour;
  ctx.stroke();
}

// Draw a small cross at the original centre to make the pivot visible.
function drawCentreMarker() {
  ctx.save();
  ctx.strokeStyle = "#9aa8ba";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(centreX - 8, centreY);
  ctx.lineTo(centreX + 8, centreY);
  ctx.moveTo(centreX, centreY - 8);
  ctx.lineTo(centreX, centreY + 8);
  ctx.stroke();
  ctx.restore();
}

// ============================================================
// 6. REDRAW THE WHOLE SCENE WHENEVER A CONTROL CHANGES
// ============================================================
function drawScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawCentreMarker();

  const shapeName = shapeSelect.value;
  const originalPoints = getShapePoints(shapeName);
  const matrix = getTransformationMatrix();

  // Draw the original shape in a faint colour for comparison.
  if (shapeName === "circle") {
    ctx.beginPath();
    ctx.arc(centreX, centreY, 75, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(170, 182, 199, 0.18)";
    ctx.fill();
    ctx.strokeStyle = "#aab6c7";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    const originalOnCanvas = originalPoints.map(point => ({
      x: point.x + centreX,
      y: point.y + centreY
    }));
    drawPolygon(originalOnCanvas, "rgba(170, 182, 199, 0.18)", "#aab6c7", 2);
  }

  // Transform every original point using the matrix.
  const transformedPoints = originalPoints.map(point => {
    const result = transformPoint(point, matrix);

    return {
      x: result.x + centreX,
      y: result.y + centreY
    };
  });

  // Draw the transformed circle or polygon.
  if (shapeName === "circle") {
    // A uniform scale and reflection keep a circle circular.
    const radius = 75 * state.scale;
    ctx.save();
    ctx.translate(centreX + state.moveX, centreY + state.moveY);
    ctx.rotate(state.angle * Math.PI / 180);
    ctx.scale(state.flipX, state.flipY);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(39, 120, 208, 0.22)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#2878d0";
    ctx.stroke();
    ctx.restore();
  } else {
    drawPolygon(transformedPoints, "rgba(39, 120, 208, 0.22)", "#2878d0");
  }

  updateLabels();
  showMatrix(matrix);
}

// ============================================================
// 7. UPDATE THE NUMBER LABELS AND DISPLAY THE MATRIX
// ============================================================
function updateLabels() {
  moveXValue.textContent = state.moveX;
  moveYValue.textContent = state.moveY;
  rotateValue.textContent = Math.round(state.angle);
  scaleValue.textContent = state.scale.toFixed(1);
}

function showMatrix(matrix) {
  const formattedRows = matrix.map(row =>
    row.map(value => value.toFixed(2).padStart(7, " ")).join("  ")
  );

  matrixOutput.textContent = formattedRows.join("\n");
}

// ============================================================
// 8. CONNECT THE SLIDERS AND BUTTONS TO THE STATE
// ============================================================
moveXInput.addEventListener("input", () => {
  state.moveX = Number(moveXInput.value);
  drawScene();
});

moveYInput.addEventListener("input", () => {
  state.moveY = Number(moveYInput.value);
  drawScene();
});

rotateInput.addEventListener("input", () => {
  state.angle = Number(rotateInput.value);
  drawScene();
});

scaleInput.addEventListener("input", () => {
  state.scale = Number(scaleInput.value);
  drawScene();
});

shapeSelect.addEventListener("change", drawScene);

flipXBtn.addEventListener("click", () => {
  state.flipX *= -1;
  drawScene();
});

flipYBtn.addEventListener("click", () => {
  state.flipY *= -1;
  drawScene();
});

// ============================================================
// 9. RESET ALL VALUES TO THEIR STARTING SETTINGS
// ============================================================
function resetStudio() {
  stopAnimation();

  state.moveX = 0;
  state.moveY = 0;
  state.angle = 0;
  state.scale = 1;
  state.flipX = 1;
  state.flipY = 1;

  moveXInput.value = 0;
  moveYInput.value = 0;
  rotateInput.value = 0;
  scaleInput.value = 1;
  shapeSelect.value = "triangle";

  statusText.textContent = "Ready";
  drawScene();
}

resetBtn.addEventListener("click", resetStudio);

// ============================================================
// 10. ANIMATE THE SHAPE BY CHANGING ITS ANGLE REPEATEDLY
// ============================================================
function animate() {
  state.angle = (state.angle + 1) % 360;

  // Keep the rotation slider and display in sync.
  rotateInput.value = ((state.angle + 180) % 360) - 180;

  drawScene();

  // Ask the browser to run this function again on the next frame.
  state.animationId = requestAnimationFrame(animate);
}

function startAnimation() {
  if (state.animationId !== null) return;

  statusText.textContent = "Spinning";
  animateBtn.disabled = true;
  stopBtn.disabled = false;
  state.animationId = requestAnimationFrame(animate);
}

function stopAnimation() {
  if (state.animationId !== null) {
    cancelAnimationFrame(state.animationId);
  }

  state.animationId = null;
  animateBtn.disabled = false;
  stopBtn.disabled = true;
  statusText.textContent = "Paused";
}

animateBtn.addEventListener("click", startAnimation);
stopBtn.addEventListener("click", stopAnimation);

// ============================================================
// 11. DRAW THE STARTING SCENE WHEN THE PAGE FIRST LOADS
// ============================================================
drawScene();

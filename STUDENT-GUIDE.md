# 2D Transformation Studio — Student Guide

## 1. What this project does

This is a small browser-based computer graphics project built with HTML, CSS and JavaScript. It lets a user select a triangle, rectangle, pentagon or circle, then:

- Translate (move) the shape horizontally and vertically.
- Rotate the shape.
- Scale the shape larger or smaller.
- Reflect (flip) the shape horizontally or vertically.
- Animate the shape by spinning it.
- View the current 3 × 3 homogeneous transformation matrix.

The grey outline is the original shape. The blue shape is the transformed shape.

## 2. How to run it

1. Download and unzip `2d-transformation-studio.zip`.
2. Open the extracted `2d-transformation-studio` folder.
3. Double-click `index.html` (or right-click and open it with Chrome, Firefox or Edge).
4. Move the sliders and press the flip and animation buttons.

No installation, server, internet connection or external library is required.

## 3. Folder contents

- `index.html` — page structure and controls.
- `style.css` — colours, spacing, layout and responsive design.
- `script.js` — shape drawing, matrix maths, control events and animation.

Keep all three files in the same folder. The filenames must remain exactly as shown because the HTML file links to `style.css` and `script.js`.

## 4. Step-by-step learning path

### Lesson 1 — HTML structure
Open `index.html`. Identify:
- The header and project title.
- The `<canvas>` where shapes are drawn.
- The `<select>` shape menu.
- The range inputs (`type="range"`) used as sliders.
- The buttons and matrix display (`<pre>`).
- The `<link>` and `<script>` lines that connect the CSS and JavaScript files.

### Lesson 2 — CSS presentation
Open `style.css`. Change a colour, spacing value or font size and refresh the browser. Notice that CSS changes appearance, not the transformation mathematics.

### Lesson 3 — Drawing with Canvas
In `script.js`, find `getShapePoints`, `drawPolygon` and `drawScene`.
- `getShapePoints` defines the vertices.
- `drawPolygon` connects vertices and fills the shape.
- `drawScene` clears and redraws the canvas.

### Lesson 4 — Translation
Move the horizontal and vertical sliders. The values are stored in `state.moveX` and `state.moveY`, then placed in the last column of the matrix.

### Lesson 5 — Rotation
Move the rotation slider. JavaScript converts degrees to radians because `Math.sin` and `Math.cos` use radians.

### Lesson 6 — Scaling and reflection
Change the scale slider and press the flip buttons. A scale factor greater than 1 enlarges; between 0 and 1 shrinks. A reflection is represented by a negative scale on one axis.

### Lesson 7 — Animation
Press Start spin and Stop. `requestAnimationFrame` asks the browser to run the animation function on successive frames.

### Lesson 8 — Matrix and transformation order
The matrix shown by the app is:

    [ a  b  tx ]
    [ c  d  ty ]
    [ 0  0   1 ]

where:
- `tx` and `ty` are horizontal and vertical translation.
- `a = cos(θ) × sx`
- `b = -sin(θ) × sy`
- `c = sin(θ) × sx`
- `d = cos(θ) × sy`
- `sx` and `sy` include the scale and reflection signs.

This combines scale/reflection, then rotation, then translation for column-vector points. In matrix notation: `M = T × R × S`. The order matters because matrix multiplication is not generally commutative.

Important teaching note: the polygon point transformation is performed explicitly using the matrix. The circle is drawn using Canvas transforms (`translate`, `rotate`, `scale`) to keep the circle smooth.

## 5. Line-by-line code explanation

The source files include numbered section comments. Use the section numbers below alongside the code. Blank lines are for readability and do not execute.

### A. `index.html`

- `<!DOCTYPE html>` tells the browser to use modern HTML.
- `<html lang="en">` starts the document and declares its language.
- `<head>` contains page information and linked resources.
- `<meta charset="UTF-8">` enables common text characters and symbols.
- The viewport meta tag makes the page scale correctly on phones and tablets.
- `<title>` sets the browser tab title.
- `<link rel="stylesheet" href="style.css">` loads the stylesheet.
- `<body>` contains everything visible on the page.
- `<header>` groups the page heading and reset button.
- `<p class="eyebrow">`, `<h1>` and `<p class="subtitle">` display the project label, title and description.
- `<button id="resetBtn">` creates the reset button. JavaScript finds it by its unique `id`.
- `<main>` contains the main application content.
- `<section class="workspace panel">` groups the drawing workspace.
- `<canvas id="canvas" width="800" height="520">` creates the drawing area. The width and height attributes set its internal drawing coordinate system.
- The fallback text inside canvas is shown if the browser does not support canvas.
- The legend explains the grey original and blue transformed shape.
- `<aside>` groups the control panels beside the canvas.
- `<select id="shapeSelect">` creates the shape dropdown. Each `<option>` gives a selectable shape name.
- `<label for="...">` gives each input an accessible description.
- `<input type="range">` creates a slider. `min`, `max`, `step` and `value` define its range and starting value.
- `<output>` is a place where JavaScript writes the current slider value.
- The flip, start, stop and reset `<button>` elements provide actions.
- `<pre id="matrixOutput">` displays the matrix with spacing preserved.
- `<footer>` displays the project technology note.
- `<script src="script.js"></script>` loads JavaScript. It is placed near the end so the page elements exist before the script looks them up.
- Closing tags such as `</section>` and `</body>` close the elements they opened.

### B. `style.css`

- `* { box-sizing: border-box; }` makes element width calculations include padding and borders.
- `:root` sets the default font, text colour and page background.
- `body { margin: 0; }` removes the browser's default outer margin.
- `.topbar` selects the header by class. `display: flex` places its children in a row; `justify-content` pushes them apart; `align-items` aligns them vertically.
- `gap` adds space between flex children. `padding` adds inner space.
- `background: linear-gradient(...)` creates the blue gradient.
- `.eyebrow` styles the small uppercase label. `letter-spacing`, `font-size` and `font-weight` control its appearance.
- `h1, h2, p` applies a shared top-margin reset to these text elements.
- `clamp(25px, 4vw, 38px)` makes the title responsive while keeping it between minimum and maximum sizes.
- `.app` uses CSS Grid to create the canvas column and controls column.
- `minmax(0, 1.6fr)` and `minmax(280px, 0.9fr)` define flexible column widths; the controls column will not shrink below 280px at desktop size.
- `width: min(1200px, 92%)` caps the layout width while leaving side margins on smaller screens.
- `.panel` gives cards a white background, border, rounded corners and subtle shadow.
- `.workspace` and `.control-card` add inner spacing to their panels.
- `.workspace-heading` uses Flexbox to position the title and status label.
- `.status` styles the Ready/Spinning/Paused indicator.
- `canvas { display: block; width: 100%; height: auto; }` makes the canvas fit its column without distorting its aspect ratio.
- `background-image` draws a light grid using two linear gradients; `background-size` sets grid spacing.
- `.canvas-legend` arranges the legend items and allows wrapping.
- `.dot` creates the small circular legend markers; `.original` and `.transformed` give them different colours.
- `.controls` uses Grid to stack control cards with a gap.
- `label` styles form labels. `select` styles the dropdown.
- `input[type="range"]` selects only range sliders and applies the blue accent colour.
- `.control-group` visually separates related sliders.
- `output` highlights live values.
- `.button-row` uses Flexbox so buttons sit side by side and wrap if necessary.
- `.button` styles all buttons. `:hover:not(:disabled)` changes the appearance when an enabled button is hovered.
- `.button:disabled` visually indicates an unavailable button.
- `.button-primary` highlights the main animation action.
- `.matrix-card pre` styles the matrix readout. `overflow-x: auto` allows horizontal scrolling if needed.
- `footer` styles the note at the bottom.
- `@media (max-width: 850px)` changes the app to one column on narrower screens.
- `@media (max-width: 520px)` stacks the header items and reduces workspace padding on small phones.

### C. `script.js`

The JavaScript file is divided into numbered sections.

**Section 1 — Find page elements**
- `document.getElementById("canvas")` finds the canvas by its ID.
- `canvas.getContext("2d")` obtains the Canvas 2D drawing tools.
- The following `getElementById` lines store references to the dropdown, sliders, labels, buttons and matrix display. This means the script can read or update them later.

**Section 2 — Store settings**
- `const state = { ... }` creates one object to hold the current transformation values.
- `moveX` and `moveY` store translation in canvas units.
- `angle` stores rotation in degrees.
- `scale` stores the size multiplier.
- `flipX` and `flipY` are either `1` (normal) or `-1` (reflected).
- `animationId` stores the browser animation request ID; `null` means no animation is running.
- `centreX` and `centreY` calculate the centre of the canvas.

**Section 3 — Define shapes**
- `getShapePoints(shapeName)` chooses which shape points to return.
- Each `{ x: ..., y: ... }` is a point relative to the shape's centre.
- The triangle has three vertices; the rectangle has four.
- The pentagon calls `regularPolygonPoints(5, 95)`.
- The circle returns an empty point list because it is drawn as a true Canvas circle instead of a many-sided polygon.
- `regularPolygonPoints(numberOfSides, radius)` creates a list.
- `for` repeats once for every side.
- The angle expression spaces the vertices evenly around a full turn (`2π` radians).
- `Math.cos` calculates the horizontal coordinate; `Math.sin` calculates the vertical coordinate.
- `points.push(...)` adds each calculated point to the list.
- `return points` sends the completed list back to the caller.

**Section 4 — Matrix maths**
- `getTransformationMatrix()` calculates the combined matrix from the current settings.
- `state.angle * Math.PI / 180` converts degrees to radians.
- `Math.cos` and `Math.sin` calculate the rotation values.
- `sx` and `sy` combine the uniform size multiplier with the horizontal/vertical reflection signs.
- `a`, `b`, `c` and `d` are the four entries in the 2D rotation-and-scale part of the matrix.
- The returned nested arrays represent the three rows of a 3 × 3 matrix.
- `state.moveX` and `state.moveY` appear in the final column, where translation is stored in homogeneous coordinates.
- `transformPoint(point, matrix)` applies the matrix to one point.
- It reads the point's x and y values.
- The returned x formula is `a*x + b*y + tx`.
- The returned y formula is `c*x + d*y + ty`.
- This is equivalent to multiplying the matrix by the column vector `[x, y, 1]`.

**Section 5 — Draw polygons**
- `drawPolygon` receives a list of canvas points, a fill colour and an outline colour.
- `if (points.length === 0) return` exits if there is nothing to draw.
- `ctx.beginPath()` starts a new drawing path.
- `ctx.moveTo` moves the pen to the first vertex.
- The `for` loop uses `lineTo` to connect the remaining vertices.
- `closePath()` joins the last vertex back to the first.
- `fillStyle` and `fill()` set and apply the inside colour.
- `lineWidth`, `strokeStyle` and `stroke()` set and draw the outline.
- `drawCentreMarker()` draws a small cross at the original pivot.
- `ctx.save()` and `ctx.restore()` preserve and restore canvas drawing settings around this marker.

**Section 6 — Draw the scene**
- `drawScene()` is the main redraw function.
- `clearRect` erases the previous frame.
- `drawCentreMarker()` draws the centre cross.
- `shapeSelect.value` reads the selected shape.
- `getShapePoints` obtains its original vertices.
- `getTransformationMatrix` calculates the current matrix.
- The first `if` draws a faint original circle; the `else` draws the faint original polygon.
- `map(...)` creates a new list of points by adding the canvas centre to each original point.
- `drawPolygon` displays the original polygon with a grey dashed-style legend colour.
- The next `map(...)` applies `transformPoint` to every original point.
- The canvas centre is added after transforming because the matrix works with centre-relative coordinates.
- The circle branch uses Canvas drawing transformations to keep the circle smooth.
- `ctx.save()` stores the current drawing state.
- `translate(...)` moves the drawing origin to the transformed centre.
- `rotate(...)` rotates the local drawing axes.
- `scale(...)` applies horizontal and vertical reflection signs.
- `arc(...)` draws the circle around local point `(0, 0)`.
- `ctx.restore()` returns the drawing context to its previous state.
- The polygon branch draws the transformed vertices.
- Finally, `updateLabels()` and `showMatrix(matrix)` refresh the text displays.

**Section 7 — Update labels and matrix**
- `updateLabels()` writes current values into the `<output>` elements.
- `.textContent` changes the text shown on the page.
- `Math.round` rounds the displayed angle.
- `toFixed(1)` displays scale with one decimal place.
- `showMatrix(matrix)` formats each matrix row for display.
- `map` processes every row.
- The inner `map` formats each number to two decimal places.
- `padStart` adds spaces so columns line up.
- `join` combines values into rows, then combines rows with newline characters.
- `textContent` displays the result safely as text.

**Section 8 — Listen for user actions**
- `addEventListener("input", ...)` runs when a slider is moved.
- `Number(input.value)` converts the slider's text value into a number.
- Each slider handler updates one property in `state` and calls `drawScene()`.
- The dropdown's `"change"` event redraws the newly selected shape.
- Each flip button multiplies its flip sign by `-1`, switching between normal and reflected.
- Each handler redraws the canvas so the change appears immediately.

**Section 9 — Reset**
- `resetStudio()` first calls `stopAnimation()` so an animation does not continue in the background.
- It restores every transformation property to its starting value.
- It resets the visible sliders and shape dropdown too.
- It changes the status to Ready and redraws.
- `resetBtn.addEventListener` connects the reset button to this function.

**Section 10 — Animate**
- `animate()` increases the angle by one degree per frame.
- `% 360` wraps the angle back into the 0–359 range.
- The rotation slider is updated to a value in its allowed range.
- `drawScene()` redraws the shape at the new angle.
- `requestAnimationFrame(animate)` asks the browser to call `animate` again at the next screen refresh.
- `startAnimation()` prevents a second animation loop from starting if one is already active.
- It updates the status and enables/disables the correct buttons.
- `stopAnimation()` cancels the pending animation request if one exists.
- It clears the animation ID and restores the button states.
- The final two event listeners connect Start spin and Stop to their functions.

**Section 11 — First drawing**
- `drawScene()` runs once when the JavaScript file loads, so the user sees a triangle immediately without touching any controls.

## 6. Matrix example to practise

Suppose the selected point is `(2, 3)`, and you translate it by `tx = 5`, `ty = -1`.

    [1  0  5] [2]   [7]
    [0  1 -1] [3] = [2]
    [0  0  1] [1]   [1]

The new point is `(7, 2)`.

## 7. Suggested class demonstration

1. Start with the triangle at its original position.
2. Move it right by 100 pixels and down by 40 pixels.
3. Rotate it by 45 degrees.
4. Increase its scale to 1.5.
5. Press Flip horizontal.
6. Start the spin animation, then stop it.
7. Show the matrix and explain that it stores the combined transformation.

## 8. Important limitations and possible improvements

This is a teaching reference, not a complete commercial graphics editor. It uses one selected shape at a time, uniform scaling, and a fixed canvas coordinate system. Good extensions for your group include:
- Let users choose a custom pivot point.
- Add non-uniform scaling (`scaleX` and `scaleY` sliders).
- Add a button that compares transform order (translate-then-rotate vs rotate-then-translate).
- Add mouse dragging and multiple shapes.
- Add tests for matrix calculations.

For the current circle implementation, reflection does not visibly change a perfect circle; it is included in the transform settings and is more visually obvious on asymmetric polygons such as the triangle.

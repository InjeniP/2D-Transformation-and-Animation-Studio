# 2D Transformation Studio

An interactive web-based computer graphics application that demonstrates fundamental 2D geometric transformations using HTML, CSS, JavaScript and the HTML Canvas API.

## 1. Project Overview

The 2D Transformation Studio is an educational application developed to demonstrate how two-dimensional objects can be manipulated using computer graphics techniques.

Users can select geometric shapes and apply different transformations, including translation, rotation, scaling and reflection. The application also demonstrates animation and transformation matrices.

The project provides a simple graphical interface that allows students to experiment with transformations and understand the mathematical concepts behind computer graphics.

## 2. Project Objectives

- To demonstrate fundamental 2D geometric transformations.
- To understand how mathematical equations are applied in computer graphics.
- To provide an interactive environment for manipulating geometric shapes.
- To demonstrate the use of transformation matrices.
- To improve practical programming skills using HTML, CSS and JavaScript.

## 3. Features

The application includes the following features:

### Geometric Shapes
- Triangle
- Rectangle
- Pentagon
- Circle

### 2D Transformations

**Translation:** Moves an object horizontally or vertically across the canvas.

**Rotation:** Rotates an object around its reference point using an angle measured in degrees.

**Scaling:** Increases or decreases the size of an object using scaling factors.

**Reflection:** Creates a mirror image of an object across a selected axis.

### Additional Features
- Interactive drawing canvas.
- Real-time transformation controls.
- Shape selection.
- Transformation matrix visualization.
- Object animation.
- Reset functionality.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the application structure. |
| CSS3 | Styles the interface and controls the layout. |
| JavaScript | Implements transformation calculations and interactions. |
| HTML Canvas API | Draws and manipulates 2D geometric shapes. |

No additional libraries or frameworks are required.

## 5. Project Structure

```text
2d-transformation-studio/
│
├── index.html
│   Main HTML document containing the
│   application structure and controls.
│
├── style.css
│   Contains styling, colours, layouts
│   and responsive design.
│
├── script.js
│   Contains drawing functions,
│   transformation calculations,
│   event handling and animation.
│
└── README.md
    Project documentation.
```

## 6. Installation and Setup

Follow these steps to run the application locally.

### Step 1: Download the Project

Download or clone the project repository.

```bash
git clone <repository-url>
```

### Step 2: Open the Project Folder

```bash
cd 2d-transformation-studio
```

### Step 3: Run the Application

Open the `index.html` file in a modern web browser such as Google Chrome, Microsoft Edge or Firefox.

Alternatively, open the project folder in Visual Studio Code and use the Live Server extension.

No additional installation is necessary.

## 7. How to Use the Application

1. Open the application in your web browser.
2. Select a geometric shape from the available options.
3. Use the translation controls to move the shape.
4. Adjust the rotation control to rotate the selected shape.
5. Change the scaling values to resize the shape.
6. Apply reflection to create a mirrored object.
7. Use the animation feature to observe continuous rotation.
8. View the transformation matrix to understand the mathematical calculations.
9. Use the reset button to restore the original state.

## 8. Mathematical Concepts

The application demonstrates the following fundamental computer graphics transformations.

### Translation

Translation moves an object by horizontal and vertical distances.

\[
x'=x+t_x
\]

\[
y'=y+t_y
\]

### Rotation

Rotation changes the orientation of an object through an angle.

\[
x'=x\cos\theta-y\sin\theta
\]

\[
y'=x\sin\theta+y\cos\theta
\]

### Scaling

Scaling changes the dimensions of an object.

\[
x'=xS_x
\]

\[
y'=yS_y
\]

### Reflection

Reflection creates a mirror image of an object.

Reflection across the X-axis:

\[
x'=x,\quad y'=-y
\]

Reflection across the Y-axis:

\[
x'=-x,\quad y'=y
\]

### Transformation Matrix

Homogeneous coordinates allow transformations to be represented using matrices.

For example, the 2D translation matrix is:

\[
T=
\begin{bmatrix}
1&0&t_x\\
0&1&t_y\\
0&0&1
\end{bmatrix}
\]

These mathematical concepts form the foundation of the application's transformation functionality.

## 9. Learning Outcomes

After working with this project, students should be able to:

- Explain the basic principles of 2D computer graphics.
- Identify and manipulate geometric shapes.
- Explain translation, rotation, scaling and reflection.
- Apply mathematical transformation equations.
- Understand homogeneous coordinates and transformation matrices.
- Implement interactive graphics using JavaScript and Canvas.
- Understand how animation works in a browser environment.

## 10. Future Improvements

Possible improvements include:

- Adding more geometric shapes.
- Supporting multiple objects simultaneously.
- Implementing transformation history and undo functionality.
- Adding 3D transformation capabilities.
- Allowing users to save and export transformed shapes.
- Introducing interactive coordinate grids.
- Supporting combined transformations.

## 11. Contributors

**Project:** 2D Transformation Studio

**Course:** Computer Graphics

**Project Type:** Group Academic Project

**Development Technologies:** HTML5, CSS3 and JavaScript.

## 12. License

This project is developed for educational and academic purposes. It may be modified and extended for learning and demonstration purposes.

---

**2D Transformation Studio – Explore, Transform and Understand Computer Graphics.**

import React from "react";
import Sketch from "react-p5";

function Ejercicio() {

  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 600).parent(canvasParentRef);
    p5.background(255);
  };

  const draw = (p5) => {
    p5.fill(255, 20);
    p5.noStroke();
    p5.rect(0, 0, p5.width, p5.height);

    let grosor = p5.dist(0, 0, p5.mouseX, p5.mouseY);
    grosor = p5.map(grosor, 0, 850, 1, 20);

    p5.stroke(0);
    p5.strokeWeight(grosor);

    p5.line(
      p5.pmouseX,
      p5.pmouseY,
      p5.mouseX,
      p5.mouseY
    );
  };

  return <Sketch setup={setup} draw={draw} />;
}

export default Ejercicio;
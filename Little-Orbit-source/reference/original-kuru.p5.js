function kuru() {
        // Draw head
        push();
        noStroke();
        fill("#ffefe5");
        translate(0, -40, 0);
        sphere(40); // Head
        pop();
      
        push();
        translate(0, -15, 32);
        fill(0);
        noStroke();
        plane(5,0.4);
        pop();
      
        push();
        noStroke();
        translate(-15, -30, 35);
        fill("#eda9e7");
        cylinder(5,10);
        pop();
      
        push();
        noStroke();
        translate(-15, -32, 35);
        fill("#5b34ad");
        cylinder(5.1,6);
        pop();
      
        push();
        noStroke();
        translate(15, -30, 35);
        fill("#eda9e7");
        cylinder(5,10);
        pop();
      
        push();
        noStroke();
        translate(15, -32, 35);
        fill("#5b34ad");
        cylinder(5.1,6);
        pop();
      
        push();
        noStroke();
        translate(-25, -32, 30);
        fill("#a4909b");
        cone(5,50);
        pop();
      
        push();
        noStroke();
        translate(25, -32, 30);
        fill("#a4909b");
        cone(5,50);
        pop();
      
        push();
        noStroke();
        translate(0, -50, 0);
        fill("#a4909b");
        ellipsoid(40,30,50);
        pop();
      
        push();
        noStroke();
        translate(30, -40, 0);
        fill("#a4909b");
        ellipsoid(10,30,30);
        pop();
      
        push();
        noStroke();
        translate(-30, -40, 0);
        fill("#a4909b");
        ellipsoid(10,30,30);
        pop();
      
        
        push();
        noStroke();
        translate(0, -20, -30);
        fill("#a4909b");
        ellipsoid(40,60,20);
        pop();
      
        // Draw body
        push();
        fill("#f7f7f7");
        translate(0, 30, 0);
        box(50, 60, 30); // Body
        pop();
      
        push();
        noStroke();
        fill("#292435");
        translate(-15, 30, 0);
        rotate(10);
        cylinder(18,60);
        pop();
      
        push();
        noStroke();
        fill("#292435");
        translate(15, 30, 0);
        rotate(-10);
        cylinder(18,60);
        pop();
      
        push();
        translate(-10, 5,0);
        rotate(20);
        stroke(0);
        fill("#ebcf99");
        box(20,2,40);
        pop();
      
        push();
        translate(10, 5,0);
        rotate(-20);
        stroke(0);
        fill("#ebcf99");
        box(20,2,40);
        pop();
      
        push();
        stroke(0);
        rotate(30);
        translate(5,15,15);
        fill("#ebcf99");
        box(10,5,10);
        pop();
      
        push();
        stroke(0);
        rotate(-30);
        translate(-5,15,15);
        fill("#ebcf99");
        box(10,5,10);
        pop();
      
        push();
        rotate(40);
        noStroke();
        translate(20,10,15);
        fill("#5245d5");
        box(10,5,10);
        pop();
      
        push();
        rotate(60);
        noStroke();
        translate(21,6,15);
        fill("#5245d5");
        box(10,5,10);
        pop();
      
        push();
        rotate(90);
        noStroke();
        translate(21,0,15);
        fill("#5245d5");
        box(10,5,10);
        pop();
      
        push();
        rotate(90);
        noStroke();
        translate(25,-5,15);
        fill("#b17ee7");
        box(10,5,10);
        pop();
      
        push();
        rotate(90);
        noStroke();
        translate(35,0,15);
        fill("#b17ee7");
        box(10,5,10);
        pop();
      
        push();
        noStroke();
        translate(-20,35,0);
        rotateX(90);
        rotateY(-45);
        fill("#ebcf99");
        torus(30,2);
        pop();
      
        push();
        noStroke();
        translate(20,35,0);
        rotateX(90);
        rotateY(45);
        fill("#ebcf99");
        torus(30,2);
        pop();
      
      
        // Draw arms
        push();
        fill("#ffefe5");
        translate(-35, 10, 0);
        box(60, 10, 10); // Left arm
        pop();
      
        push();
        fill("#f7f7f7");
        translate(-35, 11, 0);
        box(30, 20, 20);
        pop();
      
        push();
        fill("#292435");
        translate(-35, 11, 0);
        box(24, 22, 22);
        pop();
      
        push();
        fill("#ffefe5");
        translate(35, 10, 0);
        box(60, 10, 10); // Right arm
        pop();
      
        push();
        fill("#f7f7f7");
        translate(35, 11, 0);
        box(30, 20, 20);
        pop();
      
        push();
        fill("#292435");
        translate(35, 11, 0);
        box(24, 22, 22);
        pop();
      
        // Draw legs
        push();
        fill("#ffefe5");
        translate(-15, 70, 0);
        box(20, 20, 20); // Left leg
        pop();
      
        push();
        fill("#ffefe5");
        translate(15, 70, 0);
        box(20, 20, 20); // Right leg
        pop();
      }

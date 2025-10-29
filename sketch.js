  let x,y,x1,y1,d,d1,r,g,b,xDir,yDir,speed, speed1,angle;
  let rx,ry,sizeW, sizeH, numShapes;

  function setup() {

    createCanvas(windowWidth, windowHeight);
    angleMode(DEGREES);
    angle =0;
    x = width/2;
    y = height/2;
    d = 70;
    d1 = 10;
    x1 = x + d/2 + d1/2;
    y1 = y + d/2 + d1/2;
    xDir = 1;
    yDir = 1;
    speed = 3;
    speed1 = 10;
    r = 10;
    g = 20;
    b = 30;
    //-----
    rectMode(CENTER);
  numShapes = 50; 
  sizeW = 300/numShapes;
  sizeH = 300/numShapes;
  
  rx = 50/2;
  ry = 50/2;

  }

  function draw() {
  background(800, 80, 100, 50);
  push();
  let a = 100;
  fill(120,150,40,a);
  a -= a;
  if(a < 0)
  {
    a = -a;
  }
  if(a > 100)
  {
    a = -a;
  }
  for(let i = 1; i < 20; i ++)
  {
    rect(50*i+random(2.1,5.0) ,30+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,90+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,150+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,210+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,270+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,330+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,390+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,450+random(2.0,3.0),10,10);
    rect(50*i+random(2.1,5.0) ,510+random(2.0,3.0),10,10);
  }
  pop();
  sizeW = random(100,300)/numShapes;
  sizeH = random(100,300)/numShapes;
  //--------
  fill(r,g,b);
  circle(x,y,d);
  x += xDir * speed;
  y += yDir * speed;
  fill(r + 30,g + 50,b + 10);
  circle(x1,y1,d1);
  d1 = map(sin(angle), -1, 1, 10, 30) ;
  x1 = map(sin(angle), -1, 1, x - d/2 - d1/2, x + d/2 + d1/2);
  y1 = map(sin(angle), -1, 1, y - d/2 - d1/2, y + d/2 + d1/2);
  //------
   fill(r + 90,g + 10,b + 210);
  circle(x1,y1,d1);
  d1 = map(sin(angle), -1, 1, 10, 30) ;
  x1 = map(cos(angle), -1, 1, x - d/2 - d1, x + d/2 + d1);
  y1 = map(sin(angle), -1, 1, y - d/2 - d1, y + d/2 + d1);
  //y1 = map(sin(angle), -1, 1, y - d/2 - d1/2, y + d/2 + d1/2);
  //x1 += x1 * speed1;
  //y1 += y1 * speed1;
  angle += 1;
  
  if((x > (width - d/2)) || (x < (0 + d/2)))
  {
    xDir = -xDir;
    r = random(10,200);
    g = random(100,200);
    b = random(20,200);
    // for(let i = 0; i < 15; i ++)
    // {
    //   speed = i;
      

    // }
  }
  if((y > (height - d/2)) || (y < (0 + d/2)))
  {
    yDir = -yDir;
    r = random(10,200);
    g = random(100,200);
    b = random(20,200);
    // for(let i = 15; i > 5; i --)
    // {
    //   speed = i;
      

    // }
  }

//---------
  for(let i = numShapes;i > 0;i--) 
    {
      let offSetX = 0.5;
      let offSetY = 0.8;
      fill(0,200,0,30);
      strokeWeight(2);
      rect(x1*i-1.5*rx*i+offSetX*i,y1*i-ry*i+offSetY*i,sizeW*i,sizeH*i);
      rect(x1*i-1.9*rx*i+offSetX*i,y1*i-5.0*ry*i+offSetY*i,sizeW*i,sizeH*i);
    } 

  }

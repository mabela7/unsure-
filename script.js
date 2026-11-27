const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')

let cw = canvas.width;
let ch = canvas.height;

let x = 20;
let y = 20;

let width = 50;
let height = 50;

canvas.width = 400;
canvas.height = 250;

ctx.fillStyle = "blue"
ctx.fillRect(x,y,width,height)

let up = document.getElementById("up");
let down = document.getElementById("down");
let left = document.getElementById("left");
let right = document.getElementById("right");

up.addEventListener("pointerdown",()=>{
  function animate(){
    requestAnimationFrame(animate)
    console.log('1')
    ctx.clearRect(0,0,cw,ch)
    x+=2;


ctx.fillStyle = "blue"
ctx.fillRect(x,y,width,height)
    
  }
  animate()
})


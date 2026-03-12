const canvas = document.getElementById("maze")
const ctx = canvas.getContext("2d")

let player = {x:20,y:20}

let maze = [

[1,1,1,1,1,1,1,1],
[1,0,0,0,1,0,0,1],
[1,0,1,0,1,0,1,1],
[1,0,1,0,0,0,0,1],
[1,0,1,1,1,1,0,1],
[1,0,0,0,0,1,0,1],
[1,1,1,1,0,0,0,1],
[1,1,1,1,1,1,1,1]

]

function drawMaze(){

for(let y=0;y<maze.length;y++){

for(let x=0;x<maze[y].length;x++){

if(maze[y][x]==1){

ctx.fillStyle="black"
ctx.fillRect(x*50,y*50,50,50)

}

}

}

}

function drawPlayer(){

ctx.fillStyle="red"

ctx.fillRect(player.x,player.y,30,30)

}

function gameLoop(){

ctx.clearRect(0,0,400,400)

drawMaze()

drawPlayer()

requestAnimationFrame(gameLoop)

}

gameLoop()

document.addEventListener("keydown",(e)=>{

if(e.key=="ArrowUp") player.y-=50
if(e.key=="ArrowDown") player.y+=50
if(e.key=="ArrowLeft") player.x-=50
if(e.key=="ArrowRight") player.x+=50

})
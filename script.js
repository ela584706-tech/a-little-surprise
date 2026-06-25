const intro = document.getElementById("intro");
const giftBox = document.querySelector(".gift-box");
const music = document.getElementById("bgMusic");

giftBox.addEventListener("click", () => {

    music.play();

    intro.style.transition = "1s";
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
    },1000);

});

// ===== HEART ANIMATION =====

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

class Particle{
    constructor(x,y){
        this.x=x;
        this.y=y;

        this.size=Math.random()*3+1;

        this.speedX=(Math.random()-0.5)*2;
        this.speedY=(Math.random()-0.5)*2;

        this.color="rgb(255,105,180)";
    }

    update(){
        this.x+=this.speedX;
        this.y+=this.speedY;
    }

    draw(){
        ctx.beginPath();
        ctx.fillStyle=this.color;
        ctx.shadowColor="#ff69b4";
        ctx.shadowBlur=15;
        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
        ctx.fill();
    }
}

function heartPoint(t){

    const x = 16*Math.pow(Math.sin(t),3);

    const y =
    13*Math.cos(t)
    -5*Math.cos(2*t)
    -2*Math.cos(3*t)
    -Math.cos(4*t);

    return {x,y};
}

function createHeart(){

    particles.length = 0;

    for(let i=0;i<1500;i++){

        const t=Math.random()*Math.PI*2;

        const p=heartPoint(t);

        const scale=20;

        particles.push(
            new Particle(
                canvas.width/2 + p.x*scale,
                canvas.height/2 - p.y*scale
            )
        );
    }
}

createHeart();

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let p of particles){
        p.update();
        p.draw();
    }

    requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

    createHeart();
});
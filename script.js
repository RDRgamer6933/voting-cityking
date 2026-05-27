// =========================
// CITYKING HUB ANIMATION JS
// =========================

// Rain Animation Create

const bg = document.querySelector(".bg-animation");

for(let i = 0; i < 120; i++){

    const rain = document.createElement("span");

    rain.style.left = Math.random() * window.innerWidth + "px";

    rain.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    rain.style.opacity =
        Math.random();

    rain.style.height =
        (Math.random() * 120 + 40) + "px";

    bg.appendChild(rain);
}

// Countdown Timer

let time = 24 * 60 * 60;

function updateTimer(){

    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    document.getElementById("timer").innerHTML =
        `${String(hours).padStart(2,'0')}:` +
        `${String(minutes).padStart(2,'0')}:` +
        `${String(seconds).padStart(2,'0')}`;

    if(time > 0){
        time--;
    } else {
        time = 24 * 60 * 60;
    }
}

setInterval(updateTimer,1000);
updateTimer();

// Mouse Glow Effect

document.addEventListener("mousemove",(e)=>{

    let glow = document.createElement("div");

    glow.className = "mouse-glow";

    glow.style.left = e.pageX + "px";
    glow.style.top = e.pageY + "px";

    document.body.appendChild(glow);

    setTimeout(()=>{
        glow.remove();
    },500);

});

// Dynamic Glow Style

const style = document.createElement("style");

style.innerHTML = `
.mouse-glow{
    position:absolute;
    width:20px;
    height:20px;
    border-radius:50%;
    background:#00f7ff;
    pointer-events:none;
    transform:translate(-50%,-50%);
    filter:blur(15px);
    animation:fadeOut 0.5s linear forwards;
    z-index:999;
}

@keyframes fadeOut{
    0%{
        opacity:1;
        transform:translate(-50%,-50%) scale(1);
    }
    100%{
        opacity:0;
        transform:translate(-50%,-50%) scale(3);
    }
}
`;

document.head.appendChild(style);

// Button Click Explosion

const buttons = document.querySelectorAll(".vote-btn");

buttons.forEach(button=>{

    button.addEventListener("click",(e)=>{

        for(let i = 0; i < 25; i++){

            let particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = e.clientX + "px";
            particle.style.top = e.clientY + "px";

            particle.style.background =
                `hsl(${Math.random()*360},100%,60%)`;

            particle.style.setProperty(
                '--x',
                (Math.random() - 0.5) * 300 + 'px'
            );

            particle.style.setProperty(
                '--y',
                (Math.random() - 0.5) * 300 + 'px'
            );

            document.body.appendChild(particle);

            setTimeout(()=>{
                particle.remove();
            },1000);
        }

    });

});

// Particle Style

const particleStyle = document.createElement("style");

particleStyle.innerHTML = `
.particle{
    position:fixed;
    width:10px;
    height:10px;
    border-radius:50%;
    pointer-events:none;
    animation:explode 1s forwards;
    z-index:9999;
}

@keyframes explode{
    0%{
        transform:translate(0,0) scale(1);
        opacity:1;
    }
    100%{
        transform:translate(var(--x),var(--y)) scale(0);
        opacity:0;
    }
}
`;

document.head.appendChild(particleStyle);

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let w, h;

// Posição do mouse
const mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
};

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

// Detectar movimento do mouse
window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Estrelas
const stars = [];

for (let i = 0; i < 400; i++) {
    stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 1.5,
        alpha: Math.random()
    });
}

// Classe das aranhas
class Spider {

    constructor(offsetX, offsetY) {
        this.x = mouse.x;
        this.y = mouse.y;
        this.offsetX = offsetX;
        this.offsetY = offsetY;
    }

    follow() {
        const targetX = mouse.x + this.offsetX;
        const targetY = mouse.y + this.offsetY;

        // Movimento suave
        this.x += (targetX - this.x) * 0.08;
        this.y += (targetY - this.y) * 0.08;

        this.draw();
    }

    draw() {
        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.strokeStyle = "#fff";
        ctx.fillStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "white";

        const movement = Math.sin(Date.now() * 0.012) * 5;

        // Oito pernas
        for (let i = 0; i < 8; i++) {

            const side = i < 4 ? -1 : 1;
            const position = i % 4;

            const direction = position % 2 === 0 ? -1 : 1;

            ctx.beginPath();
            ctx.moveTo(side * 3, 0);

            ctx.quadraticCurveTo(
                side * (12 + movement),
                direction * (12 + position * 3),
                side * (25 + movement),
                direction * (20 + position * 5)
            );

            ctx.stroke();
        }

        // Corpo
        ctx.beginPath();
        ctx.ellipse(0, 0, 7, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cabeça
        ctx.beginPath();
        ctx.arc(0, -10, 5, 0, Math.PI * 2);
        ctx.fill();

        // Olhos
        ctx.fillStyle = "black";

        ctx.beginPath();
        ctx.arc(-2, -11, 1.2, 0, Math.PI * 2);
        ctx.arc(2, -11, 1.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

// Duas aranhas seguindo o mouse
const spiders = [
    new Spider(-35, -15),
    new Spider(35, 15)
];

// Animação
function animate() {

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    // Estrelas
    stars.forEach(star => {

        star.alpha += (Math.random() - 0.5) * 0.03;

        star.alpha = Math.max(
            0.2,
            Math.min(1, star.alpha)
        );

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();
    });

    // Aranhas
    spiders.forEach(spider => {
        spider.follow();
    });

    requestAnimationFrame(animate);
}

animate();

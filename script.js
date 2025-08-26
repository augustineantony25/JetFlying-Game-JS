let move_speed = 3, grativy = 0.5;
let bird = document.querySelector('.bird');
let img = document.getElementById('bird-1');
let sound_point = new Audio('sounds effect/point.mp3');
let sound_die = new Audio('sounds effect/die.mp3');

// 🔊 New sounds
let sound_idle = new Audio('sounds effect/plane_acce.mp3');
let sound_accel = new Audio('sounds effect/plane_acce.mp3');
let sound_bg = new Audio('sounds effect/bg_music.mp3');

// Loop idle + bg
sound_idle.loop = true;
sound_bg.loop = true;

let bird_props = bird.getBoundingClientRect();
let background = document.querySelector('.background').getBoundingClientRect();

let score_val = document.querySelector('.score_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');

let game_state = 'Start';
img.style.display = 'none';
message.classList.add('messageStyle');

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && game_state !== 'Play') {
        startGame();
    }
});

// 🟢 Start Game Function
function startGame() {
    document.querySelectorAll('.pipe_sprite').forEach((e) => e.remove());
    img.style.display = 'block';
    bird.style.top = '40vh';
    game_state = 'Play';
    message.innerHTML = '';
    score_title.innerHTML = 'Score : ';
    score_val.innerHTML = '0';
    message.classList.remove('messageStyle');

    // 🎶 Start sounds
    sound_idle.play();
    sound_bg.play();

    play();
}

function play() {
    function move() {
        if (game_state !== 'Play') return;
        let pipes = document.querySelectorAll('.pipe_sprite');
        pipes.forEach((element) => {
            let pipe_props = element.getBoundingClientRect();
            bird_props = bird.getBoundingClientRect();

            if (pipe_props.right <= 0) {
                element.remove();
            } else {
                if (
                    bird_props.left < pipe_props.left + pipe_props.width &&
                    bird_props.left + bird_props.width > pipe_props.left &&
                    bird_props.top < pipe_props.top + pipe_props.height &&
                    bird_props.top + bird_props.height > pipe_props.top
                ) {
                    game_state = 'End';
                    message.innerHTML = 'Game Over'.fontcolor('red') + '<br>Press Enter or Tap to Restart';
                    message.classList.add('messageStyle');
                    img.style.display = 'none';

                    // 🔇 Stop sounds
                    sound_idle.pause();
                    sound_bg.pause();
                    sound_accel.pause();

                    sound_die.play();
                    return;
                } else {
                    if (
                        pipe_props.right < bird_props.left &&
                        pipe_props.right + move_speed >= bird_props.left &&
                        element.increase_score === '1'
                    ) {
                        score_val.innerHTML = +score_val.innerHTML + 1;
                        sound_point.play();
                    }
                    element.style.left = pipe_props.left - move_speed + 'px';
                }
            }
        });
        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    let bird_dy = 0;
    function apply_gravity() {
        if (game_state !== 'Play') return;
        bird_dy += grativy;

        // Keyboard Controls
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp' || e.key === ' ') {
                flap();
            }
        });

        // Mobile Touch Controls 
        document.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Prevent scrolling
            flap();
        }, { passive: false });

        // Flap function (for both touch & key)
        function flap() {
            img.src = 'images/jet.png';
            bird_dy = -7.6;

            // 🔊 Play accel sound (short burst)
            sound_accel.currentTime = 0;
            sound_accel.play();
        }

        if (bird_props.top <= 0 || bird_props.bottom >= background.bottom) {
            game_state = 'End';
            message.style.left = '28vw';
            window.location.reload();
            message.classList.remove('messageStyle');
            return;
        }

        bird.style.top = bird_props.top + bird_dy + 'px';
        bird_props = bird.getBoundingClientRect();
        requestAnimationFrame(apply_gravity);
    }
    requestAnimationFrame(apply_gravity);

    let pipe_seperation = 0;
    let pipe_gap = 35;

    function create_pipe() {
        if (game_state !== 'Play') return;

        if (pipe_seperation > 115) {
            pipe_seperation = 0;
            let pipe_posi = Math.floor(Math.random() * 43) + 8;

            let pipe_upper = document.createElement('div');
            pipe_upper.className = 'pipe_sprite pipe_upper';
            pipe_upper.style.top = pipe_posi - 70 + 'vh';
            pipe_upper.style.left = '100vw';
            document.body.appendChild(pipe_upper);

            let pipe_lower = document.createElement('div');
            pipe_lower.className = 'pipe_sprite pipe_lower';
            pipe_lower.style.top = pipe_posi + pipe_gap + 'vh';
            pipe_lower.style.left = '100vw';
            pipe_lower.increase_score = '1';
            document.body.appendChild(pipe_lower);
        }
        pipe_seperation++;
        requestAnimationFrame(create_pipe);
    }
    requestAnimationFrame(create_pipe);
}

// Mobile Tap to Restart 
document.addEventListener('touchend', () => {
    if (game_state === 'End') {
        window.location.reload();
    }
});

const backgroundjazz = new Audio('Assets/jazz-background-music.mp3');
backgroundjazz.loop = true;

const savedmusictime = Number(localStorage.getItem('jazzTime') || 0);
const musicplaying = localStorage.getItem('jazzPlaying') === 'true';

if (savedmusictime > 0) {
    backgroundjazz.currentTime = savedmusictime;
} 

if (musicplaying) {
    backgroundjazz.play();
} 

setInterval(() => {
    if (!backgroundjazz.paused) {
        localStorage.setItem('jazzTime', backgroundjazz.currentTime);
    }
}, 1000);

const playbutton = document.querySelector('.play-icon');
const stopbutton = document.querySelector('.stop-icon');

playbutton.addEventListener('click', () => {
    backgroundjazz.play();
    localStorage.setItem('jazzPlaying', 'true');
});

stopbutton.addEventListener('click', () => {
    backgroundjazz.pause();
    localStorage.setItem('jazzPlaying', 'false');
    localStorage.setItem('jazzTime', backgroundjazz.currentTime);
});

const yesButton = document.getElementById('yes-button');
const noButton = document.getElementById('no-button');
const message = document.querySelector('.heading-group p');

let dodgeCount = 0;

yesButton.addEventListener('click', () => {
    message.textContent = 'I love you too! ❤️';
    yesButton.textContent = 'I knew it!';
    noButton.style.display = 'none';
});

function handleNoDodge(event) {
    if (event.type === 'touchstart') {
        event.preventDefault();
    }
    moveNoButton();
}

noButton.addEventListener('mouseover', handleNoDodge);
noButton.addEventListener('touchstart', handleNoDodge, { passive: false });
noButton.addEventListener('click', handleNoDodge);

function moveNoButton() {
    dodgeCount += 1;

    // Slightly scale Yes button so it stands out as No dodges
    const yesScale = Math.min(1 + dodgeCount * 0.05, 1.35);
    yesButton.style.transform = `scale(${yesScale})`;

    const padding = 20;
    const maxX = Math.max(padding, window.innerWidth - noButton.offsetWidth - padding);
    const maxY = Math.max(padding, window.innerHeight - noButton.offsetHeight - padding);

    noButton.style.position = 'fixed';
    noButton.style.left = `${padding + Math.random() * (maxX - padding)}px`;
    noButton.style.top = `${padding + Math.random() * (maxY - padding)}px`;
}
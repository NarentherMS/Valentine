const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const question = document.getElementById('question');

// The "Runaway" logic
noBtn.addEventListener('mouseover', () => {
    // Calculate random coordinates within the screen width/height
    const x = Math.floor(Math.random() * (window.innerWidth - noBtn.clientWidth));
    const y = Math.floor(Math.random() * (window.innerHeight - noBtn.clientHeight));

    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});

// The "Victory" logic
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Yay! I knew you'd say yes! 💖";
    noBtn.style.display = 'none'; // Hide the "No" button
});
const messages = [
    "To the girl who makes every office hour feel like a pink dream, I’m so lucky to have you as my teammate, Aufa. 🎀",
    "They say work is tiring, but seeing your smile is the best 'energy drink' I could ever ask for. 🌸",
    "Aufa, you're not just a colleague; you're the kindest soul I've ever met in this building. ✨",
    "I'm so glad we work together. A day at the office without you is like a world without pink. 💖",
    "You always have the cutest things on your desk, but for me, you're the cutest 'view' in the office. 😍",
    "Working with you is my favorite part of the job. You're simply the best, Aufa! 🌟",
    "I used to hate Mondays, but now I love them because I get to see you again. 😉🎀",
    "Aufa, thanks for being such a kind person. You really bring out the best in everyone here. 🌷",
    "If there were an award for the 'Kindest Colleague of the Year', I'd vote for you every single day. 🏆💖",
    "Behind all the work tasks and deadlines, I’m just happy to be by your side. 🥰",
    "You're like a pink highlight in my gray office life. Thank you for being you, Aufa. ✨",
    "I don't need a promotion as long as I have you to talk to during coffee breaks. ☕🌸"
];

function openJar() {
    const modal = document.getElementById('messageModal');
    const text = document.getElementById('messageText');
    const jar = document.getElementById('jar-img');

    // Animasi klik/haptic
    jar.style.transform = "scale(0.8)";
    
    setTimeout(() => {
        jar.style.transform = "scale(1)";
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        text.innerText = randomMsg;
        modal.style.display = 'flex';
    }, 150);
}

function closeModal() {
    document.getElementById('messageModal').style.display = 'none';
}
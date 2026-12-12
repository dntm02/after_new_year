function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    const symbols = ['❄', '❅', '❆', '•'];
    snowflake.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    snowflake.style.left = Math.random() * 100 + 'vw';

    snowflake.style.fontSize = (Math.random() * 15 + 10) + 'px';

    snowflake.style.opacity = Math.random() * 0.6 + 0.4;

    const duration = Math.random() * 5 + 3;
    snowflake.style.animationDuration = duration + 's';

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

setInterval(createSnowflake, 150);


function showNotification() {
    let box = document.getElementById("notifyBox");
    let countdown = document.getElementById("countdown");

    box.classList.add("show");

    let timeLeft = 5;

    let timer = setInterval(() => {
        countdown.innerText = timeLeft;
        timeLeft--;

        if (timeLeft < 0) {
            clearInterval(timer);
            box.classList.remove("show");
        }
    }, 1000);
}

async function checkForTrigger() {
    try {
        let response = await fetch("http://localhost:5000/notify");
        let data = await response.json();

        if (data.trigger) showNotification();
    } catch (err) {
        console.log("Backend offline", err);
    }
}

// Check server every second
setInterval(checkForTrigger, 1000);

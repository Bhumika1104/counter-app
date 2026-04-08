
    let count = 0;

    const countDisplay = document.getElementById("count");
    const decreaseBtn = document.getElementById("decrease");
    const increaseBtn = document.getElementById("increase");
    const resetBtn = document.getElementById("reset");

    increaseBtn.addEventListener("click", function () {
        count++;
        countDisplay.style.color = "#00ffff"; // cyan glow
        updateCounter();
    });

    decreaseBtn.addEventListener("click", function () {
        count--;
        countDisplay.style.color = "#ff7e5f"; // orange gradient tone
        updateCounter();
    });

    resetBtn.addEventListener("click", function () {
        count = 0;
        countDisplay.style.color = "#ffffff"; // clean white
        updateCounter();
    });

    function updateCounter() {
        countDisplay.textContent = count;
    }
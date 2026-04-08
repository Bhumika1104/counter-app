let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

increaseBtn.addEventListener("click" ,
    function() {
        count++;
        countDisplay.style.color = "green";
        updateCounter();
    }
);

decreaseBtn.addEventListener("click" ,
    function() {
        if(count > 0) {
            count--;
            countDisplay.style.color = "red"
            updateCounter();
        }
    }
);

resetBtn.addEventListener("click" ,
    function() {
        count = 0;
        countDisplay.style.color = "yellow"
        updateCounter();
    }
);

function updateCounter() {
countDisplay.textContent = count;

}
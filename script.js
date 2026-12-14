let display = document.getElementById("display");
let buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        let value = btn.getAttribute("data-val");

        if (value === "C") {
            display.value = "";
        } else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        } else if (value === "=") {
            if (display.value === "") return;
            try {
                display.value = eval(display.value);
            } catch (err) {
                display.value = "Error";
            }
        } else {
            if (display.value === "Error") {
                display.value = "";
            }
            display.value += value;
        }
    });
});

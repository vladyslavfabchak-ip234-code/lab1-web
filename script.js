document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("messageButton");
    const result = document.getElementById("result");

    button.addEventListener("click", function () {

        result.textContent = "Вітаю! JavaScript працює правильно!";

        button.textContent = "Працює!";

    });

});
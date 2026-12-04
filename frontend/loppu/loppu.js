const noButton = document.querySelector('#no');
const message = document.querySelector('#message');

noButton.addEventListener('click', function () {
  message.textContent = 'Peli loppu!';
});

document.getElementById("yes").addEventListener("click", function () {
    window.location.href = "../intro_fe/intro.html";
});

document.getElementById("no").addEventListener("click", function () {
    window.location.href = "../login/login.html";
});
const image = document.querySelector("#myImage");
const text = document.querySelector("h2");

const buttonOne = document.querySelector("#one");
const buttonTwo = document.querySelector("#two");

buttonOne.addEventListener("click", mrBig);
buttonTwo.addEventListener("click", aiden);

function mrBig() {
    image.setAttribute("src", "31.jpg");
    text.innerHTML = "WILL THEY GET MARRIED?";
    buttonOne.innerHTML = "YES, BUT NOT RIGHT AWAY";
    buttonTwo.textContent = "NEVER";

    buttonOne.addEventListener("click", wedding);
    buttonTwo.addEventListener("click", neverMarried);
}

function wedding() {
    image.setAttribute("src", "32.jpg");
    text.innerHTML = "THEY WILL GET MARRIED AND BE HAPPY. BUT THEY WILL NOT HAVE CHILDREN";
    buttonOne.style = "display: none";
    buttonTwo.style.display = "none";
}

function neverMarried() {
    image.setAttribute("src", "33.jpg");
    text.innerHTML = "THEY WILL REMAIN FRIENDS";
    buttonOne.style = "display: none";
    buttonTwo.style.display = "none";
}

function aiden() {
    image.setAttribute("src", "40.jpg");
    text.innerHTML = "WILL THEY BE HAPPY?";
    buttonOne.innerHTML = "YES";
    buttonTwo.textContent = "NO";

    buttonOne.addEventListener("click", happy);
    buttonTwo.addEventListener("click", unhappy);
}

function happy() {
    image.setAttribute("src", "42.jpg");
    text.innerHTML = "YES, THEY WILL HAVE A CHILD";
    buttonOne.style = "display: none";
    buttonTwo.style.display = "none";
}

function unhappy() {
    image.setAttribute("src", "44.jpg");
    text.innerHTML = "NO, THEY WILL SEPARATE BECAUSE OF CARRY'S BETRAYAL";
    buttonOne.style = "display: none";
    buttonTwo.style.display = "none";
}
const sliderRef = document.querySelector(".slider__input")
const imageRef = document.querySelector(".slider__image")

sliderRef.addEventListener("input", _.debounce((e) => {
imageRef.style.width  = e.target.value + "%"
}, 300))

function resize(e) {
    imageRef.style.width  = e.target.value + "%"
}

const boxRef = document.querySelector("#box")

window.addEventListener("mousemove", _.debounce((e) => {
    boxRef.style.left = e.clientX + "px"
    // boxRef.style.top = e.clientY + "px"
}, 100))


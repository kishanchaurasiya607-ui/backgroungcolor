function changeColor(color) {
  document.body.style.backgroundColor = color
}

let button = document.querySelectorAll('button')
console.log(button)
button.forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    console.log(e.target.innerText)
    changeColor(e.target.innerText)
 })
})



let firstEl = document.getElementById("first-el")
let secondEl = document.getElementById("second-el")

let count = 0

function one() {
    count += 1
    firstEl.textContent = count
}

function two() {
    count += 2
    firstEl.textContent = count
}

function three() {
    count += 3
    firstEl.textContent = count
}

let count2 = 0

function one2() {
    count2 += 1
    secondEl.textContent = count2
}

function two2() {
    count2 += 2
    secondEl.textContent = count2
}

function three2() {
    count2 += 3
    secondEl.textContent = count2
}

function reset() {
    count = 0
    firstEl.textContent = 0
}

function reset2() {
    count2 = 0
    secondEl.textContent = 0
}

console.log("Welcome to Tic Tac Toe")

let music = new Audio("music.mp3")
let audioTurn = new Audio("ting.mp3")
let gameover = new Audio("gameover.mp3")

let turn = "X"
let isgameover = false

// Change turn
const changeTurn = () => {
    return turn === "X" ? "O" : "X"
}

// Check win
const checkWin = () => {
    let boxtext = document.getElementsByClassName("boxtext")

    let wins = [
        [0, 1, 2, 5, 5, 0],
        [3, 4, 5, 5, 15, 0],
        [6, 7, 8, 5, 25, 0],
        [0, 3, 6, -5, 15, 90],
        [1, 4, 7, 5, 15, 90],
        [2, 5, 8, 15, 15, 90],
        [0, 4, 8, 5, 15, 45],
        [2, 4, 6, 5, 15, 135],
    ]

    wins.forEach(e => {
        if (
            boxtext[e[0]].innerText !== "" &&
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[1]].innerText === boxtext[e[2]].innerText
        ) {
            isgameover = true
            gameover.play()

            // Winner text
            document.querySelector(".info").innerText =
                boxtext[e[0]].innerText + " WON 🎉"

            // Winner image
            document.querySelector(".imgbox img").style.width = "200px"

            // Line animation
            let line = document.querySelector(".line")
            line.style.width = "20vw"
            line.style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`

            // Highlight winning boxes
            boxtext[e[0]].parentElement.classList.add("win")
            boxtext[e[1]].parentElement.classList.add("win")
            boxtext[e[2]].parentElement.classList.add("win")
        }
    })
}

// Main game logic
let boxes = document.getElementsByClassName("box")

Array.from(boxes).forEach(box => {
    let boxtext = box.querySelector(".boxtext")

    box.addEventListener("click", () => {
        if (boxtext.innerText === "" && !isgameover) {
            boxtext.innerText = turn

            // Color class for X & O
            boxtext.classList.add(turn === "X" ? "X" : "O")

            turn = changeTurn()
            audioTurn.play()
            checkWin()

            if (!isgameover) {
                document.querySelector(".info").innerText =
                    "Turn for " + turn
            }
        }
    })
})

// Reset button
reset.addEventListener("click", () => {
    let boxtexts = document.querySelectorAll(".boxtext")

    Array.from(boxtexts).forEach(element => {
        element.innerText = ""
        element.classList.remove("X", "O")
        element.parentElement.classList.remove("win")
    })

    turn = "X"
    isgameover = false

    document.querySelector(".info").innerText = "Turn for " + turn
    document.querySelector(".line").style.width = "0"
    document.querySelector(".imgbox img").style.width = "0px"
})

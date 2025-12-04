let title = document.querySelector('.title')
let turn = 'x'
let squares = []
function end(n1, n2, n3) {
    title.innerHTML = `${squares[1]} winner`;
    document.getElementById('item' + n1).style.background = '#333'
    document.getElementById('item' + n2).style.background = '#333'
    document.getElementById('item' + n3).style.background = '#333'
    setInterval(function () { title.innerHTML += '.' }, 1000)
    setTimeout(function () { location.reload() }, 4000)
}
function winner() {
    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById('item' + i).innerHTML

    }
    if (squares[1] == squares[2] && squares[2] == squares[3] && squares[1] != '') {
        end(1, 2, 3)
    }
    if (squares[4] == squares[5] && squares[5] == squares[6] && squares[4] != '') {
        end(4, 5, 6)
    }
    if (squares[7] == squares[8] && squares[9] == squares[8] && squares[8] != '') {
        end(7, 8, 9)
    }
    if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != '') {
        end(1, 4, 7)
    }
    if (squares[2] == squares[5] && squares[5] == squares[8] && squares[8] != '') {
        end(2, 5, 8)
    }
    if (squares[3] == squares[6] && squares[6] == squares[9] && squares[6] != '') {
        end(3, 6, 9)
    }
    if (squares[1] == squares[5] && squares[9] == squares[5] && squares[1] != '') {
        end(1, 5, 9)
    }
    if (squares[3] == squares[5] && squares[5] == squares[7] && squares[7] != '') {
        end(3, 5, 7)
    }
}
function game(id) {
    let el = document.getElementById(id)
    if (turn === 'x' && el.innerHTML == '') {
        el.innerHTML = 'X'
        turn = 'o'
        title.innerHTML = 'O TURN'
    }
    else if (turn === 'o' && el.innerHTML == '') {
        el.innerHTML = 'O'
        turn = 'x'
        title.innerHTML = 'X TURN'
    }
    winner()

}
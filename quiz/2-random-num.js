// Generate computer random number
let angkaComputer = Math.floor((Math.random() * 10) + 1)

// Prompt untuk input tebakan user
let tebakanUser = parseInt(prompt("Masukkan angka tebakan:"))

// Looping jika tebakan belum benar
while (tebakanUser != angkaComputer) {
    tebakanUser = parseInt(prompt("Salah, coba tebak lagi:"))
}

// Jika benar, console log "Benar!"
alert("Benar!!")
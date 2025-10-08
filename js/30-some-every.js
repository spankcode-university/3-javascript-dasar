let angka = [1,2,3]

const angkaSome = angkaBaru.some(function(e) {
    return e % 2 == 0
})

const angkaEvery = angkaBaru.every(function(e) {
    return e % 2 == 0
})

console.log(angkaSome)
console.log(angkaEvery)
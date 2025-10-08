// 3 - Fizz
// 5 - Buzz
// 6 - Fizz
// 9 - Fizz
// 10 - Buzz
// 12 - Fizz
// 15 - FizzBuzz
// 18 - Fizz
// 20 - Buzz

for (let i = 1; i <= 20; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
        console.log(i + ' - FizzBuzz')
    } else if (i % 3 == 0) {
        console.log(i + ' - Fizz')
    } else if (i % 5 == 0) {
        console.log(i + ' - Buzz')
    }
}

// 1
// 1 % 3 == 0 and 1 % 5 == 0 -> false
// 1 % 3 == 0 -> false
// 1 % 5 == 0 -> false

// 2
// 2 % 3 == 0 and 2 % 5 == 0 -> false
// 2 % 3 == 0 -> false
// 2 % 5 == 0 -> false

// 3
// 3 % 3 == 0 and 3 % 5 == 0 -> false
// 3 % 3 == 0 -> true
// 3 % 5 == 0 -> tidak akan dieksekusi


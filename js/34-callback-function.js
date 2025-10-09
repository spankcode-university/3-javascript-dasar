function greet(callback) {
    callback()
}

function sayHello() {
    console.log('Halo')
}

greet(sayHello)
greet(sayHello)
greet(sayHello)
greet(sayHello)
greet(sayHello)
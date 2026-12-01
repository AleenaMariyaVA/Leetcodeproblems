/**
 * @param {number} n
 * @return {number}
 */
var fib = function(n) {
    let a = 0;
    let b = 1;
    for (let i = 0; i < n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return a;
}
console.log(fib(2));
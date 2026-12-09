/**
 * @param {number} n
 * @return {number}
 */
var alternateDigitSum = function(n) {
    let digits = n.toString();
    let sum = 0;
    let sign = 1;
    for (let i = 0; i < digits.length; i++) {
        let digit = Number(digits[i]);
        sum += digit * sign;
        sign = sign * -1;
    }
    return sum;
};

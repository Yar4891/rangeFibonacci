const range1_8 = new Range(1, 8);
console.log(range1_8);

const iterator = range1_8[Symbol.iterator]();
let res = iterator.next();
while (!res.done) {
    console.log(res.value);
    res = iterator.next();
}
console.log("Sum = ", res.value);

// console.log('=== for-of ===');
// for (const num of range1_8){
//     console.log(num);
// }

function Range(from, to) {
    let a = 1;
    let b = 1;
    let sum = 0;
    this.from = from;
    this.to = to;
    this[Symbol.iterator] = function () {
        return {
            current: from,
            last: to,
            next: function () {
                if(this.current <= this.last) {
                    const value = a;
                    sum += value;

                    [a, b] = [b, a + b];
                    this.current++;

                    return {
                        value,
                        done: false
                    }
                } else {
                    return {
                        value: sum,
                        done: true
                    }
                }
            }
        }
    }
}

export function rangeFib(a, b) {
    return[...new Range(a, b)];
}
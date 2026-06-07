import {rangeFib} from "../rangeFib/rangeFib.js";
import {test, expect, describe} from "@jest/globals"

describe ('range Fibonacci', () => {
    test('range Fibonacci', () => {

        const result = rangeFib(1, 10);
        expect(result).toEqual([1, 1, 2, 3, 5, 8, 13, 21,34,55]);

    })
})
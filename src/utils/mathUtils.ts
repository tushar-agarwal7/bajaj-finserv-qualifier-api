/**
 * Generates the first n numbers of the Fibonacci series.
 */
export const getFibonacciSeries = (n: number): number[] => {
    if (n <= 0) return [];
    if (n === 1) return [0];
    const series = [0, 1];
    while (series.length < n) {
        const next = series[series.length - 1] + series[series.length - 2];
        series.push(next);
    }
    return series;
};

/**
 * Checks if a number is prime.
 */
const isPrime = (num: number): boolean => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};

/**
 * Filters prime numbers from an array.
 */
export const filterPrimes = (numbers: number[]): number[] => {
    return numbers.filter(isPrime);
};

/**
 * Calculates HCF (GCD) of two numbers.
 */
const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
};

/**
 * Calculates LCM of two numbers.
 */
const lcmTwo = (a: number, b: number): number => {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / gcd(a, b);
};

/**
 * Calculates LCM of an array of numbers.
 */
export const calculateLCM = (numbers: number[]): number => {
    if (numbers.length === 0) return 0;
    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        result = lcmTwo(result, numbers[i]);
    }
    return result;
};

/**
 * Calculates HCF of an array of numbers.
 */
export const calculateHCF = (numbers: number[]): number => {
    if (numbers.length === 0) return 0;
    let result = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        result = gcd(result, numbers[i]);
    }
    return result;
};

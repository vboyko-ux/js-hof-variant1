// ==========================================
// 🛠 ВЛАСНА БІБЛІОТЕКА ФУНКЦІЙ ВИЩОГО ПОРЯДКУ
// ==========================================

// 1. myMap - трансформація масиву
const myMap = (arr, fn) => {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(fn(arr[i], i, arr));
    }
    return result;
};

// 2. myFilter - фільтрація масиву
const myFilter = (arr, fn) => {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (fn(arr[i], i, arr)) result.push(arr[i]);
    }
    return result;
};

// 3. myReduce - згортка масиву
const myReduce = (arr, fn, init) => {
    let acc = init !== undefined ? init : arr[0];
    let start = init !== undefined ? 0 : 1;
    for (let i = start; i < arr.length; i++) {
        acc = fn(acc, arr[i], i, arr);
    }
    return acc;
};

// 4. compose - композиція справа наліво (f(g(x)))
const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x);

// 5. pipe - композиція зліва направо
const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);

// 6. curry - каррінг (перетворення f(a,b,c) в f(a)(b)(c))
const curry = (fn) => {
    return function curried(...args) {
        if (args.length >= fn.length) return fn.apply(this, args);
        return (...args2) => curried.apply(this, args.concat(args2));
    };
};

// 7. partial - часткове застосування
const partial = (fn, ...presetArgs) => (...laterArgs) => fn(...presetArgs, ...laterArgs);

// 8. memoize - кешування результатів
const memoize = (fn) => {
    const cache = {};
    return (...args) => {
        const key = JSON.stringify(args);
        if (key in cache) return cache[key] + ' (Взято з КЕШУ ⚡)';
        const result = fn(...args);
        cache[key] = result;
        return result + ' (Обчислено вперше ⚙️)';
    };
};

// ==========================================
// 🎨 ВЗАЄМОДІЯ З UI (Тестування бібліотеки)
// ==========================================

const print = (id, msg) => document.getElementById(id).innerText = `> ${msg}`;

// Блок 1: Дані
const nums = [1, 2, 3, 4, 5, 6];
document.getElementById('btnMap').onclick = () => print('outBasic', JSON.stringify(myMap(nums, x => x * 2)));
document.getElementById('btnFilter').onclick = () => print('outBasic', JSON.stringify(myFilter(nums, x => x % 2 === 0)));
document.getElementById('btnReduce').onclick = () => print('outBasic', `Сума: ${myReduce(nums, (acc, val) => acc + val, 0)}`);

// Блок 2: Композиція
const toUpper = str => str.toUpperCase();
const addExclamation = str => str + '!!!';
const addSmile = str => str + ' 😎';

const composedFn = compose(addSmile, addExclamation, toUpper); // Спочатку toUpper, потім !, потім смайл
const pipedFn = pipe(toUpper, addExclamation, addSmile); // Те ж саме, але читається прямо

document.getElementById('btnCompose').onclick = () => print('outCompose', composedFn('hello world'));
document.getElementById('btnPipe').onclick = () => print('outCompose', pipedFn('functional rules'));

// Блок 3: Curry & Partial
const calcPrice = (discount, price) => price - (price * discount);
const curriedCalc = curry(calcPrice);
const halfPrice = curriedCalc(0.5); // Зафіксували 50% знижки

const addTax = (taxRate, price) => price + (price * taxRate);
const applyUkraineTax = partial(addTax, 0.20); // Зафіксували ПДВ 20%

document.getElementById('btnCurry').onclick = () => print('outCurry', `1000 - 50% = ${halfPrice(1000)}`);
document.getElementById('btnPartial').onclick = () => print('outCurry', `Ціна 500 + 20% ПДВ = ${applyUkraineTax(500)}`);

// Блок 4: Мемоізація
const heavyFactorial = (n) => {
    if (n === 0 || n === 1) return 1;
    return n * heavyFactorial(n - 1);
};
const memoizedFactorial = memoize(heavyFactorial);

document.getElementById('btnMemo1').onclick = () => print('outMemo', memoizedFactorial(50));
document.getElementById('btnMemo2').onclick = () => print('outMemo', memoizedFactorial(50));
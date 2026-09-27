// 원시 타입
// primitive type
// 하나의 값만 저장할 수 있음
// number string boolean null undefined

//number
//변수의 타입을 정의하는것을
//type 주석
//type annotation 이라고 부름
let num1: number = 123;
let num2: number = -123;
let num3: number = 0.123;
let num4: number = -0.123;
let num5: number = Infinity;
let num6: number = -Infinity;
let num7: number = NaN;

// num1 = "hello";

// string
let str1: string = "hello";
let str2: string = "hello";
let str3: string = "hello";
let str4: string = `hello ${num1}`;

// str1 = 10;
// str1.toFixed();

//boolean
let bool1: boolean = true;
let bool2: boolean = false;

//null
let null1: null = null;

//undefined
let unde1: undefined = undefined;

//잠깐 null을 넣을수도 있는데 ts에서는 그걸 허용하지 않음
//컴파일러를 조작하면 됨
//strictNullChecks false 하면됨
// let numA: number = null;

//리터럴
//값 그 자체가 타입이 되는 것

let numA: 10 = 10;
// numA = 12;

let strA: "hello" = "hello";
// strA = "123";

// let boolA: true = false;

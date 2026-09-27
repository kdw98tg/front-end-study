//함수 타입 표현식

//함수 타입 표현식
type Operation = (a: number, b: number) => number;

const add = (a: number, b: number): number => a + b;

const add1: Operation = (a, b) => a + b;

const multiyply: Operation = (a, b) => a - b;

//호출 시그니처
type Operation2 = {
  (a: number, b: number): number;
};
const add2 = (a: number, b: number): number => a + b;

const add3: Operation2 = (a, b) => a + b;

const multiypl3: Operation2 = (a, b) => a - b;

//이걸 하이브리드 타입이라고 부름
//많이 사용할 일은 없음
// add2();
add2.name;

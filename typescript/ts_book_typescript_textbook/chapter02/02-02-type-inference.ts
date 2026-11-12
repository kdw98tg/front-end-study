function add(x: number, y: number): number {
  return x + y;
}

const result = add(1, 2);
// add("1", 1)

//타입을 표시하지 않으면 any 타입이 됨.
//Parameter 'x' implicitly has an 'any' type.
//이 에러를 implicit any 에러라고 함.
//any는 모든 타입을 허용하는 타입
// function add1(x, y): number {
//   return x + y;
// }

//그러면 모든 변수나 매개변수에 타입을 표시하는게 좋으려나?
//저자의 원칙이 있음
//->타입스크립트가 타입을 제대로 추론하면 그대로 쓰고, 틀리게 추론할 때만 올바른 타입을 표시함

//컴파일 에러 없음
//여기서 {} 타입은 객체가 아니라 undefined, null 을 제외한 모든 타입임
const str1: "hello" = "hello";
const str2: string = "hello";
const str3: {} = "hello";

//const로 선언한 것들은 이제 변할 일이 없으니까 타입 추론이
//리터럴 값으로 된 것을 볼 수 있음
const str = "hello";
const num = 123;
const bool = false;
const n = null;
const u = undefined;
const sym = Symbol("sym");
const big = 10000000n;
const obj = { hello: "world" };

//반면에 let으로 선언하면, 바뀔 수 있으니까 리터럴 타입으로 하면 안되고
//더 넓은 범위의 타입으로 추론함
//이것을 타입 넓히기(type Widening)이라고 함
let str11 = "hello";
let num11 = 123;
let bool11 = false;
let n11 = null;
let u11 = undefined;
let sym11 = Symbol("sym");
let big11 = 10000000n;
//object는 let이나 const나 안에 있는 값이 바뀔 수 있기 떄문에
//안에 있는 값을 string으로 추론함
let obj11 = { hello: "world" };

//여기서 특이한 점은 null과 undefined를 let 변수에 대입할 떄는 any로 추론함
let null1 = null;
let undefined1 = undefined;

const sym1 = Symbol.for("sym");
const sym2 = Symbol.for("sym");
let sym3 = Symbol.for("sym");
let sym4 = Symbol.for("sym");
//js에서는 심볼끼리 비교 가능한데
//const로 선언된 unique symbol은 ts에서 비교를 하지 못하게 되어 있음

//@ts-ignore -> ts의 에러를 없앨 수 있는 방법(임시방편임)
//@ts-expect-error 주석 : 다음 코드는 무조건 에러라는 뜻
//그래서 둘다 안쓰는게 좋은데 굳이 쓴다면 @ts-expect-error 를 사용해서 에러가 있음을 명시적으로 표기
if (sym1 === sym2) {
  console.log("1111");
}
if (sym3 === sym4) {
  console.log("2222");
}
if (sym2 === sym3) {
  console.log("3333");
}

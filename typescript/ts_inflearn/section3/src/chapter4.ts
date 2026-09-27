//대수 타입
//합칩합 타입과 교집합 타입이 존재함

//1. 합집합 타입(union 타입)
let a: number | string | boolean = 10;
a = "hi";
a = 20;
a = true;

let arr: (number | string | boolean)[] = [1, "hi", true];

type Dog = {
  name: string;
  color: string;
};

type Person = {
  name: string;
  language: string;
};

type Union1 = Dog | Person;

let union1: Union1 = {
  name: "돌돌이",
  color: "brown",
};

let union2: Union1 = {
  name: "철수",
  language: "Korean",
};

let union3: Union1 = {
  name: "철수",
  color: "brown",
  language: "Korean",
};

// //서로 공유하는 프로퍼티가 없으면 에러남
// let union4: Union1 = {
//   color: "brown",
//   language: "Korean",
// };

// //교집합만 들어가도 안됨
// let union5: Union1 = {
//   name: "철수",
// };

// 교집합 타입
let variable: number & string;
//number 이랑 string 둘다 만족하는 타입이 없기 때문에 에러남
//그래서 보면 never 타입이 됨
//기본타입들을 가지고 교집합 타입을 만들면 항상 never 타입이 됨

type Person1 = {
  name: string;
  language: string;
};

type Dog1 = {
  name: string;
  color: string;
};

type Intersection = Person1 & Dog1;

//프로퍼티가 하나라도 빠지면 안됨
//여기 안에 있는 프로퍼티들이 모두 dog이 되던지 아니면 person이 되어야 함
let intersection: Intersection = {
  name: "철수",
  language: "Korean",
  color: "brown",   
};

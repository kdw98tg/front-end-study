//배열
let numArr: number[] = [1, 2, 3];

let strArr: string[] = ["hello", "im"];

//제네릭으로도 선언할 수 있음
let boolArr: Array<boolean> = [true, false, true];

//배열에 들어가는 요소들의 타입이 다양한 경우
//타입 자동 추론을 하고 있음 마우스 올리면 타입 알 수 있음
//유니온 타입을 사용할 수 있음
let multiArr: (number | string)[] = [1, "hello"];

//다차원 배열의 타입을 정의
let doubleArr: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

//튜플
//js에는 없고 ts에서 제공되는 자료구조임
//길이까지 정할 순 없음
//타입도 고정, 길이까지 고정할 수 있음
let tup1: [number, number] = [1, 2];
// tup1 = [1,2,3];
// typ1 = [1,"2"];
tup1.push(1); //push 넣으면 오류가 안남

let tup2: [number, string, boolean] = [1, "2", true];

const users: [string, number][] = [
  ["이정환", 1],
  ["이정환1", 2],
  ["이정환2", 3],
  ["이정환3", 4],
//   [4, "이정환3"],
];

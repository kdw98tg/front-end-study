//타입 단언
//type assertion
type Person = {
  name: string;
  age: number;
};

let person = {} as Person;
person.name = "이정환";
person.age = 26;

type Dog = {
  name: string;
  color: string;
};

let dog = {
  name: "돌돌이",
  color: "brown",
  breed: "진도", //추가 프로퍼티 검사
} as Dog;

//한가지 규칙을 만족해야 함
//값 as 단언 <- 단언식
//A as B
//A가 B의 슈퍼타입이거나
//A가 B의 서브타입이어야 함

let num1 = 10 as never;
let num2 = 10 as unknown;

//이거는 안되는데
// let num3 = 10 as string;
//이거는 unknown으로 바꾸고 string으로 바꾸는거라 됨
//절대로 좋은 방법은 아님
// let num4 = 10 as unknown as string;

//const 단언
let num4 = 10 as const;
//as const 를 하면, 모든 값이 readonly가 됨
let cat = {
  name: "야옹이",
  color: "yellow",
} as const;

//Not null 단언
//어떤 값이 undefined 나 null 이 아니라고 알려줌
type Post = {
  title: string;
  author?: string;
};

let post: Post = {
  title: "게시글1",
  author: "이정환",
};

//! 진짜 있다라고 말해줌
//kotlin 에 있는 거랑 같은듯
const len: number = post.author!.length;

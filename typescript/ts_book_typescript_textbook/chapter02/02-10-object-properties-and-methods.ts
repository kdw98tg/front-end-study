//객체의 속성과 메서드에 적용되는 특징

//객체의 속성에도 옵셔널과 readonly 수식어 가능
// interface Example {
//   readonly key1: number;
// }
// //readonly 처음 정해지면 더이상 못바꿈
// const a: Example = {
//   key1: 10,
// };

//무조건 hello가 있어야 한다는 제약은 아니고
//반드시 hello를 포함해야 한다 라는 조건임
interface Example {
  hello: string;
}
//근데 객체 리터럴을 바로 대입하면, 초과 속성도 검사하게 됨
// const example: Example = {
//   hello: "h1",
//   why: "나는 에러",
// };
const obj = {
  hello: "h1",
  why: "나는 에러 아님",
};

const example2: Example = obj;

//인덱스 접근 타입
type Animal = {
  name: string;
};

type N = string;

//N이 Animal 타입의 name 속성 타입과 같음
//그러면 Animal 타입을 바꿀때, NameType도 바꿔줘야 함
//이런걸 막기 위해서 인덱스 접근 타입을 사용함
type NameType = Animal["name"];

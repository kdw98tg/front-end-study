//제네릭

//자바스크립트는 값에 중복이 발생하면, 함수를 만들어서 중복을 제거함
interface Zero {
  type: "human";
  race: "yellow";
  name: "zero";
  age: 28;
}

interface Nero {
  type: "human";
  race: "yellow";
  name: "nero";
  age: 32;
}

//type 과 race가 동일함.
//이거를 ts에서는 제너릭을 사용해서 중복을 제거할 수 있음

interface Person<N, A> {
  type: "human";
  race: "yellow";
  name: N;
  age: A;
}

interface Zero extends Person<"zero", 28> {}
interface Nero extends Person<"nero", 32> {}

//함수에서는 선언문이냐 표현식이냐에 따라서 제네릭 표기 위치가 다름. 이거 주의해야 함
const personFactoryE = <N, A>(name: N, age: A) => ({
  type: "human",
  race: "yellow",
  name,
  age,
});

function personFactory<N, A>(name: N, age: A) {
  return { type: "human", race: "yellow", name, age };
}

//제너릭 디폴트도 있음
interface Person<N = string, A = number> {
  type: "human";
  race: "yellow";
  name: N;
  age: A;
}

//제네릭에 제약 걸기
interface Example<A extends number, B = string> {
  a: A;
  b: B;
}
// type Usecase1 = Example<string, boolean>;
type Usecase2 = Example<1>;
type Usecase3 = Example<number>;

//C#의 where 과 같음
//<T extends object> 모든 객체
//<T extends any[]> 모든 배열
//<T extends (...args:any) => any> 모든 함수
//<T extends abstract new (...args:any) => any> 모든 객체
//<T extends keyof any> string|number|symbol


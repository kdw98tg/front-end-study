//선언 합침

//동일한 이름의 인터페이스를 선언하면 합쳐짐 자동으로
interface Person {
  name: string;
}

//인터페이스에서 선업합침은 다른 타입 허용 x
interface Person {
  //   name: number;
  age: number;
}

interface Developer extends Person {
  name: "hello";
}

const person: Person = {
  name: "",
  age: 27,
};

//모듈 보강작업할때 사용함
//라이브러리의 만들어진 타입을 더할때 사용하는듯
interface Lib {
  a: number;
  b: number;
}
interface Lib {
  c: string;
}

const lib: Lib = {
  a: 1,
  b: 2,
  c: "hello",
};

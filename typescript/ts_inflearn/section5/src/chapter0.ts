//인터페이스
//타입의 이름을 지어주는 문법임
//객체의 구조를 정의하는데 특화된 문법
//상속, 합침 등의 특수한 기능을 제공함

//인터페이스는 intersection 이나
//union 안됨
interface IPerson {
  readonly name: string;
  age?: number;
  //   sayHi: () => void;
  //   sayHi: () => void;

  //오버로드할때는 함수 시그니처 사용하는걸 권장
  sayHi(): void;
  sayHi(a: number, b: number): void;
}

const person: IPerson = {
  name: "이정환",
  age: 27,
  sayHi: function () {
    console.log("H1");
  },
};

person.sayHi();
person.sayHi(1, 2);

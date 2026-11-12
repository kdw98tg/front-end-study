// 인터페이스

//객체 타입에 이름을 붙이는 또 하나의 방법이 있음
//바로 인터페이스임

interface Person {
  name: string;
  age: number;
  married: boolean;
}

interface Func {
  (x: number, y: number): number;
}

const add: Func = (x, y) => x + y;

//Arr은 들어온 값이 length 와 key가 number고 값이 string인
//형식인지 검사함
//['1','2'] 는 기본 배열이니까,
//이거는 기본적으로 인덱스가 number 형태고, length라는 속성이 있음
//그래서 배열을 넣으면 이 타입이랑 맞다고 판단되서 들어가는거임
//하지만, 배열의 확장 메서드들은 사용할 수 없음
//왜? Arr 안에 정의가 안되어 있으니까
interface Arr {
  length: number; //length 속성은 필수
  //인터페이스의 속성 키 자리에 [key:number]라는 문법이 있음
  //이는 객체의 length를 제외한 속성 키가 전부 number라는 의미임
  [key: number]: string;
}
const arr: Arr = ["2", "3", "4", "5"];
console.log(arr.length);

//안됨. 인터페이스가 비어있는 경우가 사실상 없어서
//{} 와 같이 null과 undefined 빼고 들어가게 만들어둠
// const nullArr : Arr = null;

//인터페이스의 병합
//같은 이름으로 여러 인터페이스를 선언할 수 있음
//이러면 이름이 같은 모든 인터페이스가 한번에 합쳐짐
//이를 선언 병합(declaration merging)이라고 함
//라이브러리 같은것들 Java, C#에서 사용하면 다른사람이 만든 인터페이스
//수정이 안됨
//ts는 그거 허용해줌.
interface Merge {
  one: string;
}
interface Merge {
  two: number;
}
interface Merge {
  //컴파일 타임에는 오류가 안나지만, 속성은 1개가 되는게 맞음
  one: string;
}
const example: Merge = {
  one: "1",
  two: 2,
};

//----------------------
//네임스페이스
//인터페이스 병합에는 큰 단점이 있음. 바로 남이 만든 인터페이스와 의도치 않게
//병합될 수 있다는 점임
//이럴때를 대비해서 네임스페이스가 있음
//네임스페이스의 무언가를 쓰려면 정의에서 export 해줘야 함
//네임스페이스도 이름이 겹치는 경우 병합됨
namespace Example {
  export interface Inner {
    test: string;
  }
  export type test2 = number;
}
const ex1: Example.Inner = {
  test: "hello",
};

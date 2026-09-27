//unkown 타입
//제일 최상위 타입임
//모든 타입들의 슈퍼타입
//unknown 타입은 모든 타입을 포함함

function unkownExam() {
  //unknown 타입은 모든 타입의 슈퍼타입임으로 모든 타입의 값을 할당할 수 있음
  //모든 타입을 업캐스팅 할 수 있음
  let a: unknown = 10;
  let b: unknown = "hello";
  let c: unknown = true;
  let d: unknown = { name: "John" };
  let e: unknown = [1, 2, 3];
  let f: unknown = null;
  let g: unknown = undefined;

  //이거는 다운캐스팅이라 안됨
  //   let unkownVar: unknown;
  //   let num: number = unkownVar;
  //   let bool: boolean = unkownVar;
  //   let str: string = unkownVar;
  //   let obj: object = unkownVar;
  //   let arr: any[] = unkownVar;
}

//never 타입
//never 타입은 절대 발생하지 않는 타입을 나타냄
//집합으로 보면 공집합의 개념임
function neverExam() {
  function neverFunc(): never {
    while (true) {}
  }

  let num: number = neverFunc();
  let str: string = neverFunc();
  let bool: boolean = neverFunc();

  //다운캐스팅이라 안됨
  //   let never1: never = 10;
  //   let never2: never = "string";
  //   let never3: never = true;

  //never 타입은 절대 발생하지 않는 타입이므로 어떤 값도 할당할 수 없음
}

//void 타입
function voidExam() {
  function voidFunc(): void {
    console.log("hi");
    return undefined; //void 는 undefined 에서 업캐스팅한 값임
  }

  let voidVar: void = undefined;
}

//any 타입
//any타입은 모든 계층을 무시함
//any 타입은 모든 타입의 슈퍼타입이자 서브타입임
//그래서 왠만하면 사용하지 않는게 좋음
function anyExam() {
  //이거는 허용 됨
  let unkownVar: unknown = 10;
  let anyVar: any = unkownVar; //any 타입은 모든 타입의 슈퍼타입이므로 업캐스팅 가능

  let undefinedVar: undefined;
  let neverVar: never;

  anyVar = unkownVar;

  undefinedVar = anyVar;

  //never타입은 공집합이므로 어떤값도 할당할 수 없음
  //any타입도 마찬가지임
  //neverVar = anyVar;
}

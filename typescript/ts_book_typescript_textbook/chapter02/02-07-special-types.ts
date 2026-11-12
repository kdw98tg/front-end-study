//타입스크립트에만 있는 타입

//any
//any는 타입스크립트에서 '지양' 해야하는 타입임.
let str: any = "hello";
// const result = str.toFixed(); //const result: any
//string인데 toFixed가 됨
//ts를 쓰는 의미가 없음

//그리고 any타입을 통해 파생되는 결과물도 any타입이 됨
//앞의 예제에서 result 변수도 any타입으로 추론됨

//거의 쓸일 없긴 한데, 배열은 특이하게 any타입으로 남아져 있음
//그래서 any타입은 타입 검사를 포기한다는 선언과 같음
//타입스크립트가 any로 추론하는 타입이 있다면 타입을 직접 표기해야 함

//------------------------------------------
//unkown
//unkown 타입은 any와 비슷하게 모든 타입을 대입할 수 있지만,
//그 후 어떠한 동작도 수행할 수 없게 됨

const a: unknown = "hello";
const b: unknown = "world";

// a + b; //안됨
// a.slice(); //안됨
try {
} catch (e) {
  //   console.log(e.message);//e가 unknown 이라서 뒤에 동작 안됨
}

//이럴때, Type Assertion을 사용함
//타입이 어떤 타입이라고 명시하는 거임
try {
} catch (e) {
  const error = e as Error;
  console.log(error.message);
}

// try {
// } catch (e) {
//   const error = <Error>e; //이 방식의 jsx 파일과 충돌남. as로 TypeAssertion 하는걸 추천
//   console.log(error.message);
// }

//------------------------------------------
//void 타입
//자바스크립트에도 있는 연산자이긴 한데, ts에서는 타입으로 사용됨
function noReturn() {}
//return 값이 없으면 void로 추정됨
//js에서는 반환값이 없는 경우, 자동으로 undefined가 반환됨
//ts도 마찬가지 이지만, 타입은 void가 됨
const func: () => void = () => 3;
const value = func();
console.log(value); //출력은 되는데 형태는 void 임
// const func2 = (): void => 3;
// const func3 = ()=> void | undefined = ()=> 3;

//Blog 이거 한번 정리해서 올리기

//------------------------------------------
//object 타입
//C#의 object와 비슷함
//null과 undefined를 제외한 모든 타입에 대응 가능
const str11: {} = "hello";
const number11: {} = 123;
const boolean11: {} = true;
const array11: {} = [1, 2, 3];
const object11: {} = { key: "value" };
const func11: {} = () => {};
// const null11: {} = null;
// const undefined11: {} = undefined;

//다만 실제로 사용하려고 하면 문제가 발생할 수 있음
// object11.key; //에러 발생, {} 타입에는 key가 없다고 추론됨
// func11() //에러 발생, {} 타입에는 함수 호출이 없다고 추론됨
//그래서 선언은 되는데 실제로 사용하려고 하면 타입 에러가 발생할 수 있음
//그래서 여기에 null과 undefined를 포함시키면 unknown타입과 같아짐

//------------------------------------------
//never 타입
//never 타입은 절대 발생하지 않는 값의 타입을 의미함
//그래서 never 타입에는 어떠한 값도 대입할 수 없음
//주로 함수가 절대 정상적으로 종료되지 않는 경우에 사용됨
// function fail(message: string): never {
//   throw new Error(message);
// }
// function loopForever(): never {
//   while (true) {}
// }
// never 타입은 정상적으로 반환되면 사용할 수가 없음
// function wrong(): never {
//   return; // 오류: 정상적으로 반환하므로 never가 아님
// }

//가능한 타입들을 전부 삭제해도 never 타입이 됨
function check(value: string | number) {
  if (typeof value === "string") {
    return;
  }

  if (typeof value === "number") {
    return;
  }

  // string도 number도 제거했으므로 남은 타입이 없음
  const remaining: never = value;
}


//-----------------------------------
//undefined와 null
//js에서는 undefined와 null이 존재함
//둘다 별개의 값임
//undefined와 null 둘 다 값이 없다는 상황을 나타냄
//보통 undfefined는 아직 값이 정해지지 않은 상태를 나타냄
//null은 의도적으로 비어 있음을 표시할때 사용함

//음 대충 값이 나중에 정해질 수 있으면 undefined
//값을 그냥 비워놓는 상태면 null 
//이정도로 생각하면 될듯한데?
//둘 다 나중에 다른 값으로 바뀔 수 있음. 
//근데 의도가 있냐 없냐 이정도로 구분하면 될듯함
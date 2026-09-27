//함수 오버로딩

//오버로드 시그니처
function func(a: number): void;
function func(a: number, b: number, c: number): void;

//구현 시그니처
//함수의 실제 구현부 -> 구현 시그니처
//b,c는 없을 수도 있는 값이라 ? 를 붙여줌
function func(a: number, b?: number, c?: number) {
  if (typeof b === "number" && typeof c === "number") {
    console.log(a + b + c);
  } else {
    console.log(a * 20);
  }
}

//오버로드 시그니처가 있으면
//실제 구현된 func 함수가 아니라 시그니처의 정의를 따라감
// func();
func(1);
// func(1, 2);
func(1, 2, 3);

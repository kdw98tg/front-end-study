//void
//void -> 공허함 이라는 뜻
//void -> 아무것도 없음을 의미하는 타입

function func1(): string {
  return "hello";
}

function func2(): void {
  console.log("hello");
}

let a: void;
// a = 1;
// a = "hello";
a = undefined;
// a = null;
//strictNullChecks false 하면 예외적으로 null이 드감

//never
//존재하지 않는
//불가능한 타입
//절대 반환이 안될때
//절대로 정상적으로 종료될 수 없어서 반환되는거 자체가 모순이다라고 할떄 never 를 씀
function func3(): never {
  while (true) {}
}

function func4(): never {
  throw new Error();
}

//아무것도 못담음
// let ab: never;
// ab = 1;
// ab = {};
// ab = undefined;
// ab = null;

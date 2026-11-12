//리터럴

let str: "hello" = "hello";
// str = "123";//안됨

//let을 이렇게 쓰는거 보다 const 라는게 있으니 그걸로 쓰자

const obj: { name: "zero" } = { name: "zero" };
// 타입: [1, 3, "five"]. 각 위치의 값은 정해져 있지만 읽기 전용은 아니다.
const arr: [1, 3, "five"] = [1, 3, "five"];
// arr[0] = 1; // 같은 값 대입은 가능
// arr[0] = 2; // 오류: 첫 번째 요소는 1만 허용
arr.push(1); // 튜플도 push가 가능하므로 실제 배열 길이는 늘어날 수 있다.
console.log(arr);
//함수 리터럴에서는 반환값을 : 이 아니라 => 로 표기함
const func: (amount: number, unit: string) => string = (amount, unit) =>
  amount + unit;

//위 처럼 하던가 아니면 as const로 박아둘 수 있음
const obj1 = { name: "zero" };
obj1.name = "123"; //이게 되어버리니까
const obj2 = { name: "zero" } as const;
// obj2.name = "123";//이거는 안됨

// 타입: readonly [1, 3, "five"]. as const로 읽기 전용 튜플이 된다.
const arr1 = [1, 3, "five"] as const;
// arr1[0] = 1; // 오류: 같은 값이어도 요소 수정 불가
// arr1.push(1); // 오류: 읽기 전용 튜플에는 push가 없다.

// const는 변수의 재대입을 막고, readonly는 요소 변경도 막는다.
// readonly는 타입 검사에서만 적용되며 실행 중 배열을 실제로 얼리지는 않는다.


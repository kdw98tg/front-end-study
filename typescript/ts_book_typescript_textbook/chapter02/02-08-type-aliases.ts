//타입 별칭

//특정 타입의 값을 저장할 수 있음
//기존 타입에 이름을 다르게 해서 붙이는걸 TypeAliasing 이라고 함
type A = string;
const str: A = "hello";

//타입 별칭은 주로 복잡하거나 가독성이 낮은 타입에 붙임
const func1: (value: number, unit: string) => string = (value, unit) =>
  value + unit;

type ValueWithUnit = (value: number, unit: string) => string;
const func2: ValueWithUnit = (value, unit) => value + unit;

//
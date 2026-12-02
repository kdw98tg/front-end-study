//추가적인 타입 검사에는 satiesfies 연산자를 사용하자

const universe = {
  sun: "star",
  sriius: "star", //오타
  earth: { type: "planet", parent: "sun" },
};

interface A {
  name: string;
}
const someA: A = {
  name: "example",
};
if("name" in someA) {}
function isA(obj: any): obj is A {
    return "name" in obj;
}
function checkA(value: unknown): value is A {
    return typeof value ==='object' && value !== null && "name" in value;
}

//함수 타입 정의

//함수를 설명하는 가장 좋은 방법
//어떤 매개변수를 받고, 어떤 결과값을 반환하는지
function func(a: number, b: number): number {
  return a + b;
}

//화살표 함수의 타입을 정하는 방법
const add = (a: number, b: number): number => a + b;

function introduce(name = "이정환", tall?: number) {
  console.log(`name ${name}`);

  if (typeof tall === "number") {
    //undefined 와 number의 유니온 타입이라 타입 좁히기 필요함
    console.log(`tall: ${tall + 10}`);
  }
}

introduce("123");

function getSum(...rest: number[]) {}

//갯수도 정하고 싶다면
function getSum1(...rest: [number, number, number]) {}

getSum(1, 2, 3);
getSum(1, 2, 3, 4, 5);

getSum1(1, 2, 3);

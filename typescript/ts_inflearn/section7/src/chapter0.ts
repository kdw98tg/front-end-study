//제네릭

//타입 변수
function func<T>(value: T): T {
  return value;
}

let num = func<number>(10);
let bool = func<boolean>(true);
let str = func<string>("1");

let arr = func<[number, number, number]>([1, 2, 3]);

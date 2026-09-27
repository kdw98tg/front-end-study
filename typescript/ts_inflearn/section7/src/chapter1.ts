//사례

function swap<T, U>(a: T, b: U) {
  return [b, a];
}

const [a, b] = swap("1", 2);

//두번째 사례
//처음 배열 타입만 맞추고 싶어
function returnFirstValue<T>(data: [T, ...unknown[]]) {
  return data[0];
}

let num = returnFirstValue([0, 1, 2]);

let str = returnFirstValue(["hello", "mynameis"]);

//세번째 사례
//length만 있는 녀석들만으로 제한
function getLength<T extends { length: number }>(data: T) {
  return data.length;
}

let var1 = getLength([1, 2, 3]);
let var2 = getLength("1234");
let var3 = getLength({ length: 10 });
// let var4 = getLength(10);

const date: Date = new Date();
const math: Math = Math;
const str: String = "hello";

//String, Number, Boolean, Symbol 등등이 있는데
//이것들은 타입으로 사용하면 이점을 많이 잃음
//Number+Number 가 안되고
//string에 String을 넣을 수 없는 등 불편한 점이 많음

//함수의 구조를 타입으로 잡고싶을 경우도 있음
function add(x: number, y: number) {
  return x + y;
}
// const result1 : add(1,2) = add(1,2);//안됨
// const result2 : typeof add(1,2) = add(1,2);안됨
// const add2 : add(1,2) = (x:number, y:number) => x+y;//안됨
const add3: typeof add = (x: number, y: number) => x + y; //됨


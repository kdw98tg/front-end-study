//함수 타입의 호환성
//특정 함수 타입을 다른 함수 타입으로 취급해도 괜찮은가?를 판단
//1. 반환값의 타입이 호환되는지
//2. 매개변수의 타입이 호환되는지

//기준1. 반환값이 호환되는가
type A = () => number;
type B = () => 10;

let a: A = () => 10;
let b: B = () => 10;

//a = b; //number 타입이고
//b = a; //number 리터럴 타입이면
//b에 a를 넣는다는거는 서브타입에 슈퍼타입을 넣는거임 -> 불가능

//기준 2. 매개변수가 호환되는가
//2-1. 매개변수의 개수가 같을 때
type C = (value: number) => void;
type D = (value: 10) => void;

let c: C = (value) => {};
let d: D = (value) => {};

//마찬가지로 업캐스팅 안됨
//다운캐스팅일때만 가능함
// c = d;
// d = c;

type Animal = {
  name: string;
};

type Dog = {
  name: string;
  color: string;
};

let animalFunc = (animal: Animal) => {
  console.log(animal.name);
};
let dogFunc = (dog: Dog) => {
  console.log(dog.name);
  console.log(dog.color);
};

//안됨
// animalFunc = dogFunc;

let testFunc = (animal: Animal) => {
  console.log(animal.name);
  //   console.log(animal.color);//이런상황이 발생할 수 있음
};

dogFunc = animalFunc;

let testFunc2 = (dog: Dog) => {
  console.log(dog.name);
};

//2-2. 매개변수의 개수가 다를 때

type Func1 = (a: number, b: number) => void;
type Func2 = (a: number) => void;

let func1: Func1 = (a, b) => {};
let func2: Func2 = (a) => {};

//즉 매개변수가 많으면 괜찮은데, 많은걸 적은데에 넣으려고 하면, 하나는 값이 특정이 안됨
func1 = func2;
// func2 = func1;//안됨

//기본 타입간의 호환성
let num1: number = 10;
let num2: 10 = 10;

num1 = num2;

//객체 타입간의 호환성
//어떤 객체타입을 다른 객체타입으로 취급해도 괜찮은가?
type Animal = {
  name: string;
  color: string;
};

type Dog = {
  name: string;
  color: string;
  breed: string;
};

let animal: Animal = {
  name: "기린",
  color: "yellow",
};

let dog: Dog = {
  name: "돌돌이",
  color: "brown",
  breed: "진돗개",
};

animal = dog;

//에러남
// dog = animal;

//객체타입들은 어떤기준으로 서브타입을 결정하나?
//프로퍼티를 기준으로 서브타입을 결정함
//구조적 타입 시스템을 사용하기 때문에
//name과 color가 있으면 전부 Animal 타입으로 생각합
//dog 입장에서는 name과 color가 있기 때문에 Animal 타입으로 생각할 수 있지만
//animal 입장에서는 breed가 없기 때문에 Dog 타입으로 생각할 수 없음

//슈퍼클래스에서 확장해서 서브클래스를 만드는 과정이라고 생각하면 될듯

type Book = {
  name: string;
  price: number;
};

type ProgrammingBook = {
  name: string;
  price: number;
  skill: string;
};

let book: Book;
let programmingBook: ProgrammingBook = {
  name: "TypeScript",
  price: 30000,
  skill: "TypeScript",
};

book = programmingBook;
// programmingBook = book; //에러남

//초과 프로퍼티 검사
//위랑 같은 코드인데, 왜 에러가 날까?
//초과 프로퍼티 검사란, 객체 리터럴이 특정 타입에 할당될 때, 그 타입에 정의되지 않은 프로퍼티가 있는지 검사하는 것을 말함
//즉, 객체에 정의된 내용만 초기화 해줘야 함
let book2: Book = {
  name: "TypeScript",
  price: 30000,
  //   skill: "TypeScript",
};

let book3: Book = programmingBook; //이렇게 하면 에러 안남

function func(book: Book) {}
func({
  name: "TypeScript",
  price: 30000,
//   skill: "TypeScript", //이렇게 하면 에러남
});

func(programmingBook); //이렇게 하면 에러 안남

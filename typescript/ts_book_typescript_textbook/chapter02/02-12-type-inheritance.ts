//타입 상속

interface Animal {
  name: string;
}
interface Dog extends Animal {
  bark(): void;
}
interface Cat extends Animal {
  meow(): void;
}

//타입도 가능
type Animal1 = {
  name: string;
};

type Dog1 = Animal & {
  bark(): void;
};

type Car1 = Animal & {
  meow(): void;
};

type Name = Cat["name"];
const a: Name = "sdf";

//부모의 타입을 자식에서 바꿀 수 있음.
//그때는 Narrowing 되는 형식으로만 변경이 가능함


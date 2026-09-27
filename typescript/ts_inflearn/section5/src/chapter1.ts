//인터페이스 확장
//클래스의 상속이랑 비슷한듯

interface Animal {
  name: string;
  //   age: number;
  color: string;
}

//확장하는 개념이라 더 좁게 설정하면 가능함
interface Dog extends Animal {
  //  age: number;
  isBark: boolean;
}
const dog: Dog = {
  name: "",
  color: "",
  isBark: true,
};

interface Cat extends Animal {
  //   name: string;
  //   age: number;
  isScratch: boolean;
}

interface Chicken extends Animal {
  //   name: string;
  //   age: number;
  isFly: boolean;
}

interface DogCat extends Dog, Cat {}

const dogCat: DogCat = {
  name: "",
  color: "",
  isBark: true,
  isScratch: true,
};

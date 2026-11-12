//클래스

const Person = class {
  //ts는 기본이 public
  name;
  age;
  married;
  constructor(name: string, age: number, married: boolean) {
    this.name = name;
    this.age = age;
    this.married = married;
  }
};

const person = new Person("123", 1, false);

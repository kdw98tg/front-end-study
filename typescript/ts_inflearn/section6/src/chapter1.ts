//타입스크립트의 클래스
class Employee {
  public name: string;
  public age: number;
  public position: string;

  constructor(name: string, age: number, position: string) {
    this.name = name;
    this.age = age;
    this.position = position;
  }

  //메서드 정의
  work() {
    console.log("일함");
  }
}

class ExecutiveOfficer extends Employee {
  // 필드
  officeNumber: number;
  constructor(
    name: string,
    age: number,
    position: string,
    officeNumber: number,
  ) {
    super(name, age, position);
    this.officeNumber = officeNumber;
  }
}

const employeeB = new Employee("이정환", 27, "개발자");
console.log(employeeB);

//타입으로 정의하면, 필드와 메서드를 모두 가져야하는 객체로 정의함
//public 필드여야만 가능한듯
const employeeC: Employee = {
  name: "",
  age: 0,
  position: "",
  work() {},
};

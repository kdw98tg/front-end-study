//클래스

let studentA = {
  name: "이정환",
  grade: "A+",
  age: 27,
  study() {
    console.log("열심히 공부 함");
  },
  introduce() {
    console.log("안녕하세요");
  },
};

let studentB = {
  name: "홍길동",
  grade: "B-",
  age: 27,
  study() {
    console.log("열심히 공부 함");
  },
  introduce() {
    console.log("안녕하세요");
  },
};

class Student {
  name;
  grade;
  age;
  
  constructor(name, grade, age) {
    this.name = name;
    this.grade = grade;
    this.age = age;
  }

  study() {
    console.log("열심히 공부 함");
  }
  introduce() {
    console.log("안녕하세요");
  }
}

let s1 = new Student("이정환", "A+", 13);
console.log(s1);

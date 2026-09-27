//Enum type
//여러가지 값들에 각각 이름을 부여해 열거해두고 사용하는 타입
//자바스크립트의 객체로 변환됨
enum Role {
  Admin,
  User,
  Guest,
}

enum Language {
  Korean = "ko",
  English = "en",
}

const user1 = {
  role: Role.Admin,
};

const user2 = {
  role: Role.User,
};

const user3 = {
  role: Role.Guest,
};
console.log(user1, user2, user3);

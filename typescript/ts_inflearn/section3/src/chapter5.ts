//타입 추론
//점진적 타입 시스템
//타입을 선언 안해도 초기값 기준으로 타입이 추론됨

let a = 10;
let b = "hello";
let c = {
  id: 1,
  name: "이정환",
  profile: {
    nickname: "winterlood",
  },
  urls: ["https://winterlood.com"],
};

let { id, name, profile } = c;

let [one, two, three] = [1, "hello", true];

function func() {
  return "hello";
}

function func1(message = "hello") {
  return "hello";
}

//any type 의 진화
//아무것도 선언하지 않으면 any타입이 됨
//들어가는 값에 따라서 any type 이 계속 진화가 됨
//any 타입을 직접적으로 선언하는것과는 다름
//추천안함
let d;
d = 10;
d.toFixed();
// d.toUpperCase();
d = "hello";
d.toUpperCase();
// d.toFixed();

const num = 10;
const str = "hello";

let arr=[1, "string"];

//타입 넓히기
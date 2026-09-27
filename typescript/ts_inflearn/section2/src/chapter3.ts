//object
let user: object = {
  id: 1,
  name: "이정환",
};

// 이거 안됨
//object라는 타입만 가져오기 때문임
// user.id;

//이런식으로 프로퍼티의 타입까지 모두 정의함
//객체 리터럴 타입
//?: 있어도 되고 없어도 되는 옵셔널 프로퍼티
let user1: { id?: number; name: string } = {
  id: 1,
  name: "이정환",
};

user1.id;

//구조를 기준으로 데이터 정의
//구조적 타입 시스템 이라고 부름
//프로퍼티를 기준으로 타입을 정하는 시스템
//Property type
//명목적 타입 시스템 -> 보통 언어에서 사용하는 시스템
let dog: {
  name: string;
  color: string;
} = {
  name: "돌돌이",
  color: "brown",
};

user1 = {
  name: "홍길동",
};

let config: { readonly apiKey: string } = {
  apiKey: "My Api Key",
};

//누가 바꾸면 안됨
//그럴때는 readonly 키워드를 쓸 수 있음
// config.apiKey = "hacked";

//타입 별칭
//타입을 계속 정의하면 귀찮음
//타입 별칭으로 해결

type User = {
  id: number;
  name: string;
  nickname: string;
  birth: string;
  bio: string;
  location: string;
  //   extra: string;
};

//오류 발생
// type User={}

//scope 내에서만 유효함
// function func() {
//   type User = {};
// }

let user1: {
  id: number;
  name: string;
  nickname: string;
  birth: string;
  bio: string;
  location: string;
} = {
  id: 1,
  name: "이정환",
  nickname: "winterlood",
  birth: "1997.01.07",
  bio: "안녕하세요",
  location: "부천시",
};

let user2: User = {
  id: 1,
  name: "이정환",
  nickname: "winterlood",
  birth: "1997.01.07",
  bio: "안녕하세요",
  location: "부천시",
};

//인덱스 시그니처
//key,string 이 엄청 많을때
//규칙을 정해서 사용함
type CountryCodes = {
  [key: string]: string;
};

let countryCodes: CountryCodes = {
  Korea: "ko",
  UnitedState: "us",
  UnitedKingdon: "uk",
};

//내용을 다 지워도 다 허용됨
//그래서 하나 넣어서 한개 이상 들어가도록 해야함
//인덱스 시그니처를 사용하는데
//하나 더 넣으려고 하면, 규칙을 무조건 따라줘야 함
type CountryNumberCodes = {
  [key: string]: number;
  Korea: number;
};

let countryNumberCodes: CountryNumberCodes = {
  Korea: 410,
  UnitedStates: 840,
  UnitedKingdon: 860,
};

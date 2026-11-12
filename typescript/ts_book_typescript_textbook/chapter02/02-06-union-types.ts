//유니언 타입으로 OR 관계 표현하기

//Type Narrowing
//타입 좁히기
function returnNumber(value: string | number) {
  //parseInt는 string 타입만 넣을 수 있다고 함
  //이거를 동작하게 하려면 타입을 좁히기를 해야함
  //그것을 TypeNarrowing 이라고 함
  if (typeof value === "string") {
    return parseInt(value); //에러 뜸(Type좁히기 안하면)
  } else {
    return value;
  }
}

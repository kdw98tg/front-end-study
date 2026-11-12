//타입을 집합으로 생각하자

let strOrNum: string | number = "hello";
strOrNum = 123;

//이렇게 됐을때, 유니온은 합집합 개념임
//즉, string | number는 string과 number를 합친 집합임
//교집합을 생각하면, string이면서 number인 타입인데,
//이값은 없기 때문에 공집합임.
//ts의 타입으로는 never 타입이 대응됨.
//교집합을 나타낼떄는 & 연산자를 사용함

//그리고 타입스크립트에서는 전체 집합은 unknown 임
//그리고 공집합은 never
// & 은 교집합
// | 은 합집합

//항상 좁은 타입에서 넓은 타입으로 대입해야 함
//그리고 any타입은 집합연산 자체가 안됨


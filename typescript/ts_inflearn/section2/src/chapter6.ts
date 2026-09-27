//any 타입
//특정 변수의 타입을 확실히 모를때 사용함
//ts는 기본적으로 타입을 설정하지 않아도 타입추론해서 타입을 걸어둠

//any의 문제점은 js와 같이 런타임에서 오류를 체크함
//따라서 any를 사용한다는건 ts가 가지는 장점을 다 포기하는것임
let anyVar: any = 10;
anyVar = "hello";

anyVar = true;
anyVar = {};
anyVar = () => {};

// anyVar.toUpperCase();
// anyVar.toFixed();

let num: number = 10;
num = anyVar;


//unknown
//any 타입과 다르게 num은 대입이 안됨
//또한, 특정 함수 쓸라해도 안됨
//아무것도 못함
//이걸 사용하려면 타입체크 해야함
let unknownVar : unknown;
unknownVar="";
unknownVar=1;
unknownVar=()=>{}

// num = unknownVar;
// unknownVar.toUpperCase();

//타입 정재 또는 타입 좁히기
if(typeof unknownVar ==="number"){
    num = unknownVar;
}
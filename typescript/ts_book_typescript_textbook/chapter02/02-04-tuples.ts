//배열 말고 튜플도 있다

//배열을 선언하는 방법
//배열타입[]
//Array<타입>
const arr1: string[] = ["1", "2", "3"];
const arr2: Array<number> = [1, 2, 3];
// arr1.push(1);
// arr1.push('1');
// arr2.push(2);

const arr3 = [1, 2, 3]; // number[]
const arr4 = [1, "2", 3]; //(string|number)[]
const arr5 = []; //any[]

//튜플
//js에서 만약에 요소 3개짜리 배열을 만들고 3번쨰 인덱스에 접근하려고 하면
//이상하게 그게 가능함
const arr6 = [1, 2, 3];
//arr6[3].toFixed();//에러 나긴 함. undefined 의 toFixed 니까

//그래서 각 요소마다 타입을 정해줄 수 있는데 튜플이라고 함
const tuple: readonly [number, boolean, string] = [1, false, "hi"];
// tuple[3] = 'no';
// 없는 요소라 바로 안된다고 알려줌 (undefined 로 바로 캐치됨)

// tuple.push("4")//타입이 정해져 있어도 push는 됨 ㅋㅋ
// 만약에 tuple을 수정 못하게 막으려면 readonly 키워드를 붙여줘야 함
console.log(tuple);

//이렇듯, 배열보다 더 정교한 타입 검사를 원한다면 튜플을 사용할 수 있음

const strNumBools: [string, number, ...boolean[]] = ["hi", 1, true, false];
const strNumsBool: [string, ...number[], boolean] = ["hi", 1, 2, 3, false];
const strsNumBool: [...string[], number, boolean] = ["hi", "1", "2", 3, false];

const arr11 = ["hi", true];
const arr22 = [46, ...arr11];

//콜백 함수의 매개변수는 생략 가능하다
function example(callback: (error: Error, result: string) => void) {}
example((e, r) => {});
example(() => {});
example(() => true);
//ts에서 인수로 제공하는 콜백 함수의 매개변수에는 타입을 표기하지 않아도 됨
//문맥적 추론
//또한, 콜백함수의 매개변수는 함수를 호출할 때 사용하지 않아도 됨
//어차피 안쓸거면 안써도 된다 이런 뜻인듯
//옵셔널로 하는것은 별로임. 왜냐 타입이 | undefined가 되어버리기 때문
//그러면 의도와 동작이 달라질 수 있음

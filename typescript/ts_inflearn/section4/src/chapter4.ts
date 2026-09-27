//사용자 정의 타입 가드

type Dog = {
  name: string;
  isBark: boolean;
};

type Cat = {
  name: string;
  isScratch: boolean;
};

type Animal = Dog | Cat;

//타입가드
//그냥 isDog만 하면 추론 잘 못하더라
//그래서 함수 뒤에 animal is Dog으로 타입 가드하는거임
//참으로 반환하면 Dog이겠구나라고 ts가 추론할 수 있음
function isDog(animal: Animal): animal is Dog {
  return (animal as Dog).isBark !== undefined;
}

function isCat(animal: Animal): animal is Cat {
  return (animal as Cat).isScratch !== undefined;
}

function warning(animal: Animal) {
  if (isDog(animal)) {
    animal;
  } else if ("isScratch" in animal) {
  }
}

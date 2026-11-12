//구조적 타이핑

//타입스크립트에서는 모든 속성이 동일하면 객체 타입의 이름이 다르더라도 동일한 타입으로 취급함
interface Money {
  amount: number;
  unit: string;
}

interface Liter {
  amount: number;
  unit: string;
}

const liter: Liter = {
  amount: 1,
  unit: "liter",
};

const circle: Money = liter;

//-> 객체를 어떻게 만들었든 간에 구조가 같으면 같은 객체로 인식하는것을
//  구조적 타이핑(structural typing)이라고 함



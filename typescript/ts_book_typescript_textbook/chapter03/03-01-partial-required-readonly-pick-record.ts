//Partial, Required, Readonly, Pick, Record

// Partial: 모든 속성을 옵셔널로 만듦
type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

type Result1 = MyPartial<{ a: string; b: number }>;

//Required
// 모든 속성을 옵셔널이 아니게 만들 수 있음
type MyRequired<T> = {
  [P in keyof T]-?: T[P];
};

type Result2 = MyRequired<{ a?: string; b?: number }>;

//모든 속성을 readonly로 만드려면
type MyReadonly<T> = {
  readonly [P in keyof T]: T[P];
};
//모든 속성을 readonly가 아니게 만드려면 -readonly
type ReverseRedonly<T> = {
  -readonly [P in keyof T]: T[P];
};

//Pick
//객체에서 지정한 속성만 추려보기
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
type Result3 = MyPick<{ a: string; b: number; c: number }, "a" | "b">;

//Record
//모든 속성의 타입이 동일한 객체의 타입으로
type MyRecord<K extends keyof any, T> = {
  [P in K]: T;
};

type Result = MyRecord<"a" | 1, string>;



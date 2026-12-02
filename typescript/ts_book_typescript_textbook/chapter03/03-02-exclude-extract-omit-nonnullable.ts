//Exclude, Extract, Omit, NonNullable

//Exclude
//어떠한 타입에서 지정한 타입을 제거
type MyExclude<T, U> = T extends U ? never : T;
type Result1 = MyExclude<1 | "2" | 3, string>;

//Extract
//어떠한 타입에서 지정한 타입만 추출해내는 Extract 타입
type MyExtract<T, U> = T extends U ? T : never;
type Result2 = MyExtract<1 | "2" | 3, string>;

//Omit
//특정 객체에서 지정한 속성을 제거하는 Omit 타입
type MyOmit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
type Result3 = MyOmit<{ a: "1"; b: 2; c: true }, "a" | "c">;

//NonNullable
//타입에서 null, undefined 를 제거
type MyNonNullable<T> = T extends null | undefined ? never : T;
type Result4 = MyNonNullable<string | number | null | undefined>;

//Optional
//a 만 옵셔널
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type Result5 = Optional<{ a: "hi"; b: 123 }, "a">;

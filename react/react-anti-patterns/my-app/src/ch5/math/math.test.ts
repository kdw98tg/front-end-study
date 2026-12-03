import { add } from "./math";

//test 함수, it 함수
//test: 많은 테스팅 프레임워크와 언어에서 흔히 쓰는 이름임.
//it: 자스민이나 모카 와 같은 행위 주도 개발 방식의 프레임워크에서 유래
//실제로는 둘다 같은 함수임
// test("add adds numbers correctly", () => {
//   expect(add(1, 2)).toBe(3);
// });

//describe 는 관련된 테스트 코드를 그룹으로 몪을때 사용함

// describe("math functions", () => {
//   it("add positive numbers correctly", () => {
//     expect(add(1, 2)).toBe(3);
//   });

//   it("adds negative numbers correctly", () => {
//     expect(add(-1, -2)).toBe(-3);
//   });
// });

describe("calculator", () => {
  describe("addition", () => {
    it("add positive numbers correctly", () => {
      expect(add(1, 2)).toBe(3);
    });

    it("adds negative numbers correctly", () => {
      expect(add(-1, -2)).toBe(-3);
    });
  });

  describe("subtraction", () => {
    it("subtracts positivie numbers", () => {});
  });
  //그 외 여러 테스트
});

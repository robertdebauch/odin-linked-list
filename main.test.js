import linkedList from "./linkedList.js";
let list;

describe("Linked List", () => {
  beforeEach(() => {
    list = linkedList();
  });

  test("метод append добавляет нод в пустой список", () => {
    list.append("A");
    expect(list.toString()).toBe("( A ) -> null");
  });

  test("метод append добавляет в конец списка", () => {
    list.append("A");
    list.append("B");
    expect(list.toString()).toBe("( A ) -> ( B ) -> null");
  });

  test("метод prepend добавляет в начало списка", () => {
    list.append("A");
    list.append("B");
    list.prepend("START");
    expect(list.toString()).toBe("( START ) -> ( A ) -> ( B ) -> null");
  });

  test("метод prepend добавляет в начало списка", () => {
    list.append("A");
    list.append("B");
    list.prepend("START");
    expect(list.toString()).toBe("( START ) -> ( A ) -> ( B ) -> null");
  });
});

describe("метод pop", () => {
  beforeEach(() => {
    list = linkedList();
  });

  test("возвращает undefined, если применять к пустому списку", () => {
    expect(list.pop()).toBeUndefined();
  });

  test("убирает head и возвращает ее значение, мутирует список", () => {
    list.append("A");
    list.append("B");
    expect(list.pop()).toBe("A");
    expect(list.toString()).toBe("( B ) -> null");
  });
});

describe("метод at(index)", () => {
  beforeEach(() => {
    list = linkedList();

    list.append("ZERO");
    list.append("FIRST");
    list.append("SECOND");
  });

  test("возвращает значение по заданному индексу", () => {
    expect(list.at(0)).toBe("ZERO");
    expect(list.at(2)).toBe("SECOND");
  });

  test("возвращает undefined, если индекс вне range", () => {
    expect(list.at(-1)).toBeUndefined();
    expect(list.at(10)).toBeUndefined();
  });
});

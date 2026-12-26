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
    list.prepend("START");
    expect(list.toString()).toBe("( START ) -> null");
  });
  test("метод prepend добавляет в начало списка", () => {
    list.prepend();
    expect(list.toString()).toBe("( null ) -> null");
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

describe("метод head() и метод tail()", () => {
  beforeEach(() => {
    list = linkedList();
    list.append("BODY");
    list.append("TAIL");
    list.prepend("HEAD");
  });

  test("возвращает значение head-нода", () => {
    expect(list.head()).toBe("HEAD");
  });

  test("возвращает значение последнего нода в списке", () => {
    expect(list.tail()).toBe("TAIL");
  });
});

describe("метод contains(value)", () => {
  beforeEach(() => {
    list = linkedList();
    list.prepend("HEAD");
    list.append("BODYPART_1");
    list.append("BODYPART_2");
    list.append("TAIL");
  });

  test("возвращает true, если нод содержит искомое значение, и false в противном случае", () => {
    expect(list.contains("BODYPART_1")).toBe(true);
    expect(list.contains("BODYPART_2")).toBe(true);
    expect(list.contains("BODYPART_3")).toBe(false);
  });
});

describe("метод findIndex(value)", () => {
  beforeEach(() => {
    list = linkedList();
    list.prepend("INDEX 0");
    list.append("INDEX 1");
    list.append("DOUBLE");
    list.append("DOUBLE");
    list.append("INDEX 4");
  });

  test("принимает значение и возвращает первого индекс нода с этим значением", () => {
    expect(list.findIndex("INDEX 1")).toBe(1);
    expect(list.findIndex("DOUBLE")).toBe(2);
  });

  test("если значения нет в списке, возвращает -1", () => {
    expect(list.findIndex("INDEX")).toBe(-1);
  });
});

describe("метод toString()", () => {
  beforeEach(() => {
    list = linkedList();
    list.prepend("INDEX 0");
    list.append("INDEX 1");
    list.append("INDEX 2");
    list.append("INDEX 3");
    list.append("INDEX 4");
  });

  test("выводит весь список в консоли через раздетилель ->", () => {
    expect(list.toString()).toBe(
      "( INDEX 0 ) -> ( INDEX 1 ) -> ( INDEX 2 ) -> ( INDEX 3 ) -> ( INDEX 4 ) -> null",
    );
  });
});

describe("метод insertAt()", () => {
  beforeEach(() => {
    list = linkedList();
    list.append("OLD NODE");
  });

  test("добавляет несколько нодов на индекс 0 в непустой список", () => {
    list.insertAt(0, "X", "Y", "Z");
    expect(list.toString()).toBe(
      "( X ) -> ( Y ) -> ( Z ) -> ( OLD NODE ) -> null",
    );
  });

  test("добавляет один нод на индекс 0 в пустой список", () => {
    list = linkedList();
    list.insertAt(0, "X");
    expect(list.toString()).toBe("( X ) -> null");
  });

  test("добавляет два нода на индекс 0 в пустой список", () => {
    list = linkedList();
    list.insertAt(0, "X", "Y");
    expect(list.toString()).toBe("( X ) -> ( Y ) -> null");
  });

  test("добавляет несколько нодов на индекс 0 в пустой список", () => {
    list = linkedList();
    list.insertAt(0, "X", "Y", "Z");
    expect(list.toString()).toBe("( X ) -> ( Y ) -> ( Z ) -> null");
  });

  test("ничего не добавляет на индекс 0 при отсутствии value в пустой список", () => {
    list = linkedList();
    list.insertAt(0);
    expect(list.toString()).toBe("");
  });

  test("ничего не добавляет на индекс 1 при отсутствии value в непустой список", () => {
    list.insertAt(1);
    expect(list.toString()).toBe("( OLD NODE ) -> null");
  });

  test("добавляет несколько нодов на индекс 1 в непустой список", () => {
    list.insertAt(1, "NEW NODE", "NEW NODE");
    expect(list.toString()).toBe(
      "( OLD NODE ) -> ( NEW NODE ) -> ( NEW NODE ) -> null",
    );
  });

  test("добавляет несколько нодов между нодами в непустом списке", () => {
    list.append("OLD NODE");
    list.insertAt(1, "NEW NODE", "NEW NODE");
    expect(list.toString()).toBe(
      "( OLD NODE ) -> ( NEW NODE ) -> ( NEW NODE ) -> ( OLD NODE ) -> null",
    );
  });

  describe("обработка ошибок метода insertAt()", () => {
    test("вбрасывает RangeError при добавлении на индекс меньше 0", () => {
      expect(() => list.insertAt(-1, "NEW NODE")).toThrow(RangeError);
    });
    test("вбрасывает RangeError при добавлении на индекс больше размера списка", () => {
      expect(() => list.insertAt(2, "NEW NODE")).toThrow(RangeError);
    });
  });
});

describe("метод removeAt()", () => {
  beforeEach(() => {
    list = linkedList();
    list.prepend("INDEX 0");
    list.append("INDEX 1");
    list.append("INDEX 2");
  });

  test("удаляет элемент по индексу 1", () => {
    list.removeAt(1);
    expect(list.toString()).toBe("( INDEX 0 ) -> ( INDEX 2 ) -> null");
  });

  describe("обработка ошибок метода insertAt()", () => {
    test("вбрасывает RangeError при удалении элемента по индексу меньше 0", () => {
      expect(() => list.removeAt(-1)).toThrow(RangeError);
    });
    test("вбрасывает RangeError при удалении элемента по индексу, который больше или равен размеру списка", () => {
      expect(() => list.removeAt(list.size())).toThrow(RangeError);
    });
  });
});

import createNode from "./createNode.js";

function linkedList() {
  let headNode = null;

  function append(value) {
    if (headNode === null) {
      headNode = createNode(value);
    } else {
      let current = headNode;
      while (current.nextNode !== null) {
        current = current.nextNode;
      }
      current.nextNode = createNode(value);
    }
  }

  function prepend(value) {
    headNode = createNode(value, headNode);
  }

  function size() {
    let size = 0;
    let current = headNode;
    while (current !== null) {
      size++;
      current = current.nextNode;
    }
    return size;
  }

  function head() {
    if (headNode === null) {
      return undefined;
    }
    return headNode.value;
  }

  function tail() {
    if (headNode === null) {
      return undefined;
    } else {
      let current = headNode;
      while (current.nextNode !== null) {
        current = current.nextNode;
      }
      return current.value;
    }
  }

  function at(index) {
    if (index < 0) {
      return undefined;
    }
    const listSize = size();
    let current = headNode;
    for (let i = 0; i < listSize; i++) {
      if (i === index) {
        break;
      }
      current = current.nextNode;
    }
    if (current === null) {
      return undefined;
    }
    return current.value;
  }

  function pop() {
    if (headNode === null) {
      return undefined;
    }

    let capturedValue = head();
    headNode = headNode.nextNode;
    return capturedValue;
  }

  function contains(value) {
    let current = headNode;
    while (current !== null) {
      if (current.value !== value) {
        current = current.nextNode;
      }
      return true;
    }
    return false;
  }

  function findIndex(value) {
    let current = headNode;
    let index = 0;
    while (current !== null) {
      if (current.value === value) {
        return index;
      }
      index++;
      current = current.nextNode;
    }
    return -1;
  }

  function toString() {
    let current = headNode;
    if (headNode === null) return "";
    const listData = [];
    while (current !== null) {
      listData.push(`( ${current.value} )`);
      current = current.nextNode;
    }
    listData.push(`null`);
    return listData.join(" -> ");
  }

  function insertAt(index, ...values) {
    const listSize = size();

    if (index < 0 || index > listSize) {
      throw new RangeError("Индекс за пределами допустимого диапазона");
    }

    let previous = null;
    let current = headNode;

    for (let i = 0; i < listSize; i++) {
      if (i === index) {
        break;
      }
      previous = current;
      current = current.nextNode;
    }

    if (index === 0) {
      for (const value of values.reverse()) {
        headNode = createNode(value, headNode);
      }
    } else {
      for (const value of values) {
        previous.nextNode = createNode(value, current);
        previous = previous.nextNode;
      }
    }
  }

  function removeAt(index) {
    const listSize = size();
    if (index < 0 || index >= listSize) {
      throw new RangeError("Попытка удаления за пределами диапазона");
    }
    if (index === 0) {
      headNode = headNode.nextNode;
      return;
    }

    let previous = headNode;
    let current = headNode.nextNode;

    for (let i = 1; i < listSize; i++) {
      if (index === i) {
        break;
      }
      previous = current;
      current = current.nextNode;

      console.log("loop");
    }

    previous.nextNode = current.nextNode;
  }

  return {
    get headNode() {
      return headNode;
    },
    append,
    prepend,
    size,
    head,
    tail,
    at,
    pop,
    contains,
    findIndex,
    toString,
    insertAt,
    removeAt,
  };
}

export default linkedList;

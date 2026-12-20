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

  /*

  

  function contains(value) {
  }

  function findIndex(value) {
  }

  function toString() {
  }
  */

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
  };
}

const test = linkedList();
test.append("НОЛЬ");
test.append("ОДИН");
test.append("ДВА");
test.append("ТРИ");
console.log(JSON.stringify(test));
// console.log(test.size());
// console.log(test.head());
// console.log(test.tail());
console.log(test.at(-1));
console.log(test.at(0));
console.log(test.at(1));
console.log(test.at(2));
console.log(test.at(3));
console.log(test.at(4));

console.log(test.head());
console.log(test.pop());
console.log(test.head());

// console.log(JSON.stringify(test.headNode));
// console.log(JSON.stringify(test.headNode));

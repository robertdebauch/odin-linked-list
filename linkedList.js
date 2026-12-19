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

  /*
  function at(index) {
  }

  function pop() {
  }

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
  };
}

const test = linkedList();
console.log(JSON.stringify(test));
test.prepend("New");
console.log(JSON.stringify(test));
test.prepend("Newest");
console.log(JSON.stringify(test));
test.append("A");
console.log(JSON.stringify(test));
test.prepend("Headmaster");
console.log(JSON.stringify(test));
console.log(JSON.stringify(test.size()));
console.log(JSON.stringify(test.head()));
console.log(test.size());
console.log(test.head());
console.log(JSON.stringify(test.tail()));
console.log(test.tail());

// console.log(JSON.stringify(test.headNode));
// console.log(JSON.stringify(test.headNode));

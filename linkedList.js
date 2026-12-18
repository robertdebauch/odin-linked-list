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

  /*
  function prepend(value) {}

  function size() {
  }

  function head() {}

  function tail() {
  }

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
  };
}

const test = linkedList();
console.log(JSON.stringify(test));
test.append("A");
console.log(JSON.stringify(test));
test.append("B");
console.log(JSON.stringify(test));
test.append("C");
console.log(JSON.stringify(test));
test.append("D");
console.log(JSON.stringify(test));
// console.log(Object.keys(test));
// console.log(JSON.stringify(test.headNode));
// console.log(JSON.stringify(test.headNode));

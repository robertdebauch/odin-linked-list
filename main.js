import linkedList from "./linkedList.js";

const test = linkedList();
test.append("НОЛЬ");
test.append("ОДИН");
test.append("ДВА");
test.append("ТРИ");
test.append("ЧЕТЫРЕ");
console.log(JSON.stringify(test));
// console.log(test.size());
// console.log(test.head());
// console.log(test.tail());
// console.log(test.at(-1));
// console.log(test.at(0));
// console.log(test.at(1));
// console.log(test.at(2));
// console.log(test.at(3));
// console.log(test.at(4));

// console.log(test.head());
// console.log(test.pop());
// console.log(test.head());
console.log(test.findIndex("НОЛЬ"));
console.log(test.toString());
// console.log(JSON.stringify(test.headNode));
// console.log(JSON.stringify(test.headNode));

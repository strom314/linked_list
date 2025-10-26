class LinkedList {
  firstNode = null;
  append(value) {
    let node = this.firstNode;

    if (node === null) {
      this.firstNode = new Node(value);
      return;
    }

    while (node !== null) {
      if (node.nextNode === null) {
        node.nextNode = new Node(value);
        return;
      }
      console.log("cc");

      node = node.nextNode;
    }
  }
  toString() {
    let output = "";
    let node = this.firstNode;
    if (node === null) {
      return "empty";
    }

    while (node !== null) {
      output += `(${node.value}) -> `;
      node = node.nextNode;
    }
    return output;
  }
}

class Node {
  nextNode;
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

const list = new LinkedList();
list.append("ahoj");
list.append("ako");
list.append("sa");
list.append("mas");

console.log(list.toString());

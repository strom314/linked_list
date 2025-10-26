class LinkedList {
  firstNode = null;

  contains(value) {
    let node = this.firstNode;
    while (node != null) {
      if (node.value === value) {
        return true;
      }
      node = node.nextNode;
    }
    return false;
  }

  pop() {
    let node = this.firstNode;
    if (node === null) {
      return;
    }
    while (node.nextNode !== null) {
      if (node.nextNode.nextNode === null) {
        node.nextNode = null;
        return;
      }
      node = node.nextNode;
    }
  }
  at(index) {
    let node = this.firstNode;
    if (node === null) {
      return null;
    }
    let c = 1;
    while (node !== null) {
      if (c === index) {
        return node.value;
      }
      node = node.nextNode;
      c++;
    }
  }
  get size() {
    let size = 0;
    if (this.firstNode === null) {
      return 0;
    }
    let node = this.firstNode;
    while (node !== null) {
      size++;
      node = node.nextNode;
    }
    return size;
  }
  get head() {
    if (this.firstNode === null) {
      return null;
    }
    return this.firstNode.value;
  }
  get tail() {
    let node = this.firstNode;
    if (this.firstNode === null) {
      return null;
    }
    while (node !== null) {
      if (node.nextNode === null) {
        return node.value;
      }
      node = node.nextNode;
    }
  }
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
  prepend(value) {
    if (this.firstNode === null) {
      this.firstNode = new Node(value);
      return;
    }
    let newNode = new Node(value);
    newNode.nextNode = this.firstNode;
    this.firstNode = newNode;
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
list.prepend("pes");

console.log(list.toString());

list.pop();
console.log(list.toString());
console.log(list.contains("pes"));
console.log(list.contains("noha"));

class Node {
  constructor(data = null) {
    this.data = data;
    this.next = null;
  }
}

export default class LinkedList {
  constructor(head = null) {
    this.head = head;
  }

  size() {
    let count = 0;
    let node = this.head;
    while (node) {
      count++;
      node = node.next;
    }
    return count;
  }

  clear() {
    this.head = null;
  }

  tail() {
    let lastNode = this.head;
    if (lastNode) {
      while (lastNode.next) {
        lastNode = lastNode.next;
      }
      return lastNode;
    } else return null;
  }

  getHead() {
    return this.head;
  }

  append(value) {
    let lastNode = this.tail();
    let newNode = new Node(value);
    if (!lastNode) {
      this.head = newNode;
    } else {
      lastNode.next = newNode;
    }
  }

  prepend(value) {
    let newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  at(index) {
    if (index < 0) return null;
    let currentNode = this.head;
    for (let i = 0; i < index; i++) {
      currentNode = currentNode.next;
      if (!currentNode) return null;
    }
    return currentNode;
  }

  insertAt(value, index) {
    const size = this.size();
    if (index < 0 || index > size) return null;
    else if (index === 0) {
      this.prepend(value);
      return true;
    } else if (index === size) {
      this.append(value);
      return true;
    }
    const newNode = new Node(value);
    const prevNode = this.at(index - 1);
    newNode.next = prevNode.next;
    prevNode.next = newNode;
    return true;
  }

  removeAt(index) {
    const highestIndex = this.size() - 1;
    if (index < 0 || index > highestIndex) return null;
    if (index === 0) {
      this.head = this.head.next;
      return true;
    }
    if (index === highestIndex) {
      this.pop();
      return true;
    }
    const prevNode = this.at(index - 1);
    const removedNode = prevNode.next;
    prevNode.next = removedNode.next;
    return true;
  }

  pop() {
    let size = this.size();
    if (size === 1) {
      this.head = null;
    } else if (size === 0) {
      return;
    } else {
      let indexPrev = size - 2;
      let prevNode = this.at(indexPrev);
      prevNode.next = null;
    }
  }

  contains(value) {
    let currentNode = this.head;
    while (currentNode) {
      if (currentNode.data === value) {
        return true;
      }
      currentNode = currentNode.next;
    }
    return false;
  }

  find(value) {
    let currentNode = this.head;
    let index = 0;
    while (currentNode) {
      if (currentNode.data === value) {
        return index;
      }
      currentNode = currentNode.next;
      index++;
    }
    return null;
  }

  toString() {
    let current = this.head;
    let parts = [];
    while (current) {
      parts.push(`(${current.data})`);
      current = current.next;
    }
    parts.push("null");
    return parts.join(" -> ");
  }
}

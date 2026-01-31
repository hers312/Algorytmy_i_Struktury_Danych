class Node {
  constructor(key) {
    this.key = key;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  add(key) {
    // Jeśli drzewo jest puste -> nowy korzeń
    if (this.root === null) {
      this.root = new Node(key);
      return true;
    }

    let node = this.root;

    while (node !== null) {
      if (key === node.key) {
        // klucz już istnieje
        return false;
      } else if (key < node.key) {
        // idziemy w lewo
        if (node.left === null) {
          node.left = new Node(key);
          return true;
        }
        node = node.left;
      } else {
        // idziemy w prawo
        if (node.right === null) {
          node.right = new Node(key);
          return true;
        }
        node = node.right;
      }
    }

    return true;
  }

  contains(key) {
    let node = this.root;
    while (node != null)
      if (key == node.key) return true;
      else if (key < node.key) node = node.left;
      else node = node.right;
    return false;
  }
}
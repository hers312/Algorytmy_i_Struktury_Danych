class LinkedList {
	constructor() {
		this.first = null
	}
	AddFirst(data) {
		this.first = {
			data: data,
			next: this.first
		}
	}
	RemoveFirst() {
		let oldNode = this.first
		if(oldNode == null)
			return undefined
		this.first = oldNode.next
		return oldNode.data
	}
	AddLast(data) {
		const newNode = { data: data, next: null }

		// jeśli lista pusta
		if (this.first == null) {
			this.first = newNode
			return
		}

		// przejście do ostatniego elementu
		let current = this.first
		while (current.next != null) {
			current = current.next
		}

		// dopięcie na końcu
		current.next = newNode
	}
}
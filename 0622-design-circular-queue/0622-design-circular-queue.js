var MyCircularQueue = function(k) {
    this.queue = new Array(k);
    this.size = k;
    this.front = 0;
    this.count = 0;
};

MyCircularQueue.prototype.enQueue = function(value) {
    if (this.isFull()) return false;

    const rear = (this.front + this.count) % this.size;
    this.queue[rear] = value;
    this.count++;

    return true;
};

MyCircularQueue.prototype.deQueue = function() {
    if (this.isEmpty()) return false;

    this.front = (this.front + 1) % this.size;
    this.count--;

    return true;
};

MyCircularQueue.prototype.Front = function() {
    return this.isEmpty() ? -1 : this.queue[this.front];
};

MyCircularQueue.prototype.Rear = function() {
    if (this.isEmpty()) return -1;

    const rear = (this.front + this.count - 1) % this.size;
    return this.queue[rear];
};

MyCircularQueue.prototype.isEmpty = function() {
    return this.count === 0;
};

MyCircularQueue.prototype.isFull = function() {
    return this.count === this.size;
};
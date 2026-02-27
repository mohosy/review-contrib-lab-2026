export class RingQueue {
  constructor(size = 8) {
    this.buf = Array(size).fill(null);
    this.head = 0;
    this.tail = 0;
    this.length = 0;
  }

  push(v) {
    if (this.length === this.buf.length) return false;
    this.buf[this.tail] = v;
    this.tail = (this.tail + 1) % this.buf.length;
    this.length += 1;
    return true;
  }

  pop() {
    if (!this.length) return undefined;
    const v = this.buf[this.head];
    this.buf[this.head] = null;
    this.head = (this.head + 1) % this.buf.length;
    this.length -= 1;
    return v;
  }
}

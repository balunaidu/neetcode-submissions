class MinStack {
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    arr = []
    push(val) {
        this.arr.push(val);
    }

    /**
     * @return {void}
     */
    pop() {
        this.arr.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.arr[this.arr.length-1];
    }

    /**
     * @return {number}
     */
    getMin() {
        let minVal = Infinity;
        for(let i =0; i < this.arr.length;i++){
            minVal = Math.min(this.arr[i], minVal)
        }
        return minVal
    }
}

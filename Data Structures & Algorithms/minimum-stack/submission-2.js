class MinStack {

    arr = []
    minStack = [];
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.arr.push(val);
        if(this.minStack.length === 0 ){
            this.minStack.push(val);
        }else{
            if(this.getMin() >= val){
            this.minStack.push(val);
            }
        }
    }

    /**
     * @return {void}
     */
    pop() {
        if(this.getMin() === this.top()){this.minStack.pop()}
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
        return this.minStack[this.minStack.length-1]
    }
}

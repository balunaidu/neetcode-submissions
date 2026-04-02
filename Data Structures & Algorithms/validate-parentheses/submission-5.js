class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const mokeMap = {
            "{" : "}",
            "[" : "]",
            "(" : ")"
        }
        const stack = [];
        for(let x of s){
            if(mokeMap[x]){
                stack.push(mokeMap[x]);
            }else{
                if(stack[stack.length -1] === x){
                    stack.pop();
                }else {
                    return false;
                }
            }
        }
        return stack.length === 0;
    }
}

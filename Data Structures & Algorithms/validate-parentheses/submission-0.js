class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const sampleBrakets = {
            '{':'}',
            '[':']',
            '(':')'
        }
        const stack = [];
        for(let i=0;i<s.length;i++){
            if(sampleBrakets[s[i]]){
                stack.push(sampleBrakets[s[i]])
            }else if(stack[stack.length-1] === s[i]){
            stack.pop();
            }else if(stack[stack.length-1] !== s[i]){
                return false;
            }
        }
        return stack.length === 0;
    }
}

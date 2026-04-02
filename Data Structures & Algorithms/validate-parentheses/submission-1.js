class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const bracketPairs = {
            '{':'}',
            '[':']',
            '(':')'
        }
        const stack = [];
        for(let i=0;i<s.length;i++){
            if(bracketPairs[s[i]]){
                stack.push(bracketPairs[s[i]])
            }else if(stack[stack.length-1] === s[i]){
            stack.pop();
            }else{
                return false;
            }
        }
        return stack.length === 0;
    }
}

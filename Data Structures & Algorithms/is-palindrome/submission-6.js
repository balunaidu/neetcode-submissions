class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isAlphaNumeric(str){
       return /^[a-z0-9]$/i.test(str)
    }
    isPalindrome(s) {
        let newS = '';
        if(s.trim()=='' || s.trim().length===1) return true;
        for(let i=0; i<s.length;i++){
            console.log(this.isAlphaNumeric(s[i]), s[i])
            if(this.isAlphaNumeric(s[i])){
                newS += s[i]
            }
        }
        const len = newS.length-1;
        let left = 0;
        let right = newS.length-1;       
        for(let i =0;i<len;i++){
            if(left >= right){
                return true;
            }
            console.log(newS[left],newS[right])
                if(newS[left].toLocaleLowerCase() === newS[right].toLocaleLowerCase()){
                left++;
                right--;
                }else{
                    return false;
                }
        }
        return true;
    }
}

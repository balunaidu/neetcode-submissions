class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isAlphaNumeric(char) {
    const code = char.charCodeAt(0);
    return (code >= 48 && code <= 57) || // numeric (0-9)
           (code >= 65 && code <= 90) || // upper alpha (A-Z)
           (code >= 97 && code <= 122);  // lower alpha (a-z)
}
    isPalindrome(s) {
        const trimmed = s.trim();
        if(trimmed=='' || trimmed.length===1) return true;
        let left = 0;
        let right = s.length-1;     
            while(left < right){
                console.log(s[left].toLocaleLowerCase() , s[right].toLocaleLowerCase())
            if(!this.isAlphaNumeric(s[left])){
                left++;
            }else if(!this.isAlphaNumeric(s[right])){
                right--;
            }else if(s[left].toLocaleLowerCase() === s[right].toLocaleLowerCase()){
                left++;
                right--;
                }else{
                    return false;
                }
        }
        return true;
    }
}

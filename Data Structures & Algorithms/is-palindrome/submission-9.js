class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isAlphaNumaric(str){
        return (str.toLowerCase() >='a' && str.toLowerCase()<= 'z') || (str >='0' && str <= '9')
    }
    isPalindrome(s) {
        let left = 0;
        let right = s.length-1;
      while(left < right){
        while((left < right) && !this.isAlphaNumaric(s[left])) {
            left++;
        }
        while((left < right) && !this.isAlphaNumaric(s[right])){
            right--;
        }
        if(s[left].toLowerCase() != s[right].toLowerCase()){
            return false;
        }
        left++;
        right--;
      }
      return true;
    }
}

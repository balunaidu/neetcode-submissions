class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let windowMap = new Map();
        let maxWindowSize = 0;
        let i = 0,j=0;
        for(let x= 0; x<s.length;x++){
                if(windowMap.has(s[x])){
                    while(windowMap.has(s[x])){
                        windowMap.delete(s[i])
                        i +=1;
                    };
                        windowMap.set(s[x], 1)
                }else{
                    windowMap.set(s[x], 1);
                    console.log(windowMap)
                    maxWindowSize =Math.max(windowMap.size, maxWindowSize); 
                    j++;
                }
        }
        return maxWindowSize;
    }
}

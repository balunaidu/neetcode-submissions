class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let windowSet = new Set();
        let maxWindowSize = 0;
        let i = 0;
        for(let x= 0; x<s.length;x++){
                if(windowSet.has(s[x])){
                    while(windowSet.has(s[x])){
                        windowSet.delete(s[i])
                        i +=1;
                    };
                        windowSet.add(s[x])
                }else{
                    windowSet.add(s[x]);
                    console.log(windowSet)
                    maxWindowSize =Math.max(windowSet.size, maxWindowSize); 
                }
        }
        return maxWindowSize;
    }
}

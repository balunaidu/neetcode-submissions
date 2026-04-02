class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const setSeq = new Set(nums);
        let max = 0;

        for(let val of setSeq){
            if(!setSeq.has(val-1)) {
                let len = 1;
                let startSeq = val;
                while(setSeq.has(startSeq + 1)){
                    len += 1;
                    startSeq = startSeq + 1;
                }
                if(len > max){
                    max = len;
                }
            }
        }

        return max;
    }
}

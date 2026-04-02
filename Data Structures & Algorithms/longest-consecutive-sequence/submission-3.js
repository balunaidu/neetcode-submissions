class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const setSeq = new Set(nums);
        const sequvanceMap = {};
        for(let val of setSeq){
            if(!setSeq.has(val-1)) {
                sequvanceMap[val] = 1;
                let startSeq = val;
                while(setSeq.has(startSeq + 1)){
                    sequvanceMap[val] += 1;
                    startSeq = startSeq + 1;
                }
            }
        }
        let max = 0;
        for(let key in sequvanceMap){
            if(sequvanceMap[key] > max){
                max = sequvanceMap[key];
            }
        }

        return max;
    }
}

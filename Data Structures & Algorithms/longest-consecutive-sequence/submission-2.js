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
                sequvanceMap[val] = [val];
                let startseq = val;
                while(setSeq.has(startseq+1)){
                    sequvanceMap[val].push(startseq+1);
                    startseq = startseq+1;
                }
            }
        }
        let max = 0;
        for(let key in sequvanceMap){
            if(sequvanceMap[key].length > max){
                max = sequvanceMap[key].length;
            }
        }

        return max;
    }
}

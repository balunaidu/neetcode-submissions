class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    repCountMap(nums) {
        const repCount = {};
        for(let x of nums){
            repCount[x] = (repCount[x] || 0) + 1
        }

        return repCount;
    }
    topKFrequent(nums, k) {
        //first find rep count map fo each element
        const repCount = this.repCountMap(nums)
        // second intitialize the frequvancy table or array length should be grater then 1 from nums.length
        // Because here we consider each array element as one frequvancy so for full length we should do nums.length + 1;

        const freqArr = Array.from({length: nums.length + 1}, ()=> []);

        // next we need to add each lement in arrays of array in based on it rep count let say num '3' apear 2 times in the index 2 we need to push 3;
        for(let x in repCount){
            freqArr[repCount[x]].push(Number(x));
        }

        // next from last frequancy what are all number we have we need to add them untill length is k;

        const result = [];
        for(let i = freqArr.length -1; i > 0; i--) {
            for(let x of freqArr[i]){
                result.push(x)
                if(result.length === k){
                    return result;
                }
            }
        }
    }
}

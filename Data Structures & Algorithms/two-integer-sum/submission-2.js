class Solution {
    /**
     * @param {number[]} nums
     * @p,≤,,aram {number} target
     *≤ @return {number[]}
     */
    twoSum(nums, target) {
        const reminingObj = new Map();
        reminingObj.set(nums[0], '0')
        for(let i=1;i<nums.length; i++){
            if(!reminingObj.get(target - nums[i])){
                reminingObj.set(nums[i], i)
            } else if(reminingObj.get(target-nums[i])) {
                return [Number(reminingObj.get(target-nums[i])), i]
            }
        }
        return []
    }
}

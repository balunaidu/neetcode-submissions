class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map1 = {};
        for(let i = 0; i< nums.length; i++) {
            if(map1[nums[i]]){
                return [map1[nums[i]].index, i];
            } else {
                map1[target-nums[i]] = {index: i}
            }
        }
    }
}

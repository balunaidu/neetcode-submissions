class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map();
        for(let i =0; i< nums.length; i++){
            const calc = target - nums[i];
            if(map.has(calc)){
                return [map.get(calc), i]
            }else {
                map.set(nums[i], i);
            }
        }
        return null;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let reminingObj = {};
        for(let i = 0; i < nums.length;i++){
            if(i==0){
                reminingObj = {[nums[i]]:{[nums[i]]: target - nums[i], index: i}};
            }else if(reminingObj[target-nums[i]]){
                console.log(reminingObj)
                return [reminingObj[target-nums[i]].index , i]
            }else {
                reminingObj[nums[i]] = {[nums[i]]: target - nums[i], index: i};
            }
        }

    }
}

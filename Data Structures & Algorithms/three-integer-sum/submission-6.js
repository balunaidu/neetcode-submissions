class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const len = nums.length;
        nums.sort((a,b)=> a-b);
        const outputArray = []
        for(let i=0; i < len; i++){
            let left = i+1;
            let right = len-1;
            const target = 0- (nums[i]);

            if(i>0&&nums[i] === nums[i-1]){
                continue;
            }
            while(left < right){
                const twosum = nums[left] + nums[right];
                if(twosum === target){
                    outputArray.push([nums[i],nums[left],nums[right]]);
                    right--;
                    while(nums[right] == nums[right +1]){
                        right--
                    }
                }else if(twosum > target){
                    right--;
                }else if(twosum < target){
                    left++;
                }
            }
        }
        return outputArray;
    }
}

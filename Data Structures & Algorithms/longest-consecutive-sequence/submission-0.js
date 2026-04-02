class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const uniqueArr = new Set(nums)
        let longestConsecutiveArr = [];
        for(let num of uniqueArr){
            if(!uniqueArr.has(num-1)){
               let currentNum = num;
               const localSequvanceArr = [currentNum];
               while(uniqueArr.has(currentNum+1)){
                localSequvanceArr.push(currentNum+1)
                currentNum = currentNum+1;
               }
               if(localSequvanceArr.length>longestConsecutiveArr.length){
                longestConsecutiveArr = localSequvanceArr;
               }
            }
        }
        return longestConsecutiveArr.length;
    }
}

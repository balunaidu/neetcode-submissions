class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const uniqueArr = new Set(nums)
        let longestConsecutiveArrLength = 0;
        for(let num of uniqueArr){
            if(!uniqueArr.has(num-1)){
               let currentNum = 1;
               while(uniqueArr.has(num+currentNum)){
                currentNum = currentNum+1;
               }
               if(currentNum>longestConsecutiveArrLength){
                longestConsecutiveArrLength = currentNum;
               }
            }
        }
        return longestConsecutiveArrLength;
    }
}

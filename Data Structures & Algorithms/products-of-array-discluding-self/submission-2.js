class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const leftArr = []
        const rightArr = []
        //left array creation
        for(let i=0;i<nums.length;i++){
          if(i===0){
            leftArr.push(1);
          }else{
            // last item * previous item in array
            leftArr.push((leftArr[i-1]*nums[i-1]))
          }
        }

        //right array creation
        for(let i=nums.length-1;i>=0;i--){
          if(i===nums.length-1){
            rightArr[i]=1;
          }else{
            //last right item * current i
            rightArr[i] = ((rightArr[i+1]*nums[i+1]))
          }
        }
        // multiplying two arrays
        leftArr.forEach((res,i)=>{
            leftArr[i] = (res*rightArr[i])
        })
        return leftArr;
    }
}

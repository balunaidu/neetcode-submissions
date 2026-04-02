class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let mostwater = 0;
        let l = 0;
        let r = heights.length-1;
        while(l<r){
            const min = Math.min(heights[l], heights[r]);
            mostwater = Math.max(mostwater, min * (r-l));
            if(heights[l] === min){
                l++;
            }else {
                r--;
            }
        }
        return mostwater;
    }
}

class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let max = 0;
        let l = 0;
        let r = l+1;
        while(r !== prices.length){
            const profit = prices[r] - prices[l];
            max = Math.max(profit, max);
            if(prices[r]<= prices[l]){
                l = r;
            }
            r++;
        }
        return max;
    }
}

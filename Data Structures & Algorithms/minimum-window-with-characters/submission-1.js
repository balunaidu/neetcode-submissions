class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if(s === '') return '';
        const countT = {}
        for(let x of t){
            countT[x] = (countT[x]||0) + 1;
        }
        const window = {};
        let len = Infinity;
        let resultRange = [-1,-1];
        const need = Object.keys(countT).length;
        let have = 0;
        let l = 0;

        for(let r=0; r < s.length;r++){
            window[s[r]] = (window[s[r]] || 0) + 1;
            if(window[s[r]] === countT[s[r]]){
                have++;
            }

            while(have === need){
                const tempLen = r-l + 1;
                if(tempLen < len){
                    len = tempLen;
                    resultRange = [l,r];
                }
                window[s[l]]--;
                if(window[s[l]] < countT[s[l]]) {
                    have--;
                }
                l++; 
            } 
        }
        return len === Infinity ? '' : s.slice(resultRange[0], resultRange[1]+1);
    }
}

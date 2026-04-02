class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let finalStr = '';

        for(let x of strs) {
            finalStr += x.length + '#' + x;
        }

        return finalStr;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        //to decode string we need to find separator first means from i - j where is separator
        //present before that is len of the next chars .
        // once we find that adjust i and j based on length and current position
        // like i will be j+1 because next substring will start from nrxt to separator
        // and then j will be current i + length we find earlier
        // now we can find the string;
        // now we can adjust i to j because now starting point would be where it is completed;
        let i = 0;
        const finalStrs = [];

        while(i<str.length){
            let j=i;
            while(str[j] !== '#'){
                j++; // increement j until we fount separator
            }
            const len = parseInt(str.substring(i,j)); // main here converting to number
            i=j+1;
            j=i+len;
            finalStrs.push(str.substring(i,j));
            i = j;
        }
        return finalStrs;
    }
}

class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const result = new Map(); 
        for (let s of strs) {
            const count = []
            for (let i = 0; i < 26; i++) {
                count[i] = 0; 
            }
            for (let c of s) {
                count[c.charCodeAt(0) - "a".charCodeAt(0)] += 1; 
            }
            const key = count.join(",");
            if (!result.has(key)) {
                result.set(key, []); 
            }
            result.get(key).push(s); 
        }
        return [...result.values()]; 
    }
}

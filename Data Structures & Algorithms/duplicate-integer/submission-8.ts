class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const check = new Set()
        for (const i of nums) {
            if (check.has(i)) {
                return true
            }
            check.add(i)
        }
        return false
    }
}

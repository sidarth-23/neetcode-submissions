class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false
        }

        const dump = new Map<string, number>

        for (let i = 0; i < s.length; i++) {
            const increment = (dump.get(s[i]) ?? 0) + 1

            if (increment === 0) {
                dump.delete(s[i])
            } else {
                dump.set(s[i], increment)
            }

            const decrement = (dump.get(t[i]) ?? 0) - 1

            if (decrement === 0) {
                dump.delete(t[i])
            } else {
                dump.set(t[i], decrement)
            }

        }

        return dump.size === 0
    }
}

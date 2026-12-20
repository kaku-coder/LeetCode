class Solution:
    def countDigits(self, num: int) -> int:
        count= 0
        replica = num
        while replica>0:
            lastdigit = replica %10
            if num % lastdigit ==0:
                count+=1
            else:
                pass
            replica = replica//10
        return count
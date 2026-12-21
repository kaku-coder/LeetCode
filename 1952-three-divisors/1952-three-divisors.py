class Solution:
    def isThree(self, n: int) -> bool:
        if n<0:
            return False
        count = 0
        for i in range(1,n+1):
            if n%i == 0:
                count+=1
            else:
                pass
        return count ==3
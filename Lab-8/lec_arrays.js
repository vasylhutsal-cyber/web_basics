console.log("\n=== ЛЕКЦІЯ ARRAYS ===");

function maxSubArray(arr) {
    var maxSum = arr[0];
    var currentSum = arr[0];
    var start = 0, end = 0, tempStart = 0;

    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > currentSum + arr[i]) {
            currentSum = arr[i];
            tempStart = i;
        } else {
            currentSum += arr[i];
        }

        if (currentSum > maxSum) {
            maxSum = currentSum;
            start = tempStart;
            end = i;
        }
    }
    return { subarray: arr.slice(start, end + 1), maxSum: maxSum };
}
console.log("1. Макс. підмасив:", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

function addLongNumbers(num1, num2) {
    var i = num1.length - 1;
    var j = num2.length - 1;
    var carry = 0;
    var result = "";

    while (i >= 0 || j >= 0 || carry > 0) {
        var digit1 = i >= 0 ? Number(num1[i]) : 0;
        var digit2 = j >= 0 ? Number(num2[j]) : 0;
        var sum = digit1 + digit2 + carry;

        result = (sum % 10) + result;
        carry = Math.floor(sum / 10);
        i--;
        j--;
    }
    return result;
}
console.log("2. Сума довгих чисел:", addLongNumbers("987654321987654321987654321", "123456789123456789123456789"));

function arrayDiff(arr1, arr2) {
    var counts = {};
    for (var i = 0; i < arr2.length; i++) {
        var key = String(arr2[i]);
        counts[key] = (counts[key] || 0) + 1;
    }

    var result = [];
    for (var j = 0; j < arr1.length; j++) {
        var itemKey = String(arr1[j]);
        if (counts[itemKey] > 0) {
            counts[itemKey]--;
        } else {
            result.push(arr1[j]);
        }
    }
    return result;
}
console.log("3. Різниця масивів:", arrayDiff([1, 2, 2, 2, 3, 4], [2, 2, 4]));
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Problem from '../models/Problem.js';
import { pathToFileURL } from 'url';

dotenv.config();

export const sampleProblems = [
  {
    title: '67 - Magical Number',
    description: 'Soham believes that the number 67 has mysterious powers. He claims that if you take any positive integer n, multiply it by 67, and then find the sum of digits of the result, you unlock the secret of the universe (or at least pass this test case).\n\nGiven a positive integer n, print the sum of digits of (n * 67).\n\nSoham swears this problem will make you mass in competitive programming. Trust him.\n\nInput format:\n- A single positive integer n\n\nOutput format:\n- A single integer (sum of digits of n * 67)',
    difficulty: 'Easy',
    category: 'Math',
    tags: ['Math', 'Soham Special'],
    constraints: '1 <= n <= 10^6',
    examples: [
      { input: '1', output: '13', isExample: true },
      { input: '2', output: '8', isExample: true },
      { input: '5', output: '11', isExample: true }
    ],
    hiddenTestCases: [
      { input: '3', output: '3', isExample: false },
      { input: '100', output: '13', isExample: false },
      { input: '67', output: '25', isExample: false },
      { input: '999', output: '27', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: compute and print the sum of digits of n * 67\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    // TODO: compute and print the sum of digits of n * 67\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();\n\n        // TODO: compute and print the sum of digits of n * 67\n    }\n}\n"
    }
  },
  {
    title: 'Skibidi Brainrot - Tung Tung Sahur\'s Challenge',
    description: 'Tung Tung Sahur is on a mission. Every morning he wakes up and goes "tung tung tung" exactly n times to wake up the entire neighborhood for sahur.\n\nBut here\'s the twist: if n is divisible by 3, he yells "SKIBIDI" instead. If n is divisible by 5, he yells "BRAINROT". If n is divisible by both 3 and 5, he achieves ultimate form and yells "SKIBIDI BRAINROT". Otherwise, he just tungs the number.\n\nGiven a positive integer n, print what Tung Tung Sahur yells.\n\nThis problem was created under the supervision of Tung Tung Sahur himself. No braincells were harmed in the making.\n\nInput format:\n- A single positive integer n\n\nOutput format:\n- "SKIBIDI BRAINROT" if n is divisible by both 3 and 5\n- "SKIBIDI" if n is divisible by 3 only\n- "BRAINROT" if n is divisible by 5 only\n- The number n itself otherwise',
    difficulty: 'Easy',
    category: 'Logic',
    tags: ['Logic', 'Brainrot Special'],
    constraints: '1 <= n <= 10^9',
    examples: [
      { input: '3', output: 'SKIBIDI', isExample: true },
      { input: '5', output: 'BRAINROT', isExample: true },
      { input: '15', output: 'SKIBIDI BRAINROT', isExample: true },
      { input: '7', output: '7', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1', output: '1', isExample: false },
      { input: '9', output: 'SKIBIDI', isExample: false },
      { input: '10', output: 'BRAINROT', isExample: false },
      { input: '30', output: 'SKIBIDI BRAINROT', isExample: false },
      { input: '67', output: '67', isExample: false },
      { input: '45', output: 'SKIBIDI BRAINROT', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: print what Tung Tung Sahur yells for n\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    // TODO: print what Tung Tung Sahur yells for n\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();\n\n        // TODO: print what Tung Tung Sahur yells for n\n    }\n}\n"
    }
  },
  {
    title: 'Two Sum',
    description: 'Given an array of integers and a target, find two numbers that add up to the target and print their 0-based indices.\n\nInput format:\n- First line: space-separated integers (the array)\n- Second line: an integer (the target)\n\nOutput format:\n- Two space-separated indices',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['Array', 'Hash Table'],
    constraints: '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\nExactly one valid answer exists.',
    examples: [
      { input: '2 7 11 15\n9', output: '0 1', isExample: true },
      { input: '3 2 4\n6', output: '1 2', isExample: true }
    ],
    hiddenTestCases: [
      { input: '3 3\n6', output: '0 1', isExample: false },
      { input: '1 5 3 7\n8', output: '0 3', isExample: false },
      { input: '4 2 9 1\n3', output: '1 3', isExample: false }
    ],
    starterCode: {
      python: "nums = list(map(int, input().split()))\ntarget = int(input())\n\n# TODO: print two space-separated indices that add up to target\n",
      cpp: "#include <iostream>\n#include <vector>\n#include <sstream>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    istringstream iss(line);\n    vector<int> nums;\n    int x;\n    while (iss >> x) nums.push_back(x);\n    int target;\n    cin >> target;\n\n    // TODO: print two space-separated indices that add up to target\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] parts = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] nums = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n        int target = Integer.parseInt(sc.nextLine().trim());\n\n        // TODO: print two space-separated indices that add up to target\n    }\n}\n"
    }
  },
  {
    title: 'Reverse String',
    description: 'Read a string from stdin and print it reversed.\n\nInput format:\n- A single line containing a string\n\nOutput format:\n- The reversed string',
    difficulty: 'Easy',
    category: 'Strings',
    tags: ['String', 'Two Pointers'],
    constraints: '1 <= s.length <= 10^5\ns contains printable ASCII characters.',
    examples: [
      { input: 'hello', output: 'olleh', isExample: true },
      { input: 'Hannah', output: 'hannaH', isExample: true }
    ],
    hiddenTestCases: [
      { input: 'a', output: 'a', isExample: false },
      { input: 'abcdef', output: 'fedcba', isExample: false },
      { input: 'racecar', output: 'racecar', isExample: false }
    ],
    starterCode: {
      python: "s = input()\n\n# TODO: print the reversed string\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    // TODO: print the reversed string\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n\n        // TODO: print the reversed string\n    }\n}\n"
    }
  },
  {
    title: 'Climbing Stairs',
    description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. How many distinct ways can you climb to the top?\n\nInput format:\n- A single integer n\n\nOutput format:\n- A single integer (number of distinct ways)',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Math'],
    constraints: '1 <= n <= 45',
    examples: [
      { input: '2', output: '2', isExample: true },
      { input: '3', output: '3', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1', output: '1', isExample: false },
      { input: '5', output: '8', isExample: false },
      { input: '10', output: '89', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: print the number of distinct ways to climb n stairs\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    // TODO: print the number of distinct ways to climb n stairs\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n\n        // TODO: print the number of distinct ways to climb n stairs\n    }\n}\n"
    }
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.\n\nA string is valid if:\n1. Open brackets are closed by the same type.\n2. Open brackets are closed in the correct order.\n\nInput format:\n- A single string\n\nOutput format:\n- "true" or "false"',
    difficulty: 'Easy',
    category: 'Strings',
    tags: ['String', 'Stack'],
    constraints: '1 <= s.length <= 10^4',
    examples: [
      { input: '()', output: 'true', isExample: true },
      { input: '()[]{}', output: 'true', isExample: true },
      { input: '(]', output: 'false', isExample: true }
    ],
    hiddenTestCases: [
      { input: '{[]}', output: 'true', isExample: false },
      { input: '([)]', output: 'false', isExample: false },
      { input: '((()))', output: 'true', isExample: false }
    ],
    starterCode: {
      python: "s = input().strip()\n\n# TODO: print \"true\" if the parentheses are valid, otherwise \"false\"\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    // TODO: print \"true\" if the parentheses are valid, otherwise \"false\"\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine().trim() : \"\";\n\n        // TODO: print \"true\" if the parentheses are valid, otherwise \"false\"\n    }\n}\n"
    }
  },
  {
    title: 'Fibonacci Number',
    description: 'Given n, calculate the nth Fibonacci number.\n\nF(0) = 0, F(1) = 1\nF(n) = F(n-1) + F(n-2) for n > 1\n\nInput format:\n- A single integer n\n\nOutput format:\n- A single integer F(n)',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    tags: ['Dynamic Programming', 'Math', 'Recursion'],
    constraints: '0 <= n <= 30',
    examples: [
      { input: '2', output: '1', isExample: true },
      { input: '4', output: '3', isExample: true }
    ],
    hiddenTestCases: [
      { input: '0', output: '0', isExample: false },
      { input: '1', output: '1', isExample: false },
      { input: '10', output: '55', isExample: false },
      { input: '20', output: '6765', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: print the n-th Fibonacci number\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    // TODO: print the n-th Fibonacci number\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n\n        // TODO: print the n-th Fibonacci number\n    }\n}\n"
    }
  },
  {
    title: 'Maximum Subarray',
    description: 'Given an integer array, find the subarray with the largest sum and return its sum.\n\nInput format:\n- A single line of space-separated integers\n\nOutput format:\n- A single integer (the maximum subarray sum)',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Dynamic Programming', 'Divide and Conquer'],
    constraints: '1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4',
    examples: [
      { input: '-2 1 -3 4 -1 2 1 -5 4', output: '6', isExample: true },
      { input: '1', output: '1', isExample: true }
    ],
    hiddenTestCases: [
      { input: '5 4 -1 7 8', output: '23', isExample: false },
      { input: '-1', output: '-1', isExample: false },
      { input: '-2 -1', output: '-1', isExample: false },
      { input: '1 2 3 4 5', output: '15', isExample: false }
    ],
    starterCode: {
      python: "nums = list(map(int, input().split()))\n\n# TODO: print the maximum subarray sum\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    istringstream iss(line);\n    vector<int> nums;\n    int x;\n    while (iss >> x) nums.push_back(x);\n\n    // TODO: print the maximum subarray sum\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] parts = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] nums = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n\n        // TODO: print the maximum subarray sum\n    }\n}\n"
    }
  },
  {
    title: 'Palindrome Check',
    description: 'Given a string, determine if it is a palindrome (reads the same forwards and backwards). Consider only alphanumeric characters and ignore case.\n\nInput format:\n- A single line containing a string\n\nOutput format:\n- "true" or "false"',
    difficulty: 'Easy',
    category: 'Strings',
    tags: ['String', 'Two Pointers'],
    constraints: '1 <= s.length <= 2 * 10^5\ns consists of printable ASCII characters.',
    examples: [
      { input: 'A man a plan a canal Panama', output: 'true', isExample: true },
      { input: 'race a car', output: 'false', isExample: true }
    ],
    hiddenTestCases: [
      { input: 'a', output: 'true', isExample: false },
      { input: 'ab', output: 'false', isExample: false },
      { input: 'abba', output: 'true', isExample: false },
      { input: 'Was it a car or a cat I saw', output: 'true', isExample: false }
    ],
    starterCode: {
      python: "s = input()\n\n# TODO: print \"true\" if s is a palindrome, otherwise \"false\"\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    // TODO: print \"true\" if s is a palindrome, otherwise \"false\"\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n\n        // TODO: print \"true\" if s is a palindrome, otherwise \"false\"\n    }\n}\n"
    }
  },
  {
    title: 'Count Vowels',
    description: 'Given a string, count the number of vowels (a, e, i, o, u) in it. Case-insensitive.\n\nInput format:\n- A single line containing a string\n\nOutput format:\n- A single integer (the count of vowels)',
    difficulty: 'Easy',
    category: 'Strings',
    tags: ['String', 'Counting'],
    constraints: '1 <= s.length <= 10^5\ns contains printable ASCII characters.',
    examples: [
      { input: 'hello world', output: '3', isExample: true },
      { input: 'AEIOU', output: '5', isExample: true }
    ],
    hiddenTestCases: [
      { input: 'bcdfg', output: '0', isExample: false },
      { input: 'a', output: '1', isExample: false },
      { input: 'Programming is fun', output: '5', isExample: false }
    ],
    starterCode: {
      python: "s = input()\n\n# TODO: print the number of vowels in s\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n\n    // TODO: print the number of vowels in s\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n\n        // TODO: print the number of vowels in s\n    }\n}\n"
    }
  },
  {
    title: 'Find Maximum Element',
    description: 'Given an array of integers, find and print the maximum element.\n\nInput format:\n- A single line of space-separated integers\n\nOutput format:\n- A single integer (the maximum element)',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['Array', 'Basics'],
    constraints: '1 <= arr.length <= 10^5\n-10^9 <= arr[i] <= 10^9',
    examples: [
      { input: '3 1 4 1 5 9 2 6', output: '9', isExample: true },
      { input: '-5 -2 -8 -1', output: '-1', isExample: true }
    ],
    hiddenTestCases: [
      { input: '42', output: '42', isExample: false },
      { input: '1 2 3 4 5', output: '5', isExample: false },
      { input: '100 -100 50 -50', output: '100', isExample: false }
    ],
    starterCode: {
      python: "nums = list(map(int, input().split()))\n\n# TODO: print the maximum element\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    istringstream iss(line);\n    vector<int> nums;\n    int x;\n    while (iss >> x) nums.push_back(x);\n\n    // TODO: print the maximum element\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] parts = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] nums = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n\n        // TODO: print the maximum element\n    }\n}\n"
    }
  },
  {
    title: 'Sum of Digits',
    description: 'Given a non-negative integer, find the sum of its digits.\n\nInput format:\n- A single non-negative integer\n\nOutput format:\n- A single integer (the sum of digits)',
    difficulty: 'Easy',
    category: 'Math',
    tags: ['Math', 'Basics'],
    constraints: '0 <= n <= 10^18',
    examples: [
      { input: '123', output: '6', isExample: true },
      { input: '9999', output: '36', isExample: true }
    ],
    hiddenTestCases: [
      { input: '0', output: '0', isExample: false },
      { input: '5', output: '5', isExample: false },
      { input: '1000000007', output: '8', isExample: false }
    ],
    starterCode: {
      python: "n = input().strip()\n\n# TODO: print the sum of the digits of n\n",
      cpp: "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string n;\n    cin >> n;\n\n    // TODO: print the sum of the digits of n\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String n = sc.next();\n\n        // TODO: print the sum of the digits of n\n    }\n}\n"
    }
  },
  {
    title: 'Binary Search',
    description: 'Given a sorted array of distinct integers and a target, find the index of the target. If not found, print -1.\n\nInput format:\n- First line: space-separated sorted integers\n- Second line: an integer (target)\n\nOutput format:\n- The index of the target (0-based), or -1 if not found',
    difficulty: 'Easy',
    category: 'Searching',
    tags: ['Binary Search', 'Array'],
    constraints: '1 <= arr.length <= 10^4\n-10^4 <= arr[i] <= 10^4\nAll elements are distinct and sorted.',
    examples: [
      { input: '-1 0 3 5 9 12\n9', output: '4', isExample: true },
      { input: '-1 0 3 5 9 12\n2', output: '-1', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1\n1', output: '0', isExample: false },
      { input: '1 3 5 7 9\n7', output: '3', isExample: false },
      { input: '2 4 6 8 10\n1', output: '-1', isExample: false }
    ],
    starterCode: {
      python: "nums = list(map(int, input().split()))\ntarget = int(input())\n\n# TODO: print the index of target, or -1 if not found\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    istringstream iss(line);\n    vector<int> nums;\n    int x;\n    while (iss >> x) nums.push_back(x);\n    int target;\n    cin >> target;\n\n    // TODO: print the index of target, or -1 if not found\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] parts = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] nums = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n        int target = Integer.parseInt(sc.nextLine().trim());\n\n        // TODO: print the index of target, or -1 if not found\n    }\n}\n"
    }
  },
  {
    title: 'Merge Sorted Arrays',
    description: 'Given two sorted arrays of integers, merge them into one sorted array.\n\nInput format:\n- First line: space-separated integers (first sorted array)\n- Second line: space-separated integers (second sorted array)\n\nOutput format:\n- A single line of space-separated integers (merged sorted array)',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    constraints: '0 <= arr1.length, arr2.length <= 10^4\n-10^6 <= arr[i] <= 10^6',
    examples: [
      { input: '1 3 5 7\n2 4 6 8', output: '1 2 3 4 5 6 7 8', isExample: true },
      { input: '1 2 3\n4 5 6', output: '1 2 3 4 5 6', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1\n2', output: '1 2', isExample: false },
      { input: '1 1 1\n1 1 1', output: '1 1 1 1 1 1', isExample: false },
      { input: '-5 0 5\n-3 3 10', output: '-5 -3 0 3 5 10', isExample: false }
    ],
    starterCode: {
      python: "a = list(map(int, input().split()))\nb = list(map(int, input().split()))\n\n# TODO: print the merged sorted array as space-separated integers\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line1, line2;\n    getline(cin, line1);\n    getline(cin, line2);\n    vector<int> a, b;\n    int x;\n    istringstream s1(line1);\n    while (s1 >> x) a.push_back(x);\n    istringstream s2(line2);\n    while (s2 >> x) b.push_back(x);\n\n    // TODO: print the merged sorted array as space-separated integers\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] p1 = sc.nextLine().trim().split(\"\\\\s+\");\n        String[] p2 = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] a = new int[p1.length], b = new int[p2.length];\n        for (int i = 0; i < p1.length; i++) a[i] = Integer.parseInt(p1[i]);\n        for (int i = 0; i < p2.length; i++) b[i] = Integer.parseInt(p2[i]);\n\n        // TODO: print the merged sorted array as space-separated integers\n    }\n}\n"
    }
  },
  {
    title: 'Power of Two',
    description: 'Given an integer n, determine if it is a power of two.\n\nInput format:\n- A single integer n\n\nOutput format:\n- "true" or "false"',
    difficulty: 'Easy',
    category: 'Math',
    tags: ['Math', 'Bit Manipulation'],
    constraints: '-2^31 <= n <= 2^31 - 1',
    examples: [
      { input: '1', output: 'true', isExample: true },
      { input: '16', output: 'true', isExample: true },
      { input: '3', output: 'false', isExample: true }
    ],
    hiddenTestCases: [
      { input: '0', output: 'false', isExample: false },
      { input: '-1', output: 'false', isExample: false },
      { input: '1024', output: 'true', isExample: false },
      { input: '6', output: 'false', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: print \"true\" if n is a power of two, otherwise \"false\"\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    // TODO: print \"true\" if n is a power of two, otherwise \"false\"\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();\n\n        // TODO: print \"true\" if n is a power of two, otherwise \"false\"\n    }\n}\n"
    }
  },
  {
    title: 'Remove Duplicates from Sorted Array',
    description: 'Given a sorted array of integers, remove duplicates in-place and print the unique elements.\n\nInput format:\n- A single line of space-separated sorted integers\n\nOutput format:\n- A single line of space-separated unique integers',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['Array', 'Two Pointers'],
    constraints: '1 <= nums.length <= 3 * 10^4\n-100 <= nums[i] <= 100\nnums is sorted in non-decreasing order.',
    examples: [
      { input: '1 1 2', output: '1 2', isExample: true },
      { input: '0 0 1 1 1 2 2 3 3 4', output: '0 1 2 3 4', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1', output: '1', isExample: false },
      { input: '1 2 3', output: '1 2 3', isExample: false },
      { input: '-1 -1 0 0 1 1', output: '-1 0 1', isExample: false }
    ],
    starterCode: {
      python: "nums = list(map(int, input().split()))\n\n# TODO: print the unique elements as space-separated integers\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    istringstream iss(line);\n    vector<int> nums;\n    int x;\n    while (iss >> x) nums.push_back(x);\n\n    // TODO: print the unique elements as space-separated integers\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] parts = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] nums = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n\n        // TODO: print the unique elements as space-separated integers\n    }\n}\n"
    }
  },
  {
    title: 'Factorial',
    description: 'Given a non-negative integer n, compute n! (n factorial).\n\nInput format:\n- A single integer n\n\nOutput format:\n- A single integer n!',
    difficulty: 'Easy',
    category: 'Math',
    tags: ['Math', 'Recursion'],
    constraints: '0 <= n <= 20',
    examples: [
      { input: '5', output: '120', isExample: true },
      { input: '0', output: '1', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1', output: '1', isExample: false },
      { input: '10', output: '3628800', isExample: false },
      { input: '15', output: '1307674368000', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: print n!\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n\n    // TODO: print n!\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n\n        // TODO: print n!\n    }\n}\n"
    }
  },
  {
    title: 'Longest Common Prefix',
    description: 'Given a list of strings, find the longest common prefix among them.\n\nInput format:\n- First line: an integer n (number of strings)\n- Next n lines: one string per line\n\nOutput format:\n- The longest common prefix. If there is no common prefix, print an empty line.',
    difficulty: 'Easy',
    category: 'Strings',
    tags: ['String'],
    constraints: '1 <= n <= 200\n0 <= strs[i].length <= 200\nstrs[i] consists of only lowercase English letters.',
    examples: [
      { input: '3\nflower\nflow\nflight', output: 'fl', isExample: true },
      { input: '3\ndog\nracecar\ncar', output: '', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1\nhello', output: 'hello', isExample: false },
      { input: '2\naa\naa', output: 'aa', isExample: false },
      { input: '3\nabc\nabd\nabe', output: 'ab', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\nstrs = [input() for _ in range(n)]\n\n# TODO: print the longest common prefix\n",
      cpp: "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    cin.ignore();\n    vector<string> strs(n);\n    for (int i = 0; i < n; i++) getline(cin, strs[i]);\n\n    // TODO: print the longest common prefix\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = Integer.parseInt(sc.nextLine().trim());\n        String[] strs = new String[n];\n        for (int i = 0; i < n; i++) strs[i] = sc.nextLine();\n\n        // TODO: print the longest common prefix\n    }\n}\n"
    }
  },
  {
    title: 'Matrix Transpose',
    description: 'Given a matrix, print its transpose.\n\nInput format:\n- First line: two integers r and c (rows and columns)\n- Next r lines: c space-separated integers per line\n\nOutput format:\n- c lines, each containing r space-separated integers',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Matrix'],
    constraints: '1 <= r, c <= 100\n-1000 <= matrix[i][j] <= 1000',
    examples: [
      { input: '2 3\n1 2 3\n4 5 6', output: '1 4\n2 5\n3 6', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1 1\n5', output: '5', isExample: false },
      { input: '3 3\n1 2 3\n4 5 6\n7 8 9', output: '1 4 7\n2 5 8\n3 6 9', isExample: false },
      { input: '1 3\n10 20 30', output: '10\n20\n30', isExample: false }
    ],
    starterCode: {
      python: "r, c = map(int, input().split())\nmatrix = [list(map(int, input().split())) for _ in range(r)]\n\n# TODO: print the transpose of matrix\n",
      cpp: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int r, c;\n    cin >> r >> c;\n    vector<vector<int>> m(r, vector<int>(c));\n    for (int i = 0; i < r; i++)\n        for (int j = 0; j < c; j++)\n            cin >> m[i][j];\n\n    // TODO: print the transpose of m\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int r = sc.nextInt(), c = sc.nextInt();\n        int[][] m = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                m[i][j] = sc.nextInt();\n\n        // TODO: print the transpose of m\n    }\n}\n"
    }
  },
  {
    title: 'GCD of Two Numbers',
    description: 'Given two positive integers, find their Greatest Common Divisor (GCD).\n\nInput format:\n- Two space-separated positive integers\n\nOutput format:\n- A single integer (the GCD)',
    difficulty: 'Easy',
    category: 'Math',
    tags: ['Math', 'Euclidean Algorithm'],
    constraints: '1 <= a, b <= 10^9',
    examples: [
      { input: '12 8', output: '4', isExample: true },
      { input: '100 75', output: '25', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1 1', output: '1', isExample: false },
      { input: '17 13', output: '1', isExample: false },
      { input: '1000000000 500000000', output: '500000000', isExample: false }
    ],
    starterCode: {
      python: "a, b = map(int, input().split())\n\n# TODO: print the GCD of a and b\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n\n    // TODO: print the GCD of a and b\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long a = sc.nextLong(), b = sc.nextLong();\n\n        // TODO: print the GCD of a and b\n    }\n}\n"
    }
  },
  {
    title: 'Check Prime',
    description: 'Given a positive integer n, determine if it is a prime number.\n\nInput format:\n- A single positive integer n\n\nOutput format:\n- "true" if n is prime, "false" otherwise',
    difficulty: 'Easy',
    category: 'Math',
    tags: ['Math', 'Number Theory'],
    constraints: '1 <= n <= 10^9',
    examples: [
      { input: '7', output: 'true', isExample: true },
      { input: '10', output: 'false', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1', output: 'false', isExample: false },
      { input: '2', output: 'true', isExample: false },
      { input: '997', output: 'true', isExample: false },
      { input: '100', output: 'false', isExample: false }
    ],
    starterCode: {
      python: "n = int(input())\n\n# TODO: print \"true\" if n is prime, otherwise \"false\"\n",
      cpp: "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n\n    // TODO: print \"true\" if n is prime, otherwise \"false\"\n    return 0;\n}\n",
      java: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();\n\n        // TODO: print \"true\" if n is prime, otherwise \"false\"\n    }\n}\n"
    }
  },
  {
    title: 'Container With Most Water',
    description: 'Given n non-negative integers representing heights of vertical lines, find two lines that together with the x-axis form a container that holds the most water.\n\nInput format:\n- A single line of space-separated non-negative integers\n\nOutput format:\n- A single integer (the maximum area)',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    constraints: '2 <= height.length <= 10^5\n0 <= height[i] <= 10^4',
    examples: [
      { input: '1 8 6 2 5 4 8 3 7', output: '49', isExample: true },
      { input: '1 1', output: '1', isExample: true }
    ],
    hiddenTestCases: [
      { input: '4 3 2 1 4', output: '16', isExample: false },
      { input: '1 2 1', output: '2', isExample: false },
      { input: '2 3 10 5 7 8 9', output: '36', isExample: false }
    ],
    starterCode: {
      python: "height = list(map(int, input().split()))\n\n# TODO: print the maximum amount of water the container can store\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    istringstream iss(line);\n    vector<int> h;\n    int x;\n    while (iss >> x) h.push_back(x);\n\n    // TODO: print the maximum amount of water the container can store\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] parts = sc.nextLine().trim().split(\"\\\\s+\");\n        int[] h = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) h[i] = Integer.parseInt(parts[i]);\n\n        // TODO: print the maximum amount of water the container can store\n    }\n}\n"
    }
  },
  {
    title: 'Linked List Cycle Detection',
    description: 'Given a sequence of integers representing node values and an integer pos (0-indexed) indicating where the tail connects to, determine if there is a cycle. pos = -1 means no cycle.\n\nInput format:\n- First line: space-separated integers (node values)\n- Second line: an integer pos (-1 if no cycle)\n\nOutput format:\n- "true" if there is a cycle, "false" otherwise',
    difficulty: 'Medium',
    category: 'Linked List',
    tags: ['Linked List', 'Two Pointers'],
    constraints: '0 <= list size <= 10^4\n-10^5 <= node value <= 10^5\npos is -1 or a valid index.',
    examples: [
      { input: '3 2 0 -4\n1', output: 'true', isExample: true },
      { input: '1 2\n-1', output: 'false', isExample: true }
    ],
    hiddenTestCases: [
      { input: '1\n-1', output: 'false', isExample: false },
      { input: '1 2 3 4 5\n0', output: 'true', isExample: false },
      { input: '1\n0', output: 'true', isExample: false }
    ],
    starterCode: {
      python: "vals = list(map(int, input().split()))\npos = int(input())\n\n# TODO: print \"true\" if the linked list has a cycle, otherwise \"false\"\n",
      cpp: "#include <iostream>\n#include <sstream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    string line;\n    getline(cin, line);\n    int pos;\n    cin >> pos;\n\n    // TODO: print \"true\" if the linked list has a cycle, otherwise \"false\"\n    return 0;\n}\n",
      java: "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String line = sc.nextLine();\n        int pos = Integer.parseInt(sc.nextLine().trim());\n\n        // TODO: print \"true\" if the linked list has a cycle, otherwise \"false\"\n    }\n}\n"
    }
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/algoforge');
    console.log('MongoDB connected');

    await Problem.deleteMany({});
    console.log('Cleared existing problems');

    await Problem.insertMany(sampleProblems);
    console.log(`Successfully seeded ${sampleProblems.length} problems`);

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  seedDatabase();
}

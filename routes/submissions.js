import express from 'express';
import mongoose from 'mongoose';
import Submission from '../models/Submission.js';
import Problem from '../models/Problem.js';
import User from '../models/User.js';
import { executeCodeOneCompiler } from '../utils/onecompiler.js';
import { compareOutput } from '../utils/outputCompare.js';

const router = express.Router();

router.post('/run', async (req, res) => {
  try {
    const { code, language, input = '' } = req.body;

    if (!code || !language) {
      return res.status(400).json({ error: 'Missing code or language' });
    }

    const result = await executeCodeOneCompiler(code, language, input);

    res.json({
      status: result.status,
      output: result.output,
      error: result.error,
      executionTime: result.executionTime,
      memory: result.memory
    });
  } catch (error) {
    console.error('Run error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

router.post('/submit', async (req, res) => {
  try {
    const { problemId, code, language } = req.body;

    if (!problemId || !code || !language) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const problem = await Problem.findById(problemId).lean();
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    const hiddenTests = Array.isArray(problem.hiddenTestCases) ? problem.hiddenTestCases : [];
    if (hiddenTests.length === 0) {
      return res.status(400).json({ error: 'No hidden test cases configured for this problem' });
    }

    let passedCount = 0;
    let finalStatus = 'Accepted';
    let finalOutput = '';
    let finalError = '';
    let maxTime = 0;
    let maxMemory = 0;
    let failedTest = null;
    const tests = [];

    for (let i = 0; i < hiddenTests.length; i++) {
      const tc = hiddenTests[i];
      const stdin = tc.input || '';
      const expectedOutput = tc.output || '';

      let result;
      try {
        result = await executeCodeOneCompiler(code, language, stdin);
      } catch (execErr) {
        finalStatus = 'Runtime Error';
        finalError = execErr.message;
        failedTest = { index: i + 1, input: stdin, expected: expectedOutput, error: finalError };
        tests.push({ index: i + 1, passed: false, status: 'Runtime Error' });
        break;
      }

      maxTime = Math.max(maxTime, result.executionTime || 0);
      maxMemory = Math.max(maxMemory, result.memory || 0);

      if (result.status === 'Compilation Error') {
        finalStatus = 'Compilation Error';
        finalError = result.error || 'Compilation failed';
        failedTest = { index: i + 1, input: stdin, expected: expectedOutput, error: finalError };
        tests.push({ index: i + 1, passed: false, status: 'Compilation Error' });
        break;
      }

      if (result.status === 'Runtime Error') {
        finalStatus = 'Runtime Error';
        finalError = result.error || 'Runtime error occurred';
        failedTest = { index: i + 1, input: stdin, expected: expectedOutput, actual: result.output || '', error: finalError };
        tests.push({ index: i + 1, passed: false, status: 'Runtime Error' });
        break;
      }

      const cmp = compareOutput(result.output, expectedOutput);
      if (cmp.passed) {
        passedCount++;
        tests.push({ index: i + 1, passed: true, status: 'Accepted' });
      } else {
        finalStatus = 'Wrong Answer';
        finalOutput = result.output || '';
        finalError = `Test ${i + 1}: expected "${cmp.normalizedExpected}", got "${cmp.normalizedActual}"`;
        failedTest = {
          index: i + 1,
          input: stdin,
          expected: cmp.normalizedExpected,
          actual: cmp.normalizedActual
        };
        tests.push({ index: i + 1, passed: false, status: 'Wrong Answer' });
        break;
      }
    }

    if (passedCount === hiddenTests.length) {
      finalStatus = 'Accepted';
      finalOutput = 'All tests passed!';
      finalError = '';
      failedTest = null;
    }

    const submission = new Submission({
      problemId,
      userId: req.user?.id || null,
      code,
      language,
      status: finalStatus,
      testsPassed: passedCount,
      totalTests: hiddenTests.length,
      output: finalOutput,
      error: finalError,
      executionTime: maxTime,
      memory: maxMemory
    });
    await submission.save();

    if (finalStatus === 'Accepted' && req.user && req.user.id) {
      try {
        const user = await User.findById(req.user.id);
        if (user && !user.solvedProblems.includes(problemId)) {
          user.solvedProblems.push(problemId);
          const diff = problem.difficulty.toLowerCase();
          if (diff === 'easy') user.counts.easy += 1;
          else if (diff === 'medium') user.counts.medium += 1;
          else if (diff === 'hard') user.counts.hard += 1;
          await user.save();
        }
      } catch (trackErr) {
        console.error('Failed to track solved problem:', trackErr.message);
      }
    }

    res.json({
      submissionId: submission._id,
      status: finalStatus,
      testsPassed: passedCount,
      totalTests: hiddenTests.length,
      output: finalOutput,
      error: finalError,
      failedTest,
      tests,
      executionTime: maxTime,
      memory: maxMemory
    });
  } catch (error) {
    console.error('Submit error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

router.get('/problem/:problemId', async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.json({ submissions: [] });
    }
    if (!mongoose.isValidObjectId(req.params.problemId)) {
      return res.status(400).json({ error: 'Invalid problem id' });
    }
    const submissions = await Submission.find({ problemId: req.params.problemId, userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(25)
      .lean();
    res.json({ submissions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:submissionId', async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.submissionId).lean();
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
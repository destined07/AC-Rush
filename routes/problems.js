import express from 'express';
import Problem from '../models/Problem.js';
import User from '../models/User.js';

const router = express.Router();

async function solvedSet(req) {
  if (!req.user || !req.user.id) return new Set();
  try {
    const user = await User.findById(req.user.id).select('solvedProblems').lean();
    return new Set((user?.solvedProblems || []).map(id => String(id)));
  } catch (_) {
    return new Set();
  }
}

router.get('/', async (req, res) => {
  try {
    const [problems, solved] = await Promise.all([
      Problem.find({})
        .select('_id title difficulty category tags')
        .sort({ createdAt: 1, _id: 1 })
        .lean(),
      solvedSet(req)
    ]);
    res.json(problems.map((p, idx) => ({
      ...p,
      number: idx + 1,
      solved: solved.has(String(p._id))
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [problem, order, solved] = await Promise.all([
      Problem.findById(req.params.id).lean(),
      Problem.find({}).select('_id title difficulty').sort({ createdAt: 1, _id: 1 }).lean(),
      solvedSet(req)
    ]);
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }
    problem.examples = Array.isArray(problem.examples) ? problem.examples : [];
    problem.starterCode = problem.starterCode || {};
    delete problem.hiddenTestCases;

    const idx = order.findIndex(p => String(p._id) === String(problem._id));
    const brief = p => ({ _id: p._id, title: p.title, difficulty: p.difficulty });
    problem.number = idx + 1;
    problem.totalProblems = order.length;
    problem.prev = idx > 0 ? brief(order[idx - 1]) : null;
    problem.next = idx >= 0 && idx < order.length - 1 ? brief(order[idx + 1]) : null;
    problem.solved = solved.has(String(problem._id));
    res.json(problem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/starter/:language', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id).lean();
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }
    const lang = req.params.language;
    const starter = problem.starterCode?.[lang] || problem.functionSignature?.[lang] || '';
    res.json({ starter });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/examples', async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }
    res.json({ examples: problem.examples });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

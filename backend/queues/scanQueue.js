const scanQueue = [];

const addJob = (job) => scanQueue.push(job);

const getNextJob = () => scanQueue.shift();

const hasJobs = () => scanQueue.length > 0;

module.exports = { addJob, getNextJob, hasJobs };

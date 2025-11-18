import { Job, JobType } from '../../domain/Job.js';
import { Warrior } from './Warrior.js';
import { Thief } from './Thief.js';
import { Mage } from './Mage.js';

export type { JobType } from '../../domain/Job.js';

const jobRegistry: Map<JobType, Job> = new Map([
  ['Warrior', Warrior],
  ['Thief', Thief],
  ['Mage', Mage]
]);

export function getJob(type: JobType): Job {
  const job = jobRegistry.get(type);
  if (!job) {
    throw new Error(`Invalid job type: ${type}`);
  }
  return job;
}

export function getAllJobTypes(): JobType[] {
  return Array.from(jobRegistry.keys());
}

export function isValidJobType(type: string): type is JobType {
  return jobRegistry.has(type as JobType);
}


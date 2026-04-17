import fs from 'fs';
import path from 'path';

import {
  generateTaskName,
  generateTaskNum
} from '../utils/faker.util.js';

const filePath = path.resolve('testdata/DataTask.json');

export function generateTaskDataset(n = 1) {

  const rawData = fs.readFileSync(filePath);
  const data = JSON.parse(rawData);

  for (let i = 0; i < n; i++) {

    // safety check
    if (!data[i].Task) data[i].Task = {};
    if (!data[i].Task.task1) data[i].Task.task1 = {};

    // dynamic values
    data[i].Task.task1.taskName = generateTaskName();
    data[i].Task.task1.taskNum = generateTaskNum();
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  console.log("Task dataset generated successfully");
}
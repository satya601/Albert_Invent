import fs from 'fs';
import path from 'path';

import {
  generateProjectDescription,
  generateProNumber
} from '../utils/faker.util.js';

const filePath = path.resolve('testdata/ProjectData.json');

export function generateProjectDataset(n = 1) {

  const rawData = fs.readFileSync(filePath);
  const data = JSON.parse(rawData);

  for (let i = 0; i < n; i++) {

    if (!data[i].Project) data[i].Project = {};
    if (!data[i].Project.project1) data[i].Project.project1 = {};

    data[i].Project.project1.description = generateProjectDescription();
    data[i].Project.project1.proNumber = generateProNumber();
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  console.log("Project dataset generated successfully");
}
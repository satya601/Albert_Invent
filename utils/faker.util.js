import { faker } from '@faker-js/faker';

export const generateInventoryName = () =>
  `inventory_${faker.string.alphanumeric(5)}`;

export const generateAlias = () =>
  faker.word.sample();

export const generateDescription = () =>
  faker.lorem.sentence();

export const generateColorGroup = () =>
  faker.word.sample();

export const generateInvStringType = () =>
  faker.word.sample();

export const generateRandomWord = () =>
  faker.word.sample();

export const generateNumberRule = () =>
  faker.number.int({ min: 1, max: 9 }).toString();

export const generateMultiOption = () =>
  faker.word.sample();

//LOT Creation


export const generateQuantity = () =>
  faker.number.int({ min: 1, max: 100 }).toString();

export const generateManufacturerLotName = () =>
  `Lot_${faker.string.alphanumeric(6)}`;

export const generateLocation = () =>
  faker.word.sample();

export const generateCost = () =>
  faker.number.float({ min: 1, max: 100, multipleOf: 0.01 }).toFixed(2);

//Project creation
export const generateProjectDescription = () =>
  faker.lorem.sentence();

export const generateProNumber = () =>
  faker.number.int({ min: 1000, max: 9999 }).toString();

// TASK

export const generateTaskName = () =>
  `Task_${faker.string.alphanumeric(5)}`;

export const generateTaskNum = () =>
  faker.number.int({ min: 1, max: 100 }).toString();
// import fs from 'fs';
// import path from 'path';

// import {
//   generateInventoryName,
//   generateAlias,
//   generateDescription,
//   generateColorGroup,
//   generateInvStringType,
//   generateRandomWord,
//   generateNumberRule,
//   generateMultiOption
// } from './faker.util.js';

// const filePath = path.resolve('testdata/DataInventory.json');

// export function generateInventoryDataset(n = 1) {

//   const rawData = fs.readFileSync(filePath);
//   const data = JSON.parse(rawData);

//   for (let i = 0; i < n; i++) {

//     data[i].Inventory.inventory1.name = generateInventoryName();
//     data[i].Inventory.inventory1.alias = generateAlias();
//     data[i].Inventory.inventory1.description = generateDescription();
//     data[i].Inventory.inventory1.colorGroup = generateColorGroup();

//     data[i].Inventory.inventory1.invStringType1 = generateInvStringType();
//     data[i].Inventory.inventory1.invStringType4 = generateInvStringType();
//     data[i].Inventory.inventory1.invStringType7 = generateInvStringType();

//     data[i].Inventory.inventory1.string1 = generateRandomWord();
//     data[i].Inventory.inventory1.string2 = generateRandomWord();

//     data[i].Inventory.inventory1.numrule = generateNumberRule();

//     data[i].Inventory.inventory1.options_multi = generateMultiOption();
//     data[i].Inventory.inventory1.mulSelect = generateMultiOption();
//     data[i].Inventory.inventory1.mulSelectMinMax = generateMultiOption();

//     data[i].Inventory.inventory1.gsloGroup = generateRandomWord();
//     data[i].Inventory.inventory1.advCtfStrLot1 = generateRandomWord();
//   }

//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

//   console.log("Inventory dataset generated successfully");
// }





import fs from 'fs';
import path from 'path';

import {
  generateInventoryName,
  generateAlias,
  generateDescription,
  generateColorGroup,
  generateInvStringType,
  generateRandomWord,
  generateNumberRule,
  generateMultiOption,

  // ✅ LOT FUNCTIONS
  generateQuantity,
  generateManufacturerLotName,
  generateLocation,
  generateCost

} from '../utils/faker.util.js';

const filePath = path.resolve('testdata/DataInventory.json');

export function generateInventoryDataset(n = 1) {

  const rawData = fs.readFileSync(filePath);
  const data = JSON.parse(rawData);

  for (let i = 0; i < n; i++) {

    // =========================
    // ✅ INVENTORY
    // =========================
    data[i].Inventory.inventory1.name = generateInventoryName();
    data[i].Inventory.inventory1.alias = generateAlias();
    data[i].Inventory.inventory1.description = generateDescription();
    data[i].Inventory.inventory1.colorGroup = generateColorGroup();

    data[i].Inventory.inventory1.invStringType1 = generateInvStringType();
    data[i].Inventory.inventory1.invStringType4 = generateInvStringType();
    data[i].Inventory.inventory1.invStringType7 = generateInvStringType();

    data[i].Inventory.inventory1.string1 = generateRandomWord();
    data[i].Inventory.inventory1.string2 = generateRandomWord();

    data[i].Inventory.inventory1.numrule = generateNumberRule();

    data[i].Inventory.inventory1.options_multi = generateMultiOption();
    data[i].Inventory.inventory1.mulSelect = generateMultiOption();
    data[i].Inventory.inventory1.mulSelectMinMax = generateMultiOption();

    data[i].Inventory.inventory1.gsloGroup = generateRandomWord();
    data[i].Inventory.inventory1.advCtfStrLot1 = generateRandomWord();

    // =========================
    // ✅ LOT (SAME STYLE)
    // =========================

    // 🔥 Safety check (important)
    if (!data[i].Inventory.inventory1.lot) {
      data[i].Inventory.inventory1.lot = {};
    }
    data[i].Inventory.inventory1.lot.quantity = generateQuantity();
    data[i].Inventory.inventory1.lot.lotName = generateManufacturerLotName();  
    data[i].Inventory.inventory1.lot.location = generateLocation();           
    data[i].Inventory.inventory1.lot.cost = generateCost();
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  console.log("Inventory + Lot dataset generated successfully");
}
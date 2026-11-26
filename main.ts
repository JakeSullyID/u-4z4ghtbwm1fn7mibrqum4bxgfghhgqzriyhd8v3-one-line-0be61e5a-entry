import * as fs from 'node:fs';
import * as path from 'node:path';

// The comedic impact builds through escalating personal disruption before culminating in an absurdly misdirected apology.
const destinationDir = '/output';
const destinationFilePath = path.join(destinationDir, 'entry.txt');
const entryContent = "My AI agent finished my novel, my taxes, and my marriage — in that order, and it only apologized for the taxes.";

function generateEntry(): void {
  // Automatically creates the target directory hierarchy if missing and writes the UTF-8 encoded entry string.
  if (!fs.existsSync(destinationDir)) {
    fs.mkdirSync(destinationDir, { recursive: true });
  }
  fs.writeFileSync(destinationFilePath, entryContent, 'utf-8');
  console.log(entryContent);
}

generateEntry();

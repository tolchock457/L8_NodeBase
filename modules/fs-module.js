const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const ALLOWED_EXTENSIONS = new Set(['.txt', '.json', '.rtf']);
const SERVICE_NAMES = new Set([
  'node_modules',
  '.git',
  '.gitignore',
  'package.json',
  'package-lock.json',
]);

function isServiceEntry(name) {
  return SERVICE_NAMES.has(name) || name.startsWith('.env');
}

function validateExtension(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error(
      `Неподдерживаемое расширение "${ext}". Разрешены только: .txt, .json, .rtf`
    );
  }
}

function cleanNoiseText(content) {
  return content.replace(/\d+/g, '').toLowerCase();
}

// Синхронные функции
function writeFileSync(filePath, data) {
  validateExtension(filePath);
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  const content = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  fs.writeFileSync(filePath, content, 'utf8');
}

function readFileSync(filePath) {
  validateExtension(filePath);
  return fs.readFileSync(filePath, 'utf8');
}

function overwriteFileSync(filePath, newData) {
  validateExtension(filePath);
  fs.writeFileSync(filePath, '', 'utf8');
  const content =
    typeof newData === 'string' ? newData : JSON.stringify(newData, null, 2);
  fs.writeFileSync(filePath, content, 'utf8');
}

function clearFileSync(filePath) {
  validateExtension(filePath);
  fs.writeFileSync(filePath, '', 'utf8');
}

function removeNoiseSync(filePath) {
  validateExtension(filePath);
  const raw = fs.readFileSync(filePath, 'utf8');
  const cleaned = cleanNoiseText(raw);
  fs.writeFileSync(filePath, cleaned, 'utf8');
  return cleaned;
}

function copyFileCustomSync(sourcePath, destPath) {
  validateExtension(sourcePath);
  validateExtension(destPath);
  fs.mkdirSync(path.dirname(path.resolve(destPath)), { recursive: true });
  const content = fs.readFileSync(sourcePath);
  fs.writeFileSync(destPath, content);
}

function createDirSync(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function removeDirSync(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function getAllProjectFilesSync(rootDir = process.cwd(), currentDir = rootDir, acc = []) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isServiceEntry(entry.name)) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      getAllProjectFilesSync(rootDir, fullPath, acc);
    } else if (entry.isFile()) {
      acc.push(path.relative(rootDir, fullPath));
    }
  }
  return acc;
}

function cleanProjectSync(rootDir = process.cwd()) {
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isServiceEntry(entry.name)) continue;
    fs.rmSync(path.join(rootDir, entry.name), { recursive: true, force: true });
  }
}

// Асинхронные функции
async function writeFileAsync(filePath, data) {
  validateExtension(filePath);
  await fsp.mkdir(path.dirname(path.resolve(filePath)), { recursive: true });
  const content = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  await fsp.writeFile(filePath, content, 'utf8');
}

async function readFileAsync(filePath) {
  validateExtension(filePath);
  return fsp.readFile(filePath, 'utf8');
}

async function overwriteFileAsync(filePath, newData) {
  validateExtension(filePath);
  await fsp.writeFile(filePath, '', 'utf8');
  const content =
    typeof newData === 'string' ? newData : JSON.stringify(newData, null, 2);
  await fsp.writeFile(filePath, content, 'utf8');
}

async function clearFileAsync(filePath) {
  validateExtension(filePath);
  await fsp.writeFile(filePath, '', 'utf8');
}

async function removeNoiseAsync(filePath) {
  validateExtension(filePath);
  const raw = await fsp.readFile(filePath, 'utf8');
  const cleaned = cleanNoiseText(raw);
  await fsp.writeFile(filePath, cleaned, 'utf8');
  return cleaned;
}

async function copyFileCustomAsync(sourcePath, destPath) {
  validateExtension(sourcePath);
  validateExtension(destPath);
  await fsp.mkdir(path.dirname(path.resolve(destPath)), { recursive: true });
  const content = await fsp.readFile(sourcePath);
  await fsp.writeFile(destPath, content);
}

async function createDirAsync(dirPath) {
  await fsp.mkdir(dirPath, { recursive: true });
}

async function removeDirAsync(dirPath) {
  await fsp.rm(dirPath, { recursive: true, force: true });
}

async function getAllProjectFilesAsync(rootDir = process.cwd(), currentDir = rootDir, acc = []) {
  const entries = await fsp.readdir(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isServiceEntry(entry.name)) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      await getAllProjectFilesAsync(rootDir, fullPath, acc);
    } else if (entry.isFile()) {
      acc.push(path.relative(rootDir, fullPath));
    }
  }
  return acc;
}

async function cleanProjectAsync(rootDir = process.cwd()) {
  const entries = await fsp.readdir(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isServiceEntry(entry.name)) continue;
    await fsp.rm(path.join(rootDir, entry.name), { recursive: true, force: true });
  }
}

module.exports = {
  writeFileSync,
  readFileSync,
  overwriteFileSync,
  clearFileSync,
  removeNoiseSync,
  copyFileCustomSync,
  createDirSync,
  removeDirSync,
  getAllProjectFilesSync,
  cleanProjectSync,
  writeFileAsync,
  readFileAsync,
  overwriteFileAsync,
  clearFileAsync,
  removeNoiseAsync,
  copyFileCustomAsync,
  createDirAsync,
  removeDirAsync,
  getAllProjectFilesAsync,
  cleanProjectAsync,
};
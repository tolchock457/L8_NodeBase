const path = require('path');
const { fetchData } = require('./modules/fetch-data');
const { sortStringsWithoutSpaces } = require('./modules/sort-strings');
const { createDirAsync, writeFileAsync } = require('./modules/fs-module');

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

async function run() {
  console.log('Загрузка пользователей...');
  const result = await fetchData(USERS_URL);

  if (result.error) {
    console.error('Ошибка при загрузке:', result.error.message);
    return;
  }

  const users = result.data;
  const sortedNames = sortStringsWithoutSpaces(users.map((u) => u.name));

  const nameToEmail = new Map();
  for (const user of users) {
    if (!nameToEmail.has(user.name)) {
      nameToEmail.set(user.name, user.email);
    }
  }
  const sortedEmails = sortedNames.map((name) => nameToEmail.get(name));

  const usersDir = path.join(process.cwd(), 'users');
  await createDirAsync(usersDir);

  await writeFileAsync(path.join(usersDir, 'names.txt'), sortedNames.join('\n'));
  await writeFileAsync(path.join(usersDir, 'emails.txt'), sortedEmails.join('\n'));

  console.log('Готово! Созданы файлы users/names.txt и users/emails.txt');
}

run().catch(console.error);
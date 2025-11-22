const bcrypt = require('bcrypt');

async function generateHash() {
  const password = 'Admin123!';
  const hash = await bcrypt.hash(password, 10);
  
  console.log('========================================');
  console.log('Parola:', password);
  console.log('Hash:', hash);
  console.log('========================================');
  console.log('\nAcum rulează această comandă SQL în SSMS:\n');
  console.log(`UPDATE users SET password = '${hash}', role = 'admin' WHERE email = 'mail.gmail.com';`);
  console.log('\nSau copiază doar hash-ul de mai jos:');
  console.log(hash);
}

generateHash();
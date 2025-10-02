import bcrypt from 'bcrypt';

const password = 'ownerpassword';
const hashed = await bcrypt.hash(password, 10);
console.log(hashed);
const users = require('./file2');

const tampilkanNamaUser = () => {
    console.log("Daftar Pengguna:");
    users.forEach(user => {
        console.log(`- ${user.name} sebagai ${user.role}`);
    });
};

module.exports = tampilkanNamaUser;
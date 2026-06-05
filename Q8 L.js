const user = {
    name: "sajal",
    age: 22
};

const address = {
    city: "muzaffarpur",
    state: "Bihar"
};

const profile = {
    ...user,
    ...address
};

console.log(profile);
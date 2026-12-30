interface User {
  email: string;
  password: string;
}

export const users: User[] = [];

export const addUser = (user: User) => {
  users.push(user);
  console.log(user, "User Added");
};

export const findUserEmail = (email: string) => {
  return users.find((user) => user.email === email);
};

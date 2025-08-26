function performAction(action: string | number, role: Role) {
  if (role === 'admin' && typeof action === 'string') {
    // console.log(-user is admin)
  }
}

let roles: Array<Role>;
roles = ['admin', 'editor'];

type DataStorage<T> = {
  storage: T[];
  add: (data: T) => void;
};

const textStorage: DataStorage<string> = {
  storage: [],
  add(data) {
    this.storage.push(data);
  },
};

const userStorage: DataStorage<User> = {
  storage: [],
  add(user) {},
};

function merge<T, U>(a: T, b: U) {
  return {
    ...a,
    ...b,
  };
}

const newUser = merge(
  { name: 'Max' },
  { age: 34 }
);
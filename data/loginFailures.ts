import { users } from './users';

export const loginFailures = [
  {
    name: 'locked out user',
    user: users.lockedOut,
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    name: 'wrong password',
    user: { ...users.standard, password: 'wrong_password' },
    expectedError: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    name: 'empty fields',
    user: { username: '', password: '' },
    expectedError: 'Epic sadface: Username is required',
  },
  {
    name: 'missing password',
    user: { ...users.standard, password: '' },
    expectedError: 'Epic sadface: Password is required',
  },
];

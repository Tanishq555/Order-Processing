import { getAllUsers, createUser, updateUser, deleteUser, getUserById } from './users.repository';
import { User, NewUser, UserUpdate } from './users.model';

export const getAllUsersService = async (): Promise<User[]> => {
  return getAllUsers();
};

export const getUserByIdService = async (email: string): Promise<User> => {
  return getUserById(email);
};

export const createUserService = async (user: NewUser): Promise<User> => {
  return createUser(user);
};

export const updateUserService = async (user: UserUpdate): Promise<User> => {
  return updateUser(user);
};

export const deleteUserService = async (id: number): Promise<void> => {
  return deleteUser(id);
};
import { db } from '../../config/db';
import { User, users } from './users.model';
import { NewUser, UserUpdate } from './users.model';
import { eq } from 'drizzle-orm';

export const getAllUsers = async (): Promise<User[]> => {
  const allUsers = await db.select().from(users);
  return allUsers;
};

export const getUserById = async (email: string): Promise<User> => {
  const user = await db.select().from(users).where(eq(users.email, email));
  return user[0];   
};

export const createUser = async (user: NewUser): Promise<User> => {
  const [newUser] = await db.insert(users).values(user).returning();
  return newUser;
};

export const updateUser = async (user: UserUpdate): Promise<User> => {
  const [updatedUser] = await db.update(users).set(user).where(eq(users.id, user.id)).returning();
  return updatedUser;
};

export const deleteUser = async (id: number): Promise<void> => {
  await db.delete(users).where(eq(users.id, id));
};  
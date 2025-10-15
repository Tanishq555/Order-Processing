import { db } from '../../config/db';
import * as notificationModel from './notification.model';
import { eq } from 'drizzle-orm';

export const createNotification = async (notification: notificationModel.NewNotification): Promise<notificationModel.Notification> => {
  const [newNotification] = await db.insert(notificationModel.notifications).values(notification).returning();
  return newNotification;
};

export const getNotificationById = async (id: string): Promise<notificationModel.Notification> => {
  const notification = await db.select().from(notificationModel.notifications).where(eq(notificationModel.notifications.id, Number(id))).limit(1);
  return notification[0];
};


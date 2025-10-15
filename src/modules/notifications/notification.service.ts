import * as notificationModel from './notification.model';
import * as notificationRepository from './notification.repository';

export const createNotificationService = async (notification: notificationModel.NewNotification): Promise<notificationModel.Notification> => {
  return notificationRepository.createNotification(notification);
};

export const getNotificationByIdService = async (id: string): Promise<notificationModel.Notification> => {
  return notificationRepository.getNotificationById(id);
};
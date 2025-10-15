import { Payment } from './payment.model';
import * as notificationService from '../notifications/notification.service';
import * as notificationModel from '../notifications/notification.model';

export const paymentConsumer = async (payment: Payment) => {
  await notificationService.createNotificationService({
    userId: payment.userId,
    message: `New payment created: ${payment.id}`,
    type: 'payment',
  } as notificationModel.NewNotification);
};
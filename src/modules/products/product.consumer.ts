// product.consumer.ts

import { InventoryLog } from './product.model';
import * as notificationService from '../notifications/notification.service';
import * as notificationModel from '../notifications/notification.model';

export const createInventoryLogConsumer = async (inventoryLog: InventoryLog) => {
  await notificationService.createNotificationService({
    userId: inventoryLog.productId,
    message: `New inventory log created: ${inventoryLog.id}`,
    type: 'INVENTORY_LOG'
  } as notificationModel.Notification);
};
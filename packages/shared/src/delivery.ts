import { DELIVERY_STATUSES } from "./constants.js";

export type DeliveryStatus = (typeof DELIVERY_STATUSES)[number];

export interface Delivery {
  id: string;
  donationId: string;
  volunteerId: string | null;
  status: DeliveryStatus;
  assignedAt: Date | null;
  deliveredAt: Date | null;
}
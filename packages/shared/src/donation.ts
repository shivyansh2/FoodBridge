import { DONATION_STATUSES } from "./constants.js";

export type DonationStatus = (typeof DONATION_STATUSES)[number];

export interface Donation {
  id: string;
  donorId: string;
  title: string;
  description: string;
  quantity: number;
  unit: string;
  status: DonationStatus;
  expiresAt: Date;
  createdAt: Date;
}
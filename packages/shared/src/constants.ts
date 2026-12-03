export const USER_ROLES = [
  "DONOR",
  "NGO",
  "VOLUNTEER",
  "ADMIN",
] as const;

export const DONATION_STATUSES = [
  "AVAILABLE",
  "RESERVED",
  "PICKED_UP",
  "DELIVERED",
  "CANCELLED",
] as const;

export const DELIVERY_STATUSES = [
  "PENDING",
  "ASSIGNED",
  "PICKUP_IN_PROGRESS",
  "PICKED_UP",
  "IN_TRANSIT",
  "DELIVERED",
  "FAILED",
  "CANCELLED",
] as const;



export const QUEUE_NAMES = {
    ORDER_EVENTS : 'order-events',
    NOTIFICATION_EVENTS : 'notification-events',
    AUDIT_EVENTS : 'audit-events',
    INVENTORY_EVENTS : 'inventory-events',
    PAYMENT_EVENTS : 'payment-events',

} as const;

export const ALL_ORDER_QUEUE_NAMES = Object.values(QUEUE_NAMES);
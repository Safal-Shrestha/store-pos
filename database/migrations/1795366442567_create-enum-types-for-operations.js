/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createType('cash_account_type', ['cash_drawer', 'bank', 'digital_wallet', 'other']);
    pgm.createType('cash_transaction_type', ['inflow', 'outflow', 'transfer_in', 'transfer_out']);
    pgm.createType('purchase_status', ['draft', 'received', 'cancelled']);
    pgm.createType('return_status', ['draft', 'completed', 'voided']);
    pgm.createType('sale_status', ['draft', 'completed', 'voided']);
    pgm.createType('payment_method_type', ['cash', 'digital_wallet', 'bank_transfer', 'qr_payment', 'credit', 'other']);
    pgm.createType('gas_inspection_status', ['pending', 'accepted', 'rejected']);
    pgm.createType('cylinder_deposit_transaction_type', ['collected', 'refunded', 'adjusted']);
    pgm.createType('exchange_status', ['draft', 'completed', 'cancelled']);
    pgm.createType('gas_queue_status', ['waiting', 'available', 'fulfilled', 'cancelled']);
    pgm.createType('adjustment_reason_type', ['damage', 'loss', 'expiry', 'inventory_count', 'correction', 'other']);
    pgm.createType('expense_status', ['pending', 'paid', 'cancelled']);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropType('expense_status');
    pgm.dropType('adjustment_reason_type');
    pgm.dropType('gas_queue_status');
    pgm.dropType('exchange_status');
    pgm.dropType('cylinder_deposit_transaction_type');
    pgm.dropType('gas_inspection_status');
    pgm.dropType('payment_method_type');
    pgm.dropType('sale_status');
    pgm.dropType('return_status');
    pgm.dropType('purchase_status');
    pgm.dropType('cash_transaction_type');
    pgm.dropType('cash_account_type');
};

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
    pgm.createTable('dealer_cylinder_exchange_items', {
        dealer_exchange_item_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        dealer_exchange_id: {
            type: 'uuid',
            notNull: true,
            references: 'dealer_cylinder_exchanges(dealer_cylinder_exchange_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        outgoing_cylinder_type_id: {
            type: 'uuid',
            notNull: true,
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        incoming_cylinder_type_id: {
            type: 'uuid',
            notNull: true,
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        outgoing_status: {
            type: 'cylinder_status_types',
            notNull: true,
            default: 'empty',
        },
        incoming_status: {
            type: 'cylinder_status_types',
            notNull: true,
            default: 'empty',
        },
        quantity: {
            type: 'numeric(14, 3)',
            notNull: true,
            check: 'quantity > 0',
        },
        exchange_fee_per_cylinder: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'exchange_fee_per_cylinder >= 0',
        },
        line_total: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'line_total >= 0',
        },
    });
    pgm.createIndex('dealer_cylinder_exchange_items', 'dealer_exchange_id', { name: 'idx_dealer_exchange_items_exchange' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('dealer_cylinder_exchange_items', 'dealer_exchange_id', { name: 'idx_dealer_exchange_items_exchange' });
    pgm.dropTable('dealer_cylinder_exchange_items');
};

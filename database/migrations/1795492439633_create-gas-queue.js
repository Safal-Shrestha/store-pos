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
    pgm.createTable('gas_queue', {
        gas_queue_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        queue_date: {
            type: 'date',
            notNull: true,
            default: pgm.func('CURRENT_DATE'),
        },
        queue_number: {
            type: 'integer',
            notNull: true,
            check: 'queue_number > 0',
        },
        customer_id: {
            type: 'uuid',
            references: 'customers(customer_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        customer_name: {
            type: 'varchar(100)',
            notNull: true,
        },
        phone_number: {
            type: 'varchar(20)',
            notNull: true,
        },
        cylinder_type_id: {
            type: 'uuid',
            notNull: true,
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        empty_cylinder_received: {
            type: 'boolean',
            notNull: true,
            default: false,
        },
        empty_cylinder_type_id: {
            type: 'uuid',
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        status: {
            type: 'gas_queue_status',
            notNull: true,
            default: 'waiting',
        },
        notes: {
            type: 'text',
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
        available_at: {
            type: 'timestamptz',
        },
        fulfilled_at: {
            type: 'timestamptz',
        },
        cancelled_at: {
            type: 'timestamptz',
        },
        created_by: {
            type: 'uuid',
            references: 'users(user_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
    });
    pgm.addConstraint('gas_queue', 'unique_gas_queue_daily_number', {
        unique: ['queue_date', 'queue_number'],
    });
    pgm.createIndex('gas_queue', 'status', { name: 'idx_gas_queue_status' });
    pgm.createIndex('gas_queue', 'customer_id', { name: 'idx_gas_queue_customer' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('gas_queue', 'customer_id', { name: 'idx_gas_queue_customer' });
    pgm.dropIndex('gas_queue', 'status', { name: 'idx_gas_queue_status' });
    pgm.dropConstraint('gas_queue', 'unique_gas_queue_daily_number');
    pgm.dropTable('gas_queue');
};

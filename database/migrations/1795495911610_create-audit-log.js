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
    pgm.createTable('audit_log', {
        audit_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        user_id: {
            type: 'uuid',
            references: 'users(user_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        action: {
            type: 'varchar(50)',
            notNull: true,
        },
        entity_type: {
            type: 'varchar(50)',
            notNull: true,
        },
        entity_id: {
            type: 'uuid',
            notNull: true,
        },
        old_values: {
            type: 'jsonb',
        },
        new_values: {
            type: 'jsonb',
        },
        ip_address: {
            type: 'varchar(45)',
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('audit_log', ['entity_type', 'entity_id'], { name: 'idx_audit_log_entity' });
    pgm.createIndex('audit_log', 'user_id', { name: 'idx_audit_log_user' });
    pgm.createIndex('audit_log', [{ name: 'created_at', sort: 'DESC' }], { name: 'idx_audit_log_created' });

    // Immutability trigger on audit_log
    pgm.sql(
        `CREATE OR REPLACE FUNCTION prevent_audit_log_mutation()
        RETURNS TRIGGER LANGUAGE plpgsql AS $$
        BEGIN
            RAISE EXCEPTION 'Audit log records are immutable and append-only';
        END;
        $$;
        DROP TRIGGER IF EXISTS trg_audit_log_immutable ON audit_log;
        CREATE TRIGGER trg_audit_log_immutable
        BEFORE UPDATE OR DELETE ON audit_log
        FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_mutation();`
    );
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.sql(`
        DROP TRIGGER IF EXISTS trg_audit_log_immutable ON audit_log;
        DROP FUNCTION IF EXISTS prevent_audit_log_mutation();
    `);
    pgm.dropIndex('audit_log', [{ name: 'created_at', sort: 'DESC' }], { name: 'idx_audit_log_created' });
    pgm.dropIndex('audit_log', 'user_id', { name: 'idx_audit_log_user' });
    pgm.dropIndex('audit_log', ['entity_type', 'entity_id'], { name: 'idx_audit_log_entity' });
    pgm.dropTable('audit_log');
};

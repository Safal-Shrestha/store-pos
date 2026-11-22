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
    // Row-locking function for product inventory
    pgm.sql(
        `CREATE OR REPLACE FUNCTION lock_inventory_balances(p_product_unit_ids UUID[])
        RETURNS VOID LANGUAGE plpgsql AS $$
        BEGIN
            INSERT INTO inventory_balances (product_unit_id, quantity_on_hand, updated_at)
            SELECT DISTINCT u.id, 0, NOW()
            FROM unnest(p_product_unit_ids) AS u(id)
            ON CONFLICT (product_unit_id) DO NOTHING;
            PERFORM 1
            FROM inventory_balances
            WHERE product_unit_id = ANY(p_product_unit_ids)
            ORDER BY product_unit_id
            FOR UPDATE;
        END;
        $$;`
    );

    // Row-locking function for cylinder inventory
    pgm.sql(
        `CREATE OR REPLACE FUNCTION lock_cylinder_balances(p_cylinder_type_ids UUID[])
        RETURNS VOID LANGUAGE plpgsql AS $$
        BEGIN
            INSERT INTO cylinder_inventory_balances (cylinder_type_id, cylinder_status, quantity_on_hand, updated_at)
            SELECT DISTINCT u.id, s.status, 0, NOW()
            FROM unnest(p_cylinder_type_ids) AS u(id)
            CROSS JOIN (
                VALUES 
                    ('empty'::cylinder_status_types), 
                    ('filled'::cylinder_status_types), 
                    ('damaged'::cylinder_status_types), 
                    ('with_dealer'::cylinder_status_types)
            ) AS s(status)
            ON CONFLICT (cylinder_type_id, cylinder_status) DO NOTHING;
            PERFORM 1
            FROM cylinder_inventory_balances
            WHERE cylinder_type_id = ANY(p_cylinder_type_ids)
            ORDER BY cylinder_type_id, cylinder_status
            FOR UPDATE;
        END;
        $$;`
    );

    // Draft-protection trigger for inventory_movements
    pgm.sql(
        `CREATE OR REPLACE FUNCTION ensure_inventory_operation_open()
        RETURNS TRIGGER LANGUAGE plpgsql AS $$
        DECLARE
            v_status operation_status_type;
        BEGIN
            SELECT status
            INTO v_status
            FROM inventory_operations
            WHERE inventory_operations_id = NEW.operation_id
            FOR UPDATE;
            IF v_status IS DISTINCT FROM 'draft'::operation_status_type THEN
                RAISE EXCEPTION 'Cannot add movements to a non-draft inventory operation (current status: %)', v_status;
            END IF;
            RETURN NEW;
        END;
        $$;
        CREATE TRIGGER trg_inventory_operation_open
        BEFORE INSERT ON inventory_movements
        FOR EACH ROW EXECUTE FUNCTION ensure_inventory_operation_open();`
    );

    // Draft-protection trigger for cylinder_inventory_movements
    pgm.sql(
        `CREATE OR REPLACE FUNCTION ensure_cylinder_inventory_operation_open()
        RETURNS TRIGGER LANGUAGE plpgsql AS $$
        DECLARE
            v_status operation_status_type;
        BEGIN
            SELECT status
            INTO v_status
            FROM cylinder_inventory_operations
            WHERE cylinder_inventory_operation_id = NEW.operation_id
            FOR UPDATE;
            IF v_status IS DISTINCT FROM 'draft'::operation_status_type THEN
                RAISE EXCEPTION 'Cannot add movements to a non-draft cylinder inventory operation (current status: %)', v_status;
            END IF;
            RETURN NEW;
        END;
        $$;
        CREATE TRIGGER trg_cylinder_operation_open
        BEFORE INSERT ON cylinder_inventory_movements
        FOR EACH ROW EXECUTE FUNCTION ensure_cylinder_inventory_operation_open();`
    );
};


/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.sql(
        `DROP TRIGGER IF EXISTS trg_cylinder_operation_open ON cylinder_inventory_movements;
        DROP FUNCTION IF EXISTS ensure_cylinder_inventory_operation_open();
        DROP TRIGGER IF EXISTS trg_inventory_operation_open ON inventory_movements;
        DROP FUNCTION IF EXISTS ensure_inventory_operation_open();
        DROP FUNCTION IF EXISTS lock_cylinder_balances(p_cylinder_type_ids UUID[]);
        DROP FUNCTION IF EXISTS lock_inventory_balances(p_product_unit_ids UUID[]);`
    );
};

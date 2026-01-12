-- ============================================
-- SCRIPT DE VÉRIFICATION DE L'INTÉGRITÉ
-- ============================================

-- Vérifier les contraintes d'intégrité
DO $$
DECLARE
    table_record RECORD;
    constraint_record RECORD;
    error_count INTEGER := 0;
BEGIN
    RAISE NOTICE '=== VÉRIFICATION DES CONTRAINTES D''INTÉGRITÉ ===';
    
    FOR table_record IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_type = 'BASE TABLE'
        ORDER BY table_name
    LOOP
        RAISE NOTICE 'Table: %', table_record.table_name;
        
        FOR constraint_record IN
            SELECT constraint_name, constraint_type
            FROM information_schema.table_constraints
            WHERE table_schema = 'public'
            AND table_name = table_record.table_name
            ORDER BY constraint_type, constraint_name
        LOOP
            RAISE NOTICE '  - %: %', constraint_record.constraint_type, constraint_record.constraint_name;
        END LOOP;
    END LOOP;
    
    RAISE NOTICE '=== VÉRIFICATION TERMINÉE ===';
END $$;

-- Vérifier les index créés
SELECT 
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
ORDER BY tablename, indexname;

-- Statistiques des tables
SELECT 
    schemaname,
    tablename,
    tableowner,
    tablespace,
    hasindexes,
    hasrules,
    hastriggers
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;
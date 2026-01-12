-- ============================================
-- SCRIPT D'IMPORT DES DONNÉES GÉOGRAPHIQUES
-- ============================================

-- Fonction pour générer des points aléatoires dans une région
CREATE OR REPLACE FUNCTION generate_random_point_in_polygon(polygon GEOMETRY)
RETURNS GEOMETRY AS $$
DECLARE
    min_x FLOAT;
    max_x FLOAT;
    min_y FLOAT;
    max_y FLOAT;
    random_point GEOMETRY;
BEGIN
    -- Obtenir les limites du polygone
    min_x := ST_XMin(polygon);
    max_x := ST_XMax(polygon);
    min_y := ST_YMin(polygon);
    max_y := ST_YMax(polygon);
    
    -- Générer des points jusqu'à ce qu'on en ait un dans le polygone
    LOOP
        random_point := ST_SetSRID(ST_MakePoint(
            min_x + random() * (max_x - min_x),
            min_y + random() * (max_y - min_y)
        ), 4326);
        
        IF ST_Within(random_point, polygon) THEN
            RETURN random_point;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Mettre à jour les régions avec des polygones approximatifs
-- Note: Dans un projet réel, importer des shapefiles officiels
UPDATE regions SET geometry = ST_GeomFromText(
    CASE code_region
        WHEN 'BANGUI' THEN 'POLYGON((18.55 4.35, 18.60 4.35, 18.60 4.40, 18.55 4.40, 18.55 4.35))'
        WHEN 'R1' THEN 'POLYGON((20.0 8.0, 21.0 8.0, 21.0 9.0, 20.0 9.0, 20.0 8.0))'
        -- Ajouter les autres régions...
        ELSE NULL
    END, 4326
) WHERE geometry IS NULL;

-- Générer des points aléatoires pour les inspections académiques
UPDATE inspections_academiques 
SET geometry = generate_random_point_in_polygon(
    (SELECT geometry FROM regions WHERE id = inspections_academiques.region_id)
)
WHERE geometry IS NULL;

-- Générer des points aléatoires pour les établissements
UPDATE etablissements_scolaires 
SET geometry = generate_random_point_in_polygon(
    (SELECT zone_competence FROM inspections_academiques WHERE id = etablissements_scolaires.inspection_id)
)
WHERE geometry IS NULL AND inspection_id IS NOT NULL;
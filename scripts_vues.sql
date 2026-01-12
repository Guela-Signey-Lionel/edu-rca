-- ============================================
-- VUES UTILES POUR LES RAPPORTS
-- ============================================

-- Vue pour les statistiques régionales
CREATE VIEW vue_statistiques_regionales AS
SELECT 
    r.code_region,
    r.nom_region,
    COUNT(DISTINCT ia.id) AS nombre_inspections,
    COUNT(DISTINCT es.id) AS nombre_etablissements,
    COUNT(DISTINCT e.id) AS nombre_eleves,
    COUNT(DISTINCT ens.id) AS nombre_enseignants,
    ROUND(COUNT(DISTINCT e.id)::DECIMAL / NULLIF(COUNT(DISTINCT ens.id), 0), 2) AS ratio_eleves_enseignant,
    COUNT(DISTINCT CASE WHEN es.type_etablissement = 'PRIMAIRE' THEN es.id END) AS ecoles_primaires,
    COUNT(DISTINCT CASE WHEN es.type_etablissement = 'SECONDAIRE_GENERAL' THEN es.id END) AS colleges,
    COUNT(DISTINCT CASE WHEN es.type_etablissement = 'LYCEE' THEN es.id END) AS lycees
FROM regions r
LEFT JOIN inspections_academiques ia ON r.id = ia.region_id
LEFT JOIN etablissements_scolaires es ON ia.id = es.inspection_id
LEFT JOIN eleves e ON es.id = e.etablissement_id AND e.statut = 'ACTIF'
LEFT JOIN enseignants ens ON es.id = ens.etablissement_id AND ens.actif = TRUE
WHERE r.actif = TRUE
GROUP BY r.id, r.code_region, r.nom_region;

-- Vue pour le tableau de bord des établissements
CREATE VIEW vue_tableau_bord_etablissements AS
SELECT 
    es.id,
    es.code_etablissement,
    es.nom_officiel,
    es.type_etablissement,
    es.statut,
    ia.nom AS inspection,
    r.nom_region AS region,
    COUNT(DISTINCT e.id) AS effectif_total,
    COUNT(DISTINCT CASE WHEN e.sexe = 'M' THEN e.id END) AS garcons,
    COUNT(DISTINCT CASE WHEN e.sexe = 'F' THEN e.id END) AS filles,
    COUNT(DISTINCT ens.id) AS nombre_enseignants,
    COUNT(DISTINCT c.id) AS nombre_classes,
    ROUND(COUNT(DISTINCT e.id)::DECIMAL / NULLIF(COUNT(DISTINCT ens.id), 0), 2) AS ratio_eleves_enseignant,
    es.capacite_accueil,
    ROUND(COUNT(DISTINCT e.id)::DECIMAL / NULLIF(es.capacite_accueil, 0) * 100, 2) AS taux_occupation
FROM etablissements_scolaires es
LEFT JOIN inspections_academiques ia ON es.inspection_id = ia.id
LEFT JOIN regions r ON ia.region_id = r.id
LEFT JOIN eleves e ON es.id = e.etablissement_id AND e.statut = 'ACTIF'
LEFT JOIN enseignants ens ON es.id = ens.etablissement_id AND ens.actif = TRUE
LEFT JOIN classes c ON es.id = c.etablissement_id AND c.actif = TRUE
WHERE es.actif = TRUE
GROUP BY es.id, es.code_etablissement, es.nom_officiel, es.type_etablissement, es.statut, 
         ia.nom, r.nom_region, es.capacite_accueil;

-- ============================================
-- SCRIPT TERMINÉ
-- ============================================

-- Message de confirmation
DO $$
BEGIN
    RAISE NOTICE 'Script de création des tables EDU-CAR exécuté avec succès!';
    RAISE NOTICE 'Nombre total de tables créées: 38';
    RAISE NOTICE 'Extensions activées: uuid-ossp, postgis, pg_trgm, unaccent';
    RAISE NOTICE 'Données de base insérées: Régions, Cycles, Niveaux, Matières, etc.';
    RAISE NOTICE 'Vues créées: 2 vues de reporting';
END $$;
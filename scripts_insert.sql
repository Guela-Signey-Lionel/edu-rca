-- ============================================
-- INSERTION DES DONNÉES DE BASE
-- ============================================

-- Insérer les 8 régions administratives de la RCA
INSERT INTO regions (code_region, nom_region, chef_lieu, population_estimee, superficie_km2) VALUES
('BANGUI', 'Bangui', 'Bangui', 1200000, 67),
('R1', 'Bamingui-Bangoran', 'Ndélé', 50000, 58200),
('R2', 'Bangui-Commune', 'Bangui', 800000, 67),
('R3', 'Haute-Kotto', 'Bria', 150000, 86650),
('R4', 'Haute-Sangha / Mambéré-Kadéï', 'Berbérati', 350000, 30203),
('R5', 'Kémo', 'Sibut', 200000, 17204),
('R6', 'Lobaye', 'Mbaïki', 300000, 19235),
('R7', 'Manica', 'Bambari', 400000, 34150),
('R8', 'Mbomou', 'Bangassou', 250000, 61150);

-- Insérer les cycles d'enseignement
INSERT INTO cycles_enseignement (code_cycle, nom_cycle, age_min, age_max, duree_annees, niveau_education, ordre) VALUES
('PRIM', 'Primaire', 6, 11, 6, 'Primaire', 1),
('SEC1', 'Secondaire Premier Cycle', 12, 15, 4, 'Secondaire inférieur', 2),
('SEC2', 'Secondaire Deuxième Cycle', 16, 18, 3, 'Secondaire supérieur', 3),
('TECH', 'Technique et Professionnel', 15, 20, 3, 'Enseignement technique', 4);

-- Insérer les niveaux scolaires
INSERT INTO niveaux_scolaires (code_niveau, nom_niveau, cycle_id, ordre_dans_cycle, age_theorique) VALUES
-- Primaire
('CP1', 'Cours Préparatoire 1ère année', 1, 1, 6),
('CP2', 'Cours Préparatoire 2ème année', 1, 2, 7),
('CE1', 'Cours Élémentaire 1ère année', 1, 3, 8),
('CE2', 'Cours Élémentaire 2ème année', 1, 4, 9),
('CM1', 'Cours Moyen 1ère année', 1, 5, 10),
('CM2', 'Cours Moyen 2ème année', 1, 6, 11),
-- Secondaire 1er cycle
('6EME', 'Sixième', 2, 1, 12),
('5EME', 'Cinquième', 2, 2, 13),
('4EME', 'Quatrième', 2, 3, 14),
('3EME', 'Troisième', 2, 4, 15),
-- Secondaire 2nd cycle
('2ND', 'Seconde', 3, 1, 16),
('1ERE', 'Première', 3, 2, 17),
('TLE', 'Terminale', 3, 3, 18);

-- Insérer les matières de base
INSERT INTO matieres (code_matiere, nom_matiere, type_matiere, coefficient) VALUES
('FRAN', 'Français', 'FONDAMENTALE', 3.0),
('MATH', 'Mathématiques', 'FONDAMENTALE', 3.0),
('HIST', 'Histoire-Géographie', 'FONDAMENTALE', 2.0),
('SCPH', 'Sciences Physiques', 'FONDAMENTALE', 2.0),
('SCVI', 'Sciences de la Vie et de la Terre', 'FONDAMENTALE', 2.0),
('ANGL', 'Anglais', 'FONDAMENTALE', 2.0),
('EPS', 'Éducation Physique et Sportive', 'COMPLEMENTAIRE', 1.0),
('ARTS', 'Éducation Artistique', 'COMPLEMENTAIRE', 1.0),
('INFO', 'Informatique', 'OPTIONNELLE', 1.0),
('SANGO', 'Langue nationale Sango', 'OPTIONNELLE', 1.0);

-- Insérer les types d'évaluation
INSERT INTO types_evaluation (code_type, nom_type, coefficient, ponderation, ordre_affichage) VALUES
('DEV', 'Devoir surveillé', 1.0, 20.0, 1),
('COMP', 'Composition', 2.0, 30.0, 2),
('ORAL', 'Interrogation orale', 1.0, 10.0, 3),
('PRAT', 'Épreuve pratique', 1.5, 20.0, 4),
('PROJ', 'Projet', 1.5, 20.0, 5);

-- Insérer les types d'absence
INSERT INTO types_absence (code_type, nom_type, justifiee, comptabilisee, couleur_affichage, ordre_affichage) VALUES
('MAL', 'Maladie', TRUE, TRUE, '#FF9999', 1),
('FAM', 'Raison familiale', TRUE, TRUE, '#99CCFF', 2),
('ADM', 'Administrative', TRUE, FALSE, '#CCCCCC', 3),
('SAN', 'Sans justification', FALSE, TRUE, '#FF6666', 4),
('EXC', 'Exclusion', TRUE, TRUE, '#FF3333', 5);

-- Insérer les types de sanction
INSERT INTO types_sanction (code_type, nom_type, niveau_gravite, duree_max_jours) VALUES
('AVER', 'Avertissement', 1, 0),
('BLA', 'Blâme', 2, 0),
('EXC1', 'Exclusion 1 jour', 3, 1),
('EXC3', 'Exclusion 3 jours', 4, 3),
('EXC8', 'Exclusion 8 jours', 5, 8),
('RAD', 'Radiation', 5, NULL);

-- Insérer les types de communication
INSERT INTO types_communication (code_type, nom_type, destinataires, priorite) VALUES
('ANN', 'Annonce générale', 'TOUS', 3),
('ALERT', 'Alerte importante', 'TOUS', 1),
('RAPP', 'Rappel', 'PARENTS', 2),
('EVT', 'Événement', 'ELEVES', 3),
('REU', 'Réunion', 'PARENTS', 2),
('RES', 'Résultats', 'ELEVES', 1);
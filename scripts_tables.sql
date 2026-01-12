-- ============================================
-- PROJET EDU-CAR - SCRIPT DE CRÉATION DES TABLES
-- République Centrafricaine
-- Version: 1.0
-- Date: 2026
-- ============================================

-- Activer les extensions nécessaires
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- Pour recherche textuelle
CREATE EXTENSION IF NOT EXISTS "unaccent"; -- Pour recherche insensible aux accents

-- ============================================
-- MODULE 1: STRUCTURE ADMINISTRATIVE
-- ============================================

-- Table des Régions Administratives (8 régions + Bangui)
CREATE TABLE regions (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    code_region VARCHAR(10) UNIQUE NOT NULL, -- R1, R2, ..., BANGUI
    nom_region VARCHAR(100) NOT NULL,
    chef_lieu VARCHAR(100),
    population_estimee INTEGER,
    superficie_km2 DECIMAL(10,2),
    
    -- Coordonnées géographiques
    geometry GEOMETRY(Polygon, 4326),
    centre GEOMETRY(Point, 4326),
    
    -- Contacts administratifs
    inspecteur_regional_id INTEGER, -- Référence à users
    telephone_contact VARCHAR(50),
    email_contact VARCHAR(100),
    
    -- Métadonnées
    date_creation DATE DEFAULT CURRENT_DATE,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    
    -- Contraintes
    CONSTRAINT population_positive CHECK (population_estimee > 0),
    CONSTRAINT superficie_positive CHECK (superficie_km2 > 0)
);

-- Index pour la table regions
CREATE INDEX idx_regions_code ON regions(code_region);
CREATE INDEX idx_regions_nom ON regions(nom_region);
CREATE INDEX idx_regions_geometry ON regions USING GIST(geometry);
CREATE INDEX idx_regions_actif ON regions(actif);

-- Table des Inspections Académiques
CREATE TABLE inspections_academiques (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    code_inspection VARCHAR(20) UNIQUE NOT NULL,
    region_id INTEGER NOT NULL REFERENCES regions(id) ON DELETE RESTRICT,
    
    -- Informations générales
    type_inspection VARCHAR(20) NOT NULL CHECK (type_inspection IN ('REGIONALE', 'PREFECTORALE', 'ARRONDISSEMENT')),
    nom VARCHAR(200) NOT NULL,
    sigle VARCHAR(50),
    
    -- Localisation
    commune VARCHAR(100),
    secteur VARCHAR(100),
    adresse TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    geometry GEOMETRY(Point, 4326),
    zone_competence GEOMETRY(Polygon, 4326),
    
    -- Contacts
    telephone VARCHAR(50),
    email VARCHAR(100),
    directeur_id INTEGER, -- Référence à users
    personnel_administratif INTEGER DEFAULT 0,
    
    -- Statistiques (mises à jour automatiques)
    nombre_etablissements INTEGER DEFAULT 0,
    nombre_eleves INTEGER DEFAULT 0,
    nombre_enseignants INTEGER DEFAULT 0,
    
    -- Métadonnées
    date_creation DATE,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    
    -- Contraintes
    CONSTRAINT fk_region FOREIGN KEY (region_id) REFERENCES regions(id),
    CONSTRAINT personnel_positive CHECK (personnel_administratif >= 0),
    CONSTRAINT coord_valides CHECK (
        (latitude IS NULL AND longitude IS NULL) OR
        (latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180)
    )
);

-- Index pour inspections_academiques
CREATE INDEX idx_inspections_code ON inspections_academiques(code_inspection);
CREATE INDEX idx_inspections_region ON inspections_academiques(region_id);
CREATE INDEX idx_inspections_type ON inspections_academiques(type_inspection);
CREATE INDEX idx_inspections_geometry ON inspections_academiques USING GIST(geometry);
CREATE INDEX idx_inspections_nom_trgm ON inspections_academiques USING GIN (nom gin_trgm_ops);

-- ============================================
-- MODULE 2: GESTION DES ÉTABLISSEMENTS
-- ============================================

-- Table des Établissements Scolaires
CREATE TABLE etablissements_scolaires (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identification
    code_etablissement VARCHAR(30) UNIQUE NOT NULL,
    inspection_id INTEGER NOT NULL REFERENCES inspections_academiques(id) ON DELETE RESTRICT,
    
    -- Dénomination
    nom_officiel VARCHAR(300) NOT NULL,
    nom_courant VARCHAR(200),
    sigle VARCHAR(50),
    
    -- Caractéristiques
    type_etablissement VARCHAR(30) NOT NULL CHECK (type_etablissement IN (
        'PRIMAIRE', 'SECONDAIRE_GENERAL', 'SECONDAIRE_TECHNIQUE',
        'LYCEE', 'COLLEGE', 'ECOLE_PRIMAIRE', 'COMPLEXE_SCOLAIRE'
    )),
    statut VARCHAR(20) NOT NULL CHECK (statut IN ('PUBLIC', 'PRIVE', 'CONVENTIONNE', 'COMMUNAUTAIRE')),
    cycle_enseignement VARCHAR(100), -- Ex: "Primaire complet", "Secondaire premier cycle"
    
    -- Localisation précise
    adresse TEXT,
    commune VARCHAR(100),
    secteur VARCHAR(100),
    quartier VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    geometry GEOMETRY(Point, 4326),
    precision_localisation VARCHAR(50) DEFAULT 'GPS',
    
    -- Contacts
    telephone VARCHAR(50),
    email VARCHAR(100),
    site_web VARCHAR(200),
    
    -- Direction
    directeur_id INTEGER, -- Référence à users
    date_nomination_directeur DATE,
    
    -- Capacités d'accueil
    nombre_salles INTEGER DEFAULT 0,
    capacite_accueil INTEGER DEFAULT 0,
    surface_batie DECIMAL(10, 2),
    terrain_disponible DECIMAL(10, 2),
    
    -- Infrastructures (booléens)
    eau_potable BOOLEAN DEFAULT FALSE,
    electricite BOOLEAN DEFAULT FALSE,
    internet BOOLEAN DEFAULT FALSE,
    bibliotheque BOOLEAN DEFAULT FALSE,
    laboratoire BOOLEAN DEFAULT FALSE,
    terrain_sport BOOLEAN DEFAULT FALSE,
    cantine_scolaire BOOLEAN DEFAULT FALSE,
    sanitaires INTEGER DEFAULT 0,
    
    -- Sécurité
    cloture BOOLEAN DEFAULT FALSE,
    gardiennage BOOLEAN DEFAULT FALSE,
    extincteurs INTEGER DEFAULT 0,
    issues_secours INTEGER DEFAULT 0,
    
    -- Accessibilité
    access_handicapes BOOLEAN DEFAULT FALSE,
    rampe_acces BOOLEAN DEFAULT FALSE,
    sanitaires_adaptes BOOLEAN DEFAULT FALSE,
    
    -- État des locaux
    etat_batiments VARCHAR(20) DEFAULT 'BON' CHECK (etat_batiments IN ('EXCELLENT', 'BON', 'MOYEN', 'MAUVAIS', 'DANGEREUX')),
    besoin_renovation BOOLEAN DEFAULT FALSE,
    travaux_urgents TEXT,
    
    -- Métadonnées
    date_creation DATE,
    date_derniere_renovation DATE,
    photo_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    
    -- Contraintes
    CONSTRAINT capacite_positive CHECK (capacite_accueil >= 0),
    CONSTRAINT salles_positive CHECK (nombre_salles >= 0),
    CONSTRAINT coord_valides CHECK (
        (latitude IS NULL AND longitude IS NULL) OR
        (latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180)
    )
);

-- Index pour etablissements_scolaires
CREATE INDEX idx_etablissements_code ON etablissements_scolaires(code_etablissement);
CREATE INDEX idx_etablissements_inspection ON etablissements_scolaires(inspection_id);
CREATE INDEX idx_etablissements_type ON etablissements_scolaires(type_etablissement);
CREATE INDEX idx_etablissements_statut ON etablissements_scolaires(statut);
CREATE INDEX idx_etablissements_geometry ON etablissements_scolaires USING GIST(geometry);
CREATE INDEX idx_etablissements_nom_trgm ON etablissements_scolaires USING GIN (nom_officiel gin_trgm_ops);
CREATE INDEX idx_etablissements_actif ON etablissements_scolaires(actif);

-- Table des Zones de Recrutement Scolaire
CREATE TABLE zones_recrutement (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    etablissement_id INTEGER NOT NULL REFERENCES etablissements_scolaires(id) ON DELETE CASCADE,
    
    -- Identification
    nom_zone VARCHAR(100) NOT NULL,
    type_zone VARCHAR(20) CHECK (type_zone IN ('URBAIN', 'PERIURBAIN', 'RURAL', 'NOMADE')),
    code_zone VARCHAR(50),
    
    -- Démographie
    population_totale INTEGER,
    population_scolarisable INTEGER,
    nombre_menages INTEGER,
    
    -- Géographie
    geometry GEOMETRY(Polygon, 4326),
    superficie_km2 DECIMAL(10, 2),
    
    -- Accessibilité
    distance_moyenne_km DECIMAL(5, 2),
    temps_acces_minutes INTEGER,
    moyen_transport_principal VARCHAR(50),
    routes_acces VARCHAR(200),
    
    -- Contraintes
    saison_inondation BOOLEAN DEFAULT FALSE,
    saison_seche_acces BOOLEAN DEFAULT TRUE,
    
    -- Métadonnées
    date_definition DATE DEFAULT CURRENT_DATE,
    date_revision DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT population_positive CHECK (population_scolarisable >= 0),
    CONSTRAINT distance_positive CHECK (distance_moyenne_km >= 0)
);

-- Index pour zones_recrutement
CREATE INDEX idx_zones_etablissement ON zones_recrutement(etablissement_id);
CREATE INDEX idx_zones_geometry ON zones_recrutement USING GIST(geometry);
CREATE INDEX idx_zones_type ON zones_recrutement(type_zone);

-- Table des Bâtiments et Infrastructures
CREATE TABLE batiments (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    etablissement_id INTEGER NOT NULL REFERENCES etablissements_scolaires(id) ON DELETE CASCADE,
    
    -- Identification
    nom_batiment VARCHAR(100),
    type_batiment VARCHAR(50) CHECK (type_batiment IN (
        'SALLE_CLASSE', 'BUREAU', 'LABORATOIRE', 'BIBLIOTHEQUE',
        'CANTINE', 'INFIRMERIE', 'LOGEMENT', 'SANITAIRES', 'AUTRE'
    )),
    code_batiment VARCHAR(50),
    
    -- Caractéristiques
    nombre_etages INTEGER DEFAULT 1,
    nombre_salles INTEGER DEFAULT 1,
    superficie_m2 DECIMAL(10, 2),
    annee_construction INTEGER,
    materiau_construction VARCHAR(50),
    
    -- État
    etat_batiment VARCHAR(20) DEFAULT 'BON' CHECK (etat_batiment IN ('EXCELLENT', 'BON', 'MOYEN', 'MAUVAIS', 'DANGEREUX')),
    dernier_entretien DATE,
    prochain_entretien DATE,
    besoins_entretien TEXT,
    
    -- Sécurité
    conforme_normes BOOLEAN DEFAULT FALSE,
    extincteurs INTEGER DEFAULT 0,
    alarme_incendie BOOLEAN DEFAULT FALSE,
    
    -- Géolocalisation dans l'enceinte
    position_x DECIMAL(5, 2), -- Position relative dans l'établissement
    position_y DECIMAL(5, 2),
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT superficie_positive CHECK (superficie_m2 > 0),
    CONSTRAINT etages_positive CHECK (nombre_etages > 0)
);

-- Index pour batiments
CREATE INDEX idx_batiments_etablissement ON batiments(etablissement_id);
CREATE INDEX idx_batiments_type ON batiments(type_batiment);
CREATE INDEX idx_batiments_etat ON batiments(etat_batiment);

-- ============================================
-- MODULE 3: GESTION DES PERSONNELS
-- ============================================

-- Table des Enseignants
CREATE TABLE enseignants (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identité
    matricule VARCHAR(50) UNIQUE NOT NULL,
    nom VARCHAR(100) NOT NULL,
    prenoms VARCHAR(200) NOT NULL,
    sexe CHAR(1) CHECK (sexe IN ('M', 'F')),
    date_naissance DATE,
    lieu_naissance VARCHAR(100),
    nationalite VARCHAR(50) DEFAULT 'Centrafricaine',
    
    -- Contacts
    adresse TEXT,
    telephone VARCHAR(50),
    email VARCHAR(100),
    telephone_urgence VARCHAR(50),
    contact_urgence VARCHAR(100),
    
    -- Situation familiale
    situation_matrimoniale VARCHAR(20) CHECK (situation_matrimoniale IN ('CELIBATAIRE', 'MARIE', 'DIVORCE', 'VEUF')),
    nombre_enfants INTEGER DEFAULT 0,
    
    -- Formation et qualification
    niveau_etude VARCHAR(100),
    diplome_enseignant VARCHAR(100),
    specialite VARCHAR(200),
    annee_obtention_diplome INTEGER,
    etablissement_formation VARCHAR(200),
    
    -- Carrière
    statut VARCHAR(20) NOT NULL CHECK (statut IN ('TITULAIRE', 'CONTRACTUEL', 'VOLONTAIRE', 'STAGIAIRE')),
    date_recrutement DATE,
    anciennete INTEGER, -- En années (calculé automatiquement)
    echelon VARCHAR(20),
    indice INTEGER,
    
    -- Affectation actuelle
    etablissement_id INTEGER REFERENCES etablissements_scolaires(id),
    date_affectation DATE,
    type_affectation VARCHAR(30) CHECK (type_affectation IN ('TITULAIRE', 'REMPLACANT', 'DETACHE', 'MISSION')),
    
    -- Disciplines enseignées (sera détaillé dans une table séparée)
    disciplines TEXT[], -- Tableau des disciplines
    
    -- Informations administratives
    numero_cnss VARCHAR(50),
    numero_fiscal VARCHAR(50),
    banque VARCHAR(100),
    numero_compte VARCHAR(50),
    
    -- Santé
    groupe_sanguin VARCHAR(5),
    allergies TEXT,
    maladies_chroniques TEXT,
    
    -- Métadonnées
    photo_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    
    -- Contraintes
    CONSTRAINT date_naissance_valide CHECK (date_naissance <= CURRENT_DATE - INTERVAL '18 years'),
    CONSTRAINT enfants_positive CHECK (nombre_enfants >= 0)
);

-- Index pour enseignants
CREATE INDEX idx_enseignants_matricule ON enseignants(matricule);
CREATE INDEX idx_enseignants_nom_prenoms ON enseignants(nom, prenoms);
CREATE INDEX idx_enseignants_etablissement ON enseignants(etablissement_id);
CREATE INDEX idx_enseignants_statut ON enseignants(statut);
CREATE INDEX idx_enseignants_actif ON enseignants(actif);
CREATE INDEX idx_enseignants_nom_trgm ON enseignants USING GIN (nom gin_trgm_ops);

-- Table des Disciplines Enseignées par Enseignant
CREATE TABLE enseignants_disciplines (
    id SERIAL PRIMARY KEY,
    enseignant_id INTEGER NOT NULL REFERENCES enseignants(id) ON DELETE CASCADE,
    discipline_code VARCHAR(20) NOT NULL,
    niveau_enseignement VARCHAR(50), -- Ex: "Primaire", "Secondaire 1", "Secondaire 2"
    competence_niveau VARCHAR(20) CHECK (competence_niveau IN ('DEBUTANT', 'INTERMEDIAIRE', 'AVANCE', 'EXPERT')),
    date_validation DATE,
    valide_par INTEGER, -- Référence à users
    commentaires TEXT,
    
    -- Contrainte d'unicité
    UNIQUE(enseignant_id, discipline_code, niveau_enseignement)
);

-- Index pour enseignants_disciplines
CREATE INDEX idx_ens_disc_enseignant ON enseignants_disciplines(enseignant_id);
CREATE INDEX idx_ens_disc_discipline ON enseignants_disciplines(discipline_code);

-- Table des Élèves
CREATE TABLE eleves (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identité
    matricule VARCHAR(50) UNIQUE NOT NULL,
    nom VARCHAR(100) NOT NULL,
    prenoms VARCHAR(200) NOT NULL,
    sexe CHAR(1) CHECK (sexe IN ('M', 'F')),
    date_naissance DATE NOT NULL,
    lieu_naissance VARCHAR(100),
    nationalite VARCHAR(50) DEFAULT 'Centrafricaine',
    
    -- Situation familiale
    nom_pere VARCHAR(100),
    nom_mere VARCHAR(100),
    tuteur_legal VARCHAR(100),
    telephone_tuteur VARCHAR(50),
    adresse_tuteur TEXT,
    profession_pere VARCHAR(100),
    profession_mere VARCHAR(100),
    
    -- Scolarité
    etablissement_id INTEGER NOT NULL REFERENCES etablissements_scolaires(id),
    classe_actuelle_id INTEGER, -- Référence à classes (sera créée plus tard)
    date_inscription DATE NOT NULL,
    annee_scolaire_inscription VARCHAR(9), -- Ex: "2024-2025"
    statut VARCHAR(20) DEFAULT 'ACTIF' CHECK (statut IN ('ACTIF', 'INSCRIT', 'ABANDON', 'EXCLU', 'TRANSFERT', 'DIPLOME')),
    date_changement_statut DATE,
    motif_changement_statut TEXT,
    
    -- Informations santé
    groupe_sanguin VARCHAR(5),
    allergies TEXT,
    maladies_chroniques TEXT,
    handicap VARCHAR(100),
    amenagement_particulier TEXT,
    
    -- Bourse et aide
    boursier BOOLEAN DEFAULT FALSE,
    type_bourse VARCHAR(50),
    montant_bourse DECIMAL(10, 2),
    organisme_bourse VARCHAR(100),
    
    -- Transport
    moyen_transport VARCHAR(50),
    temps_trajet_minutes INTEGER,
    
    -- Métadonnées
    photo_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT date_naissance_valide CHECK (
        date_naissance <= CURRENT_DATE - INTERVAL '4 years' AND
        date_naissance >= CURRENT_DATE - INTERVAL '25 years'
    ),
    CONSTRAINT age_scolaire_valide CHECK (
        EXTRACT(YEAR FROM AGE(date_naissance)) BETWEEN 4 AND 25
    )
);

-- Index pour eleves
CREATE INDEX idx_eleves_matricule ON eleves(matricule);
CREATE INDEX idx_eleves_nom_prenoms ON eleves(nom, prenoms);
CREATE INDEX idx_eleves_etablissement ON eleves(etablissement_id);
CREATE INDEX idx_eleves_statut ON eleves(statut);
CREATE INDEX idx_eleves_date_naissance ON eleves(date_naissance);
CREATE INDEX idx_eleves_nom_trgm ON eleves USING GIN (nom gin_trgm_ops);

-- Table des Parents/Tuteurs
CREATE TABLE parents (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identité
    nom VARCHAR(100) NOT NULL,
    prenoms VARCHAR(200) NOT NULL,
    sexe CHAR(1) CHECK (sexe IN ('M', 'F')),
    date_naissance DATE,
    lieu_naissance VARCHAR(100),
    nationalite VARCHAR(50) DEFAULT 'Centrafricaine',
    
    -- Contacts
    adresse TEXT,
    telephone VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    profession VARCHAR(100),
    employeur VARCHAR(200),
    
    -- Relation avec élèves
    type_lien VARCHAR(20) CHECK (type_lien IN ('PERE', 'MERE', 'TUTEUR', 'FRERE', 'SOEUR', 'AUTRE')),
    responsable_legal BOOLEAN DEFAULT FALSE,
    autorise_recuperer BOOLEAN DEFAULT FALSE,
    
    -- Informations complémentaires
    niveau_etude VARCHAR(100),
    langue_parlee VARCHAR(100),
    revenu_mensuel DECIMAL(12, 2),
    situation_matrimoniale VARCHAR(20),
    
    -- Authentification
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255),
    last_login TIMESTAMP,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE
);

-- Index pour parents
CREATE INDEX idx_parents_nom_prenoms ON parents(nom, prenoms);
CREATE INDEX idx_parents_telephone ON parents(telephone);
CREATE INDEX idx_parents_username ON parents(username);

-- Table de liaison Élèves-Parents
CREATE TABLE eleves_parents (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    parent_id INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
    type_lien VARCHAR(20) NOT NULL CHECK (type_lien IN ('PERE', 'MERE', 'TUTEUR', 'FRERE', 'SOEUR', 'AUTRE')),
    responsable_principal BOOLEAN DEFAULT FALSE,
    autorise_infos_scolaires BOOLEAN DEFAULT TRUE,
    autorise_contact_urgence BOOLEAN DEFAULT TRUE,
    date_debut DATE DEFAULT CURRENT_DATE,
    date_fin DATE,
    
    -- Contrainte d'unicité
    UNIQUE(eleve_id, parent_id, type_lien)
);

-- Index pour eleves_parents
CREATE INDEX idx_eleves_parents_eleve ON eleves_parents(eleve_id);
CREATE INDEX idx_eleves_parents_parent ON eleves_parents(parent_id);

-- ============================================
-- MODULE 4: PÉDAGOGIE ET CLASSES
-- ============================================

-- Table des Cycles d'Enseignement
CREATE TABLE cycles_enseignement (
    id SERIAL PRIMARY KEY,
    code_cycle VARCHAR(10) UNIQUE NOT NULL,
    nom_cycle VARCHAR(100) NOT NULL,
    description TEXT,
    age_min INTEGER,
    age_max INTEGER,
    duree_annees INTEGER,
    niveau_education VARCHAR(50), -- Ex: "Primaire", "Secondaire inférieur"
    ordre INTEGER, -- Pour l'affichage
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Niveaux/Classes
CREATE TABLE niveaux_scolaires (
    id SERIAL PRIMARY KEY,
    code_niveau VARCHAR(10) UNIQUE NOT NULL,
    nom_niveau VARCHAR(100) NOT NULL, -- Ex: "CP1", "6ème", "Terminale"
    cycle_id INTEGER REFERENCES cycles_enseignement(id),
    ordre_dans_cycle INTEGER,
    age_theorique INTEGER,
    description TEXT,
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Classes (groupes d'élèves)
CREATE TABLE classes (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identification
    etablissement_id INTEGER NOT NULL REFERENCES etablissements_scolaires(id) ON DELETE CASCADE,
    niveau_id INTEGER NOT NULL REFERENCES niveaux_scolaires(id),
    code_classe VARCHAR(50), -- Ex: "6èmeA", "CP1-2024"
    annee_scolaire VARCHAR(9) NOT NULL, -- Ex: "2024-2025"
    
    -- Caractéristiques
    nom_classe VARCHAR(100),
    capacite_max INTEGER DEFAULT 40,
    effectif INTEGER DEFAULT 0,
    salle_affectee VARCHAR(50),
    
    -- Enseignants
    professeur_principal_id INTEGER REFERENCES enseignants(id),
    
    -- Horaires
    emploi_du_time_url VARCHAR(500),
    
    -- Métadonnées
    date_creation DATE DEFAULT CURRENT_DATE,
    date_fermeture DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    
    -- Contrainte d'unicité
    UNIQUE(etablissement_id, code_classe, annee_scolaire)
);

-- Index pour classes
CREATE INDEX idx_classes_etablissement ON classes(etablissement_id);
CREATE INDEX idx_classes_niveau ON classes(niveau_id);
CREATE INDEX idx_classes_annee ON classes(annee_scolaire);
CREATE INDEX idx_classes_actif ON classes(actif);

-- Table d'inscription des élèves aux classes
CREATE TABLE inscriptions_classe (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    
    -- Informations d'inscription
    annee_scolaire VARCHAR(9) NOT NULL,
    date_inscription DATE DEFAULT CURRENT_DATE,
    statut VARCHAR(20) DEFAULT 'INSCRIT' CHECK (statut IN ('INSCRIT', 'ADMIS', 'REDOUBLANT', 'TRANSFERT_IN', 'TRANSFERT_OUT', 'ABANDON')),
    numero_ordre INTEGER, -- Numéro dans la classe
    
    -- Résultats
    moyenne_generale DECIMAL(4, 2),
    decision VARCHAR(50), -- Ex: "Admis", "Redouble", "Ajourné"
    rang INTEGER,
    
    -- Observations
    observations TEXT,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT moyenne_valide CHECK (moyenne_generale BETWEEN 0 AND 20),
    UNIQUE(eleve_id, classe_id, annee_scolaire)
);

-- Index pour inscriptions_classe
CREATE INDEX idx_inscriptions_eleve ON inscriptions_classe(eleve_id);
CREATE INDEX idx_inscriptions_classe ON inscriptions_classe(classe_id);
CREATE INDEX idx_inscriptions_annee ON inscriptions_classe(annee_scolaire);
CREATE INDEX idx_inscriptions_statut ON inscriptions_classe(statut);

-- Table des Matières/Disciplines
CREATE TABLE matieres (
    id SERIAL PRIMARY KEY,
    code_matiere VARCHAR(20) UNIQUE NOT NULL,
    nom_matiere VARCHAR(100) NOT NULL,
    description TEXT,
    type_matiere VARCHAR(30) CHECK (type_matiere IN ('FONDAMENTALE', 'OPTIONNELLE', 'COMPLEMENTAIRE')),
    niveau_id INTEGER REFERENCES niveaux_scolaires(id),
    coefficient DECIMAL(3, 1) DEFAULT 1.0,
    volume_horaire_semaine INTEGER,
    couleur_affichage VARCHAR(7), -- Code hexadécimal
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Enseignements (qui enseigne quoi à quelle classe)
CREATE TABLE enseignements (
    id SERIAL PRIMARY KEY,
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    matiere_id INTEGER NOT NULL REFERENCES matieres(id),
    enseignant_id INTEGER NOT NULL REFERENCES enseignants(id),
    
    annee_scolaire VARCHAR(9) NOT NULL,
    volume_horaire_semaine INTEGER,
    jour_cours VARCHAR(50),
    heure_cours VARCHAR(50),
    
    -- Métadonnées
    date_debut DATE,
    date_fin DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contrainte d'unicité
    UNIQUE(classe_id, matiere_id, enseignant_id, annee_scolaire)
);

-- Index pour enseignements
CREATE INDEX idx_enseignements_classe ON enseignements(classe_id);
CREATE INDEX idx_enseignements_matiere ON enseignements(matiere_id);
CREATE INDEX idx_enseignements_enseignant ON enseignements(enseignant_id);

-- ============================================
-- MODULE 5: ÉVALUATIONS ET NOTES
-- ============================================

-- Table des Types d'Évaluation
CREATE TABLE types_evaluation (
    id SERIAL PRIMARY KEY,
    code_type VARCHAR(20) UNIQUE NOT NULL,
    nom_type VARCHAR(100) NOT NULL, -- Ex: "Devoir", "Composition", "Oral"
    coefficient DECIMAL(3, 2) DEFAULT 1.0,
    ponderation DECIMAL(5, 2) DEFAULT 0.0, -- Pourcentage dans la moyenne
    description TEXT,
    ordre_affichage INTEGER,
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Évaluations
CREATE TABLE evaluations (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identification
    code_evaluation VARCHAR(50) UNIQUE,
    type_evaluation_id INTEGER REFERENCES types_evaluation(id),
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    matiere_id INTEGER NOT NULL REFERENCES matieres(id),
    
    -- Description
    libelle VARCHAR(200) NOT NULL,
    description TEXT,
    annee_scolaire VARCHAR(9) NOT NULL,
    
    -- Période
    periode VARCHAR(50), -- Ex: "Trimestre 1", "Semestre 1"
    date_evaluation DATE,
    date_limite_saisie DATE,
    
    -- Paramètres
    bareme DECIMAL(5, 2) DEFAULT 20.0,
    coefficient DECIMAL(3, 2) DEFAULT 1.0,
    ponderation DECIMAL(5, 2), -- Pourcentage dans la moyenne de la matière
    
    -- État
    statut VARCHAR(20) DEFAULT 'PLANIFIE' CHECK (statut IN ('PLANIFIE', 'REALISE', 'CORRIGE', 'PUBLIE', 'ARCHIVE')),
    date_publication DATE,
    
    -- Métadonnées
    created_by INTEGER, -- Référence à users
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT bareme_positive CHECK (bareme > 0),
    CONSTRAINT coefficient_positive CHECK (coefficient > 0)
);

-- Index pour evaluations
CREATE INDEX idx_evaluations_classe ON evaluations(classe_id);
CREATE INDEX idx_evaluations_matiere ON evaluations(matiere_id);
CREATE INDEX idx_evaluations_type ON evaluations(type_evaluation_id);
CREATE INDEX idx_evaluations_statut ON evaluations(statut);
CREATE INDEX idx_evaluations_periode ON evaluations(periode);

-- Table des Notes
CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    evaluation_id INTEGER NOT NULL REFERENCES evaluations(id) ON DELETE CASCADE,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    
    -- Note
    note DECIMAL(5, 2),
    note_sur DECIMAL(5, 2) DEFAULT 20.0,
    appreciation TEXT,
    
    -- Absence/Justification
    absent BOOLEAN DEFAULT FALSE,
    justifie BOOLEAN DEFAULT FALSE,
    motif_absence TEXT,
    
    -- Saisie
    saisie_par INTEGER, -- Référence à users
    date_saisie TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    valide_par INTEGER, -- Référence à users
    date_validation TIMESTAMP,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT note_valide CHECK (note BETWEEN 0 AND note_sur),
    CONSTRAINT note_sur_positive CHECK (note_sur > 0),
    UNIQUE(evaluation_id, eleve_id)
);

-- Index pour notes
CREATE INDEX idx_notes_evaluation ON notes(evaluation_id);
CREATE INDEX idx_notes_eleve ON notes(eleve_id);
CREATE INDEX idx_notes_absent ON notes(absent);
CREATE INDEX idx_notes_date_saisie ON notes(date_saisie);

-- Table des Moyennes par Matière
CREATE TABLE moyennes_matieres (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    matiere_id INTEGER NOT NULL REFERENCES matieres(id),
    
    annee_scolaire VARCHAR(9) NOT NULL,
    periode VARCHAR(50), -- Ex: "Trimestre 1"
    
    -- Calculs
    moyenne DECIMAL(5, 2),
    coefficient DECIMAL(3, 1),
    points DECIMAL(6, 2), -- moyenne * coefficient
    rang INTEGER,
    
    -- Appréciation
    appreciation VARCHAR(100),
    observations TEXT,
    
    -- Métadonnées
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT moyenne_valide CHECK (moyenne BETWEEN 0 AND 20),
    UNIQUE(eleve_id, classe_id, matiere_id, annee_scolaire, periode)
);

-- Index pour moyennes_matieres
CREATE INDEX idx_moyennes_eleve ON moyennes_matieres(eleve_id);
CREATE INDEX idx_moyennes_classe ON moyennes_matieres(classe_id);
CREATE INDEX idx_moyennes_matiere ON moyennes_matieres(matiere_id);
CREATE INDEX idx_moyennes_periode ON moyennes_matieres(periode);

-- Table des Moyennes Générales
CREATE TABLE moyennes_generales (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    
    annee_scolaire VARCHAR(9) NOT NULL,
    periode VARCHAR(50), -- Ex: "Trimestre 1"
    
    -- Calculs
    moyenne_generale DECIMAL(5, 2),
    total_points DECIMAL(8, 2),
    total_coefficients DECIMAL(5, 2),
    rang INTEGER,
    
    -- Décision
    decision VARCHAR(50), -- Ex: "Admis", "Redouble", "Ajourné"
    mention VARCHAR(100), -- Ex: "Très Bien", "Bien"
    
    -- Métadonnées
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    validated_by INTEGER, -- Référence à users
    validated_at TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT moyenne_valide CHECK (moyenne_generale BETWEEN 0 AND 20),
    UNIQUE(eleve_id, classe_id, annee_scolaire, periode)
);

-- Index pour moyennes_generales
CREATE INDEX idx_mgen_eleve ON moyennes_generales(eleve_id);
CREATE INDEX idx_mgen_classe ON moyennes_generales(classe_id);
CREATE INDEX idx_mgen_periode ON moyennes_generales(periode);
CREATE INDEX idx_mgen_decision ON moyennes_generales(decision);

-- ============================================
-- MODULE 6: EXAMENS NATIONAUX
-- ============================================

-- Table des Sessions d'Examen
CREATE TABLE sessions_examen (
    id SERIAL PRIMARY KEY,
    code_session VARCHAR(50) UNIQUE NOT NULL,
    nom_session VARCHAR(200) NOT NULL, -- Ex: "CEP 2024", "BEPC 2024"
    type_examen VARCHAR(50) CHECK (type_examen IN ('CEP', 'BEPC', 'BAC', 'PROFESSIONNEL', 'AUTRE')),
    
    -- Période
    annee_scolaire VARCHAR(9) NOT NULL,
    date_debut_inscription DATE,
    date_fin_inscription DATE,
    date_debut_epreuves DATE,
    date_fin_epreuves DATE,
    date_proclamation DATE,
    
    -- Organisation
    niveau_cible INTEGER REFERENCES niveaux_scolaires(id),
    frais_inscription DECIMAL(10, 2),
    devise VARCHAR(3) DEFAULT 'XAF',
    
    -- État
    statut VARCHAR(20) DEFAULT 'PLANIFIE' CHECK (statut IN ('PLANIFIE', 'INSCRIPTIONS', 'EPREUVES', 'CORRECTION', 'PROCLAME', 'CLOTURE')),
    
    -- Métadonnées
    created_by INTEGER, -- Référence à users
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour sessions_examen
CREATE INDEX idx_sessions_code ON sessions_examen(code_session);
CREATE INDEX idx_sessions_type ON sessions_examen(type_examen);
CREATE INDEX idx_sessions_statut ON sessions_examen(statut);

-- Table des Centres d'Examen
CREATE TABLE centres_examen (
    id SERIAL PRIMARY KEY,
    session_id INTEGER NOT NULL REFERENCES sessions_examen(id) ON DELETE CASCADE,
    etablissement_id INTEGER NOT NULL REFERENCES etablissements_scolaires(id),
    
    -- Identification
    code_centre VARCHAR(50) UNIQUE NOT NULL,
    nom_centre VARCHAR(200),
    
    -- Capacité
    nombre_salles INTEGER DEFAULT 0,
    capacite_candidats INTEGER DEFAULT 0,
    
    -- Personnel
    president_centre VARCHAR(100),
    secretaire_centre VARCHAR(100),
    
    -- Contacts
    telephone_contact VARCHAR(50),
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contrainte d'unicité
    UNIQUE(session_id, etablissement_id)
);

-- Index pour centres_examen
CREATE INDEX idx_centres_session ON centres_examen(session_id);
CREATE INDEX idx_centres_etablissement ON centres_examen(etablissement_id);

-- Table des Inscriptions aux Examens
CREATE TABLE inscriptions_examen (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identification
    session_id INTEGER NOT NULL REFERENCES sessions_examen(id) ON DELETE CASCADE,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    centre_id INTEGER REFERENCES centres_examen(id),
    
    -- Informations inscription
    numero_candidat VARCHAR(50) UNIQUE,
    date_inscription DATE DEFAULT CURRENT_DATE,
    statut VARCHAR(20) DEFAULT 'INSCRIT' CHECK (statut IN ('INSCRIT', 'CONFIRME', 'ABSENT', 'ADMIS', 'ECHEC', 'ANNULE')),
    
    -- Paiement
    frais_payes DECIMAL(10, 2) DEFAULT 0,
    date_paiement DATE,
    mode_paiement VARCHAR(50),
    reference_paiement VARCHAR(100),
    
    -- Résultats
    moyenne_examen DECIMAL(5, 2),
    rang_centre INTEGER,
    rang_national INTEGER,
    decision VARCHAR(50), -- Ex: "Admis", "Ajourné"
    mention VARCHAR(100),
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT moyenne_examen_valide CHECK (moyenne_examen BETWEEN 0 AND 20),
    UNIQUE(session_id, eleve_id)
);

-- Index pour inscriptions_examen
CREATE INDEX idx_insc_examen_session ON inscriptions_examen(session_id);
CREATE INDEX idx_insc_examen_eleve ON inscriptions_examen(eleve_id);
CREATE INDEX idx_insc_examen_centre ON inscriptions_examen(centre_id);
CREATE INDEX idx_insc_examen_statut ON inscriptions_examen(statut);
CREATE INDEX idx_insc_examen_numero ON inscriptions_examen(numero_candidat);

-- Table des Épreuves d'Examen
CREATE TABLE epreuves_examen (
    id SERIAL PRIMARY KEY,
    session_id INTEGER NOT NULL REFERENCES sessions_examen(id) ON DELETE CASCADE,
    matiere_id INTEGER NOT NULL REFERENCES matieres(id),
    
    -- Informations épreuve
    code_epreuve VARCHAR(50) UNIQUE NOT NULL,
    nom_epreuve VARCHAR(200) NOT NULL,
    coefficient DECIMAL(3, 1) DEFAULT 1.0,
    duree_minutes INTEGER,
    bareme DECIMAL(5, 2) DEFAULT 20.0,
    
    -- Planning
    date_epreuve DATE,
    heure_debut TIME,
    heure_fin TIME,
    
    -- Organisation
    salle_affectee VARCHAR(100),
    surveillants TEXT[], -- Tableau des noms
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour epreuves_examen
CREATE INDEX idx_epreuves_session ON epreuves_examen(session_id);
CREATE INDEX idx_epreuves_matiere ON epreuves_examen(matiere_id);

-- Table des Notes d'Examen
CREATE TABLE notes_examen (
    id SERIAL PRIMARY KEY,
    inscription_id INTEGER NOT NULL REFERENCES inscriptions_examen(id) ON DELETE CASCADE,
    epreuve_id INTEGER NOT NULL REFERENCES epreuves_examen(id),
    
    -- Note
    note DECIMAL(5, 2),
    note_sur DECIMAL(5, 2),
    appreciation VARCHAR(100),
    
    -- Absence
    absent BOOLEAN DEFAULT FALSE,
    justifie BOOLEAN DEFAULT FALSE,
    
    -- Correction
    correcteur VARCHAR(100),
    date_correction DATE,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT note_valide CHECK (note BETWEEN 0 AND note_sur),
    UNIQUE(inscription_id, epreuve_id)
);

-- Index pour notes_examen
CREATE INDEX idx_notes_examen_inscription ON notes_examen(inscription_id);
CREATE INDEX idx_notes_examen_epreuve ON notes_examen(epreuve_id);

-- ============================================
-- MODULE 7: GESTION DES ABSENCES ET DISCIPLINE
-- ============================================

-- Table des Types d'Absence
CREATE TABLE types_absence (
    id SERIAL PRIMARY KEY,
    code_type VARCHAR(20) UNIQUE NOT NULL,
    nom_type VARCHAR(100) NOT NULL, -- Ex: "Maladie", "Familiale", "Sans motif"
    justifiee BOOLEAN DEFAULT FALSE,
    comptabilisee BOOLEAN DEFAULT TRUE, -- Comptée dans les absences
    couleur_affichage VARCHAR(7),
    ordre_affichage INTEGER,
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Absences
CREATE TABLE absences (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    
    -- Période absence
    date_absence DATE NOT NULL,
    heure_debut TIME,
    heure_fin TIME,
    duree_heures DECIMAL(4, 2),
    
    -- Type et motif
    type_absence_id INTEGER REFERENCES types_absence(id),
    motif TEXT,
    justificatif_url VARCHAR(500),
    
    -- Saisie
    saisie_par INTEGER, -- Référence à users
    date_saisie TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    valide_par INTEGER, -- Référence à users
    date_validation TIMESTAMP,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT duree_positive CHECK (duree_heures >= 0),
    UNIQUE(eleve_id, classe_id, date_absence)
);

-- Index pour absences
CREATE INDEX idx_absences_eleve ON absences(eleve_id);
CREATE INDEX idx_absences_classe ON absences(classe_id);
CREATE INDEX idx_absences_date ON absences(date_absence);
CREATE INDEX idx_absences_type ON absences(type_absence_id);

-- Table des Retards
CREATE TABLE retards (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    classe_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    
    -- Information retard
    date_retard DATE NOT NULL,
    heure_arrivee TIME NOT NULL,
    retard_minutes INTEGER,
    motif TEXT,
    
    -- Traitement
    avertissement BOOLEAN DEFAULT FALSE,
    sanction_id INTEGER, -- Référence à sanctions (à créer)
    
    -- Saisie
    constate_par INTEGER, -- Référence à users
    date_saisie TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT retard_positive CHECK (retard_minutes > 0)
);

-- Index pour retards
CREATE INDEX idx_retards_eleve ON retards(eleve_id);
CREATE INDEX idx_retards_classe ON retards(classe_id);
CREATE INDEX idx_retards_date ON retards(date_retard);

-- Table des Types de Sanction
CREATE TABLE types_sanction (
    id SERIAL PRIMARY KEY,
    code_type VARCHAR(20) UNIQUE NOT NULL,
    nom_type VARCHAR(100) NOT NULL, -- Ex: "Avertissement", "Blâme", "Exclusion"
    niveau_gravite INTEGER CHECK (niveau_gravite BETWEEN 1 AND 5),
    duree_max_jours INTEGER, -- Pour les exclusions
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Sanctions
CREATE TABLE sanctions (
    id SERIAL PRIMARY KEY,
    eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
    type_sanction_id INTEGER NOT NULL REFERENCES types_sanction(id),
    
    -- Description
    motif TEXT NOT NULL,
    date_sanction DATE NOT NULL,
    duree_jours INTEGER, -- Pour les exclusions
    date_fin DATE,
    
    -- Décision
    decide_par INTEGER NOT NULL, -- Référence à users
    commission_discipline BOOLEAN DEFAULT FALSE,
    membres_commission TEXT,
    
    -- Exécution
    executee BOOLEAN DEFAULT FALSE,
    date_execution DATE,
    observations_execution TEXT,
    
    -- Appel/Recours
    recours_depose BOOLEAN DEFAULT FALSE,
    decision_recours VARCHAR(100),
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour sanctions
CREATE INDEX idx_sanctions_eleve ON sanctions(eleve_id);
CREATE INDEX idx_sanctions_type ON sanctions(type_sanction_id);
CREATE INDEX idx_sanctions_date ON sanctions(date_sanction);

-- ============================================
-- MODULE 8: COMMUNICATION ET DOCUMENTS
-- ============================================

-- Table des Types de Communication
CREATE TABLE types_communication (
    id SERIAL PRIMARY KEY,
    code_type VARCHAR(20) UNIQUE NOT NULL,
    nom_type VARCHAR(100) NOT NULL, -- Ex: "Annonce", "Alerte", "Rappel"
    destinataires VARCHAR(50) CHECK (destinataires IN ('ELEVES', 'PARENTS', 'ENSEIGNANTS', 'TOUS')),
    priorite INTEGER CHECK (priorite BETWEEN 1 AND 5),
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Communications
CREATE TABLE communications (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identification
    type_communication_id INTEGER REFERENCES types_communication(id),
    etablissement_id INTEGER REFERENCES etablissements_scolaires(id),
    classe_id INTEGER REFERENCES classes(id),
    
    -- Contenu
    titre VARCHAR(200) NOT NULL,
    contenu TEXT NOT NULL,
    piece_jointe_url VARCHAR(500),
    
    -- Diffusion
    date_publication TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_expiration DATE,
    diffuse_par INTEGER, -- Référence à users
    
    -- Destinataires
    destinataire_type VARCHAR(20) CHECK (destinataire_type IN ('TOUS', 'CLASSE', 'NIVEAU', 'INDIVIDUEL')),
    destinataire_ids INTEGER[], -- IDs des destinataires spécifiques
    
    -- Statistiques
    nombre_vus INTEGER DEFAULT 0,
    nombre_confirmes INTEGER DEFAULT 0,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE
);

-- Index pour communications
CREATE INDEX idx_comms_type ON communications(type_communication_id);
CREATE INDEX idx_comms_etablissement ON communications(etablissement_id);
CREATE INDEX idx_comms_classe ON communications(classe_id);
CREATE INDEX idx_comms_date_pub ON communications(date_publication);
CREATE INDEX idx_comms_actif ON communications(actif);

-- Table des Documents Scolaires
CREATE TABLE documents_scolaires (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identification
    type_document VARCHAR(50) CHECK (type_document IN (
        'BULLETIN', 'CERTIFICAT', 'ATTESTATION', 'RELEVE', 
        'CONVOCATION', 'AUTORISATION', 'AUTRE'
    )),
    eleve_id INTEGER REFERENCES eleves(id),
    etablissement_id INTEGER REFERENCES etablissements_scolaires(id),
    
    -- Contenu
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    annee_scolaire VARCHAR(9),
    periode VARCHAR(50),
    
    -- Fichier
    fichier_url VARCHAR(500) NOT NULL,
    format_fichier VARCHAR(10),
    taille_octets INTEGER,
    
    -- Sécurité
    hash_verification VARCHAR(64), -- SHA-256
    signe_numériquement BOOLEAN DEFAULT FALSE,
    certificat_signeur VARCHAR(500),
    
    -- Métadonnées
    genere_par INTEGER, -- Référence à users
    date_generation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    telecharge_count INTEGER DEFAULT 0,
    last_download TIMESTAMP,
    
    -- Contraintes
    CONSTRAINT taille_positive CHECK (taille_octets > 0)
);

-- Index pour documents_scolaires
CREATE INDEX idx_docs_eleve ON documents_scolaires(eleve_id);
CREATE INDEX idx_docs_etablissement ON documents_scolaires(etablissement_id);
CREATE INDEX idx_docs_type ON documents_scolaires(type_document);
CREATE INDEX idx_docs_date_gen ON documents_scolaires(date_generation);

-- ============================================
-- MODULE 9: STATISTIQUES ET REPORTING
-- ============================================

-- Table des Indicateurs Statistiques
CREATE TABLE indicateurs_statistiques (
    id SERIAL PRIMARY KEY,
    code_indicateur VARCHAR(50) UNIQUE NOT NULL,
    nom_indicateur VARCHAR(200) NOT NULL,
    description TEXT,
    type_indicateur VARCHAR(50) CHECK (type_indicateur IN (
        'EFFECTIF', 'REUSSITE', 'ABSENTEISME', 'INFRASTRUCTURE', 'PERSONNEL', 'FINANCIER'
    )),
    unite_mesure VARCHAR(50),
    formule_calcul TEXT,
    seuil_alerte_bas DECIMAL(10, 2),
    seuil_alerte_haut DECIMAL(10, 2),
    periodicite VARCHAR(20) DEFAULT 'MENSUEL' CHECK (periodicite IN ('QUOTIDIEN', 'HEBDOMADAIRE', 'MENSUEL', 'TRIMESTRIEL', 'ANNUEL')),
    actif BOOLEAN DEFAULT TRUE
);

-- Table des Valeurs d'Indicateurs
CREATE TABLE valeurs_indicateurs (
    id SERIAL PRIMARY KEY,
    indicateur_id INTEGER NOT NULL REFERENCES indicateurs_statistiques(id) ON DELETE CASCADE,
    etablissement_id INTEGER REFERENCES etablissements_scolaires(id),
    inspection_id INTEGER REFERENCES inspections_academiques(id),
    region_id INTEGER REFERENCES regions(id),
    
    -- Période
    annee_scolaire VARCHAR(9),
    periode VARCHAR(50), -- Ex: "Trimestre 1", "Mai 2024"
    date_valeur DATE NOT NULL,
    
    -- Valeurs
    valeur DECIMAL(15, 4),
    valeur_cible DECIMAL(15, 4),
    evolution DECIMAL(10, 4), -- Pourcentage d'évolution
    
    -- Métadonnées
    source_donnees VARCHAR(100),
    confidence_niveau INTEGER CHECK (confidence_niveau BETWEEN 1 AND 5),
    calcul_par INTEGER, -- Référence à users
    calcul_le TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    UNIQUE(indicateur_id, etablissement_id, inspection_id, region_id, annee_scolaire, periode, date_valeur)
);

-- Index pour valeurs_indicateurs
CREATE INDEX idx_valeurs_indicateur ON valeurs_indicateurs(indicateur_id);
CREATE INDEX idx_valeurs_etablissement ON valeurs_indicateurs(etablissement_id);
CREATE INDEX idx_valeurs_inspection ON valeurs_indicateurs(inspection_id);
CREATE INDEX idx_valeurs_region ON valeurs_indicateurs(region_id);
CREATE INDEX idx_valeurs_date ON valeurs_indicateurs(date_valeur);

-- Table des Rapports Automatisés
CREATE TABLE rapports_automatises (
    id SERIAL PRIMARY KEY,
    code_rapport VARCHAR(50) UNIQUE NOT NULL,
    nom_rapport VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- Configuration
    type_rapport VARCHAR(50) CHECK (type_rapport IN ('STATISTIQUE', 'FINANCIER', 'PEDAGOGIQUE', 'ADMINISTRATIF')),
    periodicite VARCHAR(20) CHECK (periodicite IN ('QUOTIDIEN', 'HEBDOMADAIRE', 'MENSUEL', 'TRIMESTRIEL', 'ANNUEL', 'PONCTUEL')),
    destinateurs INTEGER[], -- IDs des rôles/users
    template_url VARCHAR(500),
    
    -- Paramètres
    parametres JSONB DEFAULT '{}',
    condition_declenchement TEXT,
    
    -- Exécution
    derniere_execution TIMESTAMP,
    prochaine_execution TIMESTAMP,
    statut VARCHAR(20) DEFAULT 'ACTIF' CHECK (statut IN ('ACTIF', 'INACTIF', 'ERREUR')),
    
    -- Métadonnées
    created_by INTEGER, -- Référence à users
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour rapports_automatises
CREATE INDEX idx_rapports_code ON rapports_automatises(code_rapport);
CREATE INDEX idx_rapports_type ON rapports_automatises(type_rapport);
CREATE INDEX idx_rapports_statut ON rapports_automatises(statut);
CREATE INDEX idx_rapports_prochaine ON rapports_automatises(prochaine_execution);

-- ============================================
-- MODULE 10: AUTHENTIFICATION ET SÉCURITÉ
-- ============================================

-- Table des Utilisateurs (Staff administratif)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE,
    
    -- Identité
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE,
    telephone VARCHAR(50) UNIQUE,
    
    -- Authentification
    password_hash VARCHAR(255) NOT NULL,
    salt VARCHAR(50),
    must_change_password BOOLEAN DEFAULT TRUE,
    password_changed_at TIMESTAMP,
    
    -- Profil
    nom VARCHAR(100) NOT NULL,
    prenoms VARCHAR(200) NOT NULL,
    sexe CHAR(1) CHECK (sexe IN ('M', 'F')),
    date_naissance DATE,
    photo_url VARCHAR(500),
    
    -- Rôle et affectation
    role VARCHAR(50) NOT NULL CHECK (role IN (
        'SUPER_ADMIN', 'ADMIN_REGIONAL', 'INSPECTEUR', 
        'DIRECTEUR_ETABLISSEMENT', 'ENSEIGNANT', 'PARENT', 
        'SECRETAIRE', 'COMPTABLE', 'SUPPORT'
    )),
    etablissement_id INTEGER REFERENCES etablissements_scolaires(id),
    inspection_id INTEGER REFERENCES inspections_academiques(id),
    region_id INTEGER REFERENCES regions(id),
    
    -- Contacts
    adresse TEXT,
    telephone_urgence VARCHAR(50),
    
    -- Sécurité
    is_active BOOLEAN DEFAULT TRUE,
    is_locked BOOLEAN DEFAULT FALSE,
    login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP,
    
    -- Sessions
    last_login TIMESTAMP,
    last_login_ip INET,
    current_login TIMESTAMP,
    current_login_ip INET,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INTEGER,
    
    -- Contraintes
    CONSTRAINT fk_etablissement FOREIGN KEY (etablissement_id) REFERENCES etablissements_scolaires(id),
    CONSTRAINT fk_inspection FOREIGN KEY (inspection_id) REFERENCES inspections_academiques(id),
    CONSTRAINT fk_region FOREIGN KEY (region_id) REFERENCES regions(id)
);

-- Index pour users
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_etablissement ON users(etablissement_id);
CREATE INDEX idx_users_inspection ON users(inspection_id);
CREATE INDEX idx_users_region ON users(region_id);
CREATE INDEX idx_users_is_active ON users(is_active);

-- Table des Permissions
CREATE TABLE permissions (
    id SERIAL PRIMARY KEY,
    code_permission VARCHAR(50) UNIQUE NOT NULL,
    nom_permission VARCHAR(100) NOT NULL,
    description TEXT,
    module VARCHAR(50),
    action VARCHAR(50),
    resource VARCHAR(50)
);

-- Table des Rôles (hiérarchie des permissions)
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    code_role VARCHAR(50) UNIQUE NOT NULL,
    nom_role VARCHAR(100) NOT NULL,
    description TEXT,
    niveau_hierarchie INTEGER,
    parent_role_id INTEGER REFERENCES roles(id),
    actif BOOLEAN DEFAULT TRUE
);

-- Table de liaison Rôles-Permissions
CREATE TABLE roles_permissions (
    role_id INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_id INTEGER NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    granted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    granted_by INTEGER REFERENCES users(id),
    
    PRIMARY KEY (role_id, permission_id)
);

-- Table des Sessions Utilisateurs
CREATE TABLE user_sessions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    refresh_token VARCHAR(255),
    
    -- Informations session
    ip_address INET,
    user_agent TEXT,
    device_info JSONB,
    
    -- Localisation
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Validité
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- État
    is_active BOOLEAN DEFAULT TRUE,
    logout_at TIMESTAMP,
    logout_reason VARCHAR(100)
);

-- Index pour user_sessions
CREATE INDEX idx_sessions_user ON user_sessions(user_id);
CREATE INDEX idx_sessions_token ON user_sessions(session_token);
CREATE INDEX idx_sessions_expires ON user_sessions(expires_at);
CREATE INDEX idx_sessions_active ON user_sessions(is_active);

-- Table des Logs d'Activité
CREATE TABLE activity_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    
    -- Action
    action_type VARCHAR(50) NOT NULL,
    action_description TEXT NOT NULL,
    resource_type VARCHAR(50),
    resource_id INTEGER,
    
    -- Détails
    old_values JSONB,
    new_values JSONB,
    changes JSONB,
    
    -- Contexte
    ip_address INET,
    user_agent TEXT,
    url_path VARCHAR(500),
    http_method VARCHAR(10),
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Index pour performances
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Index pour activity_logs
CREATE INDEX idx_logs_user ON activity_logs(user_id);
CREATE INDEX idx_logs_action_type ON activity_logs(action_type);
CREATE INDEX idx_logs_resource ON activity_logs(resource_type, resource_id);
CREATE INDEX idx_logs_created_at ON activity_logs(created_at);

-- ============================================
-- MODULE 11: AUDIT ET CONFORMITÉ
-- ============================================

-- Table des Audits de Sécurité
CREATE TABLE security_audits (
    id SERIAL PRIMARY KEY,
    audit_type VARCHAR(50) NOT NULL CHECK (audit_type IN ('LOGIN', 'PERMISSION', 'DATA_ACCESS', 'CONFIG_CHANGE')),
    
    -- Sujet
    user_id INTEGER REFERENCES users(id),
    target_user_id INTEGER REFERENCES users(id),
    resource_type VARCHAR(50),
    resource_id INTEGER,
    
    -- Détails
    action VARCHAR(100) NOT NULL,
    description TEXT,
    metadata JSONB,
    
    -- Résultat
    success BOOLEAN NOT NULL,
    error_message TEXT,
    
    -- Contexte
    ip_address INET,
    user_agent TEXT,
    location_info JSONB,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour security_audits
CREATE INDEX idx_sec_audits_user ON security_audits(user_id);
CREATE INDEX idx_sec_audits_type ON security_audits(audit_type);
CREATE INDEX idx_sec_audits_success ON security_audits(success);
CREATE INDEX idx_sec_audits_created_at ON security_audits(created_at);

-- Table des Conformités RGPD
CREATE TABLE gdpr_compliance (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    
    -- Consentements
    consent_data_collection BOOLEAN DEFAULT FALSE,
    consent_data_processing BOOLEAN DEFAULT FALSE,
    consent_communications BOOLEAN DEFAULT FALSE,
    
    -- Droit à l'oubli
    data_retention_policy VARCHAR(50),
    scheduled_deletion_date DATE,
    deletion_executed BOOLEAN DEFAULT FALSE,
    deletion_executed_at TIMESTAMP,
    
    -- Accès aux données
    last_data_access_request DATE,
    last_data_portability_request DATE,
    
    -- Métadonnées
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour gdpr_compliance
CREATE INDEX idx_gdpr_user ON gdpr_compliance(user_id);
CREATE INDEX idx_gdpr_deletion ON gdpr_compliance(scheduled_deletion_date, deletion_executed);



-- ============================================
-- FONCTIONS ET TRIGGERS UTILES
-- ============================================

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Appliquer le trigger aux tables qui ont updated_at
DO $$ 
DECLARE 
    t text;
BEGIN 
    FOR t IN 
        SELECT table_name 
        FROM information_schema.columns 
        WHERE column_name = 'updated_at' 
        AND table_schema = 'public'
    LOOP
        EXECUTE format('
            DROP TRIGGER IF EXISTS update_%s_updated_at ON %s;
            CREATE TRIGGER update_%s_updated_at
            BEFORE UPDATE ON %s
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at_column();
        ', t, t, t, t);
    END LOOP;
END;
$$;

-- Fonction pour calculer l'ancienneté automatiquement
CREATE OR REPLACE FUNCTION calculate_anciennete()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.date_recrutement IS NOT NULL THEN
        NEW.anciennete = EXTRACT(YEAR FROM AGE(CURRENT_DATE, NEW.date_recrutement));
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour calculer l'ancienneté des enseignants
CREATE TRIGGER calculate_enseignant_anciennete
BEFORE INSERT OR UPDATE ON enseignants
FOR EACH ROW
EXECUTE FUNCTION calculate_anciennete();

-- Fonction pour mettre à jour les statistiques d'inspection
CREATE OR REPLACE FUNCTION update_inspection_stats()
RETURNS TRIGGER AS $$
BEGIN
    -- Mettre à jour le nombre d'établissements dans l'inspection
    UPDATE inspections_academiques ia
    SET nombre_etablissements = (
        SELECT COUNT(*) 
        FROM etablissements_scolaires es 
        WHERE es.inspection_id = ia.id AND es.actif = TRUE
    )
    WHERE ia.id = NEW.inspection_id OR ia.id = OLD.inspection_id;
    
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger pour les établissements
CREATE TRIGGER update_inspection_stats_trigger
AFTER INSERT OR UPDATE OR DELETE ON etablissements_scolaires
FOR EACH ROW
EXECUTE FUNCTION update_inspection_stats();

-- ============================================
-- COMMENTAIRES SUR LES TABLES
-- ============================================

COMMENT ON TABLE regions IS 'Table des 8 régions administratives de la RCA plus Bangui';
COMMENT ON TABLE inspections_academiques IS 'Inspections académiques régionales, préfectorales et d''arrondissements';
COMMENT ON TABLE etablissements_scolaires IS 'Tous les établissements scolaires de la RCA avec leurs caractéristiques';
COMMENT ON TABLE zones_recrutement IS 'Zones géographiques de recrutement de chaque établissement';
COMMENT ON TABLE enseignants IS 'Enseignants avec leurs qualifications et affectations';
COMMENT ON TABLE eleves IS 'Élèves inscrits dans le système éducatif';
COMMENT ON TABLE parents IS 'Parents et tuteurs légaux des élèves';
COMMENT ON TABLE classes IS 'Classes (groupes) d''élèves par niveau et établissement';
COMMENT ON TABLE evaluations IS 'Évaluations pédagogiques (devoirs, compositions)';
COMMENT ON TABLE notes IS 'Notes des élèves par évaluation';
COMMENT ON TABLE sessions_examen IS 'Sessions d''examens nationaux (CEP, BEPC, BAC)';
COMMENT ON TABLE absences IS 'Suivi des absences des élèves';
COMMENT ON TABLE communications IS 'Communications entre l''école, les parents et les élèves';
COMMENT ON TABLE users IS 'Utilisateurs du système (personnel administratif)';
COMMENT ON TABLE activity_logs IS 'Journal d''audit des actions des utilisateurs';
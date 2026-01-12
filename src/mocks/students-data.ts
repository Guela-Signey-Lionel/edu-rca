export const mockStudents = [
  // Lycée Barthélémy Boganda (school-1)
  { id: 'student-1', matricule: 'BG2024001', firstName: 'Jean-Pierre', lastName: 'Koyamba', dateOfBirth: '2008-03-15', gender: 'Masculin', schoolId: 'school-1', class: 'Terminale C', parentName: 'Marie Koyamba', parentPhone: '+236 70 12 34 56' },
  { id: 'student-2', matricule: 'BG2024002', firstName: 'Sylvie', lastName: 'Nzapali', dateOfBirth: '2007-08-22', gender: 'Féminin', schoolId: 'school-1', class: 'Terminale D', parentName: 'Paul Nzapali', parentPhone: '+236 70 23 45 67' },
  { id: 'student-3', matricule: 'BG2024003', firstName: 'Emmanuel', lastName: 'Bangui', dateOfBirth: '2008-11-10', gender: 'Masculin', schoolId: 'school-1', class: 'Première S', parentName: 'Jeanne Bangui', parentPhone: '+236 70 34 56 78' },
  { id: 'student-4', matricule: 'BG2024004', firstName: 'Fatima', lastName: 'Ousman', dateOfBirth: '2009-01-05', gender: 'Féminin', schoolId: 'school-1', class: 'Première L', parentName: 'Ahmed Ousman', parentPhone: '+236 70 45 67 89' },
  { id: 'student-5', matricule: 'BG2024005', firstName: 'Christian', lastName: 'Mboli', dateOfBirth: '2008-06-18', gender: 'Masculin', schoolId: 'school-1', class: 'Seconde A', parentName: 'Thérèse Mboli', parentPhone: '+236 70 56 78 90' },

  // Collège Notre-Dame (school-2)
  { id: 'student-6', matricule: 'ND2024001', firstName: 'Grace', lastName: 'Yakoma', dateOfBirth: '2010-04-12', gender: 'Féminin', schoolId: 'school-2', class: '3ème', parentName: 'Joseph Yakoma', parentPhone: '+236 70 67 89 01' },
  { id: 'student-7', matricule: 'ND2024002', firstName: 'David', lastName: 'Ngbandi', dateOfBirth: '2011-09-25', gender: 'Masculin', schoolId: 'school-2', class: '4ème', parentName: 'Sophie Ngbandi', parentPhone: '+236 70 78 90 12' },
  { id: 'student-8', matricule: 'ND2024003', firstName: 'Ange', lastName: 'Kette', dateOfBirth: '2010-12-08', gender: 'Féminin', schoolId: 'school-2', class: '3ème', parentName: 'Pierre Kette', parentPhone: '+236 70 89 01 23' },

  // École Primaire Lakouanga (school-3)
  { id: 'student-9', matricule: 'LK2024001', firstName: 'Samuel', lastName: 'Zande', dateOfBirth: '2013-02-14', gender: 'Masculin', schoolId: 'school-3', class: 'CM2', parentName: 'Rachel Zande', parentPhone: '+236 70 90 12 34' },
  { id: 'student-10', matricule: 'LK2024002', firstName: 'Esther', lastName: 'Banda', dateOfBirth: '2014-07-20', gender: 'Féminin', schoolId: 'school-3', class: 'CM1', parentName: 'Daniel Banda', parentPhone: '+236 70 01 23 45' },

  // Lycée Technique de Bangui (school-4)
  { id: 'student-11', matricule: 'LTB2024001', firstName: 'Michel', lastName: 'Gbaya', dateOfBirth: '2007-05-30', gender: 'Masculin', schoolId: 'school-4', class: 'Terminale F1', parentName: 'Martine Gbaya', parentPhone: '+236 70 12 45 78' },
  { id: 'student-12', matricule: 'LTB2024002', firstName: 'Rosine', lastName: 'Mandja', dateOfBirth: '2008-10-15', gender: 'Féminin', schoolId: 'school-4', class: 'Première F2', parentName: 'André Mandja', parentPhone: '+236 70 23 56 89' },

  // Lycée de Bimbo (school-7)
  { id: 'student-13', matricule: 'BIM2024001', firstName: 'Patrick', lastName: 'Bimbo', dateOfBirth: '2008-03-22', gender: 'Masculin', schoolId: 'school-7', class: 'Terminale A', parentName: 'Claudine Bimbo', parentPhone: '+236 70 34 67 90' },
  { id: 'student-14', matricule: 'BIM2024002', firstName: 'Nadège', lastName: 'Damara', dateOfBirth: '2009-08-11', gender: 'Féminin', schoolId: 'school-7', class: 'Première C', parentName: 'François Damara', parentPhone: '+236 70 45 78 01' },

  // Lycée de Mbaïki (school-10)
  { id: 'student-15', matricule: 'MBK2024001', firstName: 'Rodrigue', lastName: 'Lobaye', dateOfBirth: '2007-11-28', gender: 'Masculin', schoolId: 'school-10', class: 'Terminale D', parentName: 'Hélène Lobaye', parentPhone: '+236 70 56 89 12' },
  { id: 'student-16', matricule: 'MBK2024002', firstName: 'Joséphine', lastName: 'Mbaïki', dateOfBirth: '2008-04-17', gender: 'Féminin', schoolId: 'school-10', class: 'Première S', parentName: 'Gaston Mbaïki', parentPhone: '+236 70 67 90 23' },

  // Lycée de Bouar (school-12)
  { id: 'student-17', matricule: 'BOU2024001', firstName: 'Serge', lastName: 'Nana', dateOfBirth: '2008-01-09', gender: 'Masculin', schoolId: 'school-12', class: 'Terminale C', parentName: 'Véronique Nana', parentPhone: '+236 70 78 01 34' },
  { id: 'student-18', matricule: 'BOU2024002', firstName: 'Clarisse', lastName: 'Bouar', dateOfBirth: '2009-06-24', gender: 'Féminin', schoolId: 'school-12', class: 'Première L', parentName: 'Mathieu Bouar', parentPhone: '+236 70 89 12 45' },

  // Lycée de Berbérati (school-15)
  { id: 'student-19', matricule: 'BER2024001', firstName: 'Thierry', lastName: 'Kadéï', dateOfBirth: '2007-09-13', gender: 'Masculin', schoolId: 'school-15', class: 'Terminale S', parentName: 'Angélique Kadéï', parentPhone: '+236 70 90 23 56' },
  { id: 'student-20', matricule: 'BER2024002', firstName: 'Béatrice', lastName: 'Carnot', dateOfBirth: '2008-12-05', gender: 'Féminin', schoolId: 'school-15', class: 'Première D', parentName: 'Léon Carnot', parentPhone: '+236 70 01 34 67' },

  // Lycée de Bossangoa (school-21)
  { id: 'student-21', matricule: 'BOS2024001', firstName: 'Alain', lastName: 'Ouham', dateOfBirth: '2008-02-28', gender: 'Masculin', schoolId: 'school-21', class: 'Terminale C', parentName: 'Monique Ouham', parentPhone: '+236 70 12 56 89' },
  { id: 'student-22', matricule: 'BOS2024002', firstName: 'Chantal', lastName: 'Bouca', dateOfBirth: '2009-07-16', gender: 'Féminin', schoolId: 'school-21', class: 'Première A', parentName: 'Gilbert Bouca', parentPhone: '+236 70 23 67 90' },

  // Lycée de Kaga-Bandoro (school-30)
  { id: 'student-23', matricule: 'KGB2024001', firstName: 'Fabrice', lastName: 'Gribizi', dateOfBirth: '2007-10-21', gender: 'Masculin', schoolId: 'school-30', class: 'Terminale D', parentName: 'Sylvie Gribizi', parentPhone: '+236 70 34 78 01' },
  { id: 'student-24', matricule: 'KGB2024002', firstName: 'Henriette', lastName: 'Kaga', dateOfBirth: '2008-05-08', gender: 'Féminin', schoolId: 'school-30', class: 'Première S', parentName: 'Robert Kaga', parentPhone: '+236 70 45 89 12' },

  // Lycée de Bambari (school-34)
  { id: 'student-25', matricule: 'BAM2024001', firstName: 'Olivier', lastName: 'Ouaka', dateOfBirth: '2008-08-19', gender: 'Masculin', schoolId: 'school-34', class: 'Terminale C', parentName: 'Pauline Ouaka', parentPhone: '+236 70 56 90 23' },
  { id: 'student-26', matricule: 'BAM2024002', firstName: 'Isabelle', lastName: 'Bambari', dateOfBirth: '2009-03-12', gender: 'Féminin', schoolId: 'school-34', class: 'Première L', parentName: 'Jacques Bambari', parentPhone: '+236 70 67 01 34' },

  // Lycée de Bangassou (school-46)
  { id: 'student-27', matricule: 'BGS2024001', firstName: 'Éric', lastName: 'Mbomou', dateOfBirth: '2007-12-07', gender: 'Masculin', schoolId: 'school-46', class: 'Terminale S', parentName: 'Catherine Mbomou', parentPhone: '+236 70 78 12 45' },
  { id: 'student-28', matricule: 'BGS2024002', firstName: 'Lucie', lastName: 'Rafaï', dateOfBirth: '2008-06-29', gender: 'Féminin', schoolId: 'school-46', class: 'Première D', parentName: 'Bernard Rafaï', parentPhone: '+236 70 89 23 56' },

  // Lycée de Birao (school-37)
  { id: 'student-29', matricule: 'BIR2024001', firstName: 'Norbert', lastName: 'Vakaga', dateOfBirth: '2008-09-14', gender: 'Masculin', schoolId: 'school-37', class: 'Terminale A', parentName: 'Germaine Vakaga', parentPhone: '+236 70 90 34 67' },
  { id: 'student-30', matricule: 'BIR2024002', firstName: 'Odette', lastName: 'Birao', dateOfBirth: '2009-02-03', gender: 'Féminin', schoolId: 'school-37', class: 'Première C', parentName: 'Hubert Birao', parentPhone: '+236 70 01 45 78' }
];
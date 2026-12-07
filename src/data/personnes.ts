// Artistes, personnalités, intervenants, musiciens et comédiens présents dans les reportages.
// Les articles où chaque personne apparaît sont retrouvés automatiquement à la construction du site :
// on cherche « cle » (ou, à défaut, le nom) dans le titre et le texte des articles.

export type Categorie = 'artistes' | 'personnalites' | 'intervenants' | 'musiciens' | 'comediens';

export interface Personne {
	nom: string;
	/** Nom de classement (alphabétique) ; par défaut, le dernier mot du nom. */
	tri?: string;
	categorie: Categorie;
	role: string;
	/** Photo imposée (nom de fichier dans public/images), à la place du choix automatique. */
	photo?: string;
	/** Texte cherché dans les articles, quand il diffère du nom. */
	cle?: string;
}

export const CATEGORIES: { id: Categorie; titre: string; intro: string }[] = [
	{ id: 'artistes', titre: 'Artistes', intro: 'Peintres, sculpteurs, photographes et plasticiens exposés au musée ou présents aux vernissages.' },
	{ id: 'personnalites', titre: 'Personnalités', intro: 'Élus, directeurs du musée, familles des artistes et du poète, galeristes.' },
	{ id: 'intervenants', titre: 'Intervenants', intro: 'Conférenciers, universitaires, écrivains et poètes invités, notamment aux Journées Paul Valéry.' },
	{ id: 'musiciens', titre: 'Musiciens', intro: 'Instrumentistes et chanteurs des lectures musicales et des spectacles.' },
	{ id: 'comediens', titre: 'Comédiens et conteurs', intro: 'Comédiens et lecteurs qui ont prêté leur voix aux textes de Paul Valéry et des poètes.' },
];

export const PERSONNES: Personne[] = [
	// Artistes
	{ nom: 'Bashar Alhroub', categorie: 'artistes', role: 'Peintre, exposé à « 4 à 4 » en 2020 puis seul avec « Arborescences » en 2024' },
	{ nom: 'Brigitte Aubignac', categorie: 'artistes', role: 'Peintre, exposée à « En regard » (2024-2025)' },
	{ nom: 'Vincent Bioulès', categorie: 'artistes', role: 'Peintre, auteur du portrait de Paul Valéry acquis par le musée en 2021' },
	{ nom: 'André Cervera', categorie: 'artistes', role: 'Peintre sétois, « Carambolages » (2026)' },
	{ nom: 'Jean-Charles Blais', categorie: 'artistes', role: 'Peintre, présent dans « La Figuration libre » (2015)' },
	{ nom: 'Rémi Blanchard', categorie: 'artistes', role: 'Peintre de la Figuration libre (2015)' },
	{ nom: 'François Boisrond', categorie: 'artistes', role: 'Peintre de la Figuration libre, rétrospective au musée en 2022' },
	{ nom: 'Cécile Borne', categorie: 'artistes', role: 'Artiste, exposée à « 4 à 4 » en 2020' },
	{ nom: 'Alain Campos', categorie: 'artistes', role: 'Peintre, ancien du collectif Banlieue-Banlieue ; performance à la Nuit des musées 2017, « 4 à 4 » en 2022 (disparu en novembre 2022)' },
	{ nom: 'Antonio Gallego', categorie: 'artistes', role: 'Peintre, ancien du collectif Banlieue-Banlieue ; performance à la Nuit des musées 2017' },
	{ nom: 'Philippe Cognée', categorie: 'artistes', role: 'Peintre, « L’œuvre du temps » (2025)' },
	{ nom: 'Robert Combas', categorie: 'artistes', role: 'Peintre sétois, figure de la Figuration libre ; « Robert Combas chante Sète et Brassens » (2021)' },
	{ nom: 'Claudie Dadu', categorie: 'artistes', role: 'Artiste des dessins en cheveux, rencontre aux Journées Paul Valéry 2024' },
	{ nom: 'Daniel Dezeuze', categorie: 'artistes', role: 'Peintre, cofondateur de Supports/Surfaces, « Œuvres récentes » (2025-2026)' },
	{ nom: 'Jean Denant', categorie: 'artistes', role: 'Artiste sétois, exposé à la première édition de « 4 à 4 » (2014)' },
	{ nom: 'Hervé Di Rosa', categorie: 'artistes', role: 'Peintre sétois, cofondateur de la Figuration libre' },
	{ nom: 'Richard Di Rosa', categorie: 'artistes', role: 'Sculpteur, dit Buddy, de la Figuration libre' },
	{ nom: 'Raoul Dufy', categorie: 'artistes', role: 'Peintre, « Dufy en Méditerranée » (2010)', cle: 'Raoul Dufy' },
	{ nom: 'Curro González', categorie: 'artistes', role: 'Peintre sévillan, exposé à la première édition de « 4 à 4 » (2014)' },
	{ nom: 'Aroldo Governatori', categorie: 'artistes', role: 'Artiste, exposé à « 4 à 4 » en 2022' },
	{ nom: 'Juan Gris', categorie: 'artistes', role: 'Peintre cubiste, « Rimes de la forme et de la couleur » (2011)' },
	{ nom: 'Grisor', tri: 'Grisor', categorie: 'artistes', role: 'Dominic Grisor, artiste lillois, exposé à la première édition de « 4 à 4 » (2014)' },
	{ nom: 'Marcel Gromaire', categorie: 'artistes', role: 'Peintre, « L’élégance de la force » (2019)' },
	{ nom: 'Orsten Groom', categorie: 'artistes', role: 'Peintre, « Volcan du coma » (2023-2024)' },
	{ nom: 'Jean Hugo', photo: 'hugo-salles-001.webp', categorie: 'artistes', role: 'Peintre et décorateur, « Entre ciel et terre » (2024)' },
	{ nom: 'Louis Jammes', categorie: 'artistes', role: 'Photographe et peintre de la Figuration libre (2015)' },
	{ nom: 'Philippe Pradalié', categorie: 'artistes', role: 'Peintre, exposé à la deuxième édition de « 4 à 4 » (2016)' },
	{ nom: 'Nicolas Ervinck', categorie: 'artistes', role: 'Sculpteur, exposé à la deuxième édition de « 4 à 4 » (2016)' },
	{ nom: 'Joël Leick', categorie: 'artistes', role: 'Artiste, exposé à la deuxième édition de « 4 à 4 » (2016)' },
	{ nom: 'Woda', tri: 'Woda', categorie: 'artistes', role: 'Artiste, exposé à la deuxième édition de « 4 à 4 » (2016)' },
	{ nom: 'Isabelle Leduc', categorie: 'artistes', role: 'Artiste, exposée à « 4 à 4 » en 2020' },
	{ nom: 'Liu Zhengyong', tri: 'Liu', categorie: 'artistes', role: 'Peintre pékinois, exposé à la première édition de « 4 à 4 » (2014)' },
	{ nom: 'Albert Marquet', categorie: 'artistes', role: 'Peintre, « La Méditerranée d’une rive à l’autre » (2019)', cle: 'Marquet' },
	{ nom: 'Pierre Nocca', categorie: 'artistes', role: 'Sculpteur sétois (1916-2016), auteur de la Fontaine du Pouffre, « Les figures du temps » (2016)' },
	{ nom: 'Jean-Luc Parant', categorie: 'artistes', role: 'Poète et sculpteur des boules et des yeux (1944-2022)' },
	{ nom: 'Pierre-Luc Poujol', categorie: 'artistes', role: 'Peintre, exposé à « 4 à 4 » en 2020 puis seul avec « Arborescences » en 2024' },
	{ nom: 'Nazanin Pouyandeh', categorie: 'artistes', role: 'Peintre, exposée à « En regard » (2024-2025)' },
	{ nom: 'Martial Raysse', categorie: 'artistes', role: 'Peintre et sculpteur, « Œuvres récentes » (2023)' },
	{ nom: 'Nissrine Seffar', categorie: 'artistes', role: 'Artiste, exposée à « 4 à 4 » en 2022' },
	{ nom: 'Pierre Soulages', categorie: 'artistes', role: 'Peintre, visite surprise au vernissage de « La Figuration libre » (2015)' },
	{ nom: 'Pierre Tilman', categorie: 'artistes', role: 'Artiste plasticien, poète et écrivain, à l’hommage à Jean-Luc Parant (2022)' },
	{ nom: 'Gérard Titus-Carmel', categorie: 'artistes', role: 'Peintre, « Forestières & autres arpents » (2022)' },
	{ nom: 'Topolino', tri: 'Topolino', categorie: 'artistes', role: 'Marc Combas, dessinateur, frère de Robert Combas' },
	{ nom: 'Auguste Chabaud', categorie: 'artistes', role: 'Peintre, « Fauve et expressionniste » (2012)' },
	{ nom: 'Colette Richarme', categorie: 'artistes', role: 'Peintre, « La donation Colette Richarme » (2013)' },
	{ nom: 'Joan Miró', categorie: 'artistes', role: 'Peintre, « Vers l’infiniment libre, vers l’infiniment grand » (2014)' },
	{ nom: 'Jacques Clauzel', categorie: 'artistes', role: 'Peintre, « Donation Jacques Clauzel » (2014-2015)' },
	{ nom: 'Max Ernst', categorie: 'artistes', role: 'Peintre surréaliste, « Max Ernst – Yves Tanguy : deux visions du surréalisme » (2016)' },
	{ nom: 'Yves Tanguy', categorie: 'artistes', role: 'Peintre surréaliste, « Max Ernst – Yves Tanguy : deux visions du surréalisme » (2016)' },
	{ nom: 'Rémi Sautet', categorie: 'artistes', role: 'Artiste et vidéaste, « Les bois du bateau, hommage à Georges Brassens » (2016-2017)' },
	{ nom: 'Fabien Docet', categorie: 'artistes', role: 'Sculpteur, « Les bois du bateau, hommage à Georges Brassens » (2016-2017)' },
	{ nom: 'El Greco', tri: 'Greco', categorie: 'artistes', role: 'Peintre, « L’Immaculée Conception de la chapelle Oballe » (2017)' },
	{ nom: 'Louis Valtat', categorie: 'artistes', role: 'Peintre, « Indépendant et précurseur » (2011)' },
	{ nom: 'Agnès Varda', categorie: 'artistes', role: 'Cinéaste, photographe et plasticienne, « Y’a pas que la mer » (2011-2012)' },
	{ nom: 'Thomas Verny', categorie: 'artistes', role: 'Peintre, exposé au musée en 2023' },
	{ nom: 'Christophe Vilar', categorie: 'artistes', role: 'Peintre, fils de Jean Vilar' },
	{ nom: 'Jean Vilar', categorie: 'artistes', role: 'Homme de théâtre sétois, fondateur du Festival d’Avignon, « Les couleurs de Jean Vilar » (2026)' },
	{ nom: 'Zhang Hong Mei', tri: 'Zhang', categorie: 'artistes', role: 'Artiste, exposée à « 4 à 4 » en 2022' },

	// Personnalités
	{ nom: 'Camille Bertrand-Hardy', categorie: 'personnalites', role: 'Directrice du musée Paul Valéry' },
	{ nom: 'Martine Boivin-Champeaux', categorie: 'personnalites', role: 'Petite-fille de Paul Valéry, fille d’Agathe' },
	{ nom: 'Pierre-Alain Challier', categorie: 'personnalites', role: 'Galeriste de Jean-Luc Parant' },
	{ nom: 'François Commeinhes', categorie: 'personnalites', role: 'Maire de Sète, ouvre les Journées Paul Valéry et les vernissages' },
	{ nom: 'Kristell Loquet', categorie: 'personnalites', role: 'Prend la parole aux vernissages du musée' },
	{ nom: 'Hervé Marquès', categorie: 'personnalites', role: 'Maire de Sète' },
	{ nom: 'Marie-Sol Parant', categorie: 'personnalites', role: 'Fille de Jean-Luc Parant' },
	{ nom: 'Clémence Ricard Vilar', tri: 'Ricard', categorie: 'personnalites', role: 'Petite-fille de Jean Vilar', cle: 'Clémence Ricard' },
	{ nom: 'Vincent Rouart', categorie: 'personnalites', role: 'Petit-fils de Paul Valéry, fils d’Agathe' },
	{ nom: 'Colette Soulages', categorie: 'personnalites', role: 'Épouse de Pierre Soulages' },
	{ nom: 'Stéphane Tarroux', categorie: 'personnalites', role: 'Directeur du musée Paul Valéry, commissaire d’expositions' },
	{ nom: 'Antoine Valéry', categorie: 'personnalites', role: 'Présent aux Journées Paul Valéry 2022' },
	{ nom: 'Bruno Roy', categorie: 'personnalites', role: 'Éditeur, fondateur de Fata Morgana, « Un goût du livre » (2015)' },
	{ nom: 'Salah Stétié', categorie: 'personnalites', role: 'Poète, « Salah Stétié et les peintres » (2012-2013), donateur du musée en 2017' },
	{ nom: 'Maïthé Vallès-Bled', categorie: 'personnalites', role: 'Directrice du musée Paul Valéry et commissaire de nombreuses expositions' },

	// Intervenants
	{ nom: 'Jacques Ancet', categorie: 'intervenants', role: 'Poète, Journées Paul Valéry 2020' },
	{ nom: 'Paola Cattani', categorie: 'intervenants', role: 'Conférencière, « Paul Valéry et l’Europe » (2022)' },
	{ nom: 'Adrien Cavallaro', categorie: 'intervenants', role: 'Universitaire, « Valéry et la poésie en prose » (2020)' },
	{ nom: 'Jean-Louis Cianni', categorie: 'intervenants', role: 'Philosophe de formation et journaliste, spécialiste du Cimetière marin' },
	{ nom: 'Régis Debray', categorie: 'intervenants', role: 'Écrivain, « Paul Valéry, amateur ou philosophe de l’art ? » (2019)' },
	{ nom: 'Bruno Doucey', categorie: 'intervenants', role: 'Poète et éditeur, Journées Paul Valéry 2019' },
	{ nom: 'Christian Doumet', categorie: 'intervenants', role: 'Écrivain et essayiste, « Valéry et le souci de ne pas comprendre » (2020)' },
	{ nom: 'Rémi Furlanetto', categorie: 'intervenants', role: 'Conférencier, Journées Paul Valéry 2024' },
	{ nom: 'Thomas Golsenne', categorie: 'intervenants', role: 'Historien de l’art, « L’informe et l’inspiration » (2019)' },
	{ nom: 'Pilar González España', tri: 'González España', categorie: 'intervenants', role: 'Poète espagnole, Journées Paul Valéry 2019' },
	{ nom: 'Laurent Grison', categorie: 'intervenants', role: 'Poète, Journées Paul Valéry 2020' },
	{ nom: 'Tsutomu Imai', categorie: 'intervenants', role: 'Universitaire japonais, « Portraits d’un grand artiste » (2019)' },
	{ nom: 'Michel Jarrety', categorie: 'intervenants', role: 'Biographe de Paul Valéry, conférencier des Journées' },
	{ nom: 'Frank Lestringant', categorie: 'intervenants', role: 'Universitaire, « Gide et Valéry, de Montpellier à Paris » (2017)' },
	{ nom: 'Daniel Leuwers', categorie: 'intervenants', role: 'Poète, créateur du Livre pauvre, donateur de la collection exposée en 2017' },
	{ nom: 'Serge Linarès', categorie: 'intervenants', role: 'Universitaire, « Le Temple neuf de l’Album de vers anciens » (2020)' },
	{ nom: 'William Marx', categorie: 'intervenants', role: 'Professeur au Collège de France, Journées Paul Valéry 2024' },
	{ nom: 'Daniel Maximin', categorie: 'intervenants', role: 'Poète, Journées Paul Valéry 2020' },
	{ nom: 'Stratis Pascalis', categorie: 'intervenants', role: 'Poète grec, Journées Paul Valéry 2019' },
	{ nom: 'Jean Portante', categorie: 'intervenants', role: 'Poète, Journées Paul Valéry 2020' },
	{ nom: 'Jacques Rosselin', categorie: 'intervenants', role: 'Fondateur de Courrier international, Journées Paul Valéry 2022' },
	{ nom: 'Franck Salaün', categorie: 'intervenants', role: 'Conférencier, Journées Paul Valéry 2024' },
	{ nom: 'Antonietta Sanna', categorie: 'intervenants', role: 'Universitaire italienne, Journées Paul Valéry 2019 et 2022' },
	{ nom: 'Georges Sebbag', categorie: 'intervenants', role: 'Philosophe, spécialiste du surréalisme, Journées Paul Valéry 2024' },
	{ nom: 'Masanori Tsukamoto', categorie: 'intervenants', role: 'Universitaire japonais, Journées Paul Valéry 2024' },
	{ nom: 'Philippe Vergès', photo: 'jpv2024-sam1-017.webp', categorie: 'intervenants', role: 'Professeur, anime l’« Agora lycéenne » au lycée Paul Valéry' },
	{ nom: 'Bernard Vouilloux', categorie: 'intervenants', role: 'Universitaire, « Les digressions de Valéry sur les peintres » (2019)' },
	{ nom: 'Benedetta Zaccarello', categorie: 'intervenants', role: 'Philosophe, « Spectres d’Europe » (2022)' },
	{ nom: 'John Taylor', categorie: 'intervenants', role: 'Poète américain, lecture poétique musicale (2017)' },

	// Musiciens
	{ nom: 'Nicolas Beck', categorie: 'musiciens', role: 'Musicien, Journées Paul Valéry 2024' },
	{ nom: 'Farouk Benlarech', categorie: 'musiciens', role: 'Oud, Journées Paul Valéry 2020' },
	{ nom: 'Delphine Chomel', categorie: 'musiciens', role: 'Violon et voix, Journées Paul Valéry 2020' },
	{ nom: 'Pascal Delalée', categorie: 'musiciens', role: 'Violon, Journées Paul Valéry 2019' },
	{ nom: 'Hugo Dori', categorie: 'musiciens', role: 'Basse, « Crépuscule de l’amour » (2019)' },
	{ nom: 'Françoise Duffaud', photo: 'jpv2024-sam2-014.webp', categorie: 'musiciens', role: 'Violon, Journées Paul Valéry 2024' },
	{ nom: 'Olivier-Roman Garcia', categorie: 'musiciens', role: 'Guitare, Journées Paul Valéry 2019' },
	{ nom: 'Nicolas Grosso', categorie: 'musiciens', role: 'Musicien, Journées Paul Valéry 2022' },
	{ nom: 'Valérie Eloïse Labro', categorie: 'musiciens', role: 'Spectacle-lecture « Crépuscule de l’amour » (2019)', cle: 'Valérie Eloïse' },
	{ nom: 'Marion Diaques', categorie: 'musiciens', role: 'Alto et voix, Journées Paul Valéry 2017' },
	{ nom: 'Maksoud Grèze', categorie: 'musiciens', role: 'Saz et voix, « Paul Valéry, Poésie perdue » (2017)' },
	{ nom: 'Bertrand Mahieu', photo: 'jpv2024-sam2-014.webp', categorie: 'musiciens', role: 'Violon, Journées Paul Valéry 2024' },
	{ nom: 'Claire Menguy', categorie: 'musiciens', role: 'Violoncelle, Journées Paul Valéry 2022' },
	{ nom: 'Roula Safar', categorie: 'musiciens', role: 'Mezzo-soprano, « Le Cimetière marin » chanté (2020)' },
	{ nom: 'Frédérique Sonnet', categorie: 'musiciens', role: 'Flûte traversière et voix, Journées Paul Valéry 2020' },

	// Comédiens et conteurs
	{ nom: 'Michel Arbatz', categorie: 'comediens', role: 'Comédien, lecture de « Degas Danse Dessin » (2019)' },
	{ nom: 'Olivia Nicosia', categorie: 'comediens', role: 'Comédienne-chanteuse, « Paul Valéry, Poésie perdue » (2017)' },
	{ nom: 'Marianne Denicourt', categorie: 'comediens', role: 'Comédienne, Journées Paul Valéry 2022' },
	{ nom: 'Yves Ferry', categorie: 'comediens', role: 'Comédien, « Poésies de Paul Valéry » (2020)' },
	{ nom: 'Julien Guill', categorie: 'comediens', role: 'Comédien, « Le Cimetière marin » (2020)' },
	{ nom: 'Irène Jacob', categorie: 'comediens', role: 'Comédienne, « Poésies en dialogue : Breton-Valéry » (2024)' },
	{ nom: 'Grégoire Leprince-Ringuet', categorie: 'comediens', role: 'Comédien, « La Jeune Parque » (2022) et « Les Entrelacs » (2024)' },
	{ nom: 'Patrick Vendrin', categorie: 'comediens', role: 'Comédien, lectures des Journées Paul Valéry' },
	{ nom: 'Camille Voyenne', categorie: 'comediens', role: 'Comédien, « Poésie sensorielle » (2022)' },
	{ nom: 'Jean-Marie Winling', categorie: 'comediens', role: 'Comédien, lectures des Journées Paul Valéry 2022 et 2024' },
];

/** Identifiant d'ancre : « Maïthé Vallès-Bled » → « maithe-valles-bled ». */
export const ancre = (nom: string) =>
	nom
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

const cleDeTri = (p: Personne) => (p.tri ?? p.nom.split(' ').slice(-1)[0]).normalize('NFD').replace(/[̀-ͯ]/g, '');

export const parCategorie = (id: Categorie) =>
	PERSONNES.filter((p) => p.categorie === id).sort((a, b) => cleDeTri(a).localeCompare(cleDeTri(b), 'fr'));

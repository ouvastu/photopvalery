import { getCollection } from 'astro:content';
import photos from '../data/photos.json';
import { PERSONNES, ancre, type Personne } from '../data/personnes';
import { parDate } from './rubriques';

const dimensions = photos as Record<string, { w: number; h: number }>;
const versVignette = (nom: string) => '/vignettes/' + encodeURIComponent(nom.replace(/\.[^.]+$/, '.webp'));
const decoder = (t: string) =>
	t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&');

export interface Portrait {
	src: string;
	w: number;
	h: number;
	legende: string;
}

let cache: Map<string, Portrait> | undefined;

/**
 * Une image par personne, choisie uniquement d'après les légendes déjà écrites :
 * 1. une photo dont la légende commence par son nom (la plus courte, souvent un portrait seul) ;
 * 2. sinon une photo dont la légende la nomme ;
 * 3. sinon la photo de une du premier reportage où elle apparaît (une œuvre, une salle).
 * Le champ « photo » de personnes.ts permet d'imposer un autre fichier.
 */
export async function portraits() {
	if (cache) return cache;
	const posts = (await getCollection('blog')).sort(parDate);
	const figures: { fichier: string; alt: string }[] = [];
	for (const p of posts) {
		for (const m of (p.body ?? '').matchAll(/<img src="\/images\/([^"]+)" alt="([^"]*)"/g)) {
			if (m[1] in dimensions) figures.push({ fichier: m[1], alt: decoder(m[2]).split(' — ')[0] });
		}
	}
	const couvertures = posts.map((p) => ({
		texte: decoder(p.data.title + '\n' + (p.body ?? '')),
		fichier: [p.data.coverImage, p.body?.match(/src="\/images\/([^"]+)"/)?.[1]].find((n) => !!n && n in dimensions),
		titre: p.data.title,
	}));

	const choisir = (p: Personne) => {
		const cle = p.cle ?? p.nom;
		if (p.photo && p.photo in dimensions) return { fichier: p.photo, legende: p.nom };
		// La plus courte légende, en écartant les vues de dos quand il existe mieux.
		const plusCourte = (l: typeof figures) => {
			const deFace = l.filter((x) => !/\bde dos\b/.test(x.alt));
			return (deFace.length ? deFace : l).sort((a, b) => a.alt.length - b.alt.length)[0];
		};
		const f =
			plusCourte(figures.filter((x) => x.alt.startsWith(cle))) ?? plusCourte(figures.filter((x) => x.alt.includes(cle)));
		if (f) return { fichier: f.fichier, legende: f.alt };
		const c = couvertures.find((x) => x.fichier && x.texte.includes(cle));
		return c?.fichier ? { fichier: c.fichier, legende: c.titre } : undefined;
	};

	cache = new Map();
	for (const p of PERSONNES) {
		const r = choisir(p);
		if (r) cache.set(ancre(p.nom), { src: versVignette(r.fichier), ...dimensions[r.fichier], legende: r.legende });
	}
	return cache;
}

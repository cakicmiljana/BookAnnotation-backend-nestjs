# Seed texts

Excerpts of public-domain books from Project Gutenberg, used only by `npm run seed`.

| File | Source | Excerpt |
| --- | --- | --- |
| `the-great-gatsby.txt` | F. Scott Fitzgerald, *The Great Gatsby* (1925), Gutenberg eBook #64317 | Chapters I–II |
| `crime-and-punishment.txt` | Fyodor Dostoevsky, *Crime and Punishment*, translated by Constance Garnett, Gutenberg eBook #2554 | Part I, chapters I–II |
| `the-picture-of-dorian-gray.txt` | Oscar Wilde, *The Picture of Dorian Gray* (1891), Gutenberg eBook #174 | Preface, chapters I–II |
| `pride-and-prejudice.txt` | Jane Austen, *Pride and Prejudice* (1813), Gutenberg eBook #42671 | Chapters I–VII |
| `frankenstein.txt` | Mary Shelley, *Frankenstein* (1818), Gutenberg eBook #84 | Letters 1–4, chapters 1–2 |
| `anna-karenina.txt` | Leo Tolstoy, *Anna Karenina*, translated by Constance Garnett, Gutenberg eBook #1399 | Part One, chapters 1–6 |
| `madame-bovary.txt` | Gustave Flaubert, *Madame Bovary*, translated by Eleanor Marx-Aveling, Gutenberg eBook #2413 | Part I, chapters One–Four |
| `moby-dick.txt` | Herman Melville, *Moby-Dick* (1851), Gutenberg eBook #2701 | Chapters 1–3 |
| `the-metamorphosis.txt` | Franz Kafka, *The Metamorphosis*, translated by David Wyllie, Gutenberg eBook #5200 | Part I |
| `jane-eyre.txt` | Charlotte Brontë, *Jane Eyre* (1847), Gutenberg eBook #1260 | Chapters I–III |
| `wuthering-heights.txt` | Emily Brontë, *Wuthering Heights* (1847), Gutenberg eBook #768 | Chapters I–III |
| `dracula.txt` | Bram Stoker, *Dracula* (1897), Gutenberg eBook #345 | Chapters I–II |
| `don-quixote.txt` | Miguel de Cervantes, *Don Quixote*, translated by John Ormsby, Gutenberg eBook #996 | Part I, chapters I–V |
| `huckleberry-finn.txt` | Mark Twain, *Adventures of Huckleberry Finn* (1884), Gutenberg eBook #76 | Chapters I–VI |

Translations and originals (extra editions of the works above):

| File | Source | Excerpt |
| --- | --- | --- |
| `crime-and-punishment-ru.txt` | Достоевский, *Преступление и наказание* (Russian original), ru.wikisource.org | Part I, chapters I–II |
| `crime-and-punishment-sr.txt` | Достојевски, *Злочин и казна*, translated by Јефта Угричић (1899), sr.wikisource.org | Part I, chapters I–II |
| `anna-karenina-ru.txt` | Толстой, *Анна Каренина* (Russian original), ru.wikisource.org | Part I, chapters I–VI |
| `the-picture-of-dorian-gray-fr.txt` | Wilde, *Le portrait de Dorian Gray*, translated by Albert Savine, Gutenberg eBook #14192 | Preface, chapters I–II |
| `the-picture-of-dorian-gray-de.txt` | Wilde, *Das Bildnis des Dorian Gray*, translated by Richard Zoozmann, Gutenberg eBook #44238 | Preface, chapters 1–2 |
| `frankenstein-fr.txt` | Shelley, *Frankenstein, ou le Prométhée moderne*, translated by Jules Saladin, Gutenberg eBook #62404 | Letters I–IV, chapters I–II |
| `pride-and-prejudice-it.txt` | Austen, *Orgoglio e pregiudizio*, translated by Itala Castellini and Natalia Rosi (1945), it.wikisource.org | Chapters 1–7 |
| `the-metamorphosis-de.txt` | Kafka, *Die Verwandlung* (German original), Gutenberg eBook #22367 | Part I |

Wikisource texts were taken from the rendered chapter pages: paragraph text only, without
footnotes, navigation or the source notes at the end of each page.

Preparation: the text between Gutenberg's `*** START` / `*** END` markers was cut at
chapter boundaries, hard-wrapped lines were joined into one line per paragraph
(paragraphs are separated by a blank line), and `_italic_` markers were removed
(and, in *Madame Bovary* and the French *Frankenstein*, the footnotes and their markers;
in *Don Quixote*, the image placeholder lines).

Do not edit these files after seeding: stored editions are immutable, and
annotation offsets point into their text.

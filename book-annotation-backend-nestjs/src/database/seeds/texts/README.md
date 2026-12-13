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

Preparation: the text between Gutenberg's `*** START` / `*** END` markers was cut at
chapter boundaries, hard-wrapped lines were joined into one line per paragraph
(paragraphs are separated by a blank line), and `_italic_` markers were removed
(and, in *Madame Bovary*, the `[1]` footnote markers; in *Don Quixote*, the image
placeholder lines).

Do not edit these files after seeding: stored editions are immutable, and
annotation offsets point into their text.

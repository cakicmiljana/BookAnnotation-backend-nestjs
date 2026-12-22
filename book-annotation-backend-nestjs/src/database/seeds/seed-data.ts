import { AnnotationColor } from '../../models/enums/annotation-color.enum';
import { AnnotationTag } from '../../models/enums/annotation-tag.enum';
import { FontFamily } from '../../models/enums/font-family.enum';
import { ReadingWidth } from '../../models/enums/reading-width.enum';
import { SourceFormat } from '../../models/enums/source-format.enum';
import { Theme } from '../../models/enums/theme.enum';

/** Each seeded edition is referred to by one of these keys below. */
export type EditionKey =
  | 'gatsby'
  | 'crime'
  | 'dorian'
  | 'dorianUpload'
  | 'pride'
  | 'frankenstein'
  | 'anna'
  | 'bovary'
  | 'moby'
  | 'metamorphosisUpload'
  | 'janeEyre'
  | 'wuthering'
  | 'dracula'
  | 'quixote'
  | 'huckFinn'
  | 'crimeRu'
  | 'crimeSr'
  | 'annaRu'
  | 'dorianFr'
  | 'dorianDe'
  | 'frankensteinFr'
  | 'prideIt'
  | 'metamorphosisDe';

export interface SeedWork {
  title: string;
  author: string;
  description: string;
  country: string;
  originalLanguage: string;
  publicationYear: number;
}

export interface SeedEdition {
  key: EditionKey;
  work: SeedWork;
  language: string;
  /** File in ./texts, an excerpt of the Project Gutenberg text */
  textFile: string;
  pages: number | null;
  pageSize: number;
  sourceFormat: SourceFormat;
  /** `true` = a private upload of the seed user; `false` = shared catalogue */
  uploadedBySeedUser: boolean;
}

export interface SeedLibraryEntry {
  edition: EditionKey;
  addedAt: string;
  lastOpenedAt: string | null;
  /** Reading location (page index); stored as page * pageSize */
  lastPage: number;
}

export interface SeedAnnotation {
  edition: EditionKey;
  /** Highlighted text; offsets are computed from its first occurrence */
  quote: string;
  color: AnnotationColor;
  tag: AnnotationTag | null;
  comment: string;
  createdAt: string;
  deleted?: boolean;
}

export interface SeedNote {
  edition: EditionKey;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface SeedBookmark {
  edition: EditionKey;
  /** Reading location (page index); stored as page * pageSize */
  page: number;
  createdAt: string;
}

export const SEED_USER = {
  username: 'miljana',
  email: 'miljana@example.com',
  createdAt: '2026-01-01T09:00:00Z',
};

export const SEED_PREFERENCES = {
  fontFamily: FontFamily.Serif,
  fontSize: 20,
  lineHeight: 1.9,
  readingWidth: ReadingWidth.Comfortable,
  theme: Theme.Paper,
  showHighlights: true,
};

const GATSBY: SeedWork = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  description: 'Wealth, illusion, and the American Dream.',
  country: 'USA',
  originalLanguage: 'English',
  publicationYear: 1925,
};

const CRIME_AND_PUNISHMENT: SeedWork = {
  title: 'Crime and Punishment',
  author: 'Fyodor Dostoevsky',
  description: 'A psychological exploration of guilt.',
  country: 'Russia',
  originalLanguage: 'Russian',
  publicationYear: 1866,
};

const DORIAN_GRAY: SeedWork = {
  title: 'The Picture of Dorian Gray',
  author: 'Oscar Wilde',
  description: 'A tale of vanity and moral corruption.',
  country: 'UK',
  originalLanguage: 'English',
  publicationYear: 1890,
};

const PRIDE_AND_PREJUDICE: SeedWork = {
  title: 'Pride and Prejudice',
  author: 'Jane Austen',
  description: 'Manners, marriage, and first impressions.',
  country: 'UK',
  originalLanguage: 'English',
  publicationYear: 1813,
};

const FRANKENSTEIN: SeedWork = {
  title: 'Frankenstein',
  author: 'Mary Shelley',
  description: 'Ambition, creation, and the cost of knowledge.',
  country: 'UK',
  originalLanguage: 'English',
  publicationYear: 1818,
};

const ANNA_KARENINA: SeedWork = {
  title: 'Anna Karenina',
  author: 'Leo Tolstoy',
  description: 'Love, family, and society in imperial Russia.',
  country: 'Russia',
  originalLanguage: 'Russian',
  publicationYear: 1878,
};

const MADAME_BOVARY: SeedWork = {
  title: 'Madame Bovary',
  author: 'Gustave Flaubert',
  description: 'Romantic dreams against provincial life.',
  country: 'France',
  originalLanguage: 'French',
  publicationYear: 1857,
};

const MOBY_DICK: SeedWork = {
  title: 'Moby-Dick',
  author: 'Herman Melville',
  description: 'Obsession and the sea.',
  country: 'USA',
  originalLanguage: 'English',
  publicationYear: 1851,
};

const THE_METAMORPHOSIS: SeedWork = {
  title: 'The Metamorphosis',
  author: 'Franz Kafka',
  description: 'A salesman wakes up transformed.',
  country: 'Austria-Hungary',
  originalLanguage: 'German',
  publicationYear: 1915,
};

const JANE_EYRE: SeedWork = {
  title: 'Jane Eyre',
  author: 'Charlotte Brontë',
  description: 'An orphan’s fight for independence and love.',
  country: 'UK',
  originalLanguage: 'English',
  publicationYear: 1847,
};

const WUTHERING_HEIGHTS: SeedWork = {
  title: 'Wuthering Heights',
  author: 'Emily Brontë',
  description: 'Passion and revenge on the Yorkshire moors.',
  country: 'UK',
  originalLanguage: 'English',
  publicationYear: 1847,
};

const DRACULA: SeedWork = {
  title: 'Dracula',
  author: 'Bram Stoker',
  description: 'A vampire’s journey from Transylvania to England.',
  country: 'Ireland',
  originalLanguage: 'English',
  publicationYear: 1897,
};

const DON_QUIXOTE: SeedWork = {
  title: 'Don Quixote',
  author: 'Miguel de Cervantes',
  description: 'A man who reads too many romances becomes a knight.',
  country: 'Spain',
  originalLanguage: 'Spanish',
  publicationYear: 1605,
};

const HUCKLEBERRY_FINN: SeedWork = {
  title: 'Adventures of Huckleberry Finn',
  author: 'Mark Twain',
  description: 'A boy and a runaway slave on the Mississippi.',
  country: 'USA',
  originalLanguage: 'English',
  publicationYear: 1884,
};

export const SEED_EDITIONS: SeedEdition[] = [
  {
    key: 'gatsby',
    work: GATSBY,
    language: 'English',
    textFile: 'the-great-gatsby.txt',
    pages: 218,
    pageSize: 1200,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'crime',
    work: CRIME_AND_PUNISHMENT,
    language: 'English',
    textFile: 'crime-and-punishment.txt',
    pages: 671,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'dorian',
    work: DORIAN_GRAY,
    language: 'English',
    textFile: 'the-picture-of-dorian-gray.txt',
    pages: 254,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'dorianUpload',
    work: DORIAN_GRAY,
    language: 'English',
    textFile: 'the-picture-of-dorian-gray.txt',
    pages: null,
    pageSize: 3000,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: true,
  },
  {
    key: 'pride',
    work: PRIDE_AND_PREJUDICE,
    language: 'English',
    textFile: 'pride-and-prejudice.txt',
    pages: 432,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'frankenstein',
    work: FRANKENSTEIN,
    language: 'English',
    textFile: 'frankenstein.txt',
    pages: 280,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'anna',
    work: ANNA_KARENINA,
    language: 'English',
    textFile: 'anna-karenina.txt',
    pages: 864,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'bovary',
    work: MADAME_BOVARY,
    language: 'English',
    textFile: 'madame-bovary.txt',
    pages: 352,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'moby',
    work: MOBY_DICK,
    language: 'English',
    textFile: 'moby-dick.txt',
    pages: 635,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'metamorphosisUpload',
    work: THE_METAMORPHOSIS,
    language: 'English',
    textFile: 'the-metamorphosis.txt',
    pages: null,
    pageSize: 3000,
    sourceFormat: SourceFormat.Pdf,
    uploadedBySeedUser: true,
  },
  {
    key: 'janeEyre',
    work: JANE_EYRE,
    language: 'English',
    textFile: 'jane-eyre.txt',
    pages: 532,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'wuthering',
    work: WUTHERING_HEIGHTS,
    language: 'English',
    textFile: 'wuthering-heights.txt',
    pages: 416,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'dracula',
    work: DRACULA,
    language: 'English',
    textFile: 'dracula.txt',
    pages: 488,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'quixote',
    work: DON_QUIXOTE,
    language: 'English',
    textFile: 'don-quixote.txt',
    pages: 1056,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'huckFinn',
    work: HUCKLEBERRY_FINN,
    language: 'English',
    textFile: 'huckleberry-finn.txt',
    pages: 366,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'crimeRu',
    work: CRIME_AND_PUNISHMENT,
    language: 'Russian',
    textFile: 'crime-and-punishment-ru.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'crimeSr',
    work: CRIME_AND_PUNISHMENT,
    language: 'Serbian',
    textFile: 'crime-and-punishment-sr.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'annaRu',
    work: ANNA_KARENINA,
    language: 'Russian',
    textFile: 'anna-karenina-ru.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'dorianFr',
    work: DORIAN_GRAY,
    language: 'French',
    textFile: 'the-picture-of-dorian-gray-fr.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'dorianDe',
    work: DORIAN_GRAY,
    language: 'German',
    textFile: 'the-picture-of-dorian-gray-de.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'frankensteinFr',
    work: FRANKENSTEIN,
    language: 'French',
    textFile: 'frankenstein-fr.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'prideIt',
    work: PRIDE_AND_PREJUDICE,
    language: 'Italian',
    textFile: 'pride-and-prejudice-it.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
  {
    key: 'metamorphosisDe',
    work: THE_METAMORPHOSIS,
    language: 'German',
    textFile: 'the-metamorphosis-de.txt',
    pages: null,
    pageSize: 1500,
    sourceFormat: SourceFormat.Txt,
    uploadedBySeedUser: false,
  },
];

export const SEED_LIBRARY: SeedLibraryEntry[] = [
  {
    edition: 'gatsby',
    addedAt: '2026-02-01T10:00:00Z',
    lastOpenedAt: '2026-11-14T20:15:00Z',
    lastPage: 7,
  },
  {
    edition: 'crime',
    addedAt: '2026-02-02T13:30:00Z',
    lastOpenedAt: '2026-11-10T19:00:00Z',
    lastPage: 15,
  },
  {
    edition: 'dorianUpload',
    addedAt: '2026-11-12T17:45:00Z',
    lastOpenedAt: null,
    lastPage: 0,
  },
  {
    edition: 'pride',
    addedAt: '2026-09-05T18:00:00Z',
    lastOpenedAt: '2026-12-12T21:10:00Z',
    lastPage: 22,
  },
  {
    edition: 'anna',
    addedAt: '2026-10-01T17:30:00Z',
    lastOpenedAt: '2026-12-10T19:30:00Z',
    lastPage: 9,
  },
  {
    edition: 'moby',
    addedAt: '2026-10-20T16:00:00Z',
    lastOpenedAt: '2026-12-06T16:00:00Z',
    lastPage: 4,
  },
  {
    edition: 'frankenstein',
    addedAt: '2026-11-20T20:00:00Z',
    lastOpenedAt: '2026-11-30T22:00:00Z',
    lastPage: 18,
  },
  {
    edition: 'metamorphosisUpload',
    addedAt: '2026-12-01T19:00:00Z',
    lastOpenedAt: '2026-12-02T21:00:00Z',
    lastPage: 12,
  },
  {
    edition: 'crimeSr',
    addedAt: '2026-12-03T18:00:00Z',
    lastOpenedAt: '2026-12-13T20:30:00Z',
    lastPage: 8,
  },
  {
    edition: 'annaRu',
    addedAt: '2026-12-05T17:00:00Z',
    lastOpenedAt: '2026-12-11T19:00:00Z',
    lastPage: 1,
  },
  {
    edition: 'dorianFr',
    addedAt: '2026-12-08T18:30:00Z',
    lastOpenedAt: '2026-12-08T19:15:00Z',
    lastPage: 0,
  },
];

export const SEED_ANNOTATIONS: SeedAnnotation[] = [
  {
    edition: 'gatsby',
    quote: 'Whenever you feel like criticizing anyone',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Quote,
    comment: 'The father’s advice frames Nick as a “reserved” judge of others.',
    createdAt: '2026-02-01T12:00:00Z',
  },
  {
    edition: 'gatsby',
    quote: 'Reserving judgements is a matter of infinite hope.',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Analysis,
    comment: 'Is Nick as non-judgemental as he claims?',
    createdAt: '2026-02-01T12:10:00Z',
  },
  {
    edition: 'gatsby',
    quote: 'a beautiful little fool',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Criticism,
    comment: 'Daisy’s bitter view of what the world rewards in women.',
    createdAt: '2026-02-01T12:20:00Z',
  },
  {
    edition: 'gatsby',
    quote: 'a single green light, minute and far away',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Symbolism,
    comment: 'The green light as a metaphor for unreachable desire.',
    createdAt: '2026-02-01T12:30:00Z',
  },
  {
    edition: 'gatsby',
    quote: 'This is a valley of ashes',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Motif,
    comment: '',
    createdAt: '2026-02-02T09:00:00Z',
  },
  {
    edition: 'gatsby',
    quote: 'The eyes of Doctor T. J. Eckleburg are blue and gigantic',
    color: AnnotationColor.Blue,
    tag: null,
    comment: 'Who is watching? Come back to this later.',
    createdAt: '2026-02-02T09:15:00Z',
  },
  {
    edition: 'gatsby',
    quote: 'a beautiful little fool',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Important,
    comment: 'Deleted annotation: must never appear in any response.',
    createdAt: '2026-02-02T09:30:00Z',
    deleted: true,
  },
  {
    edition: 'crime',
    quote: 'On an exceptionally hot evening early in July',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Motif,
    comment: 'The heat as the oppressive atmosphere of the whole novel.',
    createdAt: '2026-02-03T18:00:00Z',
  },
  {
    edition: 'crime',
    quote:
      'I want to attempt a thing like that and am frightened by these trifles',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Analysis,
    comment: 'The murder is framed as philosophical experiment.',
    createdAt: '2026-02-03T18:20:00Z',
  },
  {
    edition: 'crime',
    quote: 'poverty is not a vice',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Quote,
    comment: 'Marmeladov’s confession in the tavern.',
    createdAt: '2026-02-04T20:00:00Z',
  },
  {
    edition: 'crime',
    quote: 'Man grows used to everything, the scoundrel!',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Question,
    comment: 'Is this Raskolnikov’s view of himself, or of all mankind?',
    createdAt: '2026-02-04T20:30:00Z',
  },
  {
    edition: 'dorian',
    quote: 'All art is quite useless.',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Important,
    comment: 'The provocation the whole preface builds towards.',
    createdAt: '2026-11-12T17:00:00Z',
  },
  {
    edition: 'dorianUpload',
    quote:
      'every portrait that is painted with feeling is a portrait of the artist, not of the sitter',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Definition,
    comment: 'Basil’s theory of art, and the reason he will not exhibit it.',
    createdAt: '2026-11-12T18:00:00Z',
  },
  {
    edition: 'dorianUpload',
    quote: 'The only way to get rid of a temptation is to yield to it.',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Quote,
    comment: '',
    createdAt: '2026-11-12T18:05:00Z',
  },
  {
    edition: 'pride',
    quote:
      'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Quote,
    comment: 'Ironic from the first line: it is the families who want the man.',
    createdAt: '2026-09-05T19:00:00Z',
  },
  {
    edition: 'pride',
    quote: 'You mistake me, my dear. I have a high respect for your nerves.',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Analysis,
    comment: 'Mr. Bennet’s dry humour, always at his wife’s expense.',
    createdAt: '2026-09-05T19:10:00Z',
  },
  {
    edition: 'pride',
    quote: 'She is tolerable; but not handsome enough to tempt me',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Important,
    comment: 'The insult that starts everything between Elizabeth and Darcy.',
    createdAt: '2026-09-07T20:00:00Z',
  },
  {
    edition: 'pride',
    quote: 'Vanity and pride are different things',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Definition,
    comment:
      'Mary’s distinction: pride is how we see ourselves, vanity is how we want others to see us.',
    createdAt: '2026-09-07T20:20:00Z',
  },
  {
    edition: 'pride',
    quote: 'Happiness in marriage is entirely a matter of chance.',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Criticism,
    comment: 'Charlotte’s pragmatism. Does the novel agree with her?',
    createdAt: '2026-12-12T21:00:00Z',
  },
  {
    edition: 'pride',
    quote: 'a pair of fine eyes in the face of a pretty woman',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Motif,
    comment: 'Darcy’s “fine eyes”: the motif comes back several times.',
    createdAt: '2026-12-12T21:05:00Z',
  },
  {
    edition: 'anna',
    quote:
      'Happy families are all alike; every unhappy family is unhappy in its own way.',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Quote,
    comment: 'One of the most famous openings in literature.',
    createdAt: '2026-10-01T18:00:00Z',
  },
  {
    edition: 'anna',
    quote: 'Everything was in confusion in the Oblonskys’ house.',
    color: AnnotationColor.Green,
    tag: null,
    comment: '',
    createdAt: '2026-10-01T18:05:00Z',
  },
  {
    edition: 'anna',
    quote:
      'The liberal party said that marriage is an institution quite out of date',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Criticism,
    comment:
      'Stiva picks his politics to suit his habits, not his convictions.',
    createdAt: '2026-12-10T19:15:00Z',
  },
  {
    edition: 'anna',
    quote: 'not from his considering liberalism more rational',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Analysis,
    comment: 'Tolstoy’s irony is gentle but precise here.',
    createdAt: '2026-12-10T19:20:00Z',
  },
  {
    edition: 'moby',
    quote: 'Call me Ishmael.',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Quote,
    comment: 'Not “my name is” — the narrator chooses what we call him.',
    createdAt: '2026-10-20T16:30:00Z',
  },
  {
    edition: 'moby',
    quote: 'a damp, drizzly November in my soul',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Symbolism,
    comment: 'Melancholy as weather; the sea is the cure.',
    createdAt: '2026-10-20T16:40:00Z',
  },
  {
    edition: 'moby',
    quote: 'meditation and water are wedded for ever',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Motif,
    comment: 'Water as a mirror for the mind. Watch for this later.',
    createdAt: '2026-10-21T20:00:00Z',
  },
  {
    edition: 'moby',
    quote: 'Better sleep with a sober cannibal than a drunken Christian.',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Question,
    comment: 'How far does Ishmael’s open-mindedness really go?',
    createdAt: '2026-12-06T16:00:00Z',
  },
  {
    edition: 'frankenstein',
    quote:
      'I desire the company of a man who could sympathise with me, whose eyes would reply to mine.',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Motif,
    comment: 'Walton’s loneliness mirrors both Victor and the creature.',
    createdAt: '2026-11-20T21:00:00Z',
  },
  {
    edition: 'frankenstein',
    quote: 'It was the secrets of heaven and earth that I desired to learn',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Important,
    comment: 'Victor’s ambition stated plainly.',
    createdAt: '2026-11-30T21:30:00Z',
  },
  {
    edition: 'frankenstein',
    quote: 'Cornelius Agrippa',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Definition,
    comment: 'Renaissance occultist; Victor’s first, outdated teacher.',
    createdAt: '2026-11-30T21:40:00Z',
  },
  {
    edition: 'frankenstein',
    quote:
      'Destiny was too potent, and her immutable laws had decreed my utter and terrible destruction.',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Analysis,
    comment: 'Victor blames destiny. Is it fate or his own choices?',
    createdAt: '2026-11-30T22:00:00Z',
  },
  {
    edition: 'metamorphosisUpload',
    quote:
      'One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Quote,
    comment: 'The impossible event is told as plain fact.',
    createdAt: '2026-12-01T19:30:00Z',
  },
  {
    edition: 'metamorphosisUpload',
    quote:
      'His boss would certainly come round with the doctor from the medical insurance company',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Criticism,
    comment: 'His first worry is work, not his body.',
    createdAt: '2026-12-01T19:40:00Z',
  },
  {
    edition: 'metamorphosisUpload',
    quote: 'In the room on his right there followed a painful silence',
    color: AnnotationColor.Blue,
    tag: null,
    comment: '',
    createdAt: '2026-12-02T20:30:00Z',
  },
  {
    edition: 'crimeSr',
    quote: 'Почетком јула, у веома топло време',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Motif,
    comment: 'Vrućina od prve rečenice, kao i u engleskom izdanju.',
    createdAt: '2026-12-03T18:30:00Z',
  },
  {
    edition: 'crimeSr',
    quote: 'Ситнице, ситнице су главне ствари!',
    color: AnnotationColor.Red,
    tag: AnnotationTag.Analysis,
    comment: 'Raskoljnikov planira do najsitnijih detalja.',
    createdAt: '2026-12-03T18:45:00Z',
  },
  {
    edition: 'crimeSr',
    quote: 'сиромаштво није порок, — то је непобитна истина',
    color: AnnotationColor.Green,
    tag: AnnotationTag.Quote,
    comment: 'Uporedi sa engleskim: “poverty is not a vice”.',
    createdAt: '2026-12-13T20:15:00Z',
  },
  {
    edition: 'annaRu',
    quote:
      'Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему.',
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Quote,
    comment: 'The original opening line. Compare with Garnett’s translation.',
    createdAt: '2026-12-05T17:30:00Z',
  },
  {
    edition: 'annaRu',
    quote: 'Все смешалось в доме Облонских.',
    color: AnnotationColor.Blue,
    tag: AnnotationTag.Definition,
    comment: '“смешалось” = mixed up; Garnett has “in confusion”.',
    createdAt: '2026-12-11T19:00:00Z',
  },
  {
    edition: 'dorianFr',
    quote: "L'Art est tout à fait inutile.",
    color: AnnotationColor.Yellow,
    tag: AnnotationTag.Important,
    comment: 'Same line as the English preface: “All art is quite useless.”',
    createdAt: '2026-12-08T18:45:00Z',
  },
  {
    edition: 'dorianFr',
    quote: "Le seul moyen de se débarrasser d'une tentation est d'y céder.",
    color: AnnotationColor.Red,
    tag: AnnotationTag.Quote,
    comment: '',
    createdAt: '2026-12-08T19:10:00Z',
  },
];

export const SEED_NOTES: SeedNote[] = [
  {
    edition: 'gatsby',
    content: [
      'Compare Gatsby’s illusion with modern influencer culture.',
      '',
      'Chapter I sets up Nick as a narrator who promises not to judge, then judges everyone. Track how often he contradicts his own opening.',
    ].join('\n'),
    createdAt: '2026-02-01T13:00:00Z',
    updatedAt: '2026-11-14T20:30:00Z',
  },
  {
    edition: 'crime',
    content: [
      'Part I reads like a pressure chamber: heat, debt, cramped rooms.',
      '',
      'Question for later: does Raskolnikov ever believe his own theory, or is it a justification he builds afterwards?',
    ].join('\n'),
    createdAt: '2026-02-03T19:00:00Z',
    updatedAt: '2026-11-10T19:20:00Z',
  },
  {
    edition: 'pride',
    content: [
      'First impressions: Darcy seems proud, Wickham charming. Keep track of how both change.',
      '',
      'Mrs. Bennet is comic, but her worry is real: without a son, the estate leaves the family.',
    ].join('\n'),
    createdAt: '2026-09-05T19:30:00Z',
    updatedAt: '2026-12-12T21:10:00Z',
  },
  {
    edition: 'anna',
    content: [
      'The novel opens with Stiva’s affair, not Anna’s. The two stories mirror each other.',
      '',
      'Levin and Kitty: the counterweight to Anna and Vronsky?',
    ].join('\n'),
    createdAt: '2026-10-01T18:30:00Z',
    updatedAt: '2026-12-10T19:30:00Z',
  },
  {
    edition: 'moby',
    content:
      'Ishmael goes to sea to cure his melancholy. The narrator is not the hero; compare with Nick in Gatsby.',
    createdAt: '2026-10-20T17:00:00Z',
    updatedAt: '2026-12-06T16:10:00Z',
  },
  {
    edition: 'frankenstein',
    content: [
      'Frame story: Walton’s letters → Victor’s story → (later) the creature’s story.',
      '',
      'Theme: knowledge pursued without responsibility.',
    ].join('\n'),
    createdAt: '2026-11-20T21:15:00Z',
    updatedAt: '2026-11-30T22:05:00Z',
  },
  {
    edition: 'metamorphosisUpload',
    content:
      'Part I done. The family’s reaction is more disturbing than the transformation itself.',
    createdAt: '2026-12-02T21:00:00Z',
    updatedAt: '2026-12-02T21:00:00Z',
  },
  {
    edition: 'crimeSr',
    content: [
      'Prevod Jefte Ugričića iz 1899, objavljivan u nastavcima u „Policijskom glasniku”.',
      '',
      'Čitam paralelno sa engleskim izdanjem i beležim gde se prevodi razlikuju.',
    ].join('\n'),
    createdAt: '2026-12-03T19:00:00Z',
    updatedAt: '2026-12-13T20:30:00Z',
  },
];

export const SEED_BOOKMARKS: SeedBookmark[] = [
  {
    edition: 'gatsby',
    page: 0,
    createdAt: '2026-02-01T11:00:00Z',
  },
  {
    edition: 'gatsby',
    page: 7,
    createdAt: '2026-11-14T20:15:00Z',
  },
  {
    edition: 'crime',
    page: 15,
    createdAt: '2026-11-10T19:00:00Z',
  },
  {
    edition: 'pride',
    page: 3,
    createdAt: '2026-09-07T20:00:00Z',
  },
  {
    edition: 'pride',
    page: 22,
    createdAt: '2026-12-12T21:10:00Z',
  },
  {
    edition: 'anna',
    page: 0,
    createdAt: '2026-10-01T18:00:00Z',
  },
  {
    edition: 'anna',
    page: 9,
    createdAt: '2026-12-10T19:30:00Z',
  },
  {
    edition: 'moby',
    page: 4,
    createdAt: '2026-12-06T16:00:00Z',
  },
  {
    edition: 'frankenstein',
    page: 18,
    createdAt: '2026-11-30T22:00:00Z',
  },
  {
    edition: 'crimeSr',
    page: 8,
    createdAt: '2026-12-13T20:30:00Z',
  },
];

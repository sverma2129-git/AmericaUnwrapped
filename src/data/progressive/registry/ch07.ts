import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Progressive Era, Chapter 7.

const AMEND16 = 'https://www.archives.gov/milestone-documents/16th-amendment';
const FED = 'https://www.federalreservehistory.org/essays/federal-reserve-act-signed';
const KEATING = 'https://www.archives.gov/milestone-documents/keating-owen-child-labor-act';
const MCWILSON = 'https://millercenter.org/president/wilson/domestic-affairs';

export const sources: SourceRegistryEntry[] = [
  quote('PE14', 7, {
    text: 'The Congress shall have the power to lay and collect taxes on incomes, from whatever source derived',
    source: 'Sixteenth Amendment',
    who: 'United States Congress',
    institution: 'National Archives',
    date: '1913',
    url: AMEND16,
    locator: 'Transcript',
    claim: 'The amendment that allowed a national income tax.',
    limits: 'The amendment set no rate; Congress chose a small tax at first.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PE14: q('PE14', 1, sources[0]),
  'pe7-1': c('pe7-1', 2, 'Miller Center. Woodrow Wilson: Domestic Affairs.', 'Woodrow Wilson: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'The Underwood-Simmons Act made the biggest tariff cuts since the Civil War. It added a small graduated income tax, allowed by the Sixteenth Amendment, adopted on February 25, 1913.', 'A scholarly summary.', MCWILSON),
  'pe7-2': c('pe7-2', 3, 'Miller Center. Woodrow Wilson: Domestic Affairs.', 'Woodrow Wilson: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'The Federal Reserve Act of 1913 set up twelve regional reserve banks under a Federal Reserve Board appointed by the president. It could change interest rates and the money supply.', 'A scholarly summary.', MCWILSON),
  'pe7-3': c('pe7-3', 4, 'Federal Reserve History. Federal Reserve Act Signed into Law.', 'Federal Reserve Act Signed into Law', 'Federal Reserve Bank of Kansas City', 'Federal Reserve History', 'In the Panic of 1907, J. P. Morgan organized private money to steady the banks, because the country had no central bank. Wilson signed the Federal Reserve Act on December 23, 1913.', 'A Federal Reserve history essay.', FED),
  'pe7-4': c('pe7-4', 5, 'Miller Center. Woodrow Wilson: Domestic Affairs.', 'Woodrow Wilson: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'In 1914 Congress created the Federal Trade Commission to investigate unfair business practices. The Clayton Antitrust Act kept unions and farm groups from being prosecuted as trusts.', 'A scholarly summary.', MCWILSON),
  'pe7-5': c('pe7-5', 6, 'Miller Center. Woodrow Wilson: Domestic Affairs.', 'Woodrow Wilson: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'In 1916 Wilson signed the Adamson Act, an eight-hour day for railroad workers.', 'A scholarly summary.', MCWILSON),
  'pe7-6': c('pe7-6', 7, 'Miller Center. Woodrow Wilson: Domestic Affairs.', 'Woodrow Wilson: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'Wilson let his cabinet segregate federal offices such as the Post Office and the Treasury. African Americans protested with letters, petitions and mass meetings.', 'A scholarly summary.', MCWILSON),
  'pe7-8': c('pe7-8', 9, 'Federal Trade Commission. The Antitrust Laws.', 'The Antitrust Laws', 'Federal Trade Commission', 'ftc.gov', 'The Clayton Act addresses practices the Sherman Act does not clearly ban, such as mergers that may substantially lessen competition and interlocking directorates, where the same person makes decisions for competing companies.', 'A government guide to current law.', 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/antitrust-laws'),
  'pe7-9': c('pe7-9', 10, 'Miller Center. Woodrow Wilson: Domestic Affairs.', 'Woodrow Wilson: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'In April 1913 Wilson spoke to Congress in person, which no president had done since John Adams, to show he meant to lead on policy. He argued that high tariffs created monopolies and hurt consumers; the income tax made up for the lost tariff money. After the Panic of 1907, the Pujo Committee showed how a handful of banks and corporations controlled much of the nation’s wealth. The Federal Reserve could raise or lower the money supply and interest rates as business grew or shrank, and it remains the framework for the nation’s banking. The FTC could investigate and publicize unfair business practices. The Clayton Act, which pleased labor and farmers, banned some practices such as price-fixing. Wilson signed the Adamson Act when railroad unions threatened to strike in 1916. Wilson had asked Black voters for support in 1912 and many gave it. He claimed segregation reduced friction; many Black federal workers were demoted or fired during his presidency.', 'A scholarly summary.', MCWILSON),
  'pe7-7': c('pe7-7', 8, 'National Archives. Keating-Owen Child Labor Act.', 'Keating-Owen Child Labor Act', 'National Archives', 'Milestone Documents', 'Wilson signed the Keating-Owen child labor act in 1916, which barred goods made by young children from trade between states. The Supreme Court struck it down in 1918.', 'An archives summary.', KEATING),
};

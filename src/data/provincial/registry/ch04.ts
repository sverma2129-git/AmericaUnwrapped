import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 4.

const EDWARDS = 'https://www.americanyawp.com/reader/colonial-society/jonathan-edwards-revives-northampton-massachusetts-1741/';
const FRANKLIN = 'https://www.gutenberg.org/cache/epub/20203/pg20203.txt';
const OS44 = 'https://openstax.org/books/us-history/pages/4-4-great-awakening-and-enlightenment';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';

export const sources: SourceRegistryEntry[] = [
  quote('PV06', 4, {
    text: 'The God that holds you over the pit of hell, much as one holds a spider, or some loathsome insect, over the fire, abhors you, and is dreadfully provoked',
    source: 'Sinners in the Hands of an Angry God',
    who: 'Jonathan Edwards',
    institution: 'The American Yawp Reader',
    date: 'July 8, 1741',
    url: EDWARDS,
    locator: 'The application, the closing part of the sermon',
    claim: 'Edwards used frightening pictures of hell to make listeners feel how much they needed God’s grace.',
    limits: 'A sermon is meant to move its hearers. It shows how Edwards preached, not what every listener felt.',
  }),
  quote('PV07', 4, {
    text: 'it seem’d as if all the world were growing religious, so that one could not walk thro’ the town in an evening without hearing psalms sung in different families of every street.',
    source: 'The Autobiography of Benjamin Franklin',
    who: 'Benjamin Franklin',
    institution: 'Project Gutenberg',
    date: 'Written 1771–1790, describing 1739',
    url: FRANKLIN,
    locator: 'The passage on George Whitefield’s arrival in Philadelphia in 1739',
    claim: 'Franklin, who did not share Whitefield’s faith, recalled how Whitefield’s preaching changed daily life in Philadelphia.',
    limits: 'Franklin wrote decades later, from memory. He describes the town’s mood, not what each listener believed.',
  }),
  quote('PV14', 4, {
    text: 'The Great Awakening provided a language of individualism, reinforced in print culture, which reappeared in the call for independence.',
    source: 'The American Yawp, chapter 4: Colonial Society',
    who: 'The American Yawp authors',
    institution: 'The American Yawp, Stanford University Press',
    date: 'Online edition, read December 18, 2026',
    url: YAWP4,
    locator: 'Section on the Great Awakening, closing paragraph',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'Historians writing an open college textbook argue that the revivals taught colonists habits of thought that later fed the push for independence.',
    limits: 'This is a textbook summary of an argument. Other historians stress the Enlightenment, British policy or economic interest instead.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV06: q('PV06', 1, sources[0]),
  PV07: q('PV07', 2, sources[1]),
  PV14: q('PV14', 6, sources[2]),
  'pv4-1': c(
    'pv4-1', 3,
    'OpenStax. U.S. History, 4.4: The Great Awakening and the Enlightenment.',
    'The Great Awakening and the Enlightenment', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'In the 1700s the British Atlantic saw a wave of Protestant revivals called the First Great Awakening. Ministers from several churches rejected formal worship for an emotional, personal faith, a message especially welcome to women, the young and the poor, who had felt left out. The revival split churches into New Lights, who backed it, and Old Lights, who called it chaos. In 1743 the New Light minister James Davenport urged listeners to burn books and then their clothes. In New Jersey, the Dutch Reformed minister Theodorus Frelinghuysen began a revival that inspired the Presbyterian Gilbert Tennent, who founded a school to train preachers. New Lights also founded the colleges that became Brown and Dartmouth. In Northampton, Massachusetts, Jonathan Edwards preached vivid sermons about hell, and his 1741 sermon Sinners in the Hands of an Angry God was reprinted widely. The best-known preacher, the Anglican George Whitefield, traveled from place to place without a church of his own and drew huge crowds in 1739 and 1740. A 1763 British cartoon mocked him as Dr. Squintum, because he was cross-eyed. Methodists, Presbyterians and Baptists gained members, while older churches such as the New England Congregationalists lost influence.',
    'A college textbook summary.',
    OS44, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv4-2': c(
    'pv4-2', 4,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'In 1711 New England ministers published a book of sermons that asked why their forefathers had come to the wilderness; the grandchildren of the first settlers, raised in comfort, worried that their faith had grown weak. The first revival broke out in Jonathan Edwards’s church in Northampton, Massachusetts, in the winter of 1734, and within six months it reached half of the 600-person congregation. Edwards described it in a widely read pamphlet. Itinerant preachers then held outdoor meetings across the colonies. George Whitefield, a former actor, invited everyone to be born again and drew crowds of thousands. In 1742 James Davenport led followers to burn books he disapproved of, and by the 1740s and 1750s New Lights and Old Lights had split. The revivals faded by the 1760s, but by urging people to question the world around them they gave colonists a language of individualism that returned in the call for independence.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv4-3': c(
    'pv4-3', 5,
    'Benjamin Franklin. The Autobiography, on George Whitefield.',
    'The Autobiography of Benjamin Franklin', 'Benjamin Franklin', 'Project Gutenberg ebook 20203',
    'Franklin recalled that Whitefield arrived in Philadelphia in 1739. Local clergy soon refused him their pulpits, so he preached in the fields to enormous crowds of every church, and Franklin was among them. Whitefield told his hearers they were naturally half beasts and half devils, yet they admired him.',
    'A summary of Franklin’s memoir, not a quotation.',
    FRANKLIN, 'PRIMARY_SOURCE',
  ),
};

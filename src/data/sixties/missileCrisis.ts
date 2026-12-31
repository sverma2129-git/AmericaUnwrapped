import type { SimConfig } from '@/components/common/DecisionSim';

/**
 * "Thirteen days": four real decisions John F. Kennedy faced in October 1962.
 *
 * Writing rules for this file:
 * - `briefing`, `advice`, `real` and `then` are history. Each decision lists the records behind them in `sources`.
 * - `estimate` is our guess about a choice, and the page labels it that way.
 * - No quotation marks: everything here is in our own words.
 */

const HISTORIAN = {
  label: 'Office of the Historian, The Cuban Missile Crisis, October 1962',
  url: 'https://history.state.gov/milestones/1961-1968/cuban-missile-crisis',
};
const FRUS = {
  label: 'Foreign Relations of the United States, 1961 to 1963, Volume XI, Cuban Missile Crisis and Aftermath',
  url: 'https://history.state.gov/historicaldocuments/frus1961-63v11',
};
const JFK = {
  label: 'John F. Kennedy Presidential Library, The Cuban Missile Crisis',
  url: 'https://www.jfklibrary.org/learn/about-jfk/jfk-in-history/cuban-missile-crisis',
};
const NSA = {
  label: 'National Security Archive, The Cuban Missile Crisis, 1962',
  url: 'https://nsarchive2.gwu.edu/nsa/cuba_mis_cri/',
};

export const MISSILE_CRISIS: SimConfig = {
  title: 'Thirteen days in October',
  role: 'It is October 1962. You are President John F. Kennedy.',
  length: 'Four decisions, October 16 to 27. About five minutes.',
  leader: 'Kennedy',
  introPhoto: { imageId: 'kennedy', focus: 'center 30%' },
  endPhoto: { imageId: 'missile-site', focus: 'center' },
  outcome: {
    same: 'You made the same four choices Kennedy did. On October 28 the Soviet Union announced that it would remove its missiles from Cuba, and the United States did not attack.',
    left: 'Your road ends before the crisis does. Nobody can say what an attack on Cuba would have led to. In real history the crisis ended on October 28 with no attack.',
    split: 'You split from Kennedy on {n} of your choices. In real history the Soviet Union agreed on October 28 to remove its missiles, and the United States did not attack Cuba.',
  },
  hindsight: {
    title: 'What Kennedy did not know',
    points: [
      'American intelligence thought about 10,000 Soviet troops were in Cuba. Soviet records opened after the Cold War put the number above 40,000.',
      'Soviet forces in Cuba had short-range nuclear weapons. Kennedy did not know it, and it is one reason historians think an invasion would have been far more dangerous than his advisers believed.',
      'On October 27 a Soviet submarine near the quarantine line was forced up by American ships dropping small practice depth charges. Accounts from the people aboard say its officers argued about firing a nuclear torpedo. One of them, Vasili Arkhipov, did not agree, and the submarine surfaced.',
      'The promise about the missiles in Turkey stayed secret for years. Historians still disagree about how much it mattered to Khrushchev.',
    ],
  },
  sources: [HISTORIAN, FRUS, JFK, NSA],
  readMore: { label: 'Read about Cuba in Chapter 1', href: '/sixties/sixties-frontier' },
  decisions: [
    {
      id: 'photographs',
      date: 'October 16 to 20',
      title: 'Photographs from Cuba',
      photo: { imageId: 'missile-site', focus: 'center 45%' },
      briefing: [
        'Two days ago an American U-2 plane flew over western Cuba. This morning your national security adviser, McGeorge Bundy, shows you the pictures. They show sites where the Soviet Union is building bases for nuclear missiles, ninety miles from Florida.',
        'In September you warned in public that you would not accept offensive weapons in Cuba, and Soviet officials told you in private there would be none. Elections for Congress are three weeks away, and almost no one outside this room knows yet.',
      ],
      advice: [
        {
          from: 'The Joint Chiefs of Staff',
          says: 'All of the chiefs urge an air strike on the missile sites, followed by an invasion of Cuba. They doubt a blockade would get the missiles out.',
        },
        {
          from: 'Robert McNamara, secretary of defense',
          says: 'Wants to start with a naval blockade and a demand that the missiles be removed, with force held ready if that fails.',
        },
        {
          from: 'Adlai Stevenson, ambassador to the United Nations',
          says: 'Wants diplomacy first, and is ready to talk about trading away American missile bases overseas to get the missiles out of Cuba.',
        },
      ],
      question: 'What do you order?',
      options: [
        {
          id: 'strike',
          label: 'Bomb the missile sites',
          detail: 'Air strikes without warning, aimed at the missiles and the planes that could defend them.',
          ends: true,
          estimate:
            'Military planners told Kennedy an air strike could not be sure to destroy every missile. Soviet technicians would have been killed, and Soviet leaders would have had to decide how to answer. Our estimate is that a strike risked turning a crisis into a war, and records opened later show far more Soviet troops in Cuba than American intelligence believed.',
        },
        {
          id: 'invade',
          label: 'Invade Cuba',
          detail: 'Send a large force to take the island and end the Castro government.',
          ends: true,
          estimate:
            'Planners prepared for heavy fighting. Cuban and Soviet troops on the island would have resisted, and records opened after the Cold War show Soviet forces there had short-range nuclear weapons. Our estimate is that the fighting would have been long and could have spread beyond Cuba.',
        },
        {
          id: 'quarantine',
          label: 'Order a naval quarantine',
          detail: 'Navy ships stop Soviet ships carrying weapons to Cuba, and you demand that the missiles already there be removed.',
          real: true,
          estimate:
            'A quarantine did not remove a single missile by itself. It showed resolve without firing a shot, and it gave Khrushchev time to answer. The danger was that work on the sites would go on while you waited.',
        },
        {
          id: 'private',
          label: 'Send a private warning to Khrushchev',
          detail: 'Tell the Soviet leader in secret that the missiles must go, and wait for his answer before doing anything else.',
          estimate:
            'Officials feared some missiles could be ready to fire within days, and waiting in secret let work on the sites go on. Our estimate is that a private message would have let Khrushchev back down without losing face, but it risked leaving the missiles in place.',
        },
      ],
      real: 'Kennedy met in secret with his advisers for five days. The group became known as the Executive Committee, or ExComm. He leaned toward a quarantine and settled on it before his speech on October 22.',
      then: 'On October 22 Kennedy told the country on television that Soviet missiles were in Cuba and that the Navy would stop ships carrying weapons there. The quarantine began on October 24.',
      sources: [HISTORIAN, FRUS],
    },
    {
      id: 'ships',
      date: 'October 24 to 26',
      title: 'Ships at the line',
      photo: { imageId: 'kennedy', focus: 'center 25%' },
      briefing: [
        'The quarantine is in force. Soviet ships carrying cargo to Cuba are sailing toward the line, and the Navy has orders to stop them. On the morning of October 24 some of the ships stop or turn back. Others keep going.',
        'Khrushchev has called the quarantine an act of aggression and says Soviet ships will keep sailing. A Soviet oil tanker is about to reach the line.',
      ],
      advice: [
        {
          from: 'The Navy',
          says: 'Wants clear orders for ships that refuse to stop. Boarding is the only sure way to learn what a ship carries.',
        },
        {
          from: 'Robert Kennedy, attorney general',
          says: 'Favors giving Khrushchev time to think and avoiding a clash at sea that neither side could control.',
        },
      ],
      question: 'What do you tell the Navy?',
      options: [
        {
          id: 'all',
          label: 'Stop and search every ship',
          detail: 'Board every Soviet ship that reaches the line, tankers included.',
          estimate:
            'This would have tested the quarantine hard. A tanker carries no missiles, so searching it would show resolve but could also start the very clash you most fear. Our estimate is that it raised the chance of a shot being fired at sea.',
        },
        {
          id: 'some',
          label: 'Stop only ships that could carry weapons',
          detail: 'Let a tanker pass after it says what it carries. Stop and board freighters that might hold weapons.',
          real: true,
          estimate: 'This kept the quarantine firm where weapons might be and gave the Soviets room not to be humiliated.',
        },
        {
          id: 'pause',
          label: 'Pull the line back until talks start',
          detail: 'Stop enforcing the quarantine while the two governments talk.',
          estimate:
            'Work on the missile sites was still going on. Our estimate is that you would have lost your main pressure on the Soviets while the sites moved closer to ready, and some Soviet leaders might have read the pause as weakness.',
        },
      ],
      real: 'Kennedy had the Navy avoid a clash. On October 25 the tanker Bucharest was allowed through after it said what it carried. A freighter chartered by the Soviets, the Marucla, was stopped and searched on October 26. It had no weapons and was allowed to go on.',
      then: 'Some Soviet ships turned back from the line, and the others that were stopped carried nothing the quarantine was meant to block. Work on the missile sites in Cuba continued.',
      sources: [HISTORIAN, FRUS],
    },
    {
      id: 'letters',
      date: 'October 26 and 27',
      title: 'Two letters from Khrushchev',
      photo: { imageId: 'kennedy', focus: 'center 60%' },
      briefing: [
        'On the evening of October 26 a long, personal letter arrives from Khrushchev. It says the Soviet missiles could be removed if the United States promises not to invade Cuba.',
        'The next morning a second, harder letter is read on Moscow radio. It says the Soviet missiles will come out of Cuba only if the American Jupiter missiles come out of Turkey.',
        'You had wanted the Jupiters gone for more than a year. Turkey, a NATO ally, had not agreed to give them up.',
      ],
      advice: [
        {
          from: 'Llewellyn Thompson, former ambassador to Moscow',
          says: 'Suggests answering the first letter and setting the second aside. He believes Khrushchev wants a way out, and that the first offer is the one he really wants.',
        },
        {
          from: 'Advisers worried about NATO',
          says: 'Say that trading away an ally’s missiles under threat would shake the alliance, and that any answer must not look like a deal made under pressure.',
        },
      ],
      question: 'How do you answer?',
      options: [
        {
          id: 'first',
          label: 'Accept the first letter and set the second aside',
          detail: 'Promise not to invade Cuba if the missiles are removed under United Nations supervision, and say nothing in public about Turkey.',
          real: true,
          estimate: 'This answered the offer Khrushchev had made first, and it did not ask Turkey or NATO for anything in public.',
        },
        {
          id: 'trade',
          label: 'Publicly agree to trade the Jupiters',
          detail: 'Announce that the United States will remove its missiles from Turkey if the Soviets remove theirs from Cuba.',
          estimate:
            'This would have ended the crisis on paper. Our estimate is that it would have looked, to Turkey and other allies, like giving in to a threat, and that critics at home would have said so.',
        },
        {
          id: 'refuse',
          label: 'Refuse both and prepare to strike',
          detail: 'Tell Khrushchev nothing changes until the missiles are gone, and ready the air strikes for the coming days.',
          ends: true,
          estimate:
            'Khrushchev had offered a way out, and refusing could have closed it while both sides had forces ready. Our estimate is that this raised the chance of war, and we cannot follow it further.',
        },
      ],
      real: 'Kennedy answered the first letter and did not answer the second. His reply said the missiles should be removed under United Nations supervision and that, in return, the United States would not invade Cuba.',
      then: 'The reply went out that evening, and it was made public. The same day, events over Cuba and at sea raised the danger.',
      sources: [HISTORIAN, FRUS],
    },
    {
      id: 'plane',
      date: 'October 27, evening',
      title: 'A plane shot down',
      photo: { imageId: 'missile-site', focus: 'center 60%' },
      briefing: [
        'Earlier today a Soviet missile shot down an American U-2 plane over Cuba. The pilot, Major Rudolf Anderson, is dead.',
        'Many of your advisers say an attack on the anti-aircraft sites must follow. Plans are ready for air strikes within days, and for an invasion after them.',
      ],
      advice: [
        {
          from: 'The Joint Chiefs of Staff',
          says: 'Say the shootdown is the Soviets’ answer to the quarantine, and that strikes should come soon.',
        },
        {
          from: 'Robert Kennedy, attorney general',
          says: 'Suggests meeting the Soviet ambassador, Anatoly Dobrynin, tonight to say what the United States will do and how little time is left.',
        },
      ],
      question: 'What do you do tonight?',
      options: [
        {
          id: 'attack',
          label: 'Order the strikes',
          detail: 'Attack the missile and anti-aircraft sites at first light, and get the invasion force ready.',
          ends: true,
          estimate:
            'Soviet officers on the island had already shot down one plane without orders from Moscow, as far as records show. Our estimate is that strikes would have set off fighting neither government fully controlled, and we cannot follow it further.',
        },
        {
          id: 'private',
          label: 'Hold back and send Robert Kennedy to the Soviet ambassador',
          detail: 'Offer the deal in private, including a secret promise about the Turkish missiles, and give the Soviets one more day.',
          real: true,
          estimate:
            'A secret promise let Khrushchev say he had stood up for Cuba and Turkey while the public deal stayed simple. The risk was that it had to stay secret, and it could not be shared with allies.',
        },
        {
          id: 'public-only',
          label: 'Hold back and offer only the public pledge',
          detail: 'Wait one more day, offer only the promise not to invade Cuba, and refuse any talk about Turkey.',
          estimate:
            'Khrushchev had asked for something in return on Turkey. Our estimate is that this might have been enough, or it might have left him unable to agree. Historians disagree about how much the secret promise mattered.',
        },
      ],
      real: 'Kennedy held back. His brother Robert met Dobrynin that evening and said the United States planned to take its missiles out of Turkey soon, but only if the Soviets did not make the promise public. He also warned that time was short.',
      then: 'On the morning of October 28, Khrushchev announced on Moscow radio that the Soviet Union would dismantle and remove its missiles. Kennedy lifted the quarantine on November 20. The Jupiter missiles left Turkey by April 1963.',
      sources: [HISTORIAN, FRUS, NSA],
    },
  ],
};

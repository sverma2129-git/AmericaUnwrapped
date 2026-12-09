import { TimelineEventItem } from '@/types/vietnam';

export const RECONSTRUCTION_TIMELINE: TimelineEventItem[] = [
  { id: 't-1865-field-order', year: 1865, dateStr: 'January 16, 1865', title: 'Field Order 15', summary: 'Sherman sets aside coastal land for freed families.', theater: 'washington', chapterRef: 'rc-freedom' },
  { id: 't-1865-bureau', year: 1865, dateStr: 'March 3, 1865', title: 'Freedmen’s Bureau', summary: 'Congress creates an agency to help freed people.', theater: 'washington', chapterRef: 'rc-freedom' },
  { id: 't-1865-juneteenth', year: 1865, dateStr: 'June 19, 1865', title: 'Juneteenth', summary: 'Texas learns that enslaved people are free.', theater: 'washington', chapterRef: 'rc-freedom' },
  { id: 't-1865-codes', year: 1865, dateStr: 'November 1865', title: 'Black Codes', summary: 'Mississippi limits how Black people live and work.', theater: 'washington', chapterRef: 'rc-johnson' },
  { id: 't-1866-civil-rights', year: 1866, dateStr: 'April 1866', title: 'Civil Rights Act', summary: 'Congress passes it over Johnson’s veto.', theater: 'washington', chapterRef: 'rc-johnson' },
  { id: 't-1866-memphis', year: 1866, dateStr: 'May 1866', title: 'Memphis attacks', summary: 'White mobs attack Black residents.', theater: 'washington', chapterRef: 'rc-congress' },
  { id: 't-1867-acts', year: 1867, dateStr: '1867', title: 'Reconstruction Acts', summary: 'The South is split into army districts.', theater: 'washington', chapterRef: 'rc-congress' },
  { id: 't-1868-impeach', year: 1868, dateStr: 'February 24, 1868', title: 'Johnson impeached', summary: 'The Senate later falls one vote short of removing him.', theater: 'washington', chapterRef: 'rc-congress' },
  { id: 't-1868-fourteenth', year: 1868, dateStr: 'July 1868', title: '14th Amendment', summary: 'Citizenship and equal protection are ratified.', theater: 'washington', chapterRef: 'rc-congress' },
  { id: 't-1869-suffrage', year: 1869, dateStr: '1869', title: 'Suffrage split', summary: 'Two women’s suffrage groups form.', theater: 'washington', chapterRef: 'rc-voting' },
  { id: 't-1870-revels', year: 1870, dateStr: 'February 25, 1870', title: 'Hiram Revels', summary: 'The first Black senator takes office.', theater: 'washington', chapterRef: 'rc-voting' },
  { id: 't-1870-fifteenth', year: 1870, dateStr: '1870', title: '15th Amendment', summary: 'Race cannot be used to deny the vote.', theater: 'washington', chapterRef: 'rc-voting' },
  { id: 't-1865-land-returned', year: 1865, dateStr: 'Fall 1865', title: 'Land returned', summary: 'Johnson gives coastal land back to planters.', theater: 'washington', chapterRef: 'rc-labor' },
  { id: 't-1871-klan-act', year: 1871, dateStr: 'April 20, 1871', title: 'Ku Klux Klan Act', summary: 'The president may use the army.', theater: 'washington', chapterRef: 'rc-violence' },
  { id: 't-1873-colfax', year: 1873, dateStr: 'April 13, 1873', title: 'Colfax Massacre', summary: 'Many Black men are killed in Louisiana.', theater: 'washington', chapterRef: 'rc-violence' },
  { id: 't-1876-cruikshank', year: 1876, dateStr: '1876', title: 'Cruikshank', summary: 'The Court limits federal power over attackers.', theater: 'washington', chapterRef: 'rc-violence' },
  { id: 't-1873-panic', year: 1873, dateStr: '1873', title: 'Panic of 1873', summary: 'A deep depression begins.', theater: 'washington', chapterRef: 'rc-end' },
  { id: 't-1875-civil-rights', year: 1875, dateStr: '1875', title: 'Civil Rights Act of 1875', summary: 'Congress bans discrimination in public places.', theater: 'washington', chapterRef: 'rc-end' },
  { id: 't-1876-election', year: 1876, dateStr: 'November 1876', title: 'Disputed election', summary: 'Hayes and Tilden both claim victory.', theater: 'washington', chapterRef: 'rc-end' },
  { id: 't-1877-troops', year: 1877, dateStr: '1877', title: 'Troops removed', summary: 'Reconstruction comes to an end.', theater: 'washington', chapterRef: 'rc-end' },
].sort((a, b) => a.year - b.year) as TimelineEventItem[];

// The price list. Change a number here, run node tools/build.mjs, and it changes everywhere on the site.
// [name, who it is for, naira, dollars, "from" or "", what is included, service id, featured]
export const BUILD=[
['One Page Site','An event, a campaign, or one clear offer.',180000,250,'',['One long page, designed for you','Contact form and WhatsApp button','Set up for Google','One round of changes','30 days of free fixes'],'websites'],
['Business Website','For a company, school, church or practice.',400000,650,'',['Up to 6 pages, designed for you','Contact form, WhatsApp and map','Set up for Google','Two rounds of changes','Lesson on how to run it','30 days of free fixes'],'websites',1],
['Website and Dashboard','For organisations that publish news, events or stories.',750000,1200,'',['Up to 12 pages, designed for you','Private dashboard to edit it yourself','News, events or gallery','Two rounds of changes','Training for your team','30 days of free fixes'],'websites'],
['Online Store','For people who sell.',850000,1400,'from',['Everything in Business Website','Card and transfer payments','WhatsApp ordering','First 30 products loaded','Delivery fees by location','30 days of free fixes'],'stores'],
['UI/UX Design','Screens only, for your own developers.',300000,500,'from',['Up to 8 screens','Wireframes, then finished design','Clickable prototype','Two rounds of changes','Files ready for developers'],'design'],
['Web App','Portals, dashboards and software people log in to.',2500000,4000,'from',['Planning with your team','Every screen designed first','Accounts, roles and database','Testing on real phones','Training and handover','60 days of free fixes'],'apps'],
['Mobile App','Android and iPhone.',3500000,5500,'from',['Planning with your team','Every screen designed first','One app for both phones','Payments and notifications','Help with both app stores','60 days of free fixes'],'mobile']];
export const CARE=[
['Care Basic','per month',35000,45,'',['Updates and backups','Security and uptime checks','Up to 1 hour of small changes','Monthly report'],'care'],
['Care Plus','per month',75000,95,'',['Everything in Care Basic','Up to 4 hours of changes','Speed checks and fixes','First in the queue'],'care',1],
['SEO Tune Up','one payment',150000,250,'',['Full audit of your website','Titles, headings and descriptions','Speed and indexing fixes','Google Maps profile','Before and after report'],'seo']];
export const EXTRA=[['Extra page',25000,40],['Writing the words, per page',15000,25],['Extra round of design changes',40000,65],['Extra 30 products loaded',50000,80],['Second language, per page',20000,35],['Moving an existing site and its email',60000,100]];

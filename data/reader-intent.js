// Editorial reading goals, inferred from each page's topic. These are not
// keyword-volume figures or claims about Search Console data.
const intents = {
  '/': { question: 'Which hosting plan fits my website and budget?', goal: 'Compare hosting companies, understand the main choices and start a shortlist.' },
  '/top-10-hosting': { question: 'Which hosting shortlist should I explore?', goal: 'Browse hosting shortlist cards and open the separate comparison that fits your website.' },
  '/top-10-web-hosting-providers-in-usa': { question: 'Which web hosting provider fits my U.S. website?', goal: 'Compare the featured and additional USA hosting providers by product, price, commitment, features and U.S. location information.' },
  '/reviews': { question: 'Which hosting companies should I compare?', goal: 'Compare company features, prices and customer feedback before opening a full review.' },
  '/hosting-types': { question: 'How should I compare providers for the service I need?', goal: 'Use service-specific review criteria to compare providers, assess plan claims and build a shortlist.' },
  '/compare': { question: 'What do these hosting plans include, and what will I pay?', goal: 'Compare the same plan details, full first payment and payment period side by side.' },
  '/compression': { question: 'What does compression evidence tell me in a hosting review?', goal: 'Assess compression and performance claims by the tested plan, file, delivery path and conditions.' },
  '/how-we-review': { question: 'Where does this website get its information?', goal: 'Understand the sources, check dates, author and limits of the research.' },
  '/about': { question: 'Who publishes these hosting reviews, and how can I contact them?', goal: 'Learn about top web hosting reviews., understand the website and find a direct way to report a possible error.' }
};
const companyQuestions = {
  bigcloudy: 'Is BigCloudy a good fit for a small website?',
  bigrock: 'What should I check before buying BigRock hosting?',
  bluehost: 'Is Bluehost a good fit for my WordPress website?',
  dreamhost: 'Which DreamHost hosting plan should I choose?',
  godaddy: 'Is GoDaddy hosting right for my website?',
  hosting: 'Which Hosting.com service fits my website?',
  hostinger: 'Is Hostinger a good fit for my website?',
  namecheap: 'Which Namecheap hosting plan fits my website?',
  ultahost: 'Which UltaHost hosting plan should I choose?'
};
for (const p of require('./provider-research').providers) intents['/' + p.id] = { question: companyQuestions[p.id], goal: 'Understand ' + p.name + ', who it may suit, plan prices, included features and important limits.' };
for (const p of require('./usa-hosting').newProviders) intents['/' + p.id] = { question:'Is '+p.name+' suitable for my U.S. website?', goal:'Understand '+p.name+' plans, prices, management scope, U.S. locations and buying considerations.' };
for (const c of Object.values(require('./hosting-categories').categories)) intents[c.path] = { question: 'How should I compare ' + c.label + ' providers?', goal: c.reviewFocus.lead };
intents['/top-10-web-hosting-providers-in-india']={question:'Which hosting provider fits my Indian website?',goal:'Compare ten hosting providers for India, including currencies, billing terms, selected server locations and company reviews.'};
for(const p of require('./india-hosting').newProviders)intents['/'+p.id]={question:'Is '+p.name+' a good choice for my website?',goal:'Understand '+p.name+' plans, native-currency prices, support, server locations and buying considerations for Indian customers.'};
const uae = require('./uae-hosting');
intents[uae.comparisonPath] = {question:'Which UAE hosting provider fits my website?',goal:'Compare UAE-based business and enterprise hosting providers, their company locations, selected server locations, published offers and source-based reviews.'};
for (const p of uae.newProviders) intents['/'+p.id] = {question:'Is '+p.name+' a good fit for my UAE website?',goal:'Understand '+p.name+' services, company base, hosting-location evidence, costs, support and purchase considerations.'};
module.exports = intents;

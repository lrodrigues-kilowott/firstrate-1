import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

const singletons = ['siteSettings', 'homePage', 'servicesPage', 'aboutPage', 'newsPage', 'contactPage', 'privacyPage'];
const label = { siteSettings: 'Site settings (nav, footer, offices, UI text)', homePage: 'Home', servicesPage: 'Services page', aboutPage: 'About Firstrate', newsPage: 'Insights / News page', contactPage: 'Contact page', privacyPage: 'Privacy policy' };

export default defineConfig({
  name: 'firstrate',
  title: 'Firstrate',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({
      structure: S => S.list().title('Content').items([
        ...singletons.map(t => S.listItem().title(label[t]).id(t).child(S.document().schemaType(t).documentId(t === 'siteSettings' ? 'siteSettings' : t === 'homePage' ? 'page-home' : 'page-' + t.replace('Page', '').replace('services', 'services')))),
        S.divider(),
        S.documentTypeListItem('person').title('People'),
        S.documentTypeListItem('service').title('Services'),
        S.documentTypeListItem('article').title('Insights / News articles'),
      ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes, templates: templates => templates.filter(t => !singletons.includes(t.schemaType)) },
  document: { actions: (prev, ctx) => (singletons.includes(ctx.schemaType) ? prev.filter(a => !['unpublish', 'delete', 'duplicate'].includes(a.action)) : prev) },
});

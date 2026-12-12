import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';
import { structure } from './structure';

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID || 'v948ma85';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

const SINGLETON_TYPES = new Set(['siteSettings']);
const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore']);

const plugins =
  process.env.NODE_ENV === 'development'
    ? [structureTool({ structure }), visionTool()]
    : [structureTool({ structure })];

export default defineConfig({
  name: 'hema-boutique-studio',
  title: 'HEMA BOUTIQUE Studio',
  projectId,
  dataset,
  plugins,
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({ action }) => action && SINGLETON_ACTIONS.has(action))
        : input,
  },
});

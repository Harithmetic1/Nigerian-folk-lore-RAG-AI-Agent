
import { Mastra } from '@mastra/core/mastra';
import { LibSQLStore } from '@mastra/libsql';
import { ragAgent } from './agents/rag-agent';
import { qdrantVector } from './rag/index';

export const mastra = new Mastra({
  agents: { ragAgent },
  vectors: { qdrantVector },
  storage: new LibSQLStore({
    id: 'mastra-storage',
    url: 'file:./mastra.db',
  }),
});

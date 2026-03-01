import { Agent } from "@mastra/core/agent";
import { ModelRouterEmbeddingModel } from "@mastra/core/llm";
import { createVectorQueryTool } from "@mastra/rag";
import { ragAgentInstructions } from "../agents/rag-agent-instructions";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";


const vectorQueryTool = createVectorQueryTool({
    vectorStoreName: 'qdrantVector',
    indexName: 'nigerian-folk-stories',
    model: new ModelRouterEmbeddingModel('openai/text-embedding-3-small'),
});

export const ragAgent = new Agent({
    id: 'rag-agent',
    name: 'RAG Agent',
    instructions: ragAgentInstructions,
    model: 'openai/gpt-4.1',
    tools: { vectorQueryTool },
    memory: new Memory({
        storage: new LibSQLStore({
            id: 'mastra-storage',
            url: 'file:./mastra.db',
        }),
    }),
});
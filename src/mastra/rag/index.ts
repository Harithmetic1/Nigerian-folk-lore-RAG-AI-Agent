import { MDocument } from "@mastra/rag";
import path from "path";
import fs from "fs";
import { ModelRouterEmbeddingModel } from '@mastra/core/llm'
import { embedMany } from 'ai'
import { QdrantVector } from '@mastra/qdrant'

const documentToRAGPath = path.resolve(process.cwd(), "nigerian_folk_stories.txt");

const documentToRAG = fs.readFileSync(documentToRAGPath, "utf-8");

// 1 Initialize the document
const doc = MDocument.fromText(documentToRAG);

// 2. Create chunks
const chunks = await doc.chunk({
    strategy: "sentence",
    maxSize: 512,
    overlap: 50,
})

const { embeddings } = await embedMany({
    model: new ModelRouterEmbeddingModel('openai/text-embedding-3-small'),
    values: chunks.map((chunk) => chunk.text),
})

export const qdrantVector = new QdrantVector({
    id: 'qdrant-vector',
    url: process.env.QDRANT_URL!,
    apiKey: process.env.QDRANT_API_KEY!,
})

await qdrantVector.createIndex({
    indexName: 'nigerian-folk-stories',
    dimension: 1536,
})

await qdrantVector.upsert({
    indexName: 'nigerian-folk-stories',
    vectors: embeddings,
    metadata: chunks.map((chunk) => ({ text: chunk.text })),
})
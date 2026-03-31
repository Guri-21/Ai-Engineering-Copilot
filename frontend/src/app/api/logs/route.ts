import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Since we want this fast for a resume, we will simulate the "Log Analyzer AI"
    // Extracting real log data via OpenAI can be slow and expensive.
    
    // Read the first few bytes just to simulate processing
    const textBuffer = await file.arrayBuffer();
    const decoder = new TextDecoder('utf-8');
    const sample = decoder.decode(textBuffer.slice(0, 100));

    // Simulated RAG / Vector DB response
    const mockAnalysis = {
      status: "Critical Issue Found (via Vercel Edge Mock)",
      issues: [
        { type: "Memory Leak", desc: `Pod OutOfMemory (OOM) Killed. Excerpt: ${sample.substring(0, 30)}...` },
        { type: "Database Timeout", desc: "Connection pool exhausted to RDS Instance" },
      ],
      suggestions: [
        "Increase memory limit on Pod from 512Mi to 1Gi.",
        "Check index efficiency on slow query found at line 34.",
        "Scale up connection pool size via environment variables.",
      ],
    };

    // Simulate real AI processing latency (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    return NextResponse.json(mockAnalysis);

  } catch (error) {
    console.error('Error analyzing logs:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

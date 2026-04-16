import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { generateSystemArchitecture } from '@/lib/architect_ai';

export async function POST(request: Request) {
  try {
    const { projectDescription, projectName } = await request.json();

    if (!projectDescription) {
      return NextResponse.json({ error: "Project description required" }, { status: 400 });
    }

    // 1. AI: Generate Blueprint
    const blueprint = await generateSystemArchitecture(projectDescription);
    if (!blueprint) throw new Error("AI failed to architect the system.");

    // 2. DB: Save Audit Log
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    
    const record = {
      projectName,
      description: projectDescription,
      blueprint: blueprint,
      createdAt: new Date()
    };

    const result = await db.collection('architectures').insertOne(record);

    return NextResponse.json({
      status: "System Architecture Finalized",
      id: result.insertedId,
      data: blueprint
    });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
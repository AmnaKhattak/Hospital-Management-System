import { connectDB, Patient } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    const patients = await Patient.find().sort({ createdAt: -1 });
    return NextResponse.json(patients);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch patients" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    data.age = Number(data.age);
    const patient = await Patient.create(data);
    return NextResponse.json(patient);
  } catch (error) {
    return NextResponse.json({ error: "Create failed" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { id, ...updateData } = await req.json();

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    if (updateData.age !== undefined) updateData.age = Number(updateData.age);

    const updated = await Patient.findByIdAndUpdate(id, updateData, { new: true });

    if (!updated) return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

// --- NEW: DELETE METHOD ---
export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const deleted = await Patient.findByIdAndDelete(id);

    if (!deleted) return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    return NextResponse.json({ message: "Patient deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
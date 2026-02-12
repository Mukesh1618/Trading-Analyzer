import { NextRequest, NextResponse } from "next/server";

// In-memory storage (replace with database in production)
const notesStore = new Map<string, Record<string, string>>();

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const wallet = searchParams.get("wallet");

    if (!wallet) {
      return NextResponse.json({ error: "Wallet required" }, { status: 400 });
    }

    const notes = notesStore.get(wallet) || {};
    return NextResponse.json({ notes });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { wallet, tradeId, note } = body;

    if (!wallet || !tradeId) {
      return NextResponse.json(
        { error: "Wallet and tradeId required" },
        { status: 400 }
      );
    }

    const userNotes = notesStore.get(wallet) || {};
    userNotes[tradeId] = note;
    notesStore.set(wallet, userNotes);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save note" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const wallet = searchParams.get("wallet");
    const tradeId = searchParams.get("tradeId");

    if (!wallet || !tradeId) {
      return NextResponse.json(
        { error: "Wallet and tradeId required" },
        { status: 400 }
      );
    }

    const userNotes = notesStore.get(wallet) || {};
    delete userNotes[tradeId];
    notesStore.set(wallet, userNotes);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete note" }, { status: 500 });
  }
}

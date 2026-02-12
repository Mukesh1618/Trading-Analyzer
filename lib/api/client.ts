export async function fetchTradesFromAPI(walletAddress: string, limit: number = 100) {
  const response = await fetch(`/api/trades?wallet=${walletAddress}&limit=${limit}`);
  if (!response.ok) {
    throw new Error("Failed to fetch trades");
  }
  return response.json();
}

export async function saveTradeNote(wallet: string, tradeId: string, note: string) {
  const response = await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ wallet, tradeId, note }),
  });
  if (!response.ok) {
    throw new Error("Failed to save note");
  }
  return response.json();
}

export async function fetchTradeNotes(wallet: string) {
  const response = await fetch(`/api/notes?wallet=${wallet}`);
  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }
  return response.json();
}

export async function deleteTradeNote(wallet: string, tradeId: string) {
  const response = await fetch(`/api/notes?wallet=${wallet}&tradeId=${tradeId}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete note");
  }
  return response.json();
}

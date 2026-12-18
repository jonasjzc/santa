import { NextResponse } from "next/server";
import { getCartasRecientes } from "@/lib/cartas";
import type { CartaReciente } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SIN_CACHE = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const recientes = await getCartasRecientes(20);
    const cartas: CartaReciente[] = recientes.map(
      ({ id, nombre, ciudad, respuesta, createdAt }) => ({
        id,
        nombre,
        ciudad,
        respuesta,
        createdAt,
      }),
    );

    return NextResponse.json({ cartas }, { headers: SIN_CACHE });
  } catch (error) {
    console.error("Error leyendo cartas recientes:", error);
    return NextResponse.json(
      { error: "No pudimos abrir el buzón de cartas recientes." },
      { status: 500 },
    );
  }
}

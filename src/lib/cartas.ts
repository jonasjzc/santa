import { FieldValue } from "@google-cloud/firestore";
import { getFirestore } from "./firestore";

export const MAX_RECIENTES = 20;
const COLECCION = "cartas";

export type CartaGuardada = {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  createdAt: string | null;
};

export async function guardarCarta(datos: {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
}): Promise<string> {
  const ref = await getFirestore()
    .collection(COLECCION)
    .add({
      nombre: datos.nombre.trim().slice(0, 80),
      ciudad: datos.ciudad.trim().slice(0, 80),
      carta: datos.carta.trim().slice(0, 500),
      respuesta: datos.respuesta,
      createdAt: FieldValue.serverTimestamp(),
    });

  return ref.id;
}

export async function getCartasRecientes(limite = MAX_RECIENTES): Promise<CartaGuardada[]> {
  const snapshot = await getFirestore()
    .collection(COLECCION)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: data.nombre || "Anónimo",
      ciudad: data.ciudad || "",
      carta: data.carta || "",
      respuesta: data.respuesta || "",
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : null,
    };
  });
}

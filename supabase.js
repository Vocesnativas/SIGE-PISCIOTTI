import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://upwpcwmokjlxarjsidjx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_tcG0HNAggD4y23Dvb-pGqQ_GRdECfKi";

// La clave publicable está diseñada para uso en el navegador.
// Nunca colocar aquí la clave sb_secret ni la contraseña de PostgreSQL.
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

export async function comprobarConexion() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/`, {
    method: "GET",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
    }
  });

  if (!response.ok) {
    throw new Error(`Supabase respondió con estado HTTP ${response.status}`);
  }

  return true;
}

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const MONGODB_URI = Deno.env.get('MONGODB_URI');
    
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI not configured');
    }

    const { action, collection, data, filter } = await req.json();

    // MongoDB Data API endpoint
    const dataApiUrl = MONGODB_URI.replace('mongodb+srv://', 'https://data.mongodb-api.com/app/data-');
    
    // For MongoDB Atlas Data API
    const response = await fetch(`${MONGODB_URI}/action/${action}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': Deno.env.get('MONGODB_API_KEY') || '',
      },
      body: JSON.stringify({
        collection,
        database: Deno.env.get('MONGODB_DATABASE') || 'food_delivery',
        dataSource: Deno.env.get('MONGODB_DATASOURCE') || 'Cluster0',
        document: data,
        filter,
      }),
    });

    const result = await response.json();

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

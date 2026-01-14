export async function onRequest(context) {
  // Enable CORS
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // Handle preflight requests
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Only allow POST requests
  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  try {
    const { message, mode, messages } = await context.request.json();

    if (!message) {
      return new Response(JSON.stringify({
        error: 'Message is required',
        response: 'Erreur: Aucun message fourni.',
        mode: mode || 'general'
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Check GLM configuration
    const apiKey = context.env.GLM_API_KEY || 'EMPTY';
    const baseURL = context.env.GLM_BASE_URL || 'http://localhost:8000/v1';

    if (!baseURL || baseURL.includes('localhost')) {
      return new Response(JSON.stringify({
        response: "⚠️ GLM n'est pas configuré pour le cloud. Veuillez configurer GLM_BASE_URL vers une API accessible.",
        mode,
        warning: 'glm_not_configured',
        timestamp: new Date().toISOString()
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Prepare system prompt based on mode
    const modePrompts = {
      slides: "Tu es un expert en création de présentations. Aide l'utilisateur à créer des slides professionnels et impactants. Réponds en français et sois détaillé dans tes explications.",
      data: "Tu es un expert en analyse de données et visualisation. Aide l'utilisateur avec des graphiques, tableaux et analyses de données. Réponds en français.",
      docs: "Tu es un expert en rédaction de documents. Aide l'utilisateur à créer des rapports, articles et autres documents professionnels. Réponds en français.",
      canvas: "Tu es un expert en design visuel. Aide l'utilisateur à créer des designs, infographies et éléments visuels. Réponds en français.",
      video: "Tu es un expert en production vidéo. Aide l'utilisateur avec des scripts, storyboards et contenu vidéo. Réponds en français.",
      research: "Tu es un expert en recherche. Aide l'utilisateur à effectuer des recherches approfondies et analyses. Réponds en français.",
      image: "Tu es un expert en génération d'images. Aide l'utilisateur à créer des descriptions d'images détaillées. Réponds en français.",
    };

    const systemPrompt = modePrompts[mode] || "Tu es GLM-4.7, un assistant IA avancé. Réponds en français de manière utile et détaillée.";

    // Prepare messages for GLM
    const glmMessages = [
      {
        role: "system",
        content: systemPrompt
      },
      ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content
      }))
    ];

    // Call GLM API with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

    const response = await fetch(`${baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "glm-4",
        messages: glmMessages,
        max_tokens: 2048,
        temperature: 0.7,
        stream: false,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content || "Désolé, je n'ai pas pu générer une réponse.";

    return new Response(JSON.stringify({
      response: aiResponse,
      mode,
      timestamp: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error calling GLM:', error);

    // Specific error messages
    let errorMessage = "Désolé, une erreur s'est produite. Veuillez réessayer.";
    let errorType = 'unknown';
    let statusCode = 500;

    if (error.name === 'AbortError') {
      errorMessage = "⏱️ Timeout: L'API GLM met trop de temps à répondre.";
      errorType = 'timeout';
    } else if (error.message?.includes('ECONNREFUSED') || error.message?.includes('ENOTFOUND')) {
      errorMessage = "❌ Impossible de contacter l'API GLM. Vérifiez la configuration réseau.";
      errorType = 'connection_error';
      statusCode = 502;
    } else if (error.message?.includes('401') || error.message?.includes('403')) {
      errorMessage = "🔐 Erreur d'authentification. Vérifiez votre clé API GLM.";
      errorType = 'auth_error';
      statusCode = 401;
    } else if (error.message?.includes('429')) {
      errorMessage = "🚦 Limite de taux atteinte. Réessayez dans quelques instants.";
      errorType = 'rate_limit';
      statusCode = 429;
    } else if (error.message?.includes('余额不足')) {
      errorMessage = "💰 Solde insuffisant sur votre compte Zhipu AI. Veuillez recharger.";
      errorType = 'insufficient_balance';
      statusCode = 402;
    }

    // Fallback response based on mode
    const fallbackResponses = {
      slides: "Parfait ! Je vais vous aider à créer une présentation professionnelle. Décrivez-moi votre projet et vos besoins spécifiques.",
      data: "Excellent ! Je peux vous aider avec l'analyse et la visualisation de données. Quels sont vos objectifs ?",
      docs: "Je suis prêt à vous aider à créer votre document. Quel type de contenu souhaitez-vous produire ?",
      canvas: "Mode design activé ! Décrivez-moi ce que vous souhaitez créer visuellement.",
      video: "Mode vidéo activé ! Je peux vous aider avec des scripts, storyboards ou descriptions.",
      research: "Mode recherche activé ! Sur quel sujet souhaitez-vous des informations approfondies ?",
      image: "Mode image activé ! Décrivez-moi l'image que vous souhaitez générer.",
    };

    const mode = (await context.request.json().catch(() => ({}))).mode || 'slides';
    const fallbackResponse = fallbackResponses[mode] || errorMessage;

    return new Response(JSON.stringify({
      response: fallbackResponse,
      mode,
      error: true,
      errorType,
      timestamp: new Date().toISOString()
    }), {
      status: statusCode,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

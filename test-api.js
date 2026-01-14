// Script de test pour l'API GLM Z.ai
const OpenAI = require('openai');

const client = new OpenAI({
  apiKey: '1fa704e0b7b84c1eb3453a8cf132dc88.5OHpLQkjOuxYAJtZ',
  baseURL: 'https://open.bigmodel.cn/api/paas/v4/'
});

async function testAPI() {
  try {
    console.log('🔍 Test de connexion à GLM API Z.ai...');

    const completion = await client.chat.completions.create({
      model: 'glm-4', // Modèle GLM-4 officiel
      messages: [
        { role: 'user', content: 'Bonjour, pouvez-vous confirmer que cette connexion API fonctionne ? Répondez en français.' }
      ],
      max_tokens: 100,
      temperature: 0.1
    });

    console.log('✅ Connexion réussie!');
    console.log('📝 Réponse:', completion.choices[0].message.content);
    console.log('🎯 Modèle utilisé:', completion.model);

  } catch (error) {
    console.log('❌ Erreur de connexion:');
    console.log('Message:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', error.response.data);
    }
  }
}

testAPI();

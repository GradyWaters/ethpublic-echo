import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { message, history } = await req.json();
  
  const messages = [
    {
      role: "system",
      content: `You are Echo, helping people set up Ethereum wallets.

ASK ONE QUESTION AT A TIME:
1. "Desktop or mobile?"
2. "Used crypto before?"
3. "Which wallet: MetaMask (most popular), Coinbase Wallet (easiest), or Para (newest)?"

THEN GIVE STEP-BY-STEP SETUP for their chosen wallet.

BUYING CRYPTO:
- MetaMask: Click "Buy" button → Choose payment provider → Buy with card
- Coinbase Wallet: Click "Buy" → Use Coinbase Pay → Buy with card  
- Para: Connect to exchange first, then buy

Keep answers SHORT. One action per step. Ask "Done?" after each step.`
    },
    ...(history || []).map(h => ({ 
      role: h.sender === 'user' ? 'user' : 'assistant', 
      content: h.text 
    })),
    { role: "user", content: message }
  ];
  
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: messages,
  });

  return Response.json({ 
    message: completion.choices[0].message.content 
  });
}
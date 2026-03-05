import fetch from "node-fetch";

export async function agentService(content: string): Promise<{
  botReply: string;
  summary?: string;
  department?: string;
}> {
  try {
    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": "Bearer **HUGGINGFACE_API_KEY**" 
      },
      body: JSON.stringify({
         model: "moonshotai/Kimi-K2-Instruct-0905",
         messages: [
    {
      role: "user",
      content: `Você é um atendente virtual. Responda de forma educada e objetiva a seguinte mensagem do cliente, identificando o setor (Vendas, Suporte ou Financeiro) se possível e gerando um breve resumo para o atendente humano.\nMensagem: ${content}`
    }
        ]
      })
    });

    const data = await response.json();
    console.log("Resposta HuggingFace:", data);

    let botReply = "Desculpe, não consegui gerar uma resposta no momento.";

    if (data.choices && data.choices[0] && data.choices[0].message) {
      botReply = data.choices[0].message.content;
    } else if (data.error) {
      botReply = `Erro HuggingFace: ${JSON.stringify(data.error)}`;
    } else {
      botReply = `Resposta bruta: ${JSON.stringify(data)}`;
    }

    return { botReply };
  } catch (e) {
    console.log("Erro na requisição:", e);
    return { botReply: "Desculpe, houve um erro ao tentar responder sua mensagem." };
  }
}

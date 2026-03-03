"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agentService = agentService;
// Função simples de IA para triagem
function agentService(content) {
    const text = content.toLowerCase();
    // Vendas
    if (/comprar|preço|parcel|desconto|negocia|venda|quitar/.test(text)) {
        if (/quitar|desconto/.test(text)) {
            return {
                botReply: "Ótimo! Vou te encaminhar para o nosso setor de Vendas/Negociação. Eles têm autorização para aplicar as melhores taxas para você. [Resumo para o Atendente: Cliente busca quitação de débito atrasado com interesse em desconto para pagamento à vista.]",
                summary: "Cliente busca quitação de débito atrasado com interesse em desconto para pagamento à vista.",
                department: "Vendas",
            };
        }
        return {
            botReply: "Certo! Vou te transferir para o setor de Vendas para que um atendente possa te ajudar com sua solicitação.",
            summary: "Cliente deseja informações de vendas ou negociação.",
            department: "Vendas",
        };
    }
    // Suporte
    if (/erro|problema|bloquead|reclama|acesso|comprovante|suporte|transtorno/.test(text)) {
        if (/comprovante/.test(text)) {
            return {
                botReply: "Excelente. Vou te transferir para o Suporte, onde o atendente poderá realizar a baixa manual e desbloquear seu serviço. [Resumo para o Atendente: Cliente reclama de serviço bloqueado após pagamento. Possui comprovante para validação.]",
                summary: "Cliente reclama de serviço bloqueado após pagamento. Possui comprovante para validação.",
                department: "Suporte",
            };
        }
        return {
            botReply: "Sinto muito pelo transtorno. Vou te transferir para o Suporte para que um atendente possa te ajudar.",
            summary: "Cliente relata problema ou reclamação.",
            department: "Suporte",
        };
    }
    // Financeiro
    if (/pagamento|boleto|nota fiscal|estorno|cpf|código de barras|linha digitável/.test(text)) {
        if (/cpf|código de barras|linha digitável/.test(text)) {
            return {
                botReply: "Perfeito. Localizei seu registro. Vou te transferir agora para o setor Financeiro para que o atendente te envie o código de barras atualizado. [Resumo para o Atendente: Cliente solicita linha digitável de boleto a vencer. CPF/código informado.]",
                summary: "Cliente solicita linha digitável de boleto a vencer. CPF/código informado.",
                department: "Financeiro",
            };
        }
        return {
            botReply: "Com certeza! Posso te ajudar com isso agora mesmo. Você tem o número do documento ou CPF em mãos?",
            summary: "Cliente solicita atendimento financeiro.",
            department: "Financeiro",
        };
    }
    // Fora de contexto
    if (!/(venda|suporte|financeiro|pagamento|boleto|nota fiscal|erro|problema|reclama|comprar|preço|parcel|desconto|negocia|quitar|bloquead|acesso|comprovante|cpf|código de barras|linha digitável)/.test(text)) {
        return {
            botReply: "Sinto muito, mas não tenho autorização para falar sobre esse assunto. Meu foco é te ajudar com dúvidas financeiras, pagamentos, vendas e suporte. Como posso te ajudar com o seu boleto ou serviço?",
        };
    }
    // Default
    return {
        botReply: "Estou aqui para te ajudar! Por favor, me diga se sua dúvida é sobre vendas, suporte ou financeiro.",
    };
}

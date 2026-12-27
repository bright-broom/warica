import type { Content } from './types';

export const ptBR: Content = {
  about: {
    title: 'WARICA | Divida despesas grátis, sem anúncios e sem cadastro',
    description:
      'Conheça o WARICA, o app que mostra quem deve a quem depois de uma viagem ou jantar. Divida igualmente, por proporção ou por valor, marque o que já foi pago e compartilhe os resultados com um link.',
    heading: 'Quem deve quanto a quem?',
    lead: 'Basta registrar quem pagou e acertar tudo no final. Um app grátis para dividir despesas, sem anúncios e sem conta.',
    start: 'Usar no navegador',
    screenResult: 'Resultados que mostram com setas quem paga a quem e quanto',
    screenPayment: 'Uma despesa dividida entre pessoas por proporção',
    featuresTitle: 'O que ele faz',
    features: {
      settle: {
        title: 'Menos pagamentos',
        body: 'Mesmo quando todos pagaram algo, ele compensa as diferenças. Nunca são necessários mais pagamentos que o número de pessoas menos um.',
      },
      fair: {
        title: 'Justo para todos',
        body: 'Deixe de fora quem não bebeu, permita que alguém pague uma parte maior ou defina valores exatos. Escolha em cada despesa.',
      },
      exact: {
        title: 'Totais que batem',
        body: 'O que sobra é distribuído até o último centavo, e você pode conferir a parte de cada pessoa.',
      },
      link: {
        title: 'Os amigos não precisam do app',
        body: 'Envie os resultados por link. Quem recebe só precisa abrir no navegador.',
      },
      paid: {
        title: 'Controle o que foi pago',
        body: 'Marque os pagamentos feitos. Os pagamentos dos outros não mudam.',
      },
      abroad: {
        title: 'Funciona em qualquer lugar',
        body: 'Escolha entre mais de 60 moedas em cada evento. Registrar e calcular funciona sem conexão.',
      },
    },
    stepsTitle: 'Três etapas',
    steps: {
      members: 'Adicione os nomes de todos',
      payments: 'Registre cada despesa na hora',
      send: 'Veja os resultados e envie aos amigos',
    },
    privacyTitle: 'O que você digita fica no seu aparelho',
    privacyBody:
      'Os nomes e os valores nunca são enviados a um servidor do WARICA. O conteúdo de um link compartilhado fica dentro do próprio link, então só quem o recebe de você pode ver.',
    endTitle: 'Experimente na próxima conta',
  },
  support: {
    title: 'Perguntas frequentes e suporte | WARICA',
    description:
      'Respostas sobre como usar o WARICA, onde ficam seus dados, links compartilhados e moedas, e como entrar em contato.',
    questions: {
      price: {
        q: 'É pago ou precisa de conta?',
        a: 'Nem um nem outro. Também não há anúncios nem compras no app.',
      },
      friends: {
        q: 'Meus amigos precisam do app?',
        a: 'Não. Uma só pessoa pode registrar tudo. Envie os resultados como texto ou por link, que abre em qualquer navegador.',
      },
      link: {
        q: 'O que um link compartilhado contém?',
        a: 'O nome do evento, o total, o número de pessoas e de despesas e quem deve a quem. Ele não inclui as despesas uma a uma. Qualquer pessoa com o link pode ver, então cuidado com quem você compartilha. O conteúdo está no próprio link e não é enviado a um servidor do WARICA quando ele é aberto.',
      },
      data: {
        q: 'Onde ficam meus dados?',
        a: 'Só no seu aparelho. Eles não são sincronizados com outros aparelhos.',
      },
      split: {
        q: 'Uma pessoa pode pagar mais que as outras?',
        a: 'Sim. Em “Como dividir”, escolha uma proporção ou defina valores. Ao definir valores, quem ficar em branco divide o resto igualmente.',
      },
      currency: {
        q: 'Posso usar outras moedas?',
        a: 'Você pode escolher uma moeda por evento. Selecione-a na tela Pessoas antes de registrar despesas. O WARICA não converte moedas.',
      },
      next: {
        q: 'Como uso no próximo encontro?',
        a: 'Abra “Eventos” no topo e escolha “Começar com as mesmas pessoas”. O evento atual continua na lista. A seta circular no topo limpa só as despesas do evento atual.',
      },
      send: {
        q: 'Posso enviar dinheiro pelo app?',
        a: 'O WARICA não movimenta dinheiro. Envie por um app de pagamento ou transferência. Em eventos em ienes japoneses, você pode anexar um link de cobrança do PayPay aos resultados.',
      },
    },
    contact: 'Contato',
    contactBody:
      'Relate problemas ou ideias no GitHub Issues. É um lugar público, então não inclua dados pessoais como nomes ou valores.',
    contactLink: 'Abrir o GitHub Issues',
  },
  privacy: {
    title: 'Política de privacidade | WARICA',
    lead: 'O WARICA funciona sem conta e salva só no seu aparelho. Ele não coleta informações pessoais nem as envia a um servidor.',
    heading: 'Como os dados são tratados',
    sections: {
      collect: {
        title: '1. Dados que coletamos',
        body: 'O app não precisa de conta nem login e não coleta dados pessoais, como nomes, e-mails, localização, identificadores de publicidade ou registros de uso.',
      },
      storage: {
        title: '2. Onde os dados ficam',
        body: 'Os nomes dos eventos e das pessoas, as despesas e os links de cobrança do PayPay são salvos só no seu aparelho. Eles nunca são enviados automaticamente ao desenvolvedor nem a mais ninguém.',
      },
      external: {
        title: '3. Outros serviços',
        body: 'Um link compartilhado contém o nome do evento, o total, o número de pessoas e de despesas e quem deve a quem. O conteúdo vem depois do “#” no link e não é enviado ao nosso servidor quando ele é aberto. Qualquer pessoa com o link pode ver. Compartilhar resultados ou abrir um link de cobrança do PayPay leva ao menu de compartilhamento do aparelho, a outro app ou ao navegador somente quando você toca. Esses serviços seguem suas próprias políticas de privacidade.',
      },
      remove: {
        title: '4. Exclusão dos dados',
        body: 'Você pode excluir tudo o que está salvo no aparelho a qualquer momento, limpando no app ou desinstalando-o.',
      },
    },
  },
  guide: {
    step: 'Guia',
    example: 'Exemplo: {event} ({members})',
    paidBy: 'Pago por {name}',
    byAll: 'Dividido entre todos',
    bySome: 'Dividido entre {names}',
    transfers: 'Resultado: número de pagamentos: {count}',
    start: 'Dividir a sua conta',
  },
  guides: {
    ryokou: {
      title: 'Como dividir os gastos de uma viagem quando todos pagaram algo',
      description:
        'Você reservou o hotel, um amigo pagou o carro. Como acertar uma viagem de uma só vez no final, com um exemplo resolvido.',
      lead: 'Em uma viagem, pessoas diferentes pagam o hotel, o transporte e a comida. Em vez de devolver o dinheiro toda vez, registre tudo e acerte as diferenças uma só vez no final. Assim há menos pagamentos e menos contas.',
      event: 'Viagem de dois dias',
      people: {
        a: 'Ana',
        b: 'Pedro',
        c: 'Lucas',
        d: 'Júlia',
      },
      memos: {
        stay: 'Hotel',
        car: 'Aluguel do carro',
        drinks: 'Bebidas do jantar',
        lunch: 'Almoço do 2º dia',
      },
      note: 'Júlia não bebeu, então ficou de fora de “Bebidas do jantar”.',
      sections: {
        first: {
          title: 'Três etapas',
          body: '1. Quando alguém pagar, registre quem pagou, quanto, para quê e para quem.\n2. Depois da viagem, subtraia do que cada pessoa pagou a parte dela. Quem está no positivo recebe dinheiro; quem está no negativo deve.\n3. Quem está no negativo paga quem está no positivo até todos chegarem a zero. Com n pessoas, nunca são necessários mais de n − 1 pagamentos.',
        },
        second: {
          title: 'Como evitar discussões',
          body: 'Deixe as pessoas de fora das despesas de que não participaram. Fazer isso ao registrar é mais seguro do que corrigir depois.\nGuarde os recibos até tudo ser acertado, para conferir os valores com facilidade.',
        },
      },
    },
    nomikai: {
      title: 'Como dividir a conta quando alguns não bebem',
      description:
        'Há quem não beba e quem chegue tarde. Como dividir uma saída de forma justa separando comida, bebidas e o segundo lugar.',
      lead: 'Dividir igualmente é ruim para quem não bebeu ou chegou tarde. Separe a comida das bebidas e o primeiro lugar do segundo, e divida cada parte só entre quem participou. Assim os valores são fáceis de explicar.',
      event: 'Saída com amigos',
      people: {
        a: 'Beatriz',
        b: 'Júlia',
        c: 'Pedro',
        d: 'Laura',
      },
      memos: {
        food: 'Comida do restaurante',
        drinks: 'Bebidas do restaurante',
        second: 'Segundo bar',
      },
      note: 'Júlia não bebeu, e Laura chegou no segundo bar.',
      sections: {
        first: {
          title: 'Como separar',
          body: 'Divida a comida entre quem comeu e as bebidas entre quem bebeu. Mesmo com uma conta só, registrar como duas despesas dá o mesmo resultado.\nTrate o segundo bar como uma despesa à parte para quem foi.',
        },
        second: {
          title: 'Para facilitar a vida de quem organiza',
          body: 'Diga como vai dividir antes de a conta chegar, e não será preciso explicar depois.\nEnvie os resultados no mesmo dia. Quanto mais você espera, mais difícil é pedir.',
        },
      },
    },
    keisha: {
      title: 'Dividir uma conta por proporção quando alguém paga mais',
      description:
        'A chefe paga mais, o novato paga menos. Como dividir uma conta por proporção, com um exemplo resolvido.',
      lead: 'Quando as rendas ou os cargos são diferentes, uma proporção pode parecer mais justa que partes iguais. Combinem a proporção primeiro, e a mesma regra funciona seja qual for o total.',
      event: 'Jantar de boas-vindas',
      people: {
        a: 'Chefe',
        b: 'Veterana',
        c: 'Colega',
        d: 'Novato',
      },
      memos: {
        dinner: 'Jantar',
      },
      note: 'A proporção é chefe 3, veterana 2, colega 2, novato 1. A veterana pagou a conta.',
      sections: {
        first: {
          title: 'Calcular por proporção',
          body: '1. Dê um número a cada pessoa. Na dúvida, use 2 para uma parte normal, 3 para uma maior e 1 para uma menor.\n2. Divida o total pela soma dos números.\n3. Multiplique pelo número de cada pessoa. Decidam antes quem fica com o que sobrar.',
        },
        second: {
          title: 'Ou definir alguns valores',
          body: 'Você também pode definir o valor de uma pessoa e dividir o resto igualmente. Subtraia o valor fixo do total e divida pelas pessoas restantes.\nNo WARICA, você pode escolher uma das duas formas em cada despesa.',
        },
      },
    },
    hasuu: {
      title: 'Como dividir uma conta que não fecha exata',
      description:
        'Quem paga os centavos que sobram? Formas de lidar com valores que não se dividem exatamente e como conferir se o total está certo.',
      lead: 'Divida 10,00 entre três pessoas e dá 3,33 para cada uma, com 0,01 de sobra. É pouco, mas, se você ignorar, o total não bate mais. Combinem como tratar isso e só será preciso calcular uma vez.',
      event: 'Cafeteria',
      people: {
        a: 'Ana',
        b: 'Pedro',
        c: 'Lucas',
      },
      memos: {
        cake: 'Bolo',
      },
      note: 'O que sobra vai para as pessoas na ordem em que foram adicionadas, então Ana paga a unidade extra.',
      sections: {
        first: {
          title: 'Três formas comuns',
          body: 'Distribuir: algumas pessoas pagam uma unidade a mais. O total sempre bate. É o que o WARICA faz.\nQuem pagou cobre: todos são arredondados para baixo e quem pagou fica com o resto.\nArredondar para cima: mais fácil ao juntar dinheiro vivo. Combinem antes o que fazer com o excedente.',
        },
        second: {
          title: 'Conferir o resultado',
          body: 'Some “pago menos parte” de todos e o resultado é sempre zero. Se não for, alguma sobra se perdeu no caminho.',
        },
      },
    },
  },
};

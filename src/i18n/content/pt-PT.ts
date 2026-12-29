import type { Content } from './types';

export const ptPT: Content = {
  about: {
    title: 'WARICA | Divida despesas grátis, sem anúncios e sem registo',
    description:
      'Conheça o WARICA, a aplicação que mostra quem deve a quem depois de uma viagem ou jantar. Divida igualmente, por proporção ou por valor, marque o que já foi pago e partilhe os resultados com um link.',
    heading: 'Quem deve quanto a quem?',
    lead: 'Basta registar quem pagou e acertar tudo no final. Uma aplicação gratuita para dividir despesas, sem anúncios e sem conta.',
    start: 'Usar no navegador',
    screenResult: 'Resultados que mostram com setas quem paga a quem e quanto',
    screenPayment: 'Uma despesa dividida entre pessoas por proporção',
    featuresTitle: 'O que ele faz',
    features: {
      settle: {
        title: 'Menos pagamentos',
        body: 'Mesmo quando todos pagaram algo, ele compensa as diferenças. Nunca são necessários mais pagamentos do que o número de pessoas menos um.',
      },
      fair: {
        title: 'Justo para todos',
        body: 'Deixe de fora quem não bebeu, permita que alguém pague uma parte maior ou defina valores exatos. Escolha em cada despesa.',
      },
      exact: {
        title: 'Totais certos',
        body: 'O que resta é distribuído até ao último cêntimo, e pode verificar a parte de cada pessoa.',
      },
      link: {
        title: 'Registem em conjunto, sem a aplicação',
        body: 'Envie uma ligação e todos podem adicionar despesas no navegador. Também pode partilhar só o resultado.',
      },
      paid: {
        title: 'Controle o que foi pago',
        body: 'Marque os pagamentos feitos. Os pagamentos dos outros não mudam.',
      },
      abroad: {
        title: 'Funciona em qualquer lugar',
        body: 'Escolha entre mais de 60 moedas em cada evento. Registar e calcular funciona sem ligação. As despesas pagas noutra moeda podem ser convertidas ao câmbio que introduzir.',
      },
    },
    stepsTitle: 'Três passos',
    steps: {
      members: 'Adicione os nomes de todos',
      payments: 'Registe cada despesa no momento',
      send: 'Veja os resultados e envie aos amigos',
    },
    privacyTitle: 'No seu dispositivo até partilhar',
    privacyBody:
      'Os nomes e os valores não são enviados para um servidor do WARICA até usar “Registar em conjunto”. Esses eventos são guardados cifrados, por isso não os conseguimos ler, e são eliminados 90 dias após a última alteração.',
    endTitle: 'Experimente na próxima conta',
  },
  support: {
    title: 'Perguntas frequentes e suporte | WARICA',
    description:
      'Respostas sobre como usar o WARICA, onde ficam os seus dados, links partilhados e moedas, e como contactar-nos.',
    questions: {
      price: {
        q: 'É pago ou precisa de conta?',
        a: 'Nem uma coisa nem outra. Também não há anúncios nem compras na aplicação.',
      },
      friends: {
        q: 'Os meus amigos precisam da aplicação?',
        a: 'Não. Envie um convite de “Registar em conjunto” e poderão adicionar despesas no navegador. Também pode ser uma só pessoa a registar tudo e a enviar o resultado como texto ou ligação.',
      },
      link: {
        q: 'O que contém um link partilhado?',
        a: 'O nome do evento, o total, o número de pessoas e de despesas e quem deve a quem. Não inclui as despesas uma a uma. Qualquer pessoa com o link pode ver, por isso tenha cuidado com quem o partilha. O conteúdo está no próprio link e não é enviado a um servidor do WARICA quando ele é aberto.',
      },
      data: {
        q: 'Onde ficam os meus dados?',
        a: 'No seu dispositivo. Só os eventos em que usa “Registar em conjunto” são também guardados, cifrados, no nosso servidor e mantidos iguais nos dispositivos que aderiram. São eliminados do servidor 90 dias após a última alteração ou quando termina a partilha para todos.',
      },
      split: {
        q: 'Uma pessoa pode pagar mais do que as outras?',
        a: 'Sim. Em “Como dividir”, escolha uma proporção ou defina valores. Ao definir valores, quem ficar em branco divide o resto igualmente.',
      },
      currency: {
        q: 'Posso usar outras moedas?',
        a: 'Pode escolher uma moeda por evento. Selecione-a no ecrã Pessoas antes de registar despesas. As despesas pagas noutra moeda podem ser convertidas ao câmbio que introduzir.',
      },
      next: {
        q: 'Como uso no próximo encontro?',
        a: 'Abra “Eventos” no topo e escolha “Começar com as mesmas pessoas”. O evento atual continua na lista. A seta circular no topo limpa só as despesas do evento atual.',
      },
      send: {
        q: 'Posso enviar dinheiro pela aplicação?',
        a: 'O WARICA não movimenta dinheiro. Envie através de uma aplicação de pagamento ou transferência. Em eventos em ienes japoneses, pode anexar um link de cobrança do PayPay aos resultados.',
      },
    },
    contact: 'Contacto',
    contactBody:
      'Comunique problemas ou ideias no GitHub Issues. É um lugar público, por isso não inclua dados pessoais como nomes ou valores.',
    contactLink: 'Abrir o GitHub Issues',
  },
  privacy: {
    title: 'Política de privacidade | WARICA',
    lead: 'O WARICA funciona sem conta. O que introduz é guardado no seu dispositivo. Só os eventos em que usa “Registar em conjunto” são guardados no nosso servidor, de forma cifrada.',
    heading: 'Como os dados são tratados',
    sections: {
      collect: {
        title: '1. Dados que recolhemos',
        body: 'A aplicação não precisa de conta nem de início de sessão e não recolhe endereços de e-mail, localização, identificadores de publicidade ou registos de utilização. Quando usa “Registar em conjunto”, guardamos de forma cifrada o conteúdo descrito no ponto 2. A chave de cifragem existe apenas na ligação do convite e nunca é enviada para o servidor, por isso o programador não consegue ler o conteúdo.',
      },
      storage: {
        title: '2. Onde os dados ficam',
        body: 'Os nomes dos eventos e das pessoas, as despesas e as ligações de pedido PayPay são guardados no seu dispositivo. Só nos eventos em que usa “Registar em conjunto”, o nome do evento, os nomes das pessoas, a moeda, as despesas e os pagamentos efetuados são cifrados e guardados em servidores da Cloudflare, Inc. (as ligações PayPay não são incluídas). Qualquer pessoa com o convite pode ver e editar. O seu endereço IP, que chega ao servidor em cada comunicação, é usado apenas para evitar abusos e não é guardado pelo WARICA.',
      },
      external: {
        title: '3. Outros serviços',
        body: 'Um link partilhado contém o nome do evento, o total, o número de pessoas e de despesas e quem deve a quem. O conteúdo vem depois do “#” no link e não é enviado ao nosso servidor quando ele é aberto. Qualquer pessoa com o link pode ver. Partilhar resultados ou abrir um link de cobrança do PayPay leva ao menu de partilha do dispositivo, a outra aplicação ou ao navegador somente quando toca. Esses serviços seguem as suas próprias políticas de privacidade.',
      },
      remove: {
        title: '4. Eliminação dos dados',
        body: 'Pode eliminar tudo o que está guardado no dispositivo a qualquer momento, limpando na aplicação ou desinstalando-a. O conteúdo guardado no servidor é eliminado de imediato quando escolhe “Terminar para todos” ou, caso contrário, 90 dias após a última alteração. Desinstalar a aplicação não o elimina de imediato. As cópias que já chegaram a outros dispositivos permanecem neles.',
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
        'Reservou o hotel, um amigo pagou o carro. Como acertar uma viagem de uma só vez no final, com um exemplo resolvido.',
      lead: 'Numa viagem, pessoas diferentes pagam o hotel, o transporte e a comida. Em vez de devolver o dinheiro toda vez, registe tudo e acerte as diferenças uma só vez no final. Assim há menos pagamentos e menos contas.',
      event: 'Viagem de dois dias',
      people: {
        a: 'Ana',
        b: 'Tiago',
        c: 'Lucas',
        d: 'Inês',
      },
      memos: {
        stay: 'Hotel',
        car: 'Carro alugado',
        drinks: 'Bebidas do jantar',
        lunch: 'Almoço do 2.º dia',
      },
      note: 'A Inês não bebeu, por isso ficou de fora de “Bebidas do jantar”.',
      sections: {
        first: {
          title: 'Três passos',
          body: '1. Quando alguém pagar, registe quem pagou, quanto, para quê e para quem.\n2. Depois da viagem, subtraia do que cada pessoa pagou a sua parte. Quem está no positivo recebe dinheiro; quem está no negativo deve.\n3. Quem está no negativo paga quem está no positivo até todos chegarem a zero. Com n pessoas, nunca são necessários mais de n − 1 pagamentos.',
        },
        second: {
          title: 'Como evitar discussões',
          body: 'Deixe as pessoas de fora das despesas de que não participaram. Fazer isso ao registar é mais seguro do que corrigir depois.\nGuarde os recibos até tudo ser acertado, para verificar os valores com facilidade.',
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
        b: 'Inês',
        c: 'Tiago',
        d: 'Laura',
      },
      memos: {
        food: 'Comida do restaurante',
        drinks: 'Bebidas do restaurante',
        second: 'Segundo bar',
      },
      note: 'A Inês não bebeu e a Laura chegou no segundo bar.',
      sections: {
        first: {
          title: 'Como separar',
          body: 'Divida a comida entre quem comeu e as bebidas entre quem bebeu. Mesmo com uma conta só, registar como duas despesas dá o mesmo resultado.\nTrate o segundo bar como uma despesa à parte para quem foi.',
        },
        second: {
          title: 'Para facilitar a vida de quem organiza',
          body: 'Diga como vai dividir antes de a conta chegar, e não será preciso explicar depois.\nEnvie os resultados no mesmo dia. Quanto mais esperar, mais difícil é pedir.',
        },
      },
    },
    keisha: {
      title: 'Dividir uma conta por proporção quando alguém paga mais',
      description:
        'A chefe paga mais, o recém-chegado paga menos. Como dividir uma conta por proporção, com um exemplo resolvido.',
      lead: 'Quando as rendas ou os cargos são diferentes, uma proporção pode parecer mais justa que partes iguais. Combinem a proporção primeiro, e a mesma regra funciona seja qual for o total.',
      event: 'Jantar de boas-vindas',
      people: {
        a: 'Chefe',
        b: 'Veterana',
        c: 'Colega',
        d: 'Recém-chegado',
      },
      memos: {
        dinner: 'Jantar',
      },
      note: 'A proporção é chefe 3, veterana 2, colega 2, recém-chegado 1. A veterana pagou a conta.',
      sections: {
        first: {
          title: 'Calcular por proporção',
          body: '1. Dê um número a cada pessoa. Na dúvida, use 2 para uma parte normal, 3 para uma maior e 1 para uma menor.\n2. Divida o total pela soma dos números.\n3. Multiplique pelo número de cada pessoa. Decidam antes quem fica com o que restar.',
        },
        second: {
          title: 'Ou definir alguns valores',
          body: 'Também pode definir o valor de uma pessoa e dividir o resto igualmente. Subtraia o valor fixo do total e divida pelas pessoas restantes.\nNo WARICA, pode escolher uma das duas formas em cada despesa.',
        },
      },
    },
    hasuu: {
      title: 'Como dividir uma conta que não dá certa',
      description:
        'Quem paga os cêntimos que restam? Formas de lidar com valores que não se dividem exatamente e como verificar se o total está certo.',
      lead: 'Divida 10,00 entre três pessoas e dá 3,33 para cada uma, e resta 0,01. É pouco, mas, se a ignorar, o total deixa de bater certo. Combinem como tratar isso e só será preciso calcular uma vez.',
      event: 'Café',
      people: {
        a: 'Ana',
        b: 'Tiago',
        c: 'Lucas',
      },
      memos: {
        cake: 'Bolo',
      },
      note: 'O que resta vai para as pessoas na ordem em que foram adicionadas, por isso a Ana paga a unidade extra.',
      sections: {
        first: {
          title: 'Três formas comuns',
          body: 'Distribuir: algumas pessoas pagam uma unidade a mais. O total bate sempre certo. É o que o WARICA faz.\nQuem pagou cobre: todos são arredondados para baixo e quem pagou fica com o resto.\nArredondar para cima: mais fácil ao juntar dinheiro. Combinem antes o que fazer com o excedente.',
        },
        second: {
          title: 'Verificar o resultado',
          body: 'Some “pago menos parte” de todos e o resultado é sempre zero. Se não for, algum resto perdeu-se no caminho.',
        },
      },
    },
  },
};

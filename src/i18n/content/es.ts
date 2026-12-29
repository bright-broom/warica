import type { Content } from './types';

export const es: Content = {
  about: {
    title: 'WARICA | Divide gastos gratis, sin anuncios ni registro',
    description:
      'Conoce WARICA, la app que muestra quién debe a quién después de un viaje o una cena. Divide a partes iguales, por proporción o por importe, marca lo pagado y comparte los resultados con un enlace.',
    heading: '¿Quién debe a quién y cuánto?',
    lead: 'Solo registra quién pagó y salda todo al final. Una app gratuita para dividir gastos, sin anuncios ni cuenta.',
    start: 'Usar en el navegador',
    screenResult: 'Resultados que muestran con flechas quién paga a quién y cuánto',
    screenPayment: 'Un gasto dividido entre varias personas por proporción',
    featuresTitle: 'Qué hace',
    features: {
      settle: {
        title: 'Menos pagos',
        body: 'Aunque todos hayan pagado algo, compensa las diferencias. Nunca hacen falta más pagos que el número de personas menos uno.',
      },
      fair: {
        title: 'Justo para todos',
        body: 'Excluye a quien no bebió, deja que alguien pague una parte mayor o fija importes exactos. Elige en cada gasto.',
      },
      exact: {
        title: 'Totales que cuadran',
        body: 'Lo que sobra se reparte hasta el último céntimo, y puedes comprobar la parte de cada persona.',
      },
      link: {
        title: 'Anotad juntos, sin necesidad de la app',
        body: 'Envía un enlace y todos podrán añadir gastos desde el navegador. También puedes compartir solo el resultado.',
      },
      paid: {
        title: 'Controla lo pagado',
        body: 'Marca los pagos hechos. Los pagos de los demás no cambian.',
      },
      abroad: {
        title: 'Funciona en cualquier lugar',
        body: 'Elige entre más de 60 monedas para cada evento. Puedes registrar y calcular sin conexión. Los gastos pagados en otra moneda se pueden convertir con el cambio que introduzcas.',
      },
    },
    stepsTitle: 'Tres pasos',
    steps: {
      members: 'Añade los nombres de todos',
      payments: 'Registra cada gasto en el momento',
      send: 'Mira los resultados y envíaselos a tus amigos',
    },
    privacyTitle: 'En tu dispositivo hasta que compartas',
    privacyBody:
      'Los nombres y los importes no se envían a ningún servidor de WARICA hasta que usas «Anotar juntos». Esos eventos se guardan cifrados, así que no podemos leerlos, y se eliminan 90 días después del último cambio.',
    endTitle: 'Pruébalo con tu próxima cuenta',
  },
  support: {
    title: 'Preguntas frecuentes y ayuda | WARICA',
    description:
      'Respuestas sobre cómo usar WARICA, dónde se guardan tus datos, los enlaces compartidos y las monedas, y cómo contactar.',
    questions: {
      price: {
        q: '¿Cuesta algo o hace falta una cuenta?',
        a: 'Ni una cosa ni la otra. Tampoco hay anuncios ni compras dentro de la app.',
      },
      friends: {
        q: '¿Mis amigos necesitan la app?',
        a: 'No. Envía un enlace de «Anotar juntos» y podrán añadir gastos desde el navegador. También puede anotarlo todo una sola persona y enviar el resultado como texto o enlace.',
      },
      link: {
        q: '¿Qué contiene un enlace compartido?',
        a: 'El nombre del evento, el total, el número de personas y de gastos, y quién debe a quién. No incluye los gastos uno por uno. Cualquiera que tenga el enlace puede verlo, así que ten cuidado con a quién se lo envías. El contenido está en el propio enlace y no se envía a un servidor de WARICA al abrirlo.',
      },
      data: {
        q: '¿Dónde se guardan mis datos?',
        a: 'En tu dispositivo. Solo los eventos en los que usas «Anotar juntos» se guardan también, cifrados, en nuestro servidor y se mantienen iguales en los dispositivos que se han unido. Se eliminan del servidor 90 días después del último cambio o cuando dejas de compartir para todos.',
      },
      split: {
        q: '¿Puede una persona pagar más que las demás?',
        a: 'Sí. En «Cómo dividir», elige una proporción o fija importes. Al fijar importes, quienes queden en blanco se reparten el resto a partes iguales.',
      },
      currency: {
        q: '¿Puedo usar otras monedas?',
        a: 'Puedes elegir una moneda por evento. Selecciónala en la pantalla Personas antes de registrar gastos. Los gastos pagados en otra moneda se pueden convertir con el cambio que introduzcas.',
      },
      next: {
        q: '¿Cómo lo uso para la próxima quedada?',
        a: 'Abre «Eventos» en la parte superior y elige «Empezar con las mismas personas». El evento actual se queda en la lista. La flecha circular de arriba solo borra los gastos del evento actual.',
      },
      send: {
        q: '¿Puedo enviar dinero desde la app?',
        a: 'WARICA no mueve dinero. Envíalo con una app de pagos o por transferencia. En los eventos en yenes japoneses, puedes adjuntar un enlace de cobro de PayPay a los resultados.',
      },
    },
    contact: 'Contacto',
    contactBody:
      'Cuéntanos problemas o ideas en GitHub Issues. Es un lugar público, así que no incluyas datos personales como nombres o importes.',
    contactLink: 'Abrir GitHub Issues',
  },
  privacy: {
    title: 'Política de privacidad | WARICA',
    lead: 'WARICA funciona sin cuenta. Lo que escribes se guarda en tu dispositivo. Solo los eventos en los que usas «Anotar juntos» se guardan en nuestro servidor, de forma cifrada.',
    heading: 'Cómo se tratan los datos',
    sections: {
      collect: {
        title: '1. Datos que recopilamos',
        body: 'La app no necesita cuenta ni inicio de sesión y no recopila correos electrónicos, ubicación, identificadores publicitarios ni registros de uso. Cuando usas «Anotar juntos», guardamos de forma cifrada el contenido descrito en el punto 2. La clave de cifrado solo está en el enlace de invitación y nunca se envía al servidor, por lo que el desarrollador no puede leer el contenido.',
      },
      storage: {
        title: '2. Dónde se guardan los datos',
        body: 'Los nombres de los eventos y de las personas, los gastos y los enlaces de solicitud de PayPay se guardan en tu dispositivo. Solo en los eventos en los que usas «Anotar juntos», el nombre del evento, los nombres de las personas, la moneda, los gastos y los pagos realizados se cifran y se guardan en servidores de Cloudflare, Inc. (los enlaces de PayPay no se incluyen). Cualquiera que tenga el enlace de invitación puede verlos y editarlos. Tu dirección IP, que llega al servidor con cada conexión, se usa solo para evitar abusos y WARICA no la guarda.',
      },
      external: {
        title: '3. Otros servicios',
        body: 'Un enlace compartido contiene el nombre del evento, el total, el número de personas y de gastos, y quién debe a quién. El contenido va después de «#» en el enlace y no se envía a nuestro servidor al abrirlo. Cualquiera que tenga el enlace puede verlo. Compartir resultados o abrir un enlace de cobro de PayPay te lleva al menú para compartir de tu dispositivo o a otra app o navegador solo cuando lo tocas. Esos servicios siguen sus propias políticas de privacidad.',
      },
      remove: {
        title: '4. Eliminar los datos',
        body: 'Puedes eliminar en cualquier momento todo lo guardado en tu dispositivo borrándolo en la app o desinstalándola. El contenido guardado en el servidor se elimina de inmediato al elegir «Terminar para todos» o, si no, 90 días después del último cambio. Desinstalar la app no lo elimina al momento. Las copias que ya han llegado a otros dispositivos se quedan en ellos.',
      },
    },
  },
  guide: {
    step: 'Guía',
    example: 'Ejemplo: {event} ({members})',
    paidBy: 'Pagado por {name}',
    byAll: 'Dividido entre todos',
    bySome: 'Dividido entre {names}',
    transfers: 'Resultado: número de pagos: {count}',
    start: 'Divide tu propia cuenta',
  },
  guides: {
    ryokou: {
      title: 'Cómo dividir los gastos de un viaje cuando todos pagaron algo',
      description:
        'Tú reservaste el hotel y un amigo pagó el coche. Cómo saldar un viaje de una sola vez al final, con un ejemplo resuelto.',
      lead: 'En un viaje, el hotel, el transporte y la comida los pagan personas distintas. En lugar de devolver el dinero cada vez, regístralo y salda las diferencias una sola vez al final. Así hay menos pagos y menos cuentas.',
      event: 'Viaje de dos días',
      people: {
        a: 'Lucía',
        b: 'Mateo',
        c: 'Hugo',
        d: 'Elena',
      },
      memos: {
        stay: 'Hotel',
        car: 'Coche de alquiler',
        drinks: 'Bebidas de la cena',
        lunch: 'Comida del segundo día',
      },
      note: 'Elena no bebió, así que no se incluye en «Bebidas de la cena».',
      sections: {
        first: {
          title: 'Tres pasos',
          body: '1. Cuando alguien pague, registra quién pagó, cuánto, para qué y para quiénes.\n2. Después del viaje, resta a lo que pagó cada persona su parte. Quien tiene saldo positivo recibe dinero; quien lo tiene negativo, lo debe.\n3. Quienes tienen saldo negativo pagan a quienes lo tienen positivo hasta que todos queden a cero. Con n personas, nunca hacen falta más de n − 1 pagos.',
        },
        second: {
          title: 'Evitar discusiones',
          body: 'Deja fuera de cada gasto a quienes no participaron. Es más fiable hacerlo al registrarlo que corregirlo después.\nGuarda los recibos hasta que todo esté saldado para poder comprobar los importes.',
        },
      },
    },
    nomikai: {
      title: 'Cómo dividir la cuenta cuando algunos no beben',
      description:
        'Hay quien no bebe y quien llega tarde. Cómo repartir una salida de forma justa separando la comida, las bebidas y el segundo local.',
      lead: 'Dividir a partes iguales perjudica a quien no bebió o llegó tarde. Separa la comida de las bebidas y el primer local del segundo, y divide cada cosa solo entre quienes participaron. Así los importes son fáciles de explicar.',
      event: 'Salida nocturna',
      people: {
        a: 'Sofía',
        b: 'Elena',
        c: 'Mateo',
        d: 'Paula',
      },
      memos: {
        food: 'Comida del restaurante',
        drinks: 'Bebidas del restaurante',
        second: 'Segundo bar',
      },
      note: 'Elena no bebió y Paula se unió en el segundo bar.',
      sections: {
        first: {
          title: 'Cómo repartirlo',
          body: 'Divide la comida entre quienes comieron y las bebidas entre quienes bebieron. Aunque haya una sola cuenta, registrarla como dos gastos da el mismo resultado.\nTrata el segundo bar como un gasto aparte para quienes fueron.',
        },
        second: {
          title: 'Para facilitar la tarea a quien organiza',
          body: 'Di cómo se va a dividir antes de que llegue la cuenta y no tendrás que explicarlo después.\nEnvía los resultados el mismo día. Cuanto más esperes, más cuesta pedirlo.',
        },
      },
    },
    keisha: {
      title: 'Dividir una cuenta por proporción cuando alguien paga más',
      description:
        'La jefa paga más y el recién llegado, menos. Cómo dividir una cuenta por proporción, con un ejemplo resuelto.',
      lead: 'Cuando los ingresos o los cargos son distintos, una proporción puede parecer más justa que partes iguales. Si se acuerda primero la proporción, la misma regla servirá sea cual sea el total.',
      event: 'Cena de bienvenida',
      people: {
        a: 'Jefa',
        b: 'Veterana',
        c: 'Compañero',
        d: 'Nuevo',
      },
      memos: {
        dinner: 'Cena',
      },
      note: 'La proporción es: jefa 3, veterana 2, compañero 2 y nuevo 1. La veterana pagó la cuenta.',
      sections: {
        first: {
          title: 'Calcularlo por proporción',
          body: '1. Asigna un número a cada persona. Si dudas, usa 2 para una parte normal, 3 para una mayor y 1 para una menor.\n2. Divide el total entre la suma de los números.\n3. Multiplica por el número de cada persona. Conviene decidir antes quién asume lo que sobre.',
        },
        second: {
          title: 'O fijar algunos importes',
          body: 'También puedes fijar el importe de una persona y dividir el resto a partes iguales. Resta el importe fijo del total y divide entre las personas que quedan.\nEn WARICA puedes elegir cualquiera de las dos formas en cada gasto.',
        },
      },
    },
    hasuu: {
      title: 'Cómo dividir una cuenta que no sale exacta',
      description:
        '¿Quién paga los céntimos que sobran? Formas de tratar los importes que no se dividen exactamente y cómo comprobar que el total es correcto.',
      lead: 'Divide 10,00 entre tres personas y salen 3,33 cada una, con 0,01 de sobra. Es poco, pero si lo ignoras el total ya no cuadra. Si se acuerda cómo tratarlo, basta con calcular una vez.',
      event: 'Cafetería',
      people: {
        a: 'Lucía',
        b: 'Mateo',
        c: 'Hugo',
      },
      memos: {
        cake: 'Tarta',
      },
      note: 'Lo que sobra se asigna en el orden en que se añadieron las personas, así que Lucía paga la unidad extra.',
      sections: {
        first: {
          title: 'Tres formas habituales',
          body: 'Repartirlo: algunas personas pagan una unidad más. El total siempre cuadra. Es lo que hace WARICA.\nLo asume quien pagó: se redondea a todos hacia abajo y quien pagó se queda con el resto.\nRedondear hacia arriba: es más cómodo al recoger efectivo. Conviene acordar antes qué hacer con lo que sobre.',
        },
        second: {
          title: 'Comprobar el resultado',
          body: 'Suma «lo pagado menos la parte» de todos y siempre sale cero. Si no, se perdió algún resto por el camino.',
        },
      },
    },
  },
};

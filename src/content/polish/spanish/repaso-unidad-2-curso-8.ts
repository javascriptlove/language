import type { Lesson } from "../../types";

export const lesson: Lesson = {
  slug: "repaso-unidad-2",
  chapter: 2,
  number: 4,
  title: "Repaso – Unidad 2",
  titlePl: "Powtórka z rozdziału 2",
  intro:
    "Czas na powtórkę z rozdziału 2! Zrób ją dzień lub dwa po skończeniu rozdziału. Przejrzyj ściągi i słowniczek, rozwiąż zadania, a na koniec napisz test. Jeśli coś pójdzie słabo, wróć do właściwej lekcji: miejsca w mieście, mucho / ningún i odległości – lekcja 1 („¿Qué hay en tu barrio?”), pytanie o drogę i rozkazy tú / usted – lekcja 2 („¿Cómo llego a la plaza?”), metro, bilety i bezosobowe se – lekcja 3 („¿En metro o en autobús?”).",
  blocks: [
    {
      type: "goals",
      items: [
        "opisać swoją dzielnicę: hay muchos parques, no hay ningún cine,",
        "powiedzieć, gdzie coś jest i jak daleko: enfrente del banco, a diez minutos a pie,",
        "zapytać o drogę i wskazać ją koledze (sigue, gira) i nieznajomemu (siga, gire),",
        "opisać trasę metrem i czas podróży: coge la línea uno, se tarda media hora,",
        "mówić o zasadach: se puede, no se puede, hay que.",
      ],
    },
    {
      type: "grammar",
      title: "Ściąga: hay, mucho, ningún i położenie",
      paragraphs: [
        "**mucho / poco** jak przymiotnik: mucho tráfico, mucha gente, muchos bares, pocas tiendas. Pytanie: **¿Hay algún / alguna…?** Odpowiedź: **No hay ningún** (r. m.) / **ninguna** (r. ż.) – zawsze w liczbie pojedynczej. Bez rzeczownika: **ninguno**, **alguno**, **uno**. → lekcja 1",
        "**hay** = jakaś rzecz (¿Hay una farmacia?), **está** = ta rzecz (¿Dónde está la farmacia?). Położenie: cerca de, lejos de, **enfrente de**, **entre… y…**, **en la esquina**, **al final de**. **de + el = del**. → lekcja 1",
        "Odległość z **a**: está **a** cinco minutos **a pie**, **a** dos paradas **en metro**, **a** diez minutos **de** la playa. → lekcja 1",
      ],
      table: {
        headers: ["", "rodzaj męski", "rodzaj żeński"],
        rows: [
          { cells: ["dużo", "muchos parques", "mucha gente"], speak: "muchos parques, mucha gente" },
          { cells: ["jakiś?", "¿Hay algún cine?", "¿Hay alguna piscina?"], speak: "¿Hay algún cine? ¿Hay alguna piscina?" },
          { cells: ["żaden", "No hay ningún cine.", "No hay ninguna piscina."], speak: "No hay ningún cine. No hay ninguna piscina." },
          { cells: ["gdzie?", "Está enfrente del banco.", "Está en la esquina."], speak: "Está enfrente del banco. Está en la esquina." },
        ],
      },
    },
    {
      type: "grammar",
      title: "Ściąga: wskazujemy drogę – tú i usted",
      paragraphs: [
        "Pytamy: **Perdone, ¿cómo llego a…?** / **¿Por dónde se va a…?** / **¿Está lejos?** Gdy nie wiesz: **Lo siento, no soy de aquí.** → lekcja 2",
        "Do kolegi (**tú**) rozkaz = forma él / ella: **sigue, gira, coge, cruza, sube, baja**. Krótkie formy: **sal, ve, ven, pon, haz**. → lekcja 2",
        "Do nieznajomego (**usted**): weź formę yo, odetnij -o, -ar → **-e**, -er / -ir → **-a**: giro → **gire**, sigo → **siga**, cojo → **coja**, salgo → **salga**. Pisownia: **cruce**. Nieregularne: **vaya**. Liczebniki: la primera, la segunda, la tercera; el **primer** semáforo. → lekcja 2",
      ],
      table: {
        headers: ["bezokolicznik", "tú", "usted"],
        rows: [
          { cells: ["seguir", "Sigue todo recto.", "Siga todo recto."], speak: "Sigue todo recto. Siga todo recto." },
          { cells: ["girar", "Gira a la derecha.", "Gire a la derecha."], speak: "Gira a la derecha. Gire a la derecha." },
          { cells: ["cruzar", "Cruza la calle.", "Cruce la calle."], speak: "Cruza la calle. Cruce la calle." },
          { cells: ["coger", "Coge la primera.", "Coja la primera."], speak: "Coge la primera. Coja la primera." },
          { cells: ["salir", "Sal del metro.", "Salga del metro."], speak: "Sal del metro. Salga del metro." },
        ],
      },
    },
    {
      type: "grammar",
      title: "Ściąga: metro i bezosobowe se",
      paragraphs: [
        "Trasa: **coge la línea** uno, **dirección** Valdecarros, **cambia a** la línea dos / **haz transbordo** en Sol, **bájate en** Portazgo, **sal por** la salida… **Es directo** = bez przesiadek. → lekcja 3",
        "Czas: **¿Cuánto tardas?** – Tardo veinte minutos. Ogólnie: **¿Cuánto se tarda?** – Se tarda **media hora** / **una hora y media**. → lekcja 3",
        "Bezosobowe **se**: se tarda, se compra, **se puede**, **no se puede**. Z rzeczownikiem w l. mn.: los billetes **se compran**. **hay que** + bezokolicznik = trzeba; **no hay que** = nie trzeba. → lekcja 3",
      ],
      table: {
        headers: ["po hiszpańsku", "po polsku"],
        rows: [
          { cells: ["Coge la línea uno y bájate en Sol.", "Jedź linią jeden i wysiądź na Sol."], speak: "Coge la línea uno y bájate en Sol." },
          { cells: ["Se tarda unos veinte minutos.", "Jedzie się jakieś dwadzieścia minut."], speak: "Se tarda unos veinte minutos." },
          { cells: ["Los billetes se compran en la máquina.", "Bilety kupuje się w automacie."], speak: "Los billetes se compran en la máquina." },
          { cells: ["En el metro no se puede comer.", "W metrze nie wolno jeść."], speak: "En el metro no se puede comer." },
          { cells: ["No hay que hacer transbordo.", "Nie trzeba się przesiadać."], speak: "No hay que hacer transbordo." },
        ],
      },
    },
    {
      type: "vocab",
      title: "Najważniejsze słówka rozdziału 2",
      groups: [
        {
          title: "Miasto",
          items: [
            { text: "el barrio, la calle, la plaza, el parque", pl: "dzielnica, ulica, plac, park" },
            { text: "la biblioteca, el polideportivo, la piscina, el cine, el museo", pl: "biblioteka, centrum sportowe, basen, kino, muzeum" },
            { text: "la farmacia, el banco, la pastelería, la papelería", pl: "apteka, bank, cukiernia, papierniczy" },
            { text: "tranquilo, ruidoso, bonito, moderno, antiguo", pl: "spokojny, hałaśliwy, ładny, nowoczesny, stary" },
            { text: "enfrente de, entre… y…, en la esquina, al final de", pl: "naprzeciwko, między… a…, na rogu, na końcu" },
          ],
        },
        {
          title: "Droga",
          items: [
            { text: "Perdone, ¿cómo llego a…?", pl: "Przepraszam, jak dojdę do…?" },
            { text: "todo recto, a la derecha, a la izquierda", pl: "prosto, w prawo, w lewo" },
            { text: "seguir, girar, cruzar, coger, subir, bajar", pl: "iść dalej, skręcać, przechodzić, brać / skręcać w, iść w górę, iść w dół" },
            { text: "el semáforo, el cruce, el paso de cebra", pl: "światła, skrzyżowanie, zebra" },
            { text: "la primera, la segunda, la tercera", pl: "pierwsza, druga, trzecia" },
          ],
        },
        {
          title: "Transport",
          items: [
            { text: "la línea, la dirección, el andén, la salida", pl: "linia, kierunek, peron, wyjście" },
            { text: "el transbordo / hacer transbordo", pl: "przesiadka / przesiadać się" },
            { text: "el billete sencillo, la tarjeta de transporte", pl: "bilet jednorazowy, karta miejska" },
            { text: "bajarse en…, subirse a…", pl: "wysiadać na…, wsiadać do…" },
            { text: "la hora punta", pl: "godziny szczytu" },
          ],
        },
      ],
    },
    {
      type: "dialogue",
      title: "Después del concierto",
      titlePl: "Po koncercie",
      context: "Sobota, 20:00, Vallecas. Koncert zespołu Marcosa właśnie się skończył. Przyjaciele stoją przed domem kultury.",
      cast: { Marcos: "m", Carla: "f", Hugo: "m", Emma: "f", "Señora": "f" },
      lines: [
        { speaker: "Marcos", text: "¿Qué tal el concierto, chicos?", pl: "Jak tam koncert?" },
        { speaker: "Carla", text: "¡Genial! Y tú tocas la batería muy bien.", pl: "Genialny! A ty bardzo dobrze grasz na perkusji." },
        { speaker: "Emma", text: "Chicos, tengo un problema: mi bici tiene una rueda pinchada. ¿Hay algún taller de bicis por aquí?", pl: "Mam problem: w moim rowerze jest przebita opona. Jest tu gdzieś jakiś warsztat rowerowy?" },
        { speaker: "Marcos", text: "No, en esta calle no hay ningún taller. Pero la bici se puede llevar en el metro.", pl: "Nie, na tej ulicy nie ma żadnego warsztatu. Ale rower można przewieźć metrem." },
        { speaker: "Emma", text: "¿Seguro? ¿No es hora punta?", pl: "Na pewno? To nie godziny szczytu?" },
        { speaker: "Marcos", text: "No, es sábado por la noche. No hay mucha gente.", pl: "Nie, jest sobota wieczorem. Nie ma dużo ludzi." },
        { speaker: "Señora", text: "Perdón, chicos. ¿Cómo llego a la estación de Portazgo?", pl: "Przepraszam, dzieciaki. Jak dojdę do stacji Portazgo?" },
        { speaker: "Hugo", text: "Siga todo recto, cruce en el semáforo y gire la primera a la derecha. Está a cinco minutos a pie.", pl: "Proszę iść prosto, przejść na światłach i skręcić w pierwszą w prawo. To pięć minut pieszo." },
        { speaker: "Señora", text: "¡Muchas gracias, guapo!", pl: "Bardzo dziękuję, kochanie!" },
        { speaker: "Carla", text: "¡Hugo, ya eres un madrileño de verdad!", pl: "Hugo, jesteś już prawdziwym madrytczykiem!" },
        { speaker: "Marcos", text: "Yo vuelvo en la furgoneta de la banda, con la batería. ¿Y vosotros?", pl: "Ja wracam busem zespołu, z perkusją. A wy?" },
        { speaker: "Carla", text: "Nosotros, en metro. Cogemos la línea uno hasta Iglesia: es directo. Se tarda veinticinco minutos.", pl: "My metrem. Jedziemy linią jeden do Iglesii: bez przesiadek. Jedzie się dwadzieścia pięć minut." },
        { speaker: "Hugo", text: "¡Pues vamos! Y esta vez, la señora y nosotros vamos al mismo sitio.", pl: "No to chodźmy! I tym razem pani i my idziemy w to samo miejsce." },
      ],
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-dialogue",
        kind: "choice",
        skill: "Czytanie",
        title: "Po koncercie",
        instruction: "Przeczytaj dialog i odpowiedz na pytania.",
        items: [
          { prompt: "Na czym gra Marcos?", options: ["na gitarze", "na perkusji", "na pianinie"], answer: 1 },
          { prompt: "Jaki problem ma Emma?", options: ["zgubiła bilet", "ma przebitą oponę w rowerze", "nie zna drogi"], answer: 1 },
          { prompt: "Dlaczego Emma może wziąć rower do metra?", options: ["bo to nie godziny szczytu", "bo ma kartę miejską", "bo rower jest mały"], answer: 0 },
          { prompt: "Jak Hugo mówi do pani?", options: ["na tú", "na usted", "na vosotros"], answer: 1 },
          { prompt: "Jak wraca Marcos?", options: ["metrem", "busem zespołu", "rowerem"], answer: 1 },
        ],
      },
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-barrio",
        kind: "fill",
        skill: "Gramatyka",
        title: "Moja dzielnica",
        instruction: "Uzupełnij zdania. Polskie podpowiedzi są w nawiasach.",
        items: [
          { before: "En mi barrio hay", after: "tiendas.", answers: ["muchas"], hint: "(dużo)" },
          { before: "Hay", after: "tráfico: es una calle tranquila.", answers: ["poco"], hint: "(mało)" },
          { before: "¿Hay", after: "taller de bicis por aquí?", answers: ["algún"], hint: "(jakiś)" },
          { before: "No, no hay", after: "biblioteca en el barrio.", answers: ["ninguna"], hint: "(żadnej)" },
          { before: "La farmacia está", after: "del banco.", answers: ["enfrente"], hint: "(naprzeciwko)" },
          { before: "La pastelería está", after: "la papelería y la parada.", answers: ["entre"], hint: "(między)" },
          { before: "El cine está", after: "dos paradas en metro.", answers: ["a"], hint: "(odległość)" },
        ],
      },
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-directions",
        kind: "choice",
        skill: "Gramatyka",
        title: "Tú czy usted?",
        instruction: "Wybierz poprawną formę.",
        items: [
          { prompt: "Do kolegi: „Idź prosto.”", options: ["Siga todo recto.", "Sigue todo recto.", "Seguir todo recto."], answer: 1, speakOptions: true },
          { prompt: "Do starszego pana: „Proszę skręcić w lewo.”", options: ["Gira a la izquierda.", "Gire a la izquierda.", "Gira la izquierda."], answer: 1, speakOptions: true },
          { prompt: "Do pani: „Proszę przejść przez plac.”", options: ["Cruza la plaza.", "Cruze la plaza.", "Cruce la plaza."], answer: 2, speakOptions: true, explanation: "cruzar → cruce (z przed e zmienia się w c)." },
          { prompt: "Do kolegi: „Wyjdź z metra.”", options: ["Sal del metro.", "Sale del metro.", "Salga del metro."], answer: 0, speakOptions: true },
          { prompt: "Do pana: „Proszę wziąć pierwszą ulicę.”", options: ["Coge la primera calle.", "Coja la primera calle.", "Coja la primero calle."], answer: 1, speakOptions: true },
          { prompt: "„na pierwszych światłach”", options: ["en el primero semáforo", "en el primer semáforo", "en la primera semáforo"], answer: 1, speakOptions: true },
        ],
      },
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-metro",
        kind: "fill",
        skill: "Gramatyka",
        title: "W metrze",
        instruction: "Uzupełnij zdania. Polskie podpowiedzi są w nawiasach.",
        items: [
          { before: "Coge la línea tres,", after: "Villaverde Alto.", answers: ["dirección"], hint: "(w kierunku)" },
          { before: "", after: "en Callao.", answers: ["Bájate", "bájate"], hint: "(wysiądź)" },
          { before: "Es directo: no hay que hacer", after: ".", answers: ["transbordo"], hint: "(przesiadka)" },
          { before: "¿Cuánto se", after: "?", answers: ["tarda"], hint: "(jedzie się)" },
          { before: "Las tarjetas se", after: "en la máquina.", answers: ["recargan"], hint: "(doładowuje się – recargar, l. mn.)" },
          { before: "En el metro no se", after: "fumar.", answers: ["puede"], hint: "(wolno)" },
        ],
      },
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-order",
        kind: "order",
        skill: "Pisanie",
        title: "Ułóż zdania",
        instruction: "Klikaj wyrazy w odpowiedniej kolejności. Kliknij wyraz w odpowiedzi, aby go cofnąć.",
        items: [
          { words: ["ningún", "Aquí", "no", "hay", "cine"], answer: "Aquí no hay ningún cine.", pl: "Tu nie ma żadnego kina." },
          { words: ["minutos", "Está", "a", "a", "cinco", "pie"], answer: "Está a cinco minutos a pie.", pl: "To pięć minut pieszo." },
          { words: ["la", "Gire", "derecha", "primera", "a", "la"], answer: "Gire la primera a la derecha.", pl: "Proszę skręcić w pierwszą w prawo." },
          { words: ["en", "bájate", "Coge", "uno", "Sol", "línea", "la", "y"], answer: "Coge la línea uno y bájate en Sol.", pl: "Jedź linią jeden i wysiądź na Sol." },
          { words: ["se", "¿Dónde", "billetes?", "compran", "los"], answer: "¿Dónde se compran los billetes?", pl: "Gdzie się kupuje bilety?" },
        ],
      },
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-test",
        kind: "choice",
        skill: "Gramatyka",
        title: "Test: rozdział 2",
        instruction: "10 pytań z całego rozdziału. Jeśli odpowiesz dobrze na co najmniej 8 – rozdział 2 zaliczony. ¡Enhorabuena!",
        items: [
          { prompt: "„Jest dużo ludzi.”", options: ["Hay mucho gente.", "Hay mucha gente.", "Hay muchas gentes."], answer: 1, speakOptions: true },
          { prompt: "„Nie ma żadnego basenu.”", options: ["No hay ninguna piscina.", "No hay ningunas piscinas.", "No hay ningún piscina."], answer: 0, speakOptions: true },
          { prompt: "¿Hay algún supermercado? – No, no hay ___.", options: ["ningún", "ninguno", "ninguna"], answer: 1, explanation: "Bez rzeczownika: ninguno." },
          { prompt: "„Apteka jest naprzeciwko banku.”", options: ["La farmacia está enfrente el banco.", "La farmacia está enfrente del banco.", "La farmacia hay enfrente del banco."], answer: 1, speakOptions: true },
          { prompt: "„To dziesięć minut pieszo.”", options: ["Está a diez minutos a pie.", "Está en diez minutos en pie.", "Es diez minutos a pie."], answer: 0, speakOptions: true },
          { prompt: "Do nieznajomego: „Proszę iść prosto.”", options: ["Sigue todo recto.", "Siga todo recto.", "Sigua todo recto."], answer: 1, speakOptions: true },
          { prompt: "Do kolegi: „Skręć w drugą w lewo.”", options: ["Gire la segunda a la izquierda.", "Gira la segunda a la izquierda.", "Gira el segundo a la izquierda."], answer: 1, speakOptions: true },
          { prompt: "„Wysiądź na Sol.”", options: ["Bájate en Sol.", "Bajas a Sol.", "Bájate de Sol."], answer: 0, speakOptions: true },
          { prompt: "„Ile się jedzie?”", options: ["¿Cuánto tarda se?", "¿Cuánto se tarda?", "¿Cuánto es tardar?"], answer: 1, speakOptions: true },
          { prompt: "Los billetes se ___ en la máquina.", options: ["compra", "compran", "compramos"], answer: 1, explanation: "los billetes (l. mn.) → se compran." },
        ],
      },
    },
    {
      type: "exercise",
      exercise: {
        id: "es8-2-4-write",
        kind: "write",
        skill: "Mówienie",
        title: "¡Ahora tú! Zapraszam do mojego miasta",
        instruction:
          "Hugo przyjeżdża do twojego miasta na weekend. Napisz mu wiadomość (8–10 zdań): co jest w twojej dzielnicy, jak dojechać od dworca do twojego domu (komunikacją i pieszo), ile to trwa i jakie są zasady w tramwaju lub autobusie. Potem kliknij „Posłuchaj mojego tekstu” i przeczytaj go na głos.",
        checklist: [
          "opisz dzielnicę: hay mucho / muchos…, no hay ningún / ninguna…",
          "opisz położenie co najmniej dwóch miejsc (enfrente de, en la esquina…)",
          "opisz trasę: coge…, bájate en…, sigue todo recto, gira…",
          "napisz, ile trwa podróż: se tarda…",
          "dodaj zasadę: hay que… / (no) se puede…",
        ],
        placeholder: "¡Hola, Hugo! Te explico cómo llegar a mi casa…",
        model:
          "¡Hola, Hugo! Te explico cómo llegar a mi casa. Vivo en un barrio tranquilo: hay muchos parques, pero no hay ningún cine. Desde la estación de tren, coge el tranvía número cuatro. Los billetes se compran en la máquina, y hay que validar el billete en el tranvía. Bájate en la parada del parque Jordan: se tarda unos quince minutos. Luego sigue todo recto y gira la segunda a la izquierda. Mi casa está en la esquina, enfrente de una pastelería. ¡Está a tres minutos a pie! Hasta el sábado, Anna",
        modelPl:
          "Cześć, Hugo! Wyjaśnię ci, jak dojść do mnie. Mieszkam w spokojnej dzielnicy: jest dużo parków, ale nie ma żadnego kina. Z dworca wsiądź do tramwaju numer cztery. Bilety kupuje się w automacie i trzeba skasować bilet w tramwaju. Wysiądź na przystanku przy parku Jordana: jedzie się jakieś piętnaście minut. Potem idź prosto i skręć w drugą w lewo. Mój dom jest na rogu, naprzeciwko cukierni. To trzy minuty pieszo! Do soboty, Anna",
      },
    },
    {
      type: "selfcheck",
      items: [
        "Umiem opisać dzielnicę: hay muchos…, no hay ningún / ninguna….",
        "Umiem powiedzieć, gdzie coś jest i jak daleko: enfrente del banco, a cinco minutos a pie.",
        "Umiem zapytać o drogę i wskazać ją na tú (sigue, gira) i na usted (siga, gire).",
        "Umiem opisać trasę metrem: coge la línea…, bájate en…, es directo.",
        "Umiem mówić bezosobowo: se tarda, se compran, no se puede, hay que.",
      ],
    },
  ],
};

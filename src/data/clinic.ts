// Content of the homepage: only facts from veon/client.json (C-001…C-034, company.contacts).
// Prices are copied verbatim from the service pages (C-019…C-034); no derived "від" values.
// The implant price is not shown: two different prices are published (C-009).

export const contacts = {
  phones: [
    { href: "tel:+380677044314", label: "+38 (067) 704-43-14" },
    { href: "tel:+380992264731", label: "+38 (099) 226-47-31" },
  ],
  email: "medium.dentalclinic@gmail.com",
  booking: "https://cliniccards.com/booking/EVOZF48fPnU8oK0RHTfm1WcnUoLSX_48",
  address: "м. Івано-Франківськ, вул. Курінного Чорноти, 2",
  hours: "Будні 09:00–19:00",
  weekend: "Вихідні — за домовленістю",
  instagram: "https://www.instagram.com/medium.clinic/",
  facebook: "https://www.facebook.com/medium.dentalclinic",
} as const;

export interface PriceLine { name: string; price: string; }
export interface Service { name: string; lines: PriceLine[]; note?: string; }
export interface Situation { id: string; short: string; title: string; services: Service[]; }

export const situations: Situation[] = [
  {
    id: "pain",
    short: "Болить зуб",
    title: "Болить зуб",
    services: [
      { name: "Консультація", lines: [
        { name: "Огляд", price: "200 грн" },
        { name: "Консультація спеціаліста зі складанням плану лікування", price: "800 грн" },
      ] },
      { name: "Лікування зубів", lines: [
        { name: "Лікування середнього карієсу", price: "2 000 грн" },
        { name: "Лікування глибокого карієсу", price: "2 200 грн" },
        { name: "Первинна ендодонтія одноканального зуба", price: "3 200 грн" },
      ] },
      { name: "Лікування ясен", lines: [
        { name: "Лікування пародонтиту, легкий ступінь (4–5 мм)", price: "2 300 грн" },
        { name: "Лікування пародонтиту, середній ступінь (6–7 мм)", price: "3 300 грн" },
      ] },
      { name: "Видалення зубів", lines: [
        { name: "Просте видалення зуба", price: "1 500 грн" },
        { name: "Складне видалення зуба", price: "3 400 грн" },
        { name: "Атипове видалення зуба", price: "5 200 грн" },
      ] },
    ],
  },
  {
    id: "restore",
    short: "Зуб зруйновано",
    title: "Зуб зруйновано або його немає",
    services: [
      { name: "Реставрація зубів", lines: [
        { name: "Реставрація фронтального зуба", price: "2 500 грн" },
        { name: "Реставрація жувального зуба", price: "2 300 грн" },
      ] },
      { name: "Імплантація зубів", lines: [], note: "Вартість — після консультації. Гарантія клініки 3 роки, імплантати Osstem і MegaGen з гарантією виробника." },
      { name: "Протезування зубів", lines: [
        { name: "Тимчасова коронка, виготовлена в лабораторії", price: "1 200 грн" },
        { name: "Металокерамічна коронка", price: "5 000 грн" },
        { name: "Цирконієва коронка", price: "10 000 грн" },
      ] },
    ],
  },
  {
    id: "prevention",
    short: "Профілактика",
    title: "Профілактика",
    services: [
      { name: "Профілактичний огляд", lines: [
        { name: "Огляд", price: "200 грн" },
        { name: "Консультація спеціаліста зі складанням плану лікування", price: "800 грн" },
      ] },
      { name: "Професійна гігієна", lines: [
        { name: "Професійна гігієна ротової порожнини проста", price: "2 100 грн" },
        { name: "Професійна гігієна ротової порожнини складна", price: "2 500 грн" },
        { name: "Підтримуюча гігієна Air Flow", price: "1 600 грн" },
      ] },
    ],
  },
  {
    id: "straight",
    short: "Рівні зуби",
    title: "Рівні зуби",
    services: [
      { name: "Брекети", lines: [
        { name: "Металева брекет-система на 1 щелепу", price: "25 000 грн" },
        { name: "Самолігуюча брекет-система на 1 щелепу", price: "30 000 грн" },
        { name: "Керамічна брекет-система на 1 щелепу", price: "35 000 грн" },
      ] },
      { name: "Елайнери", lines: [
        { name: "Лікування елайнерами, залежно від складності випадку", price: "від 40 000 грн" },
      ] },
    ],
  },
  {
    id: "white",
    short: "Білі зуби",
    title: "Білі й естетичні зуби",
    services: [
      { name: "Професійне відбілювання зубів", lines: [
        { name: "Клінічне відбілювання системою Beyond", price: "4 500 грн" },
        { name: "Домашнє відбілювання системою ART 10", price: "4 500 грн" },
      ] },
      { name: "Художня реставрація", lines: [
        { name: "Реставрація фронтального зуба", price: "2 500 грн" },
        { name: "Реставрація жувального зуба", price: "2 300 грн" },
      ] },
      { name: "Керамічні вініри", lines: [
        { name: "Керамічні вініри", price: "14 000 грн" },
      ] },
    ],
  },
  {
    id: "care",
    short: "Діти й вагітність",
    title: "Діти й вагітність",
    services: [
      { name: "Дитяча стоматологія", lines: [
        { name: "Просте видалення молочного зуба", price: "350 грн" },
        { name: "Дитяча професійна гігієна Air Flow", price: "600 грн" },
        { name: "Постійна фотополімерна пломба на молочний зуб", price: "1 000 грн" },
      ] },
      { name: "Лікування зубів під час вагітності", lines: [
        { name: "Огляд стоматолога", price: "150 грн" },
        { name: "Консультація спеціаліста зі складанням плану лікування", price: "800 грн" },
        { name: "Професійна гігієна ротової порожнини проста", price: "2 100 грн" },
      ] },
    ],
  },
];

export const doctors = [
  { id: "kostiantyn", name: "Костянтин Шевчик", role: "Головний лікар, стоматолог-хірург, ортопед" },
  { id: "nataliia", name: "Наталія Шевчик", role: "Стоматолог-терапевт, пародонтолог" },
  { id: "roman", name: "Роман Винничук", role: "Стоматолог-ортопед, терапевт" },
  { id: "yurii", name: "Юрій Шевчик", role: "Стоматолог-терапевт" },
  { id: "tetiana", name: "Тетяна Ілліч", role: "Стоматолог-ендодонтист" },
  { id: "iryna", name: "Ірина Волкова", role: "Стоматолог-ортодонт" },
] as const;

export const FUTURE = "Розділ у розробці";

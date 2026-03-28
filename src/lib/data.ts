export type Memory = {
  id: string
  title: string
  description: string
  date: string
  tag: 'Data Especial' | 'Viagem' | 'Celebração' | 'Cotidiano' | 'Origem'
  photos: number
  likes: number
  gradient: string
}

export type SpecialDate = {
  id: string
  icon: string
  name: string
  date: string
  daysLabel: string
  upcoming: boolean
}

export type Activity = {
  who: string
  action: string
  time: string
}

export const memories: Memory[] = [
  { id:'1', title:'2 anos juntos — Canoa Quebrada', description:'A gente foi de surpresa. Pedro não sabia que eu tinha planejado tudo. A expressão dele quando chegou na pousada e viu a decoração valeu mais que tudo.', date:'14 fev 2024', tag:'Data Especial', photos:12, likes:24, gradient:'gradient-photo-1' },
  { id:'2', title:'Réveillon em Fortaleza', description:'A praia lotada, o barulho dos fogos e a gente se beijando à meia-noite. Esse momento vai ficar pra sempre.', date:'01 jan 2024', tag:'Viagem', photos:38, likes:19, gradient:'gradient-photo-3' },
  { id:'3', title:'Nosso primeiro Natal juntos', description:'Com as nossas famílias juntas pela primeira vez. Nervosa no começo, mas foi a noite mais aconchegante da minha vida.', date:'25 dez 2023', tag:'Celebração', photos:21, likes:42, gradient:'gradient-photo-5' },
  { id:'4', title:'Jericoacoara — A lagoa azul', description:'A lagoa de Jijoca, as dunas ao pôr do sol. A gente ficou 5 dias e queria ficar uma vida.', date:'10 jul 2023', tag:'Viagem', photos:74, likes:31, gradient:'gradient-photo-2' },
  { id:'5', title:'Jantar de aniversário', description:'Aquele restaurante pequeno que a gente sempre queria ir. Finalmente fomos e foi perfeito.', date:'28 mar 2024', tag:'Data Especial', photos:8, likes:17, gradient:'gradient-photo-4' },
  { id:'6', title:'O começo de tudo', description:'Aquele jantar que a gente achava que era só um casual. Spoiler: não era.', date:'14 fev 2022', tag:'Origem', photos:6, likes:87, gradient:'gradient-photo-6' },
]

export const timelineEntries = [
  { tlId:'tl1', year:'2024', side:'left'  as const, ...memories[0] },
  { tlId:'tl2', year:null,   side:'right' as const, ...memories[1] },
  { tlId:'tl3', year:'2023', side:'left'  as const, ...memories[2] },
  { tlId:'tl4', year:null,   side:'right' as const, ...memories[3] },
  { tlId:'tl5', year:'2022', side:'left'  as const, ...memories[5] },
]

export const galleryPhotos = [
  { id:'1',  label:'Praia de Canoa',    date:'14 fev 2024', gradient:'gradient-photo-1', height:200, col:0 },
  { id:'2',  label:'Jantar especial',   date:'28 mar 2024', gradient:'gradient-photo-2', height:165, col:1 },
  { id:'3',  label:'Fortaleza',         date:'05 jan 2024', gradient:'gradient-photo-3', height:255, col:2 },
  { id:'4',  label:'Natal 2023',        date:'25 dez 2023', gradient:'gradient-photo-4', height:180, col:3 },
  { id:'5',  label:'Jericoacoara',      date:'10 jul 2023', gradient:'gradient-photo-5', height:240, col:0 },
  { id:'6',  label:'1º beijo',          date:'14 fev 2022', gradient:'gradient-photo-6', height:195, col:1 },
  { id:'7',  label:'Quixadá',           date:'Ago 2023',    gradient:'gradient-photo-7', height:175, col:2 },
  { id:'8',  label:'Pôr do sol',        date:'Set 2022',    gradient:'gradient-photo-8', height:220, col:3 },
  { id:'9',  label:'Aniversário',       date:'Mar 2023',    gradient:'gradient-photo-1', height:160, col:0 },
  { id:'10', label:'Parque',            date:'Abr 2023',    gradient:'gradient-photo-2', height:198, col:1 },
  { id:'11', label:'Mimi 🐱',           date:'Mai 2022',    gradient:'gradient-photo-3', height:178, col:2 },
  { id:'12', label:'Réveillon',         date:'Jan 2024',    gradient:'gradient-photo-4', height:238, col:3 },
]

export const specialDates: SpecialDate[] = [
  { id:'1', icon:'🎂', name:'2 anos e meio juntos',  date:'14 agosto de 2024',    daysLabel:'12 dias',    upcoming:true  },
  { id:'2', icon:'🎁', name:'Aniversário do Pedro',   date:'3 de setembro',         daysLabel:'62 dias',    upcoming:true  },
  { id:'3', icon:'❤️', name:'Dia dos Namorados',      date:'12 de junho',           daysLabel:'há 44 dias', upcoming:false },
  { id:'4', icon:'💍', name:'Primeiro encontro',      date:'14 de fevereiro 2022',  daysLabel:'há 742 dias',upcoming:false },
  { id:'5', icon:'🎂', name:'Aniversário da Ana',     date:'22 de março',           daysLabel:'há 108 dias',upcoming:false },
  { id:'6', icon:'🌊', name:'Primeira viagem juntos', date:'Jericoacoara, jul 2023',daysLabel:'há 355 dias',upcoming:false },
]

export const activities: Activity[] = [
  { who:'Pedro', action:'adicionou 2 fotos de "Viagem a Jeri"', time:'há 20 min' },
  { who:'Você',  action:'curtiu a memória "Natal 2023"',         time:'há 2 horas' },
  { who:'Pedro', action:'anotou em "Praia de Canoa"',            time:'Ontem 18:44' },
  { who:'Você',  action:'criou "Jantar de aniversário" 🎂',      time:'28 mar' },
]

export const stats = [
  { icon:'📸', value:'247', label:'Fotos no álbum',      delta:'↑ +12 esse mês' },
  { icon:'✦',  value:'38',  label:'Memórias especiais',  delta:'↑ +3 esse mês' },
  { icon:'🌍', value:'8',   label:'Viagens juntos',       delta:'Última: Jericoacoara' },
  { icon:'◷',  value:'742', label:'Dias juntos',          delta:'2 anos e 12 dias ♥' },
]

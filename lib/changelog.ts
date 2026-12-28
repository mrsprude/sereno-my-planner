// Para avisar os usuários de uma atualização: adicione um novo item NO TOPO desta lista,
// com um "id" diferente dos anteriores. O aviso aparece uma vez para cada pessoa.
export type Release={id:string;date:string;title:string;items:{icon:string;title:string;text:string}[]};
export const RELEASES:Release[]=[
 {id:"2026-12-28",date:"28/12/2026",title:"Estoque da casa, séries e livros",items:[
  {icon:"📦",title:"Mercado e estoque",text:"Em Hábitos & Saúde, a nova aba Mercado e estoque guarda os produtos da casa por categoria, com quantidade e validade. Você recebe uma notificação 30 dias antes de vencer e quando o estoque chega ao mínimo, com um botão para mandar o item para a lista de mercado."},
  {icon:"📺",title:"Séries com temporadas",text:"Em Listas & Cultura, cadastre um título como Série e acompanhe em qual temporada você está, com barra de progresso."},
  {icon:"📚",title:"Livros com páginas e capítulos",text:"Os Livros Lidos de Listas & Cultura agora registram páginas e capítulos lidos, com a porcentagem calculada."}]},
 {id:"2026-12-07",date:"07/12/2026",title:"Cardápio completo e lista de mercado",items:[
  {icon:"🍽️",title:"Mais refeições no cardápio",text:"O cardápio semanal agora tem Café da manhã, Almoço, Café da tarde, Jantar e Ceia."},
  {icon:"🛒",title:"Lista de mercado",text:"Em Hábitos & Saúde, monte a lista de compras por categoria, marque o que já comprou, limpe os itens comprados e copie a lista para enviar a alguém."}]},
 {id:"2026-12-04",date:"04/12/2026",title:"Notificações com o app fechado",items:[
  {icon:"🔔",title:"Avisos mesmo com o app fechado",text:"Ative Notificações neste aparelho no menu e você será avisada das tarefas e consultas com horário, no celular ou no computador, sem precisar deixar o planner aberto. No iPhone, o app precisa estar instalado na Tela de Início."}]},
 {id:"2026-12-03e",date:"03/12/2026",title:"Tracker de leitura",items:[
  {icon:"📖",title:"Leitura da Bíblia",text:"Em Espiritualidade, marque os capítulos que você já leu em cada um dos 66 livros e acompanhe a porcentagem de cada livro, de cada Testamento e da Bíblia toda."},
  {icon:"📚",title:"Tracker de livros",text:"Cadastre um livro com o total de páginas e atualize até onde você leu. A porcentagem é calculada sozinha, e o livro vai para Concluídos quando você terminar."}]},
 {id:"2026-12-03d",date:"03/12/2026",title:"Guia interativo",items:[
  {icon:"👆",title:"Guia que aponta o caminho",text:"O guia de uso agora destaca, na própria tela, o lugar exato onde você deve clicar em cada passo. Para rever, use o botão Guia de uso no menu."}]},
 {id:"2026-12-03c",date:"03/12/2026",title:"Boas-vindas e guia de uso",items:[
  {icon:"👋",title:"Apresentação e cadastro",text:"Quem chega ao planner pela primeira vez vê um passeio por todas as abas e, em seguida, cria o acesso em Vamos começar."},
  {icon:"🧭",title:"Guia de uso",text:"Depois de entrar, um guia mostra como usar o planner, instalar o app e sincronizar a agenda. Você pode rever quando quiser no botão Guia de uso do menu."}]},
 {id:"2026-12-03b",date:"03/12/2026",title:"Horários em 24 horas",items:[
  {icon:"🕐",title:"Escolha qualquer horário",text:"As tarefas agora usam hora e minuto no formato 24 horas, sem Manhã, Tarde e Noite. Vale também para as consultas."},
  {icon:"🌙",title:"Visão Diária de 24 horas",text:"A grade do dia vai das 00h às 23h, para quem trabalha à noite ou de madrugada."},
  {icon:"🔁",title:"Tarefas antigas",text:"As tarefas que tinham Manhã, Tarde ou Noite foram convertidas para 08:00, 14:00 e 19:00. Toque no lápis para ajustar o horário."}]},
 {id:"2026-12-03",date:"03/12/2026",title:"Palavra do dia, horário exato e notificações",items:[
  {icon:"📖",title:"Versículo e mensagem do dia",text:"O Índice Central agora traz um versículo e uma mensagem motivacional que mudam a cada dia. Use o ícone ↻ para ver outro."},
  {icon:"🕙",title:"Horário exato nas tarefas",text:"Ao criar ou editar uma tarefa, você pode escolher qualquer horário, como 10h35, além de Manhã, Tarde e Noite."},
  {icon:"🔔",title:"Notificações no aparelho",text:"No menu, ative Notificações neste aparelho para ser avisada das tarefas com horário. Funcionam com o planner aberto no navegador ou no app instalado."}]},
 {id:"2026-12-02-baixar",date:"02/12/2026",title:"Baixe o seu moodboard",items:[
  {icon:"⬇️",title:"Baixar o moodboard",text:"No Moodboard, clique em Baixar para salvar o seu mural como uma imagem (PNG) em alta qualidade. Ótimo para usar de papel de parede ou compartilhar."}]},
 {id:"2026-12-02",date:"02/12/2026",title:"Moodboard do Ano",items:[
  {icon:"🖼️",title:"Moodboard do Ano",text:"Monte um mural com fotos, frases, cores e stickers. Arraste para posicionar e puxe a bolinha do canto para mudar o tamanho. As fotos exigem login e ficam guardadas só para você."},
  {icon:"🔄",title:"Girar itens",text:"Selecione um item e arraste a bolinha de cima para girar, ou use os botões ↺ e ↻ no painel."},
  {icon:"✨",title:"Aviso de novidades",text:"Sempre que o planner ganhar algo novo, você verá um aviso como este. Para rever, use o botão Novidades no menu."}]},
 {id:"2026-12-01",date:"01/12/2026",title:"Aniversários e tarefas",items:[
  {icon:"🎂",title:"Aniversários por mês",text:"Os aniversários agora aparecem em cards, um por mês. Clique no nome para editar dia, mês ou ideias de presente, sem precisar apagar. O ano não é mais necessário."},
  {icon:"✏️",title:"Editar tarefas",text:"Use o lápis no card da tarefa para mudar título, data, horário e categoria."},
  {icon:"↔️",title:"Mover tarefas entre dias",text:"Na Visão Semanal, arraste o card pelo ícone ⋮⋮ para outro dia. Na Visão Diária, arraste para outro horário. No celular, use o lápis e os botões ‹ dia e dia ›."}]},
 {id:"2026-11-29",date:"29/11/2026",title:"Conta, app e lembretes",items:[
  {icon:"☁️",title:"Entrar na conta",text:"Entre com e-mail ou Google para salvar seus dados na nuvem e usar o planner em qualquer aparelho."},
  {icon:"📲",title:"Instalar como app",text:"Use o botão Instalar app no menu para ter o planner na tela do celular ou do computador."},
  {icon:"📧",title:"Lembretes por e-mail",text:"Logada, ative Lembretes por e-mail no menu para receber avisos de consultas, prazos e aniversários."}]}
];

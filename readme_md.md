# Sena Arquitetos Associados — Website Institucional & Acervo Dinâmico

Plataforma digital institucional e sistema privado de curadoria de portfólio desenvolvidos para o escritório **Sena Arquitetos Associados**, referência em arquitetura e design de interiores com mais de 30 anos de mercado, sedes em Divinópolis e Juiz de Fora (MG) e atuação em todo o Brasil.

---

## Conceito & Experiência ("Caminhada pela Galeria")

O projeto foi concebido para ir além de um site institucional convencional, traduzindo a arquitetura do escritório em uma experiência espacial e contemplativa:

* **Ritmo de Exposição:** Seções em tela cheia (*full-bleed*) reveladas suavemente conforme a rolagem via `IntersectionObserver`, utilizando desaceleração longa (`cubic-bezier(0.22, 1, 0.36, 1)`) sem efeitos invasivos.
* **Fotografia e Vídeo como Protagonistas:** Mídias em alta resolução apresentadas com cores originais preservadas (sem filtros artificiais), acompanhadas de memoriais descritivos que funcionam como legendas de exposição.
* **Continuidade de Marca:** Identidade visual sincronizada com o Instagram oficial do escritório (`@senaarquitetos`), refletindo a materialidade recorrente de suas obras — pedra natural, madeira, concreto aparente e iluminação indireta quente.
* **Curadoria Autônoma (Área do Ateliê):** Painel administrativo privado (`admin.html`) integrado ao **Supabase** e ao **Cloudinary**, permitindo que a equipe publique e remova obras (fotos e vídeos) em tempo real sem comprometer a proporção do grid nem o design editorial.

---

## Sistema de Design & Tokens (`style.css`)

Toda a identidade visual está centralizada em variáveis CSS globais no seletor `:root`, garantindo consistência cromática e facilidade de manutenção.

### Escala Cromática

| Grupo | Tokens | Valores Hex | Papel na Interface |
| :--- | :--- | :--- | :--- |
| **Branco Quente & Off-White** | `--token-warm-white`, `--token-offwhite` | `#FAF8F4`, `#F7F4EE` | Fundos claros de leitura e tipografia sobre superfícies escuras |
| **Areia & Bege Travertino** | `--token-sand-light`, `--token-sand`, `--token-beige` | `#F1ECE3`, `#E6DDD0`, `#DDD1C0` | Galeria de obras, seção institucional e card de formulário |
| **Fendi & Taupe** | `--token-fendi`, `--token-taupe`, `--token-taupe-dark` | `#C7B9A7`, `#9E8F7E`, `#665B50` | Fios arquitetônicos, divisores sutis e legendas secundárias |
| **Caramelo, Madeira & Espresso** | `--token-caramel`, `--token-wood`, `--token-espresso` | `#8F5F39`, `#744C2D`, `#3B3129` | Destaques editoriais, numeração romana, links de curadoria e hover |
| **Iluminação Âmbar** | `--token-amber`, `--token-amber-glow` | `#C68B50`, `#D9A166` | Assinatura de luz indireta em filetes gráficos e acentos pontuais |
| **Grafite & Preto Autoral** | `--token-graphite`, `--token-black` | `#1C1A17`, `#12100E` | Abertura cinematográfica, seção Reconhecimento, botões e textos |

### Alternância de Superfícies

Para criar profundidade sem tornar a navegação cansativa ou monocromática, as seções alternam ritmicamente entre fundos claros, minerais e escuros:

1. **Abertura (Hero):** Grafite Noturno (`#12100E`) com proteção radial localizada para contraste tipográfico.
2. **I. Essência:** Off-White Quente (`#F7F4EE`) com borda vertical em fendi.
3. **II. Obras:** Areia Suave (`#F1ECE3`) para valorizar texturas arquitetônicas sem reflexo excessivo.
4. **III. O Escritório:** Bege Travertino (`#E6DDD0`).
5. **IV. Serviços:** Off-White Quente (`#F7F4EE`) com destaque em areia ao passar o cursor.
6. **V. Reconhecimento:** Grafite Profundo (`#1C1A17`) com tipografia clara e acentos âmbar.
7. **VI. Contato:** Areia Suave (`#F1ECE3`) com formulário em Bege Travertino (`#E6DDD0`).

### Tipografia

* **Editorial / Títulos:** *Cormorant Garamond* (`300`, `400`, `500` e itálico).
* **Interface / Textos / Fichas Técnicas:** *Inter* & *Plus Jakarta Sans* (`300`, `400`, `500`, `600` com `letter-spacing` amplo em caixa-alta).

---

## Arquitetura Completa do Site

* **Cabeçalho Adaptativo & Drawer Mobile:** Inicia transparente sobre a fotografia de abertura e assume fundo translúcido com desfoque (`backdrop-filter: blur(12px)`) ao rolar a página. Em telas menores, aciona um menu *drawer* em tela cheia acessível por teclado.
* **1. Abertura Cinematográfica (`#inicio`):** Enquadramento *full-bleed* com animação sutil de escala (`heroBreath`), chamada de posicionamento e convite ao scroll.
* **2. Essência (`#curadoria`):** Manifesto institucional que sintetiza os mais de 30 anos de atuação do escritório.
* **3. Acervo de Obras (`#obras`) & Galeria Individual (`#obra/<id>`):**
  * Grid assimétrico de 12 colunas no desktop e coluna única fluida no mobile, mesclando obras dinâmicas do banco de dados no topo seguidas pelo acervo curado fixo.
  * Filtro instantâneo por categoria (*Todas*, *Residencial*, *Comercial & Construtoras*).
  * Roteamento dinâmico via hash (`#obra/<slug-ou-id>`) que abre a página dedicada da obra sem recarregar o navegador.
  * Cada página de obra exibe memorial descritivo personalizado, Ficha Técnica (localização, ano, área construída e tipologia), sequência fotográfica ou vídeo em tela cheia, *Lightbox* interativo com zoom e navegação circular (*Obra Anterior / Próxima Obra*).
* **4. O Escritório & Corpo Técnico (`#escritorio`):** História da fundação pela arquiteta **Miriam Sena** e apresentação editorial da equipe (*Miriam Sena, Jéssica Nogueira, Natália Sena, Cassia Sena, Vanessa Plácido, Maria Clara Aguiar, Gabriel Portes e Paulo Palmeira*).
* **5. Serviços (`#servicos`):** Detalhamento editorial das 6 disciplinas do escritório:
  1. Viabilidade de Terreno (*Investidores, Construtoras e Incorporadoras*)
  2. Escolha do Terreno
  3. Projeto Arquitetônico Executivo
  4. Projeto Legal (*Prefeituras e Vigilância Sanitária*)
  5. Design de Interiores
  6. Acompanhamento de Obra
* **6. Reconhecimento (`#reconhecimento`):** Linha do tempo editorial com anuários, mostras de arquitetura e homenagens.
* **7. Contato, Sedes & Área do Ateliê (`#contato` e `footer`):**
  * Canais diretos: WhatsApp Business `(37) 98851-1549`, e-mail `senaarquitetos@gmail.com`, Instagram `@senaarquitetos` e Facebook `/senaarquitetosassociados`.
  * Seletor interativo entre **Sede Divinópolis (MG)** e **Sede Juiz de Fora (MG)** com atualização dinâmica de endereço e mapa integrado.
  * Formulário com validação nativa e botão **Continuar no WhatsApp**, que compila automaticamente nome, e-mail, telefone e resumo do projeto na mensagem enviada ao atendimento.
  * Link discreto **Área do Ateliê** alinhado à direita no rodapé para acesso direto ao painel administrativo (`admin.html`).

---

## Painel Administrativo (`admin.html`)

Desenvolvido com a mesma estética editorial do site principal (*Ateliê Digital*), permite que a equipe gerencie o portfólio com segurança:

* **Autenticação:** Login privado via **Supabase Auth** (e-mail e senha autorizados).
* **Validação de Qualidade:** Bloqueia imagens abaixo de `800px` de largura ou acima de `5 MB`, e vídeos MP4 acima de `30 MB`.
* **Otimização Automática (Cloudinary):** Aplica automaticamente os parâmetros `/upload/c_fill,g_auto,w_1200,h_800,f_auto,q_auto/` nas fotografias enviadas, garantindo proporção padronizada (`3:2`), recorte inteligente e carregamento rápido sem quebrar o layout.
* **Gestão de Acervo:** Exibe na coluna lateral todas as obras publicadas no banco com miniatura, tipologia, localização e botão **Remover** (com caixa de confirmação).

---

## Estrutura de Arquivos

```text
sena_arquitetos/
├── index.html      # Estrutura semântica, meta tags SEO/Open Graph, seções e acesso ao rodapé
├── style.css       # Tokens de cor, tipografia editorial, grid assimétrico, responsividade e animações
├── script.js       # Integração Supabase, acervo híbrido, roteamento por hash, filtros, lightbox e WhatsApp
├── admin.html      # Painel administrativo privado (login, upload Cloudinary/Supabase e remoção de obras)
└── README.md       # Documentação completa do projeto
```

---

## Configuração do Back-end & Execução Local

### 1. Estrutura da Tabela no Supabase (`SQL Editor`)

Caso precise replicar o banco de dados PostgreSQL do zero, execute o script abaixo no **SQL Editor** do Supabase:

```sql
create table if not exists public.projetos (
  id uuid default gen_random_uuid() primary key,
  titulo text not null,
  localizacao text not null,
  categoria text not null,
  descricao text,
  midia_url text not null,
  tipo_midia text not null check (tipo_midia in ('imagem', 'video')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Permissões de acesso
grant usage on schema public to anon, authenticated;
grant select on table public.projetos to anon, authenticated;
grant insert, update, delete on table public.projetos to authenticated;

-- Segurança em nível de linha (RLS)
alter table public.projetos enable row level security;

create policy "Leitura publica" on public.projetos
  for select using (true);

create policy "Apenas autenticados inserem" on public.projetos
  for insert to authenticated with check (true);

create policy "Apenas autenticados deletam" on public.projetos
  for delete to authenticated using (true);
```

### 2. Rodando Localmente

O projeto utiliza HTML5, CSS3 e JavaScript puro (Vanilla) com SDKs carregados via CDN, sem necessidade de etapas de compilação (*build*):

```bash
# 1. Clone o repositório
git clone https://github.com/brunoborjes/sena_arquitetos.git

# 2. Acesse o diretório do projeto
cd sena_arquitetos

# 3. Inicie um servidor local estático (ou use a extensão Live Server no VS Code)
npx serve .
```

> **Nota:** Evite abrir os arquivos diretamente pelo protocolo `file://`, pois os navegadores bloqueiam requisições de autenticação e API do Supabase fora de um servidor HTTP (`localhost`).

---

## Deploy, Performance & Acessibilidade

* **Deploy Contínuo:** Hospedado na **Vercel** (`senaarquitetos.vercel.app`) apontando para o diretório raiz (`/`), com atualização automática a cada `git push`.
* **Performance:** Carregamento sob demanda (`loading="lazy"`) nas fotografias abaixo da dobra, entrega otimizada via CDN do Cloudinary (`f_auto,q_auto`) e animações restritas a propriedades compostas por GPU (`transform` e `opacity`).
* **Acessibilidade (WCAG):** Link de salto para conteúdo principal (`skip-link`), navegação integral por teclado (`Enter`/`Space` nos cards e `Esc` no modal), estados `:focus-visible` nítidos e atributos ARIA em abas, filtros, *drawer* e *lightbox*.
* **SEO:** Estrutura hierárquica de cabeçalhos (`h1` a `h3`), descrições textuais (`alt`) detalhadas em todas as fotografias e metadados Open Graph configurados.

---

## Créditos

* **Arquitetura & Conteúdo:** Sena Arquitetos Associados (`@senaarquitetos`)
* **UI/UX Design & Desenvolvimento Full-Stack:** Bruno Borjes — [BBS Desenvolvimentos](https://www.bbsdesenvolvimentos.com.br/)